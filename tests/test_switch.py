"""The Auto cleaning switch."""

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from custom_components.mqtt_vacuum_hub.const import DOMAIN, SCHEDULER

pytestmark = pytest.mark.usefixtures("auto_enable_custom_integrations")


async def test_auto_cleaning_switch_follows_the_schedule_both_ways(hass: HomeAssistant, mqtt_mock):
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Example Robot",
        unique_id="valetudo/RobotOne",
        data={"prefix": "valetudo", "identifier": "RobotOne", "host": None},
        options={"areas": {}, "known_segments": []},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    state = hass.states.get("switch.auto_cleaning")
    assert state is not None and state.state == "on"
    # in the entity registry, so it can get a label, an area or a new name
    assert er.async_get(hass).async_get("switch.auto_cleaning").unique_id == f"{DOMAIN}_auto_cleaning"

    await hass.services.async_call("switch", "turn_off", {"entity_id": "switch.auto_cleaning"}, blocking=True)
    scheduler = hass.data[SCHEDULER]
    assert scheduler.data["auto"] is False
    assert hass.states.get("switch.auto_cleaning").attributes["icon"] == "mdi:calendar-remove"

    # turned back on from the schedule card, with a holiday date set while off
    await scheduler.async_set_auto(False, "2027-01-03")
    await hass.async_block_till_done()
    assert hass.states.get("switch.auto_cleaning").attributes["turns_back_on"] == "2027-01-03"
    await scheduler.async_set_auto(True)
    await hass.async_block_till_done()
    assert hass.states.get("switch.auto_cleaning").state == "on"
