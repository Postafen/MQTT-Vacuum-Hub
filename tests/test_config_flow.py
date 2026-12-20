"""Config flow tests."""

from unittest.mock import patch

import pytest

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import area_registry as ar

from custom_components.mqtt_vacuum_hub.const import DOMAIN

pytestmark = pytest.mark.usefixtures("auto_enable_custom_integrations", "mqtt_mock")

FLOW = "custom_components.mqtt_vacuum_hub.config_flow"


async def test_manual_flow_links_rooms(hass: HomeAssistant):
    kitchen = ar.async_get(hass).async_create("Kitchen")
    ar.async_get(hass).async_create("Office")

    async def fake_collect(_hass, topic):
        if topic.endswith("/+/$name"):
            return {"valetudo/RobotOne/$name": "Example Robot"}
        return {}

    with (
        patch(f"{FLOW}._collect_retained", side_effect=fake_collect),
        patch(f"{FLOW}._fetch_segments", return_value={"16": "Kitchen", "17": "Room 17"}),
    ):
        result = await hass.config_entries.flow.async_init(
            DOMAIN, context={"source": config_entries.SOURCE_USER}
        )
        assert result["step_id"] == "user"
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"prefix": "valetudo"})
        assert result["step_id"] == "robot"
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"identifier": "RobotOne"})
        assert result["step_id"] == "connection"
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
        assert result["step_id"] == "rooms"
        # Kitchen was matched by name and is suggested
        keys = {str(k): k for k in result["data_schema"].schema}
        assert keys["Kitchen (16)"].description == {"suggested_value": kitchen.id}
        result = await hass.config_entries.flow.async_configure(
            result["flow_id"], {"Kitchen (16)": kitchen.id}
        )

    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["data"] == {"prefix": "valetudo", "identifier": "RobotOne", "host": None}
    assert result["options"] == {"areas": {"16": kitchen.id}, "known_segments": ["16", "17"]}
    assert result["title"] == "Example Robot"
    assert result["result"].unique_id == "valetudo/RobotOne"


async def test_bad_host_shows_error(hass: HomeAssistant):
    with (
        patch(f"{FLOW}._collect_retained", return_value={}),
        patch(f"{FLOW}._fetch_robot_info", side_effect=TimeoutError),
    ):
        result = await hass.config_entries.flow.async_init(
            DOMAIN, context={"source": config_entries.SOURCE_USER}
        )
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"prefix": "valetudo"})
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"identifier": "X"})
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"host": "10.0.0.9"})
    assert result["step_id"] == "connection"
    assert result["errors"] == {"host": "cannot_connect"}


async def test_valetudo_name_wins_over_model(hass: HomeAssistant):
    """The name set in Valetudo is used, not the model from the web API."""

    async def fake_collect(_hass, topic):
        return {"valetudo/RobotOne/$name": "Upstairs robot"} if "$name" in topic else {}

    with (
        patch(f"{FLOW}._collect_retained", side_effect=fake_collect),
        patch(f"{FLOW}._fetch_robot_info", return_value={"manufacturer": "Acme", "modelName": "X1"}),
        patch(f"{FLOW}._fetch_segments", return_value={}),
    ):
        result = await hass.config_entries.flow.async_init(
            DOMAIN, context={"source": config_entries.SOURCE_USER}
        )
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"prefix": "valetudo"})
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"identifier": "RobotOne"})
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"host": "10.0.0.9"})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "Upstairs robot"
    assert result["data"]["host"] == "10.0.0.9"


async def test_identifier_used_when_valetudo_has_default_name(hass: HomeAssistant):
    async def fake_collect(_hass, topic):
        return {"valetudo/RobotOne/$name": "Valetudo X1 cool-red-cat"} if "$name" in topic else {}

    with (
        patch(f"{FLOW}._collect_retained", side_effect=fake_collect),
        patch(f"{FLOW}._fetch_robot_info", return_value={"manufacturer": "Acme", "modelName": "X1"}),
        patch(f"{FLOW}._fetch_segments", return_value={}),
    ):
        result = await hass.config_entries.flow.async_init(
            DOMAIN, context={"source": config_entries.SOURCE_USER}
        )
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"prefix": "valetudo"})
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"identifier": "RobotOne"})
        keys = {str(k): k for k in result["data_schema"].schema}
        assert keys["name"].default() == "RobotOne"
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"host": "10.0.0.9"})
    assert result["title"] == "RobotOne"


async def test_typed_name_is_used(hass: HomeAssistant):
    with (
        patch(f"{FLOW}._collect_retained", return_value={}),
        patch(f"{FLOW}._fetch_segments", return_value={}),
    ):
        result = await hass.config_entries.flow.async_init(
            DOMAIN, context={"source": config_entries.SOURCE_USER}
        )
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"prefix": "valetudo"})
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"identifier": "RobotOne"})
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {"name": "Downstairs"})
    assert result["title"] == "Downstairs"


async def test_discovery_skips_offline_leftovers(hass: HomeAssistant):
    from homeassistant.helpers.service_info.mqtt import MqttServiceInfo

    info = MqttServiceInfo(
        topic="valetudo/OldName/$homie", payload="4.0.0", qos=0, retain=True, subscribed_topic="valetudo/+/$homie", timestamp=0
    )
    with patch(f"{FLOW}._collect_retained", return_value={"valetudo/OldName/$state": "lost"}):
        result = await hass.config_entries.flow.async_init(
            DOMAIN, context={"source": config_entries.SOURCE_MQTT}, data=info
        )
    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "offline"
