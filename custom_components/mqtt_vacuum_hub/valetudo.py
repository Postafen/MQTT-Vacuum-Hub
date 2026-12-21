"""Pure helpers for Valetudo's MQTT (Homie 4) interface.

Nothing in this module imports Home Assistant, so it can be unit tested on its
own. The integration feeds raw MQTT messages in and asks for command topics
and payloads out.
"""

from __future__ import annotations

import json
import zlib
from dataclasses import dataclass, field
from typing import Any

# Capabilities whose MQTT node exposes a "preset" property.
PRESET_CAPABILITIES = (
    "FanSpeedControlCapability",
    "WaterUsageControlCapability",
    "OperationModeControlCapability",
)

# Capabilities whose MQTT node exposes an "enabled" ON/OFF property.
TOGGLE_CAPABILITIES = (
    "CarpetModeControlCapability",
    "KeyLockCapability",
    "ObstacleAvoidanceControlCapability",
    "PetObstacleAvoidanceControlCapability",
)

BASIC_OPERATIONS = ("START", "STOP", "PAUSE", "HOME")

CHANGED_STATE = "state"
CHANGED_MAP = "map"
CHANGED_SEGMENTS = "segments"


# Valetudo's dock error messages -> (dock component, state). First match wins.
DOCK_ERRORS: tuple[tuple[str, str, str], ...] = (
    ("clean water tank empty or not installed", "water_tank_clean", "empty"),
    ("clean water tank empty", "water_tank_clean", "empty"),
    ("clean water tank not installed", "water_tank_clean", "missing"),
    ("wastewater tank", "water_tank_dirty", "full"),
    ("dust bag full", "dustbag", "full"),
    ("missing dust bag", "dustbag", "missing"),
    ("dust bag missing", "dustbag", "missing"),
)


def dock_error_parts(error: str | None) -> dict[str, str]:
    """The dock tank a robot error is about, if any."""
    text = (error or "").lower()
    for needle, part, state in DOCK_ERRORS:
        if needle in text:
            return {part: state}
    return {}


class CommandError(ValueError):
    """A command from a card or service could not be turned into MQTT."""


@dataclass
class RobotState:
    """Everything we know about one robot, built from its retained topics."""

    name: str | None = None
    homie_state: str | None = None
    nodes: list[str] = field(default_factory=list)
    # node -> property -> value (strings as published)
    values: dict[str, dict[str, str]] = field(default_factory=dict)
    # node -> property -> $format
    formats: dict[str, dict[str, str]] = field(default_factory=dict)
    # node -> property -> $name
    prop_names: dict[str, dict[str, str]] = field(default_factory=dict)
    # node -> property -> $unit
    units: dict[str, dict[str, str]] = field(default_factory=dict)
    segments: dict[str, str] = field(default_factory=dict)
    # consumable topic id -> full lifetime in minutes (from the REST API, if we have it)
    consumable_max: dict[str, int] = field(default_factory=dict)
    map: dict[str, Any] | None = None
    map_error: str | None = None

    # ------------------------------------------------------------------ input

    def handle_message(self, subtopic: str, payload: bytes) -> set[str]:
        """Apply one message. `subtopic` is the topic without prefix/identifier."""
        parts = subtopic.split("/")
        if not parts or parts[-1] == "set":
            return set()

        if len(parts) == 1:
            return self._handle_device_attr(parts[0], payload)

        node = parts[0]

        if node == "MapData":
            if parts[1] == "map-data":
                return self._handle_map(payload)
            if parts[1] == "segments" and len(parts) == 2:
                return self._handle_segments(payload)
            return set()

        prop = "/".join(parts[1:])
        if prop.endswith("/$format"):
            self.formats.setdefault(node, {})[prop[: -len("/$format")]] = _text(payload)
            return {CHANGED_STATE}
        if prop.endswith("/$name"):
            self.prop_names.setdefault(node, {})[prop[: -len("/$name")]] = _text(payload)
            return {CHANGED_STATE}
        if prop.endswith("/$unit"):
            self.units.setdefault(node, {})[prop[: -len("/$unit")]] = _text(payload)
            return {CHANGED_STATE}
        if "$" in prop:
            return set()

        text = _text(payload)
        node_values = self.values.setdefault(node, {})
        if node_values.get(prop) == text:
            return set()
        node_values[prop] = text
        return {CHANGED_STATE}

    def _handle_device_attr(self, attr: str, payload: bytes) -> set[str]:
        text = _text(payload)
        if attr == "$name":
            self.name = text
        elif attr == "$state":
            self.homie_state = text
        elif attr == "$nodes":
            self.nodes = [n for n in text.split(",") if n]
        else:
            return set()
        return {CHANGED_STATE}

    def _handle_segments(self, payload: bytes) -> set[str]:
        try:
            data = json.loads(_text(payload) or "{}")
        except ValueError:
            return set()
        if not isinstance(data, dict):
            return set()
        segments = {str(k): str(v) for k, v in data.items()}
        if segments == self.segments:
            return set()
        self.segments = segments
        return {CHANGED_SEGMENTS}

    def _handle_map(self, payload: bytes) -> set[str]:
        if not payload:
            return set()
        try:
            self.map = compact_map(decode_map_payload(payload))
            self.map_error = None
        except (ValueError, zlib.error) as err:
            self.map_error = str(err)
            return set()
        segs = {
            str(layer["segmentId"]): layer.get("name") or str(layer["segmentId"])
            for layer in self.map["layers"]
            if layer["type"] == "segment" and layer.get("segmentId") is not None
        }
        changed = {CHANGED_MAP}
        if segs and not self.segments:
            self.segments = segs
            changed.add(CHANGED_SEGMENTS)
        return changed

    # ----------------------------------------------------------------- output

    def value(self, node: str, prop: str) -> str | None:
        return self.values.get(node, {}).get(prop)

    def has(self, capability: str) -> bool:
        if self.nodes:
            return capability in self.nodes
        return capability in self.values

    def summary(self) -> dict[str, Any]:
        """State in the shape the cards use."""
        presets = {}
        for cap in PRESET_CAPABILITIES:
            if self.has(cap):
                fmt = self.formats.get(cap, {}).get("preset", "")
                presets[cap] = {
                    "value": self.value(cap, "preset"),
                    "options": [o for o in fmt.split(",") if o],
                }
        toggles = {
            cap: self.value(cap, "enabled") == "ON"
            for cap in TOGGLE_CAPABILITIES
            if self.has(cap)
        }
        consumables = {}
        for prop, val in self.values.get("ConsumableMonitoringCapability", {}).items():
            if "/" in prop:
                continue
            unit = self.units.get("ConsumableMonitoringCapability", {}).get(prop)
            name = self.prop_names.get("ConsumableMonitoringCapability", {}).get(prop) or prop
            raw = _int(val)
            if unit == "%":
                consumables[prop] = {"value": raw, "unit": "%", "name": name, "max": None}
            else:  # Valetudo publishes remaining time in seconds on the Homie topic
                consumables[prop] = {
                    "value": None if raw is None else raw // 60,
                    "unit": "min",
                    "name": name,
                    "max": self.consumable_max.get(prop),
                }
        attachments = {
            k: v == "true" for k, v in self.values.get("AttachmentStateAttribute", {}).items()
        }
        # clean water, dirty water, detergent, dust bag: ok, missing, empty, full or unknown
        dock_components = {
            k: v
            for k, v in self.values.get("DockComponentStateAttribute", {}).items()
            if "/" not in k and v
        }
        # Some robots only raise an error ("Mop Dock Clean Water Tank empty") and keep the
        # tank state at ok, so a dock error counts as that tank's state too.
        dock_components.update(dock_error_parts(self.value("StatusStateAttribute", "error_description")))
        return {
            "name": self.name,
            "online": self.homie_state in (None, "ready"),
            "capabilities": list(self.nodes) or sorted(self.values),
            "status": self.value("StatusStateAttribute", "status"),
            "flag": self.value("StatusStateAttribute", "flag"),
            "error": self.value("StatusStateAttribute", "error_description"),
            "battery": _int(self.value("BatteryStateAttribute", "level")),
            "battery_status": self.value("BatteryStateAttribute", "status"),
            "dock_status": self.value("DockStatusStateAttribute", "status"),
            "dock_components": dock_components,
            "presets": presets,
            "toggles": toggles,
            "carpet_sensor_mode": {
                "value": self.value("CarpetSensorModeControlCapability", "mode"),
                "options": [
                    o
                    for o in self.formats.get("CarpetSensorModeControlCapability", {})
                    .get("mode", "")
                    .split(",")
                    if o
                ],
            }
            if self.has("CarpetSensorModeControlCapability")
            else None,
            "volume": _int(self.value("SpeakerVolumeControlCapability", "value")),
            "current": {
                "area": _int(self.value("CurrentStatisticsCapability", "area")),
                "time": _int(self.value("CurrentStatisticsCapability", "time")),
            },
            "total": {
                "area": _int(self.value("TotalStatisticsCapability", "area")),
                "time": _int(self.value("TotalStatisticsCapability", "time")),
                "count": _int(self.value("TotalStatisticsCapability", "count")),
            },
            "consumables": consumables,
            "attachments": attachments,
            "segments": self.segments,
        }


# ---------------------------------------------------------------------- map


def decode_map_payload(payload: bytes) -> dict[str, Any]:
    """Valetudo publishes the map as zlib-deflated JSON."""
    try:
        raw = zlib.decompress(payload)
    except zlib.error:
        raw = payload  # some setups may publish it uncompressed
    data = json.loads(raw)
    if not isinstance(data, dict) or "layers" not in data:
        raise ValueError("Not a Valetudo map")
    return data


def compact_map(data: dict[str, Any]) -> dict[str, Any]:
    """Keep only what the card draws, so less goes over the websocket."""
    layers = []
    for layer in data.get("layers", []):
        meta = layer.get("metaData") or {}
        dims = layer.get("dimensions") or {}
        layers.append(
            {
                "type": layer.get("type"),
                "pixels": layer.get("compressedPixels") or [],
                "segmentId": meta.get("segmentId"),
                "name": meta.get("name"),
                "active": bool(meta.get("active")),
                "material": meta.get("material"),
                "area": meta.get("area"),
                "mid": [
                    (dims.get("x") or {}).get("mid"),
                    (dims.get("y") or {}).get("mid"),
                ],
            }
        )
    entities = []
    for ent in data.get("entities", []):
        meta = ent.get("metaData") or {}
        item = {"type": ent.get("type"), "points": ent.get("points") or []}
        if "angle" in meta:
            item["angle"] = meta["angle"]
        if "id" in meta:
            item["id"] = meta["id"]
        if "label" in meta:
            item["label"] = meta["label"]
        entities.append(item)
    return {
        "size": data.get("size"),
        "pixelSize": data.get("pixelSize", 5),
        "layers": layers,
        "entities": entities,
    }


# ----------------------------------------------------------------- commands


def build_command(
    state: RobotState, command: str, params: dict[str, Any]
) -> list[tuple[str, str]]:
    """Turn a card/service command into (subtopic, payload) pairs to publish.

    Subtopics are relative to <prefix>/<identifier>/ and already end in /set.
    """
    if command == "operation":
        op = str(params.get("operation", "")).upper()
        if op not in BASIC_OPERATIONS:
            raise CommandError(f"Unknown operation {op!r}")
        return [("BasicControlCapability/operation/set", op)]

    if command == "clean_segments":
        ids = [str(i) for i in params.get("segment_ids") or []]
        if not ids:
            raise CommandError("segment_ids is empty")
        unknown = [i for i in ids if state.segments and i not in state.segments]
        if unknown:
            raise CommandError(f"Unknown segments: {', '.join(unknown)}")
        payload = {
            "segment_ids": ids,
            "iterations": _iterations(params),
            "customOrder": bool(params.get("custom_order", True)),
        }
        return _with_presets(params) + [
            ("MapSegmentationCapability/clean/set", json.dumps(payload))
        ]

    if command == "clean_zones":
        zones = params.get("zones") or []
        if not zones:
            raise CommandError("zones is empty")
        out = []
        for zone in zones:
            x1, y1, x2, y2 = (int(round(float(v))) for v in zone)
            xa, xb = sorted((x1, x2))
            ya, yb = sorted((y1, y2))
            out.append(
                {
                    "points": {
                        "pA": {"x": xa, "y": ya},
                        "pB": {"x": xb, "y": ya},
                        "pC": {"x": xb, "y": yb},
                        "pD": {"x": xa, "y": yb},
                    }
                }
            )
        payload = {"zones": out, "iterations": _iterations(params)}
        return _with_presets(params) + [
            ("ZoneCleaningCapability/start/set", json.dumps(payload))
        ]

    if command == "go_to":
        try:
            x, y = int(round(float(params["x"]))), int(round(float(params["y"])))
        except (KeyError, TypeError, ValueError) as err:
            raise CommandError("go_to needs x and y") from err
        return [
            (
                "GoToLocationCapability/go/set",
                json.dumps({"coordinates": {"x": x, "y": y}}),
            )
        ]

    if command == "locate":
        return [("LocateCapability/locate/set", "PERFORM")]

    if command == "empty_dock":
        return [("AutoEmptyDockManualTriggerCapability/trigger/set", "PERFORM")]

    if command == "set_preset":
        cap = params.get("capability")
        if cap not in PRESET_CAPABILITIES:
            raise CommandError(f"Not a preset capability: {cap!r}")
        return [(f"{cap}/preset/set", str(params.get("value")))]

    if command == "set_toggle":
        cap = params.get("capability")
        if cap not in TOGGLE_CAPABILITIES:
            raise CommandError(f"Not a toggle capability: {cap!r}")
        return [(f"{cap}/enabled/set", "ON" if params.get("value") else "OFF")]

    if command == "set_carpet_sensor_mode":
        return [("CarpetSensorModeControlCapability/mode/set", str(params.get("value")))]

    if command == "set_volume":
        vol = max(0, min(100, int(params.get("value", 0))))
        return [("SpeakerVolumeControlCapability/value/set", str(vol))]

    if command == "reset_consumable":
        cid = str(params.get("consumable", ""))
        if not cid or "/" in cid or "#" in cid or "+" in cid:
            raise CommandError("Invalid consumable")
        return [(f"ConsumableMonitoringCapability/{cid}/reset/set", "PERFORM")]

    raise CommandError(f"Unknown command {command!r}")


def _with_presets(params: dict[str, Any]) -> list[tuple[str, str]]:
    """Optional fan/water/mode settings sent right before a cleanup starts."""
    out = []
    for key, cap in (
        ("operation_mode", "OperationModeControlCapability"),
        ("fan_speed", "FanSpeedControlCapability"),
        ("water_usage", "WaterUsageControlCapability"),
    ):
        if params.get(key):
            out.append((f"{cap}/preset/set", str(params[key])))
    return out


def _iterations(params: dict[str, Any]) -> int:
    try:
        return max(1, min(3, int(params.get("iterations", 1))))
    except (TypeError, ValueError):
        return 1


def _text(payload: bytes | str) -> str:
    if isinstance(payload, str):
        return payload
    return payload.decode("utf-8", errors="replace")


def _int(value: str | None) -> int | None:
    if value is None or value == "":
        return None
    try:
        return int(float(value))
    except ValueError:
        return None


def match_segments_to_areas(
    segments: dict[str, str], areas: dict[str, str]
) -> dict[str, str]:
    """Suggest an area for each segment by comparing names.

    `areas` maps area_id -> area name. Returns segment_id -> area_id for the
    segments that matched.
    """

    def norm(s: str) -> str:
        return "".join(ch for ch in s.lower() if ch.isalnum())

    by_name = {norm(name): area_id for area_id, name in areas.items()}
    by_id = {norm(area_id): area_id for area_id in areas}
    out = {}
    for seg_id, seg_name in segments.items():
        key = norm(seg_name)
        if key in by_name:
            out[seg_id] = by_name[key]
        elif key in by_id:
            out[seg_id] = by_id[key]
    return out


def consumable_lifetimes(properties: dict[str, Any]) -> dict[str, int]:
    """Full lifetimes (minutes) from ConsumableMonitoringCapability/properties.

    Keys match the MQTT topic ids: "<type>" or "<type>-<subType>".
    """
    out: dict[str, int] = {}
    for item in properties.get("availableConsumables") or []:
        if item.get("unit") != "minutes" or not item.get("maxValue"):
            continue
        topic_id = item.get("type", "")
        if item.get("subType") and item.get("subType") != "none":
            topic_id += f"-{item['subType']}"
        out[topic_id] = int(item["maxValue"])
    return out


HIGH_RES_MANUAL = "HighResolutionManualControlCapability"
SIMPLE_MANUAL = "ManualControlCapability"


def manual_request(
    rest_capabilities: list[str], action: str, velocity: float = 0, angle: float = 0
) -> tuple[str, dict[str, Any]] | None:
    """REST call for driving the robot by hand.

    Returns (path, body), or None when there's nothing to send (a stick
    position the simple controls can't express). Prefers the analog
    "high resolution" control and falls back to Valetudo's step commands.
    """
    if action not in ("enable", "disable", "move"):
        raise CommandError(f"Unknown manual action {action!r}")
    if HIGH_RES_MANUAL in rest_capabilities:
        path = f"robot/capabilities/{HIGH_RES_MANUAL}"
        if action != "move":
            return path, {"action": action}
        velocity = max(-1.0, min(1.0, float(velocity)))
        angle = max(-180.0, min(180.0, float(angle)))
        return path, {"action": "move", "vector": {"velocity": round(velocity, 3), "angle": round(angle, 1)}}
    if SIMPLE_MANUAL in rest_capabilities:
        path = f"robot/capabilities/{SIMPLE_MANUAL}"
        if action != "move":
            return path, {"action": action}
        # same thresholds as Valetudo's own app
        if velocity > 0.3:
            cmd = "forward"
        elif velocity < -0.3:
            cmd = "backward"
        elif angle > 30:
            cmd = "rotate_clockwise"
        elif angle < -30:
            cmd = "rotate_counterclockwise"
        else:
            return None
        return path, {"action": "move", "movementCommand": cmd}
    raise CommandError("This robot can't be driven by hand")


def robot_segment(compact: dict[str, Any] | None) -> str | None:
    """The room (segment id) the robot is in on a compact map, if any."""
    if not compact:
        return None
    pos = next((e for e in compact.get("entities", []) if e.get("type") == "robot_position"), None)
    if not pos or len(pos.get("points") or []) < 2:
        return None
    ps = compact.get("pixelSize") or 5
    x, y = int(pos["points"][0] // ps), int(pos["points"][1] // ps)
    for layer in compact.get("layers", []):
        if layer.get("type") != "segment" or layer.get("segmentId") is None:
            continue
        p = layer.get("pixels") or []
        for i in range(0, len(p) - 2, 3):
            if p[i + 1] == y and p[i] <= x < p[i] + p[i + 2]:
                return str(layer["segmentId"])
    return None
