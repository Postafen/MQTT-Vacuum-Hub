"""Tests for the pure Valetudo helpers (no Home Assistant needed)."""

import json

import pytest

from custom_components.mqtt_vacuum_hub.valetudo import (
    CommandError,
    RobotState,
    build_command,
    consumable_lifetimes,
    manual_request,
    match_segments_to_areas,
    robot_segment,
)

from .conftest import map_payload


def feed(state: RobotState, items: dict[str, str | bytes]) -> set[str]:
    changed = set()
    for topic, payload in items.items():
        changed |= state.handle_message(topic, payload if isinstance(payload, bytes) else payload.encode())
    return changed


def test_status_presets_and_consumables():
    s = RobotState()
    feed(
        s,
        {
            "$name": "Example Robot",
            "$state": "ready",
            "$nodes": "BasicControlCapability,FanSpeedControlCapability,StatusStateAttribute,ConsumableMonitoringCapability,MapData",
            "StatusStateAttribute/status": "docked",
            "BatteryStateAttribute/level": "87",
            "FanSpeedControlCapability/preset": "medium",
            "FanSpeedControlCapability/preset/$format": "low,medium,high,max",
            "ConsumableMonitoringCapability/brush-main": "690000",
            "ConsumableMonitoringCapability/brush-main/$name": "Main Brush",
            "ConsumableMonitoringCapability/filter-main": "52",
            "ConsumableMonitoringCapability/filter-main/$unit": "%",
            "BasicControlCapability/operation/set": "START",  # our own commands are ignored
        },
    )
    out = s.summary()
    assert out["name"] == "Example Robot"
    assert out["online"]
    assert out["status"] == "docked"
    assert out["battery"] == 87
    assert out["presets"]["FanSpeedControlCapability"] == {"value": "medium", "options": ["low", "medium", "high", "max"]}
    assert out["consumables"]["brush-main"] == {"value": 11500, "unit": "min", "name": "Main Brush", "max": None}
    s.consumable_max = {"brush-main": 18000}
    assert s.summary()["consumables"]["brush-main"]["max"] == 18000
    assert out["consumables"]["filter-main"]["unit"] == "%"
    assert "WaterUsageControlCapability" not in out["presets"]


def test_repeated_value_is_not_a_change():
    s = RobotState()
    assert feed(s, {"StatusStateAttribute/status": "docked"}) == {"state"}
    assert feed(s, {"StatusStateAttribute/status": "docked"}) == set()


def test_map_and_segments():
    s = RobotState()
    changed = s.handle_message("MapData/map-data", map_payload())
    assert changed == {"map", "segments"}
    assert s.segments == {"16": "Kitchen", "17": "Living room"}
    seg = [l for l in s.map["layers"] if l["type"] == "segment"][0]
    assert seg["segmentId"] == "16" and seg["mid"] == [22, 25]
    robot = [e for e in s.map["entities"] if e["type"] == "robot_position"][0]
    assert robot["angle"] == 90

    # the segments topic wins over names taken from the map
    assert s.handle_message("MapData/segments", json.dumps({"16": "Kök", "17": "Vardagsrum"}).encode()) == {"segments"}
    assert s.segments["16"] == "Kök"


def test_bad_map_is_ignored():
    s = RobotState()
    assert s.handle_message("MapData/map-data", b"not a map") == set()
    assert s.map is None and s.map_error


def test_clean_segments_command():
    s = RobotState(segments={"16": "Kitchen", "17": "Living room"})
    out = build_command(
        s,
        "clean_segments",
        {"segment_ids": ["17", 16], "iterations": 2, "fan_speed": "high", "operation_mode": "vacuum"},
    )
    assert out[0] == ("OperationModeControlCapability/preset/set", "vacuum")
    assert out[1] == ("FanSpeedControlCapability/preset/set", "high")
    topic, payload = out[-1]
    assert topic == "MapSegmentationCapability/clean/set"
    assert json.loads(payload) == {"segment_ids": ["17", "16"], "iterations": 2, "customOrder": True}


def test_clean_segments_rejects_unknown_rooms():
    s = RobotState(segments={"16": "Kitchen"})
    with pytest.raises(CommandError):
        build_command(s, "clean_segments", {"segment_ids": ["99"]})
    with pytest.raises(CommandError):
        build_command(s, "clean_segments", {"segment_ids": []})


def test_zone_goto_and_simple_commands():
    s = RobotState()
    topic, payload = build_command(s, "clean_zones", {"zones": [[300, 200, 100, 400]]})[-1]
    assert topic == "ZoneCleaningCapability/start/set"
    pts = json.loads(payload)["zones"][0]["points"]
    assert pts["pA"] == {"x": 100, "y": 200} and pts["pC"] == {"x": 300, "y": 400}

    assert build_command(s, "go_to", {"x": 10.4, "y": 20.6}) == [
        ("GoToLocationCapability/go/set", json.dumps({"coordinates": {"x": 10, "y": 21}}))
    ]
    assert build_command(s, "operation", {"operation": "home"}) == [("BasicControlCapability/operation/set", "HOME")]
    assert build_command(s, "set_toggle", {"capability": "KeyLockCapability", "value": True}) == [
        ("KeyLockCapability/enabled/set", "ON")
    ]
    assert build_command(s, "set_volume", {"value": 250}) == [("SpeakerVolumeControlCapability/value/set", "100")]


@pytest.mark.parametrize(
    ("command", "params"),
    [
        ("operation", {"operation": "EXPLODE"}),
        ("set_preset", {"capability": "Nope", "value": "x"}),
        ("set_toggle", {"capability": "BasicControlCapability", "value": True}),
        ("reset_consumable", {"consumable": "a/#"}),
        ("go_to", {"x": 1}),
        ("rm -rf", {}),
    ],
)
def test_invalid_commands(command, params):
    with pytest.raises(CommandError):
        build_command(RobotState(), command, params)


def test_match_segments_to_areas():
    segments = {"16": "Kitchen", "17": "living room", "18": "Room 18", "19": "Kids-Room"}
    areas = {"kitchen": "Kitchen", "living_room": "Living Room", "kids": "Kids room"}
    assert match_segments_to_areas(segments, areas) == {"16": "kitchen", "17": "living_room", "19": "kids"}


def test_consumable_lifetimes():
    props = {
        "availableConsumables": [
            {"type": "brush", "subType": "main", "unit": "minutes", "maxValue": 18000},
            {"type": "filter", "subType": "none", "unit": "minutes", "maxValue": 9000},
            {"type": "mop", "subType": "main", "unit": "percent"},
        ]
    }
    assert consumable_lifetimes(props) == {"brush-main": 18000, "filter": 9000}


def test_manual_request_high_res_and_simple():
    hi = ["HighResolutionManualControlCapability"]
    assert manual_request(hi, "enable") == (
        "robot/capabilities/HighResolutionManualControlCapability",
        {"action": "enable"},
    )
    path, body = manual_request(hi, "move", 2, -500)
    assert body == {"action": "move", "vector": {"velocity": 1.0, "angle": -180.0}}

    lo = ["ManualControlCapability"]
    assert manual_request(lo, "move", 0.8, 0)[1] == {"action": "move", "movementCommand": "forward"}
    assert manual_request(lo, "move", 0, -90)[1]["movementCommand"] == "rotate_counterclockwise"
    assert manual_request(lo, "move", 0.1, 5) is None
    with pytest.raises(CommandError):
        manual_request([], "enable")
    with pytest.raises(CommandError):
        manual_request(hi, "dance")


def test_robot_segment():
    s = RobotState()
    s.handle_message("MapData/map-data", map_payload())
    # robot at (150, 150) cm = pixel (30, 30): inside Kitchen (x 11..34)
    assert robot_segment(s.map) == "16"
    s.map["entities"][0]["points"] = [250, 150]  # pixel 50 -> Living room
    assert robot_segment(s.map) == "17"
    assert robot_segment(None) is None


def test_dock_components():
    s = RobotState()
    for prop, val in [("water_tank_clean", "empty"), ("water_tank_dirty", "ok"), ("detergent", "missing"), ("dustbag", "full")]:
        s.handle_message(f"DockComponentStateAttribute/{prop}", val.encode())
    s.handle_message("DockComponentStateAttribute/$name", b"Dock Component state")
    assert s.summary()["dock_components"] == {
        "water_tank_clean": "empty",
        "water_tank_dirty": "ok",
        "detergent": "missing",
        "dustbag": "full",
    }
    assert RobotState().summary()["dock_components"] == {}
