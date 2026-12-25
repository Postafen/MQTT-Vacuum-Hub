"""Fixing "Rooms changed" right in the repair notice: the same room form as Configure."""

from __future__ import annotations

from typing import Any

from homeassistant.components.repairs import RepairsFlow
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResult
from homeassistant.helpers import issue_registry as ir

from .config_flow import _fetch_segments, _rename_segments, _rooms_schema, suggested_links
from .const import CONF_AREAS, CONF_HOST, CONF_IDENTIFIER, CONF_KNOWN_SEGMENTS, CONF_PREFIX, CONF_RENAME_SEGMENTS, DOMAIN


class RoomsChangedFlow(RepairsFlow):
    """Link the robot's rooms to areas again after rooms were added, split or merged."""

    def __init__(self, entry_id: str) -> None:
        self._entry_id = entry_id
        self._segments: dict[str, str] = {}
        self._keys: dict[str, str] = {}

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> FlowResult:
        entry = self.hass.config_entries.async_get_entry(self._entry_id)
        if entry is None:
            return self.async_abort(reason="robot_gone")
        robot = self.hass.data.get(DOMAIN, {}).get(self._entry_id)
        self._segments = dict(robot.state.segments) if robot else {}
        if not self._segments:
            self._segments = await _fetch_segments(self.hass, entry.data[CONF_PREFIX], entry.data[CONF_IDENTIFIER])
        if not self._segments:
            return self.async_abort(reason="no_rooms")
        return await self.async_step_rooms()

    async def async_step_rooms(self, user_input: dict[str, Any] | None = None) -> FlowResult:
        entry = self.hass.config_entries.async_get_entry(self._entry_id)
        if entry is None:
            return self.async_abort(reason="robot_gone")
        host = entry.data.get(CONF_HOST)
        if user_input is not None:
            links = {self._keys[k]: v for k, v in user_input.items() if k in self._keys and v}
            if host and user_input.get(CONF_RENAME_SEGMENTS):
                await _rename_segments(self.hass, host, self._segments, links)
            self.hass.config_entries.async_update_entry(
                entry,
                options={**entry.options, CONF_AREAS: links, CONF_KNOWN_SEGMENTS: sorted(self._segments)},
            )
            # every room on the map is known now; if the map changes again, a new notice comes
            ir.async_delete_issue(self.hass, DOMAIN, self.issue_id)
            return self.async_create_entry(data={})
        # links that still point at rooms on the map, and new rooms matched to areas by name
        current = suggested_links(self.hass, self._segments, dict(entry.options.get(CONF_AREAS, {})))
        schema, self._keys = _rooms_schema(self._segments, current, can_rename=bool(host), rename=False)
        return self.async_show_form(step_id="rooms", data_schema=schema, description_placeholders={"name": entry.title})


async def async_create_fix_flow(hass: HomeAssistant, issue_id: str, data: dict[str, Any] | None) -> RepairsFlow:
    return RoomsChangedFlow((data or {})["entry_id"])
