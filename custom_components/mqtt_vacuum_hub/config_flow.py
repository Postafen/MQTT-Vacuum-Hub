"""Set up a robot: find it on MQTT, optionally give its address, link rooms to areas."""

from __future__ import annotations

import asyncio
import json
import logging
from typing import Any

import aiohttp
import voluptuous as vol

from homeassistant.components import mqtt
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import selector
from homeassistant.helpers.aiohttp_client import async_get_clientsession

try:
    from homeassistant.helpers.service_info.mqtt import MqttServiceInfo
except ImportError:  # Home Assistant before 2025.1
    from homeassistant.components.mqtt import MqttServiceInfo  # type: ignore[attr-defined,no-redef]

from .const import (
    CONF_AREAS,
    CONF_HOST,
    CONF_IDENTIFIER,
    CONF_KNOWN_SEGMENTS,
    CONF_PREFIX,
    CONF_RENAME_SEGMENTS,
    DEFAULT_PREFIX,
    DOMAIN,
)
from .valetudo import match_segments_to_areas

_LOGGER = logging.getLogger(__name__)

LISTEN_SECONDS = 2.0

# Homie $state values that mean the robot isn't there (anything else counts as present)
OFFLINE_STATES = ("lost", "disconnected")


async def _collect_retained(hass: HomeAssistant, topic: str) -> dict[str, str]:
    """Subscribe briefly and return topic -> payload for retained messages."""
    found: dict[str, str] = {}

    @callback
    def on_msg(msg: mqtt.ReceiveMessage) -> None:
        payload = msg.payload
        if isinstance(payload, bytes):
            payload = payload.decode("utf-8", errors="replace")
        found[msg.topic] = payload

    unsub = await mqtt.async_subscribe(hass, topic, on_msg, qos=0)
    try:
        await asyncio.sleep(LISTEN_SECONDS)
    finally:
        unsub()
    return found


async def _fetch_segments(hass: HomeAssistant, prefix: str, identifier: str) -> dict[str, str]:
    found = await _collect_retained(hass, f"{prefix}/{identifier}/MapData/segments")
    for payload in found.values():
        try:
            data = json.loads(payload or "{}")
        except ValueError:
            continue
        if isinstance(data, dict):
            return {str(k): str(v) for k, v in data.items()}
    return {}


async def _fetch_robot_info(hass: HomeAssistant, host: str) -> dict[str, Any]:
    session = async_get_clientsession(hass)
    async with session.get(
        f"http://{host}/api/v2/robot", timeout=aiohttp.ClientTimeout(total=8)
    ) as resp:
        resp.raise_for_status()
        return await resp.json()


def _area_names(hass: HomeAssistant) -> dict[str, str]:
    return {a.id: a.name for a in ar.async_get(hass).async_list_areas()}


def suggested_links(hass: HomeAssistant, segments: dict[str, str], existing: dict[str, str]) -> dict[str, str]:
    """The links to show in the room form: the ones that still point at rooms on the map, and for
    rooms without one, the area with the same name. After a room is split or merged in Valetudo its
    pieces get new IDs, but keep their names (often area names written there by "Rename the
    rooms"), so they link up again without picking each one by hand."""
    links = {seg: area for seg, area in existing.items() if seg in segments}
    known = set(_area_names(hass))
    links = {seg: area for seg, area in links.items() if area in known}
    for seg, area in match_segments_to_areas(segments, _area_names(hass)).items():
        links.setdefault(seg, area)
    return links


def _rooms_schema(
    segments: dict[str, str], current: dict[str, str], can_rename: bool, rename: bool
) -> tuple[vol.Schema, dict[str, str]]:
    """One area picker per room. Returns the schema and field key -> segment id."""
    fields: dict[Any, Any] = {}
    keys: dict[str, str] = {}
    for seg_id, seg_name in sorted(segments.items(), key=lambda kv: kv[1].lower()):
        key = f"{seg_name} ({seg_id})" if seg_name != seg_id else f"Room {seg_id}"
        keys[key] = seg_id
        default = current.get(seg_id)
        opt = (
            vol.Optional(key, description={"suggested_value": default})
            if default
            else vol.Optional(key)
        )
        fields[opt] = selector.AreaSelector()
    if can_rename:
        fields[vol.Optional(CONF_RENAME_SEGMENTS, default=rename)] = selector.BooleanSelector()
    return vol.Schema(fields), keys


async def _rename_segments(
    hass: HomeAssistant, host: str, segments: dict[str, str], links: dict[str, str]
) -> None:
    names = _area_names(hass)
    session = async_get_clientsession(hass)
    for seg_id, area_id in links.items():
        area_name = names.get(area_id)
        if not area_name or segments.get(seg_id) == area_name:
            continue
        try:
            async with session.put(
                f"http://{host}/api/v2/robot/capabilities/MapSegmentRenameCapability",
                json={"action": "rename_segment", "segment_id": seg_id, "name": area_name},
                timeout=aiohttp.ClientTimeout(total=8),
            ) as resp:
                resp.raise_for_status()
        except (aiohttp.ClientError, TimeoutError) as err:
            _LOGGER.warning("Could not rename room %s on the robot: %s", seg_id, err)


class MqttVacuumHubConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    def __init__(self) -> None:
        self._prefix = DEFAULT_PREFIX
        self._identifier: str | None = None
        self._robot_name: str | None = None
        self._host: str | None = None
        self._found: dict[str, str] = {}
        self._offline: set[str] = set()
        self._title: str | None = None
        self._segments: dict[str, str] = {}
        self._keys: dict[str, str] = {}

    @staticmethod
    @callback
    def async_get_options_flow(entry: ConfigEntry) -> OptionsFlow:
        return MqttVacuumHubOptionsFlow()

    # -------------------------------------------------------- discovery

    async def async_step_mqtt(self, discovery_info: MqttServiceInfo) -> ConfigFlowResult:
        """Valetudo announced itself (<prefix>/<identifier>/$homie)."""
        parts = discovery_info.topic.split("/")
        if len(parts) != 3 or parts[2] != "$homie":
            return self.async_abort(reason="not_valetudo")
        self._prefix, self._identifier = parts[0], parts[1]
        await self.async_set_unique_id(f"{self._prefix}/{self._identifier}")
        self._abort_if_unique_id_configured()
        states = await _collect_retained(self.hass, f"{self._prefix}/{self._identifier}/$state")
        if next(iter(states.values()), "ready") in OFFLINE_STATES:
            # Leftovers from an old identifier stay on the broker as "lost".
            return self.async_abort(reason="offline")
        names = await _collect_retained(self.hass, f"{self._prefix}/{self._identifier}/$name")
        self._robot_name = next(iter(names.values()), None)
        self.context["title_placeholders"] = {"name": self._robot_name}
        return await self.async_step_confirm()

    async def async_step_confirm(self, user_input: dict | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return await self.async_step_connection()
        return self.async_show_form(
            step_id="confirm", description_placeholders={"name": self._robot_name or ""}
        )

    # ------------------------------------------------------------- manual

    async def async_step_user(self, user_input: dict | None = None) -> ConfigFlowResult:
        if user_input is not None:
            self._prefix = user_input[CONF_PREFIX].strip().strip("/") or DEFAULT_PREFIX
            found = await _collect_retained(self.hass, f"{self._prefix}/+/$name")
            states = await _collect_retained(self.hass, f"{self._prefix}/+/$state")
            state_of = {t.split("/")[1]: v for t, v in states.items()}
            configured = {e.unique_id for e in self._async_current_entries()}
            self._found = {}
            self._offline = set()
            for topic, name in found.items():
                ident = topic.split("/")[1]
                if f"{self._prefix}/{ident}" in configured:
                    continue
                self._found[ident] = name or ident
                if state_of.get(ident) in OFFLINE_STATES:
                    self._offline.add(ident)
            return await self.async_step_robot()

        return self.async_show_form(
            step_id="user",
            data_schema=vol.Schema(
                {vol.Required(CONF_PREFIX, default=DEFAULT_PREFIX): str}
            ),
        )

    async def async_step_robot(self, user_input: dict | None = None) -> ConfigFlowResult:
        if user_input is not None:
            self._identifier = user_input[CONF_IDENTIFIER].strip()
            self._robot_name = self._found.get(self._identifier)
            if not self._robot_name:
                names = await _collect_retained(
                    self.hass, f"{self._prefix}/{self._identifier}/$name"
                )
                self._robot_name = next(iter(names.values()), None)
            await self.async_set_unique_id(f"{self._prefix}/{self._identifier}")
            self._abort_if_unique_id_configured()
            return await self.async_step_connection()

        # online robots first; offline ones are usually leftovers of an old identifier
        options = [
            selector.SelectOptionDict(
                value=ident,
                label=f"{name} ({ident})" + (" – offline, may be an old leftover" if ident in self._offline else ""),
            )
            for ident, name in sorted(self._found.items(), key=lambda kv: kv[0] in self._offline)
        ]
        return self.async_show_form(
            step_id="robot",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_IDENTIFIER): selector.SelectSelector(
                        selector.SelectSelectorConfig(options=options, custom_value=True)
                    )
                }
            ),
            description_placeholders={
                "count": str(len(self._found)),
                "prefix": self._prefix,
            },
        )

    def _default_name(self) -> str:
        """The robot's custom name in Valetudo, else its MQTT identifier.

        Valetudo's built-in default name ("Valetudo <model> <id>") is skipped,
        since the identifier is what people usually choose themselves.
        """
        name = (self._robot_name or "").strip()
        if name and not name.startswith("Valetudo "):
            return name
        return self._identifier or "Robot"

    async def async_step_connection(self, user_input: dict | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            host = (user_input.get(CONF_HOST) or "").strip().removeprefix("http://").rstrip("/")
            if host:
                try:
                    await _fetch_robot_info(self.hass, host)
                except (aiohttp.ClientError, TimeoutError, ValueError):
                    errors[CONF_HOST] = "cannot_connect"
            if not errors:
                self._title = (user_input.get(CONF_NAME) or "").strip() or self._default_name()
                self._host = host or None
                self._segments = await _fetch_segments(
                    self.hass, self._prefix, self._identifier or ""
                )
                if not self._segments:
                    return self._create({})
                return await self.async_step_rooms()

        return self.async_show_form(
            step_id="connection",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_NAME, default=self._default_name()): str,
                    vol.Optional(CONF_HOST): str,
                }
            ),
            errors=errors,
            description_placeholders={"identifier": self._identifier or ""},
        )

    async def async_step_rooms(self, user_input: dict | None = None) -> ConfigFlowResult:
        if user_input is not None:
            links = {
                self._keys[k]: v for k, v in user_input.items() if k in self._keys and v
            }
            if self._host and user_input.get(CONF_RENAME_SEGMENTS):
                await _rename_segments(self.hass, self._host, self._segments, links)
            return self._create(links)

        suggested = match_segments_to_areas(self._segments, _area_names(self.hass))
        schema, self._keys = _rooms_schema(
            self._segments, suggested, can_rename=self._host is not None, rename=False
        )
        return self.async_show_form(
            step_id="rooms",
            data_schema=schema,
            description_placeholders={"matched": str(len(suggested)), "total": str(len(self._segments))},
        )

    def _create(self, links: dict[str, str]) -> ConfigFlowResult:
        return self.async_create_entry(
            title=self._title or self._default_name(),
            data={
                CONF_PREFIX: self._prefix,
                CONF_IDENTIFIER: self._identifier,
                CONF_HOST: self._host,
            },
            options={CONF_AREAS: links, CONF_KNOWN_SEGMENTS: sorted(self._segments)},
        )


class MqttVacuumHubOptionsFlow(OptionsFlow):
    """Change the robot's address or re-link rooms (e.g. after the map changed)."""

    def __init__(self) -> None:
        self._segments: dict[str, str] = {}
        self._keys: dict[str, str] = {}

    async def async_step_init(self, user_input: dict | None = None) -> ConfigFlowResult:
        robot = self.hass.data.get(DOMAIN, {}).get(self.config_entry.entry_id)
        self._segments = dict(robot.state.segments) if robot else {}
        if not self._segments:
            self._segments = await _fetch_segments(
                self.hass,
                self.config_entry.data[CONF_PREFIX],
                self.config_entry.data[CONF_IDENTIFIER],
            )
        if not self._segments:
            return self.async_abort(reason="no_rooms")
        return await self.async_step_rooms()

    async def async_step_rooms(self, user_input: dict | None = None) -> ConfigFlowResult:
        host = self.config_entry.data.get(CONF_HOST)
        if user_input is not None:
            links = {self._keys[k]: v for k, v in user_input.items() if k in self._keys and v}
            if host and user_input.get(CONF_RENAME_SEGMENTS):
                await _rename_segments(self.hass, host, self._segments, links)
            return self.async_create_entry(
                data={
                    **self.config_entry.options,
                    CONF_AREAS: links,
                    CONF_KNOWN_SEGMENTS: sorted(self._segments),
                }
            )

        current = suggested_links(self.hass, self._segments, dict(self.config_entry.options.get(CONF_AREAS, {})))
        schema, self._keys = _rooms_schema(
            self._segments, current, can_rename=bool(host), rename=False
        )
        return self.async_show_form(step_id="rooms", data_schema=schema)
