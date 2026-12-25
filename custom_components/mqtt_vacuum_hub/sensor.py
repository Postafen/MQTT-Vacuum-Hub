"""The Last cleaning sensor: the cleaning history, for dashboards, automations and the history view.

Its state is when the last cleaning finished (planned or started by hand). The details of that
cleaning and the most recent ones are in its attributes. Like the Auto cleaning switch it belongs
to the schedule, not to one robot, so it is created once for the whole integration.
"""

from __future__ import annotations

from datetime import datetime, time
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.typing import ConfigType, DiscoveryInfoType
from homeassistant.util import dt as dt_util

from .const import DOMAIN, SCHEDULER

HISTORY_SHOWN = 20


async def async_setup_platform(
    hass: HomeAssistant,
    config: ConfigType,
    async_add_entities: AddEntitiesCallback,
    discovery_info: DiscoveryInfoType | None = None,
) -> None:
    if discovery_info is None or SCHEDULER not in hass.data:
        return
    async_add_entities([LastCleaningSensor(hass.data[SCHEDULER])])


def _when(entry: dict[str, Any]) -> datetime | None:
    """When a cleaning finished. Older records only have the day: the start of it, then."""
    if entry.get("ended"):
        parsed = dt_util.parse_datetime(entry["ended"])
        if parsed:
            return dt_util.as_local(parsed)
    day = dt_util.parse_date(entry.get("date") or "")
    if day:
        return datetime.combine(day, time(), tzinfo=dt_util.get_default_time_zone())
    return None


class LastCleaningSensor(SensorEntity):
    """When the last cleaning finished, with the recent cleanings in its attributes."""

    _attr_should_poll = False
    _attr_name = "Last cleaning"
    _attr_unique_id = f"{DOMAIN}_last_cleaning"
    _attr_device_class = SensorDeviceClass.TIMESTAMP
    _attr_icon = "mdi:history"

    def __init__(self, scheduler: Any) -> None:
        self._scheduler = scheduler
        self._log: list[dict[str, Any]] = []

    @property
    def native_value(self) -> datetime | None:
        return _when(self._log[0]) if self._log else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        last = self._log[0] if self._log else {}
        return {
            "plan": last.get("plan"),
            "robot": last.get("robot"),
            "result": last.get("result"),
            "rooms": last.get("detail"),
            "area_m2": last.get("area_m2"),
            "minutes": last.get("minutes"),
            "history": self._log,
        }

    async def async_added_to_hass(self) -> None:
        self._log = self._scheduler.cleaning_log(HISTORY_SHOWN)
        self.async_on_remove(self._scheduler.add_listener(self._changed))

    @callback
    def _changed(self) -> None:
        log = self._scheduler.cleaning_log(HISTORY_SHOWN)
        if log != self._log:  # the schedule changes often; only write when the history did
            self._log = log
            self.async_write_ha_state()
