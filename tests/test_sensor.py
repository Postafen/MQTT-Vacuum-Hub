"""The Last cleaning sensor shows the cleaning history."""
import pytest

from homeassistant.core import HomeAssistant

from .test_scheduler import BASE, THURSDAY, setup, status  # noqa: F401

pytestmark = pytest.mark.usefixtures("auto_enable_custom_integrations")


async def test_hand_cleaning_shows_in_sensor(hass: HomeAssistant, setup, mqtt_mock):  # noqa: F811
    sched, entry, _ = setup
    await hass.async_block_till_done()
    assert hass.states.get("sensor.last_cleaning").state == "unknown"
    robot = hass.data["mqtt_vacuum_hub"][entry.entry_id]
    await robot.async_command("clean_segments", {"segment_ids": ["16"]})
    status(hass, "cleaning")
    await hass.async_block_till_done()
    status(hass, "docked")
    await hass.async_block_till_done()
    st = hass.states.get("sensor.last_cleaning")
    assert st.state.startswith(THURSDAY)
    assert st.attributes["plan"] == "By hand"
    assert st.attributes["robot"] == "Example Robot"
    assert st.attributes["rooms"] == "Kitchen"
    assert len(st.attributes["history"]) == 1
