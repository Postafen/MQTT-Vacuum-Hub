"""Working out how much of each room the path covered."""

import time

from custom_components.mqtt_vacuum_hub.coverage import Coverage
from custom_components.mqtt_vacuum_hub.valetudo import RobotState

from .conftest import map_payload


def kitchen_lanes(lanes):
    """Back-and-forth lanes across the Kitchen (55 to 170 cm wide, 55 to 195 cm deep), 25 cm apart."""
    pts, y = [], 70
    for i in range(lanes):
        xs = (60, 165) if i % 2 == 0 else (165, 60)
        pts += [xs[0], y, xs[1], y]
        y += 25
    return pts


def layers():
    s = RobotState()
    s.handle_message("MapData/map-data", map_payload())
    return s.map["layers"]


def test_lanes_cover_the_room_they_clean():
    c = Coverage()
    c.update(kitchen_lanes(6), 5)
    cov = c.rooms(layers())
    assert cov["16"] > 0.8  # Kitchen
    assert cov["17"] < 0.05  # Living room: only the edge of the cleaning width, through the wall


def test_driving_through_is_not_cleaning():
    c = Coverage()
    c.update([60, 120, 290, 120], 5)  # one straight line across both rooms
    cov = c.rooms(layers())
    assert 0 < cov["16"] < 0.3 and 0 < cov["17"] < 0.3


def test_grows_with_the_path_and_resets_on_a_new_run():
    c = Coverage()
    path = kitchen_lanes(6)
    c.update(path[:8], 5)
    first = c.rooms(layers())["16"]
    c.update(path, 5)  # same run, longer path: only the new part is traced
    assert c.rooms(layers())["16"] > first
    c.start_run(path)  # a new run starts; the map still shows the last run's path
    c.update(path, 5)
    assert c.rooms(layers()) == {}
    c.update([60, 70, 165, 70], 5)  # the new run's path replaces it
    assert c.rooms(layers())["16"] < first + 0.01


def test_thinned_out_path_is_still_traced_fully():
    """Valetudo thins out older parts of the path as it grows, which shifts the points' indexes."""
    lanes = []
    for i in range(6):  # the Kitchen lanes with a point every 5 cm
        xs = range(60, 166, 5) if i % 2 == 0 else range(165, 59, -5)
        lanes += [v for x in xs for v in (x, 70 + 25 * i)]
    half = len(lanes) // 2 // 2 * 2
    thinned = lanes[:half]
    thinned = [v for k in range(0, len(thinned), 4) for v in thinned[k : k + 2]]  # every other old point
    c = Coverage()
    c.update(lanes[:half], 5)
    c.update(thinned + lanes[half:], 5)  # older half thinned, new half added
    full = Coverage()
    full.update(lanes, 5)
    assert c.rooms(layers())["16"] >= full.rooms(layers())["16"] - 0.01


def test_jumps_are_not_filled_in():
    c = Coverage()
    c.update([60, 70, 290, 190], 5)  # relocalised from the Kitchen to the far side of the Living room
    cov = c.rooms(layers())
    assert cov["16"] < 0.05 and cov["17"] < 0.05


def test_fast_enough_for_a_big_home():
    # 150 m² in 5 cm pixels and a 300 m path: must stay quick, it runs on every map update
    big = [{"type": "segment", "segmentId": str(i), "pixels": [x for y in range(300) for x in (i * 200, y, 200)]} for i in range(10)]
    path = []
    for lane in range(100):  # points every 10 cm, as Valetudo sends them
        path += [v for x in range(0, 3000, 10) for v in (x, lane * 15)]
    c = Coverage()
    t = time.perf_counter()
    c.update(path, 5)
    c.rooms(big)
    assert time.perf_counter() - t < 3
