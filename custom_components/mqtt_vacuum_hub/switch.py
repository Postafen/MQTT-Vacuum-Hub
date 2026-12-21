"""The Auto cleaning switch: the schedule's on/off, for dashboards, automations and voice.

It belongs to the schedule, not to one robot, so it is created once for the
whole integration and stays in step with the toggle in the schedule card.
"""

from __future__ import annotations

from typing import Any

from homeassistant.components.switch import SwitchEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.typing import ConfigType, DiscoveryInfoType

from .const import DOMAIN, SCHEDULER


async def async_setup_platform(
    hass: HomeAssistant,
    config: ConfigType,
    async_add_entities: AddEntitiesCallback,
    discovery_info: DiscoveryInfoType | None = None,
) -> None:
    if discovery_info is None or SCHEDULER not in hass.data:
        return
    async_add_entities([AutoCleaningSwitch(hass.data[SCHEDULER])])


class AutoCleaningSwitch(SwitchEntity):
    """On: cleaning plans run as scheduled. Off: nothing starts on its own."""

    _attr_should_poll = False
    _attr_name = "Auto cleaning"
    _attr_unique_id = f"{DOMAIN}_auto_cleaning"

    def __init__(self, scheduler: Any) -> None:
        self._scheduler = scheduler

    @property
    def is_on(self) -> bool:
        return bool(self._scheduler.data.get("auto", True))

    @property
    def icon(self) -> str:
        return "mdi:calendar-clock" if self.is_on else "mdi:calendar-remove"

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        # the "turn back on" date from the schedule card, when auto cleaning is off for a holiday
        return {"turns_back_on": self._scheduler.data.get("auto_resume")}

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self._scheduler.add_listener(self._changed))

    @callback
    def _changed(self) -> None:
        self.async_write_ha_state()

    async def async_turn_on(self, **kwargs: Any) -> None:
        await self._scheduler.async_set_auto(True)

    async def async_turn_off(self, **kwargs: Any) -> None:
        await self._scheduler.async_set_auto(False)
