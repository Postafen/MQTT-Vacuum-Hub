"""Shared fixtures."""

import json
import zlib

import pytest
from unittest.mock import patch

pytest_plugins = "pytest_homeassistant_custom_component"


@pytest.fixture
def auto_enable_custom_integrations(hass, enable_custom_integrations):
    """Use in tests that need hass.

    The real frontend needs the hass_frontend package, which the test
    environment doesn't have, so pretend it is loaded and skip our JS
    registration.
    """
    hass.config.components.add("frontend")
    with patch("custom_components.mqtt_vacuum_hub._async_register_frontend"):
        yield


def make_map() -> dict:
    """A tiny two-room Valetudo map (pixelSize 5 cm)."""

    def runs(x0, x1, y0, y1):
        out = []
        for y in range(y0, y1 + 1):
            out += [x0, y, x1 - x0 + 1]
        return out

    return {
        "__class": "ValetudoMap",
        "size": {"x": 500, "y": 500},
        "pixelSize": 5,
        "layers": [
            {"type": "floor", "compressedPixels": runs(10, 60, 10, 40), "metaData": {}, "dimensions": {}},
            {
                "type": "segment",
                "compressedPixels": runs(11, 34, 11, 39),
                "metaData": {"segmentId": "16", "name": "Kitchen", "active": False, "area": 1000},
                "dimensions": {"x": {"mid": 22}, "y": {"mid": 25}},
            },
            {
                "type": "segment",
                "compressedPixels": runs(36, 59, 11, 39),
                "metaData": {"segmentId": "17", "name": "Living room", "active": False, "area": 1000},
                "dimensions": {"x": {"mid": 47}, "y": {"mid": 25}},
            },
            {"type": "wall", "compressedPixels": runs(10, 60, 10, 10) + runs(35, 35, 11, 39), "metaData": {}, "dimensions": {}},
        ],
        "entities": [
            {"type": "robot_position", "points": [150, 150], "metaData": {"angle": 90}},
            {"type": "charger_location", "points": [100, 100], "metaData": {}},
            {"type": "path", "points": [100, 100, 150, 150], "metaData": {}},
        ],
        "metaData": {"version": 2},
    }


# back-and-forth lanes across the Kitchen (cm), like a robot cleaning it
KITCHEN_LANES = [v for i in range(6) for v in ((60, 70 + 25 * i, 165, 70 + 25 * i) if i % 2 == 0 else (165, 70 + 25 * i, 60, 70 + 25 * i))]


def map_payload(path: list[float] | None = None, robot: tuple[float, float] | None = None) -> bytes:
    m = make_map()
    if path is not None:
        next(e for e in m["entities"] if e["type"] == "path")["points"] = path
    if robot is not None:
        next(e for e in m["entities"] if e["type"] == "robot_position")["points"] = list(robot)
    return zlib.compress(json.dumps(m).encode())
