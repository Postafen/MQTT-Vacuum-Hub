"""A dock error counts as that tank's state."""
from custom_components.mqtt_vacuum_hub.valetudo import RobotState, dock_error_parts


def _state(error: str, tank: str = "ok") -> RobotState:
    s = RobotState()
    s.handle_message("StatusStateAttribute/status", b"error")
    s.handle_message("StatusStateAttribute/error_description", error.encode())
    s.handle_message("DockComponentStateAttribute/water_tank_clean", tank.encode())
    return s


def test_clean_water_error_overrides_ok_tank():
    assert _state("Mop Dock Clean Water Tank empty").summary()["dock_components"]["water_tank_clean"] == "empty"


def test_error_without_tank_state_still_shows():
    s = RobotState()
    s.handle_message("StatusStateAttribute/error_description", b"Mop Dock Clean Water Tank empty")
    assert s.summary()["dock_components"] == {"water_tank_clean": "empty"}


def test_no_error_keeps_tank_state():
    assert _state("No error").summary()["dock_components"] == {"water_tank_clean": "ok"}


def test_messages():
    assert dock_error_parts("Mop Dock Clean Water Tank not installed") == {"water_tank_clean": "missing"}
    assert dock_error_parts("Mop Dock Wastewater Tank not installed or full") == {"water_tank_dirty": "full"}
    assert dock_error_parts("Auto-Empty Dock dust bag full or dust duct clogged") == {"dustbag": "full"}
    assert dock_error_parts("Auto-Empty Dock cover open or missing dust bag") == {"dustbag": "missing"}
    assert dock_error_parts("Wheel stuck") == {}
