"""One robot: listens to its MQTT topics and sends commands."""

from __future__ import annotations

import asyncio
import logging
import time
from collections.abc import Callable
from typing import Any

import aiohttp

from homeassistant.components import mqtt
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .cleaned import CleanedToday, is_mopping
from .coverage import Coverage
from .const import CONF_AREAS, CONF_HOST, CONF_IDENTIFIER, CONF_KNOWN_SEGMENTS, CONF_PREFIX, DOMAIN
from .valetudo import (
    CHANGED_MAP,
    CHANGED_SEGMENTS,
    CHANGED_STATE,
    CommandError,
    RobotState,
    build_command,
    consumable_lifetimes,
    manual_request,
    robot_segment,
)

_LOGGER = logging.getLogger(__name__)

AT_DOCK_CM = 60  # this close to the dock, the robot counts as at the dock
COVERAGE_EVERY = 10  # seconds between working out how much of each room is covered
DOCK_POLL = 0.25  # seconds between status checks while docking after manual control
DOCK_SETTLE = 1.0  # extra wait after manual control has ended

Listener = Callable[[set[str]], None]


class Robot:
    """Live state of one Valetudo robot plus a way to command it."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.prefix: str = entry.data[CONF_PREFIX]
        self.identifier: str = entry.data[CONF_IDENTIFIER]
        self.host: str | None = entry.data.get(CONF_HOST) or None
        self.state = RobotState()
        self._listeners: list[Listener] = []
        self._unsub: Callable[[], None] | None = None
        self.rest_capabilities: list[str] = []
        self.cleaned = CleanedToday()
        self.coverage = Coverage()
        self._coverage_at = 0.0
        self._coverage: dict[str, float] = {}
        self._job: dict[str, Any] | None = None  # the last clean command sent from here
        self._has_path = False  # has this robot ever sent its path? if not, go by time in rooms
        self._last_status: str | None = None
        self._cleaned_store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.cleaned_rooms_{entry.entry_id}")  # new name: earlier records could hold wrong rooms

    @property
    def entry_id(self) -> str:
        return self.entry.entry_id

    @property
    def base_topic(self) -> str:
        return f"{self.prefix}/{self.identifier}"

    @property
    def name(self) -> str:
        return self.entry.title or self.state.name or self.identifier

    @property
    def areas(self) -> dict[str, str]:
        """segment_id -> area_id, as linked during setup."""
        return dict(self.entry.options.get(CONF_AREAS, {}))

    def summary(self) -> dict[str, Any]:
        """What the vacuum card gets: Valetudo's state plus the rooms cleaned today."""
        today = dt_util.now().date().isoformat()
        return {**self.state.summary(), "cleaned_today": self.cleaned.rooms_on(today), "cleaned_date": today}

    def room_coverage(self, fresh: bool = False) -> dict[str, float] | None:
        """Share of each room the robot's path has covered this run (0 to 1), at most 10 s old.

        None for a robot that doesn't send its path.
        """
        if not self._has_path and not self.cleaned.uses_path:
            return None
        now = time.monotonic()
        if self.state.map and (fresh or now - self._coverage_at >= COVERAGE_EVERY):
            self._coverage_at = now
            self._coverage = self.coverage.rooms(self.state.map.get("layers", []))
        return self._coverage

    @callback
    def _update_coverage(self) -> None:
        m = self.state.map
        if not m:
            return
        if not any(e.get("type") == "path" for e in m.get("entities", [])):
            return
        path = self._path()
        self._has_path = True
        if not self.cleaned.uses_path:
            self.cleaned.uses_path = True
            self._cleaned_store.async_delay_save(self.cleaned.as_dict, 10)
        self.coverage.update(path, m.get("pixelSize") or 5)

    def _path(self) -> list[float]:
        """The whole path of the run. Some robots (Dreame, Mova) start a new path entity for
        each stretch, like the edge lap and then the lanes, so they're joined in order."""
        m = self.state.map or {}
        points: list[float] = []
        for e in m.get("entities", []):
            if e.get("type") == "path":
                points.extend(e.get("points") or [])
        return points

    @callback
    def _check_new_run(self) -> None:
        """When cleaning starts from the dock or from standing, the path on the map is the last run's."""
        status = self.state.value("StatusStateAttribute", "status")
        if status == "cleaning" and self._last_status not in ("cleaning", "paused", "returning", "moving"):
            self.coverage.start_run(self._path())
            self._coverage = {}
            self._coverage_at = 0.0
        self._last_status = status

    def _at_dock(self) -> bool:
        m = self.state.map or {}
        pos = next((e["points"] for e in m.get("entities", []) if e.get("type") == "robot_position"), None)
        dock = next((e["points"] for e in m.get("entities", []) if e.get("type") == "charger_location"), None)
        if not pos or not dock or len(pos) < 2 or len(dock) < 2:
            return False
        return ((pos[0] - dock[0]) ** 2 + (pos[1] - dock[1]) ** 2) ** 0.5 < AT_DOCK_CM

    @callback
    def _track_cleaned(self) -> bool:
        summary = self.state.summary()
        changed = self.cleaned.update(
            today=dt_util.now().date().isoformat(),
            now=time.monotonic(),
            cleaning=summary["status"] == "cleaning",
            room=robot_segment(self.state.map),
            mopping=is_mopping(summary),
            coverage=self.room_coverage(),
            at_dock=self._at_dock(),
        )
        if changed:
            self._cleaned_store.async_delay_save(self.cleaned.as_dict, 10)
        return changed

    async def async_start(self) -> None:
        self.cleaned = CleanedToday(await self._cleaned_store.async_load())
        self._unsub = await mqtt.async_subscribe(
            self.hass, f"{self.base_topic}/#", self._on_message, qos=0, encoding=None
        )
        if self.host:
            self.entry.async_create_background_task(
                self.hass, self._async_load_lifetimes(), f"{self.identifier} consumable lifetimes"
            )

    async def _async_load_lifetimes(self) -> None:
        """Ask Valetudo what it can do over REST and how long each consumable lasts."""
        try:
            caps = await self.async_rest("GET", "robot/capabilities")
        except Exception as err:  # noqa: BLE001 - optional nicety, never fatal
            _LOGGER.debug("No capability list from %s: %s", self.host, err)
        else:
            if isinstance(caps, list):
                self.rest_capabilities = [str(c) for c in caps]
                for listener in list(self._listeners):
                    listener({CHANGED_SEGMENTS})  # makes the card re-read info()
        try:
            props = await self.async_rest(
                "GET", "robot/capabilities/ConsumableMonitoringCapability/properties"
            )
        except Exception as err:  # noqa: BLE001 - optional nicety, never fatal
            _LOGGER.debug("No consumable lifetimes from %s: %s", self.host, err)
            return
        if isinstance(props, dict):
            self.state.consumable_max = consumable_lifetimes(props)
            for listener in list(self._listeners):
                listener({CHANGED_STATE})

    @callback
    def async_stop(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None

    @callback
    def _on_message(self, msg: mqtt.ReceiveMessage) -> None:
        sub = msg.topic[len(self.base_topic) + 1 :]
        payload = msg.payload if isinstance(msg.payload, bytes) else str(msg.payload).encode()
        try:
            changed = self.state.handle_message(sub, payload)
        except Exception:  # noqa: BLE001 - never let one bad message kill the subscription
            _LOGGER.exception("Could not handle %s", msg.topic)
            return
        if CHANGED_MAP in changed and self.state.map_error:
            _LOGGER.warning("Map from %s could not be read: %s", self.name, self.state.map_error)
        if CHANGED_SEGMENTS in changed:
            self._check_rooms()
        if CHANGED_STATE in changed:
            self._check_new_run()
        if CHANGED_MAP in changed:
            self._update_coverage()
        if (CHANGED_MAP in changed or CHANGED_STATE in changed) and self._track_cleaned():
            changed = changed | {CHANGED_STATE}
        if changed:
            for listener in list(self._listeners):
                listener(changed)

    @property
    def issue_id(self) -> str:
        return f"rooms_changed_{self.entry_id}"

    @callback
    def _check_rooms(self) -> None:
        """Raise a repair if rooms were added or removed since they were linked."""
        current = set(self.state.segments)
        if not current:
            return
        known = set(self.entry.options.get(CONF_KNOWN_SEGMENTS) or current)
        gone_linked = set(self.areas) - current
        added = current - known
        if gone_linked or added:
            ir.async_create_issue(
                self.hass,
                DOMAIN,
                self.issue_id,
                is_fixable=True,
                data={"entry_id": self.entry_id},
                severity=ir.IssueSeverity.WARNING,
                translation_key="rooms_changed",
                translation_placeholders={
                    "name": self.name,
                    "added": str(len(added)),
                    "removed": str(len(gone_linked)),
                },
            )
        else:
            ir.async_delete_issue(self.hass, DOMAIN, self.issue_id)

    @callback
    def add_listener(self, listener: Listener) -> Callable[[], None]:
        self._listeners.append(listener)

        @callback
        def remove() -> None:
            if listener in self._listeners:
                self._listeners.remove(listener)

        return remove

    def last_job(self) -> tuple[dict[str, Any] | None, float | None]:
        """The last clean command sent from here, and how many seconds ago."""
        if self._job is None:
            return None, None
        return self._job, time.monotonic() - self._job["at"]

    async def async_command(self, command: str, params: dict[str, Any]) -> None:
        if command in ("clean_segments", "clean_zones") or (command == "operation" and params.get("operation") == "START"):
            self._job = {"at": time.monotonic(), "command": command, "segments": params.get("segment_ids")}
        for subtopic, payload in build_command(self.state, command, params):
            await mqtt.async_publish(
                self.hass, f"{self.base_topic}/{subtopic}", payload, qos=1, retain=False
            )

    async def async_clean_areas(self, area_ids: list[str], params: dict[str, Any]) -> bool:
        """Clean the segments linked to these areas. Returns False if none matched."""
        wanted = set(area_ids)
        segs = [seg for seg, area in self.areas.items() if area in wanted]
        if self.state.segments:  # skip links to rooms that no longer exist on the map
            segs = [seg for seg in segs if seg in self.state.segments]
        if not segs:
            return False
        await self.async_command("clean_segments", {**params, "segment_ids": segs})
        return True

    def info(self) -> dict[str, Any]:
        """Static info for the card: names, links and area names."""
        registry = ar.async_get(self.hass)
        area_names: dict[str, str] = {}
        area_icons: dict[str, str] = {}
        for seg, area_id in self.areas.items():
            area = registry.async_get_area(area_id)
            if area:
                area_names[seg] = area.name
                if area.icon:
                    area_icons[seg] = area.icon
        return {
            "entry_id": self.entry_id,
            "name": self.name,
            "identifier": self.identifier,
            "has_rest": self.host is not None,
            "manual_control": any(
                c in self.rest_capabilities
                for c in ("HighResolutionManualControlCapability", "ManualControlCapability")
            ),
            "areas": self.areas,
            "area_names": area_names,
            "area_icons": area_icons,
        }

    async def async_manual(self, action: str, velocity: float = 0, angle: float = 0) -> None:
        """Drive by hand: enable, move (velocity -1..1, angle -180..180) or disable."""
        req = manual_request(self.rest_capabilities, action, velocity, angle)
        if req is None:
            return
        try:
            await self.async_rest("PUT", req[0], req[1])
        except (aiohttp.ClientError, TimeoutError) as err:
            raise CommandError(f"The robot didn't accept that: {err}") from err

    def _status(self) -> str | None:
        return self.state.value("StatusStateAttribute", "status")

    async def _async_wait_status(self, done: Callable[[str | None], bool], seconds: float) -> bool:
        for _ in range(int(seconds / DOCK_POLL)):
            if done(self._status()):
                return True
            await asyncio.sleep(DOCK_POLL)
        return done(self._status())

    async def async_manual_dock(self) -> None:
        """End driving by hand and send the robot home.

        The robot ignores "go home" while it's still leaving manual control,
        so wait for that to finish, then send it, and repeat if it doesn't move.
        """
        if self._status() == "manual_control":
            await self.async_manual("disable")
            await self._async_wait_status(lambda s: s != "manual_control", 8)
            await asyncio.sleep(DOCK_SETTLE)
        for _ in range(3):
            await self.async_command("operation", {"operation": "HOME"})
            if await self._async_wait_status(lambda s: s in ("returning", "docked"), 5):
                return
        raise CommandError("The robot didn't start heading home. Try Send to dock again.")

    async def async_rest(self, method: str, path: str, json: Any = None) -> Any:
        """Call Valetudo's REST API on the robot (for features MQTT lacks)."""
        if not self.host:
            raise CommandError("This robot has no address set, so this feature is unavailable")
        session = async_get_clientsession(self.hass)
        url = f"http://{self.host}/api/v2/{path.lstrip('/')}"
        async with session.request(
            method, url, json=json, timeout=aiohttp.ClientTimeout(total=10)
        ) as resp:
            resp.raise_for_status()
            if resp.content_type == "application/json":
                return await resp.json()
            return await resp.text()
