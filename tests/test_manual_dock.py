"""Going back to the dock after driving by hand."""

from unittest.mock import AsyncMock, patch

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_mqtt_message

from homeassistant.core import HomeAssistant

from custom_components.mqtt_vacuum_hub import robot as robot_module
from custom_components.mqtt_vacuum_hub.const import DOMAIN

pytestmark = pytest.mark.usefixtures("auto_enable_custom_integrations")

BASE = "valetudo/RobotOne"
HOME_TOPIC = f"{BASE}/BasicControlCapability/operation/set"


@pytest.fixture
async def robot(hass: HomeAssistant, mqtt_mock):
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Example Robot",
        unique_id=BASE,
        data={"prefix": "valetudo", "identifier": "RobotOne", "host": "192.0.2.10"},
        options={"areas": {}, "known_segments": []},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    async_fire_mqtt_message(hass, f"{BASE}/StatusStateAttribute/status", "manual_control")
    await hass.async_block_till_done()
    with patch.object(robot_module, "DOCK_POLL", 0.01), patch.object(robot_module, "DOCK_SETTLE", 0):
        yield hass.data[DOMAIN][entry.entry_id]


def status(hass, value):
    async_fire_mqtt_message(hass, f"{BASE}/StatusStateAttribute/status", value)


async def test_dock_waits_for_manual_control_to_end_and_retries(hass, robot, mqtt_mock):
    homes = []

    async def manual(action, *args):
        assert action == "disable"
        status(hass, "idle")  # the robot leaves manual control

    async def publish(topic, payload, *args, **kwargs):
        if topic == HOME_TOPIC:
            homes.append(payload)
            if len(homes) == 2:  # the first one was ignored, like on the real robot
                status(hass, "returning")

    mqtt_mock.async_publish.side_effect = publish
    robot.async_manual = AsyncMock(side_effect=manual)
    await robot.async_manual_dock()
    robot.async_manual.assert_awaited_once_with("disable")
    assert homes == ["HOME", "HOME"]


async def test_dock_gives_up_with_a_clear_error(hass, robot, mqtt_mock):
    status(hass, "idle")
    await hass.async_block_till_done()
    with pytest.raises(robot_module.CommandError, match="didn't start heading home"):
        await robot.async_manual_dock()
    sent = [c.args[1] for c in mqtt_mock.async_publish.call_args_list if c.args[0] == HOME_TOPIC]
    assert sent == ["HOME"] * 3


async def test_rooms_cleaned_today_reach_the_card(hass, robot, mqtt_mock):
    from .conftest import KITCHEN_LANES, map_payload

    clock = {"t": 1000.0}
    with patch.object(robot_module.time, "monotonic", lambda: clock["t"]):
        async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", map_payload())  # robot in the Kitchen
        async_fire_mqtt_message(hass, f"{BASE}/OperationModeControlCapability/preset", "vacuum_and_mop")
        status(hass, "cleaning")
        await hass.async_block_till_done()
        clock["t"] += 60
        # it has driven lanes all over the Kitchen
        async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", map_payload(KITCHEN_LANES))
        await hass.async_block_till_done()
    summary = robot.summary()
    assert summary["cleaned_today"] == {"16": "mop"}
    assert summary["cleaned_date"]
