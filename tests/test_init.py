"""Integration tests: MQTT in, websocket out, commands and services back to MQTT."""

import json

import pytest
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_mqtt_message,
)

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import area_registry as ar

from custom_components.mqtt_vacuum_hub.const import DOMAIN

from .conftest import map_payload

pytestmark = pytest.mark.usefixtures("auto_enable_custom_integrations")

BASE = "valetudo/RobotOne"


@pytest.fixture
async def robot_entry(hass: HomeAssistant, mqtt_mock):
    kitchen = ar.async_get(hass).async_create("Kitchen", icon="mdi:stove")
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Example Robot",
        unique_id=BASE,
        data={"prefix": "valetudo", "identifier": "RobotOne", "host": None},
        options={"areas": {"16": kitchen.id}, "known_segments": ["16", "17"]},
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    for topic, payload in {
        "$name": "Example Robot",
        "$state": "ready",
        "$nodes": "BasicControlCapability,MapSegmentationCapability,StatusStateAttribute,MapData",
        "StatusStateAttribute/status": "docked",
        "BatteryStateAttribute/level": "87",
        "MapData/segments": json.dumps({"16": "Kitchen", "17": "Living room"}),
    }.items():
        async_fire_mqtt_message(hass, f"{BASE}/{topic}", payload)
    async_fire_mqtt_message(hass, f"{BASE}/MapData/map-data", map_payload())
    await hass.async_block_till_done()
    return entry, kitchen


async def test_websocket_subscribe_streams_state(hass, robot_entry, hass_ws_client):
    entry, kitchen = robot_entry
    ws = await hass_ws_client(hass)

    await ws.send_json({"id": 1, "type": f"{DOMAIN}/robots"})
    res = await ws.receive_json()
    assert res["success"]
    assert res["result"][0]["entry_id"] == entry.entry_id
    assert res["result"][0]["area_names"] == {"16": "Kitchen"}
    assert res["result"][0]["area_icons"] == {"16": "mdi:stove"}

    await ws.send_json({"id": 2, "type": f"{DOMAIN}/subscribe", "entry_id": entry.entry_id})
    assert (await ws.receive_json())["success"]
    first = (await ws.receive_json())["event"]
    assert first["state"]["status"] == "docked"
    assert first["state"]["battery"] == 87
    assert len(first["map"]["layers"]) == 4

    async_fire_mqtt_message(hass, f"{BASE}/StatusStateAttribute/status", "cleaning")
    await hass.async_block_till_done()
    update = (await ws.receive_json())["event"]
    assert update["state"]["status"] == "cleaning"
    assert "map" not in update


async def test_websocket_command_publishes(hass, robot_entry, hass_ws_client, mqtt_mock):
    entry, _ = robot_entry
    ws = await hass_ws_client(hass)
    await ws.send_json(
        {
            "id": 1,
            "type": f"{DOMAIN}/command",
            "entry_id": entry.entry_id,
            "command": "clean_segments",
            "params": {"segment_ids": ["17", "16"], "iterations": 2},
        }
    )
    assert (await ws.receive_json())["success"]
    mqtt_mock.async_publish.assert_called_with(
        f"{BASE}/MapSegmentationCapability/clean/set",
        json.dumps({"segment_ids": ["17", "16"], "iterations": 2, "customOrder": True}),
        1,
        False,
    )

    await ws.send_json(
        {"id": 2, "type": f"{DOMAIN}/command", "entry_id": entry.entry_id, "command": "nope"}
    )
    res = await ws.receive_json()
    assert not res["success"] and res["error"]["code"] == "invalid_command"


async def test_clean_area_service(hass, robot_entry, mqtt_mock):
    _, kitchen = robot_entry
    await hass.services.async_call(
        DOMAIN, "clean_area", {"area_id": kitchen.id, "fan_speed": "high"}, blocking=True
    )
    calls = [c.args[:2] for c in mqtt_mock.async_publish.call_args_list]
    assert (f"{BASE}/FanSpeedControlCapability/preset/set", "high") in calls
    assert calls[-1] == (
        f"{BASE}/MapSegmentationCapability/clean/set",
        json.dumps({"segment_ids": ["16"], "iterations": 1, "customOrder": True}),
    )

    bedroom = ar.async_get(hass).async_create("Bedroom")
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "clean_area", {"area_id": bedroom.id}, blocking=True)


async def test_unload(hass, robot_entry):
    entry, _ = robot_entry
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert hass.data[DOMAIN] == {}


async def test_room_changes_raise_repair_and_skip_missing_rooms(hass, robot_entry, mqtt_mock):
    from homeassistant.helpers import issue_registry as ir

    entry, kitchen = robot_entry
    issues = ir.async_get(hass)
    issue_id = f"rooms_changed_{entry.entry_id}"
    assert issues.async_get_issue(DOMAIN, issue_id) is None

    # The linked kitchen (16) was merged away and a new room 30 appeared.
    async_fire_mqtt_message(
        hass, f"{BASE}/MapData/segments", json.dumps({"17": "Living room", "30": "Room 30"})
    )
    await hass.async_block_till_done()
    issue = issues.async_get_issue(DOMAIN, issue_id)
    assert issue is not None
    assert issue.translation_placeholders == {"name": "Example Robot", "added": "1", "removed": "1"}

    # Cleaning the kitchen area no longer sends a room the robot doesn't have.
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "clean_area", {"area_id": kitchen.id}, blocking=True)

    # Back to the original rooms: the repair goes away.
    async_fire_mqtt_message(
        hass, f"{BASE}/MapData/segments", json.dumps({"16": "Kitchen", "17": "Living room"})
    )
    await hass.async_block_till_done()
    assert issues.async_get_issue(DOMAIN, issue_id) is None


async def test_rooms_can_be_fixed_in_the_repair(hass, robot_entry, mqtt_mock):
    from homeassistant.helpers import issue_registry as ir

    from custom_components.mqtt_vacuum_hub.repairs import async_create_fix_flow

    entry, kitchen = robot_entry
    issue_id = f"rooms_changed_{entry.entry_id}"
    async_fire_mqtt_message(hass, f"{BASE}/MapData/segments", json.dumps({"17": "Living room", "30": "Room 30"}))
    await hass.async_block_till_done()
    issue = ir.async_get(hass).async_get_issue(DOMAIN, issue_id)
    assert issue.is_fixable

    flow = await async_create_fix_flow(hass, issue_id, issue.data)
    flow.hass = hass
    flow.issue_id = issue_id
    flow.handler = DOMAIN
    flow.flow_id = "test"
    result = await flow.async_step_init()
    assert result["type"] == "form" and result["step_id"] == "rooms"
    room30 = next(k for k, seg in flow._keys.items() if seg == "30")
    result = await flow.async_step_rooms({room30: kitchen.id})
    assert result["type"] == "create_entry"
    await hass.async_block_till_done()

    assert entry.options["areas"] == {"30": kitchen.id}
    assert sorted(entry.options["known_segments"]) == ["17", "30"]
    assert ir.async_get(hass).async_get_issue(DOMAIN, issue_id) is None


async def test_area_icon_change_reaches_the_card(hass, robot_entry, hass_ws_client):
    from homeassistant.helpers import area_registry as ar

    entry, kitchen = robot_entry
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": f"{DOMAIN}/subscribe", "entry_id": entry.entry_id})
    assert (await client.receive_json())["success"]
    await client.receive_json()  # the first info, state and map
    ar.async_get(hass).async_update(kitchen.id, icon="mdi:silverware-fork-knife")
    await hass.async_block_till_done()
    msg = await client.receive_json()
    assert msg["event"]["info"]["area_icons"]["16"] == "mdi:silverware-fork-knife"


async def test_split_room_links_again_by_name(hass, robot_entry, mqtt_mock):
    """After a split the kitchen has a new ID but keeps its name: the fix form links it already."""
    from homeassistant.helpers import issue_registry as ir

    from custom_components.mqtt_vacuum_hub.repairs import async_create_fix_flow

    entry, kitchen = robot_entry
    issue_id = f"rooms_changed_{entry.entry_id}"
    async_fire_mqtt_message(
        hass, f"{BASE}/MapData/segments", json.dumps({"17": "Living room", "31": "Kitchen", "32": "Room 32"})
    )
    await hass.async_block_till_done()
    issue = ir.async_get(hass).async_get_issue(DOMAIN, issue_id)
    flow = await async_create_fix_flow(hass, issue_id, issue.data)
    flow.hass, flow.issue_id, flow.handler, flow.flow_id = hass, issue_id, DOMAIN, "test"
    result = await flow.async_step_init()
    prefilled = {
        flow._keys[str(k)]: (k.description or {}).get("suggested_value")
        for k in result["data_schema"].schema
        if str(k) in flow._keys
    }
    assert prefilled["31"] == kitchen.id
    assert prefilled["32"] is None
