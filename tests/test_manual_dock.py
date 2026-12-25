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



async def test_washing_mops_at_the_dock_is_not_cleaning_the_room(hass, robot, mqtt_mock):
    """The status says cleaning while it washes its mops at the dock, and the map still shows the last run's path."""
    from .conftest import KITCHEN_LANES, map_payload

    dock = (100, 100)  # the dock is in the Kitchen on the test map
    clock = {"t": 1000.0}

    async def at(seconds, path, pos):
        clock["t"] += seconds
        async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", map_payload(path, pos))
        await hass.async_block_till_done()

    with patch.object(robot_module.time, "monotonic", lambda: clock["t"]):
        status(hass, "docked")
        async_fire_mqtt_message(hass, f"{BASE}/OperationModeControlCapability/preset", "vacuum_and_mop")
        await at(0, KITCHEN_LANES, dock)  # yesterday's run, still on the map
        robot.cleaned.rooms = {}
        status(hass, "cleaning")  # washing the mops first
        await hass.async_block_till_done()
        for _ in range(12):
            await at(10, KITCHEN_LANES, dock)
        assert robot.summary()["cleaned_today"] == {}
        # then the new run's path starts from nothing and it cleans the Kitchen
        await at(10, [], dock)
        await at(10, KITCHEN_LANES[:8], (165, 95))
        assert robot.summary()["cleaned_today"] == {}  # a quarter of the room isn't cleaned yet
        await at(10, KITCHEN_LANES, (60, 195))
    assert robot.summary()["cleaned_today"] == {"16": "mop"}


def test_time_rule_skips_the_dock():
    from custom_components.mqtt_vacuum_hub.cleaned import CleanedToday

    c = CleanedToday()
    for t in range(0, 200, 10):
        c.update(today="2026-12-21", now=t, cleaning=True, room="16", mopping=True, at_dock=True)
    assert c.rooms_on("2026-12-21") == {}


async def test_lanes_in_a_second_path_count(hass, robot, mqtt_mock):
    """Dreame and Mova robots start a new path for the lanes after the edge lap."""
    import json
    import zlib

    from .conftest import KITCHEN_LANES, make_map, map_payload

    clock = {"t": 1000.0}
    with patch.object(robot_module.time, "monotonic", lambda: clock["t"]):
        async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", map_payload())
        async_fire_mqtt_message(hass, f"{BASE}/OperationModeControlCapability/preset", "vacuum")
        status(hass, "cleaning")
        await hass.async_block_till_done()
        clock["t"] += 60
        m = make_map()
        first = next(e for e in m["entities"] if e["type"] == "path")
        half = (len(KITCHEN_LANES) // 4) * 2
        first["points"] = KITCHEN_LANES[:2]  # the first stretch is only where it set off
        m["entities"].append({"type": "path", "points": KITCHEN_LANES[2:half], "metaData": {}})
        m["entities"].append({"type": "path", "points": KITCHEN_LANES[half:], "metaData": {}})
        async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", zlib.compress(json.dumps(m).encode()))
        await hass.async_block_till_done()
    assert robot._path() == KITCHEN_LANES
    assert robot.summary()["cleaned_today"] == {"16": "vacuum"}


async def test_path_robot_never_counts_time_in_a_room(hass, robot, mqtt_mock):
    """A robot that sends its path is judged by coverage only, also after a restart and before its
    first path of a run arrives: driving through or waiting in a room doesn't make it cleaned."""
    import json
    import zlib

    from .conftest import make_map

    robot.cleaned.uses_path = True  # remembered from earlier runs
    m = make_map()
    m["entities"] = [e for e in m["entities"] if e["type"] != "path"]
    clock = {"t": 1000.0}
    with patch.object(robot_module.time, "monotonic", lambda: clock["t"]):
        async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", zlib.compress(json.dumps(m).encode()))
        status(hass, "cleaning")
        await hass.async_block_till_done()
        for _ in range(6):
            clock["t"] += 30
            async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", zlib.compress(json.dumps(m).encode()))
            await hass.async_block_till_done()
    assert robot.summary()["cleaned_today"] == {}
