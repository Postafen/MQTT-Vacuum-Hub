"""Tests for the pure scheduling rules."""

from datetime import date

from custom_components.mqtt_vacuum_hub.schedule import (
    plan_parts,
    DEFAULT_MESSAGES,
    rooms_text,
    task_text,
    new_plan,
    MISSED,
    OFF,
    PLANNED,
    SKIPPED,
    calendar,
    effective_rooms,
    format_message,
    future_due_days,
    is_due,
    next_run_text,
    normalize_plan,
)

MON = date(2026, 12, 14)  # a Monday


def plan(**kw):
    """A plan for one robot, as the scheduler runs it: with plain room ids."""
    p = normalize_plan({"robot": "r1", **kw})
    p["id"] = kw.get("id", p["id"])
    return plan_parts(p)[0]


def test_every_n_days_from_start():
    p = plan(repeat={"type": "interval", "every": 3, "start": "2026-12-14", "from_last_run": False})
    due = [d for d in range(14, 28) if is_due(p, date(2026, 12, d), None, None)]
    assert due == [14, 17, 20, 23, 26]


def test_every_n_days_counts_from_last_run():
    p = plan(repeat={"type": "interval", "every": 3, "start": "2026-12-14", "from_last_run": True})
    # ran a day late on the 18th: the next run is the 21st, not the 20th
    last = date(2026, 12, 18)
    assert not is_due(p, date(2026, 12, 20), last, None)
    assert is_due(p, date(2026, 12, 21), last, None)
    assert future_due_days(p, date(2026, 12, 19), date(2026, 12, 31), last, None) == [
        date(2026, 12, 21),
        date(2026, 12, 24),
        date(2026, 12, 27),
        date(2026, 12, 30),
    ]


def test_weekdays_and_moved_day():
    p = plan(repeat={"type": "weekly", "days": [0, 3]})  # Monday and Thursday
    assert [d for d in range(14, 21) if is_due(p, date(2026, 12, d), None, None)] == [14, 17]
    # moved to Tuesday after nobody left the house on Monday
    assert is_due(p, date(2026, 12, 15), None, date(2026, 12, 15))


def test_vacuum_only_skipped_when_mopped_same_day():
    whole_mop = plan(id="mop", mode={"operation_mode": "vacuum_and_mop"})
    kitchen_mop = plan(id="kmop", rooms=["16"], mode={"operation_mode": "mop"})
    kitchen_both = plan(id="kboth", rooms=["16"], mode={"operation_mode": "vacuum_then_mop"})
    quick = plan(id="quick", mode={"operation_mode": "vacuum"}, skip_if_mopped=True)
    rooms = ["16", "17", "18"]

    assert effective_rooms(quick, [quick, whole_mop], rooms) is None
    # mopping only doesn't vacuum, so the quick vacuum still runs
    assert effective_rooms(quick, [quick, kitchen_mop], rooms) == []
    # kitchen gets vacuumed and mopped elsewhere: quick vacuum does the rest
    assert effective_rooms(quick, [quick, kitchen_both], rooms) == ["17", "18"]
    # the switch is off: nothing changes
    no_switch = plan(id="q2", mode={"operation_mode": "vacuum"})
    assert effective_rooms(no_switch, [no_switch, whole_mop], rooms) == []


def test_calendar_marks_past_today_and_future():
    whole = plan(
        id="whole",
        repeat={"type": "interval", "every": 3, "start": "2026-12-14", "from_last_run": False},
        mode={"operation_mode": "vacuum_and_mop"},
    )
    quick = plan(
        id="quick",
        repeat={"type": "weekly", "days": [1, 5]},  # Tue, Sat
        mode={"operation_mode": "vacuum"},
        skip_if_mopped=True,
    )
    today = date(2026, 12, 20)  # Sunday
    days = calendar(
        [whole, quick],
        today=today,
        weeks=3,
        last_done={},
        moved={},
        history=[{"plan": "whole", "date": "2026-12-17", "result": MISSED}],
        today_runs={"whole": {"state": "waiting"}},
        rooms_by_robot={"r1": ["16", "17"]},
        auto=True,
    )
    assert days[0]["date"] == "2026-12-14" and len(days) == 21  # starts on Monday
    by = {d["date"]: {i["plan"]: i["status"] for i in d["items"]} for d in days}
    sat = next(d for d in days if d["date"] == "2026-12-26")["items"]
    assert "already cleans" in next(i for i in sat if i["plan"] == "quick")["detail"]
    assert by["2026-12-17"] == {"whole": MISSED}
    assert by["2026-12-20"] == {"whole": "waiting"}
    assert by["2026-12-22"] == {"quick": PLANNED}  # Tuesday
    assert by["2026-12-26"] == {"whole": PLANNED, "quick": SKIPPED}  # Saturday, mopped that day
    assert by["2026-12-23"] == {"whole": PLANNED}


def test_calendar_off_and_skip_next():
    p = plan(id="p", repeat={"type": "weekly", "days": [0, 1, 2, 3, 4, 5, 6]}, skip_next=True)
    days = calendar(
        [p], today=MON, weeks=1, last_done={}, moved={}, history=[], today_runs={}, rooms_by_robot={}, auto=True
    )
    assert days[0]["items"] == [{"plan": "p", "status": SKIPPED, "detail": "Skipped by you", "by_you": True}]
    assert days[1]["items"] == [{"plan": "p", "status": PLANNED}]
    assert next_run_text(p, MON, None, None) == "2026-12-15"
    off = calendar(
        [p], today=MON, weeks=1, last_done={}, moved={}, history=[], today_runs={}, rooms_by_robot={}, auto=False
    )
    assert off[2]["items"] == [{"plan": "p", "status": OFF}]


def test_normalize_plan_clamps_and_fills():
    p = normalize_plan({"robot": "r", "repeat": {"every": 0, "type": "x"}, "presence": {"on_return": "dance"}})
    assert p["repeat"] == {"type": "interval", "every": 1, "start": None, "from_last_run": True, "days": []}
    assert p["presence"]["on_return"] == "resume"
    assert p["notify"]["end"]["enabled"] is False


def test_format_message():
    assert format_message("{robot} done: {area} m² in {time}", robot="Bot", area=12, time="40 min") == (
        "Bot done: 12 m² in 40 min"
    )
    assert format_message("Hi {unknown}", robot="x") == "Hi {unknown}"


def test_new_plan_is_complete():
    # the card edits this directly, so every list it uses must be there
    p = new_plan("r1")
    assert p["repeat"]["days"] == []
    # new plans skip rooms other plans clean, and only run when nobody is home
    assert p["skip_overlap"] is True and p["presence"]["only_when_away"] is True
    assert p == {**normalize_plan(p), "id": p["id"]}


def test_kitchen_mop_inside_whole_home_mop():
    """Mop the kitchen every Friday, mop the whole home every 14 days: on a shared Friday, mop the kitchen once."""
    kitchen = plan(
        id="kitchen", rooms=["16"], repeat={"type": "weekly", "days": [4]},
        mode={"operation_mode": "mop"}, skip_overlap=True,
    )
    whole = plan(
        id="whole", rooms=[], repeat={"type": "interval", "every": 14, "start": "2026-12-18", "from_last_run": False},
        mode={"operation_mode": "mop"}, skip_overlap=True,
    )
    rooms = ["16", "17", "18"]
    # both on: the whole-home plan is stronger, keeps the kitchen; the kitchen plan is skipped
    assert effective_rooms(kitchen, [kitchen, whole], rooms) is None
    assert effective_rooms(whole, [kitchen, whole], rooms) == []  # unchanged: whole home
    days = calendar(
        [kitchen, whole], today=date(2026, 12, 14), weeks=3, last_done={}, moved={}, history=[],
        today_runs={}, rooms_by_robot={"r1": rooms}, auto=True,
    )
    by = {d["date"]: {i["plan"]: i["status"] for i in d["items"]} for d in days}
    assert by["2026-12-18"] == {"whole": PLANNED, "kitchen": SKIPPED}  # shared Friday
    assert by["2026-12-25"] == {"kitchen": PLANNED}  # kitchen alone the next Friday
    # a kitchen vacuum-and-mop isn't covered by a mop-only whole-home run
    both = plan(id="both", rooms=["16"], mode={"operation_mode": "vacuum_and_mop"}, skip_overlap=True)
    assert effective_rooms(both, [both, whole], rooms) == ["16"]
    # the whole-home mop, if skipped next time, doesn't take the kitchen away
    whole_skipped = {**whole, "skip_next": True}
    assert effective_rooms(kitchen, [kitchen, whole_skipped], rooms) == ["16"]


def test_old_skip_if_mopped_becomes_skip_overlap():
    assert normalize_plan({"robot": "r", "skip_if_mopped": True})["skip_overlap"] is True
    assert normalize_plan({"robot": "r"})["skip_overlap"] is False


def test_message_words():
    assert task_text(plan(mode={"operation_mode": "vacuum_and_mop"})) == "vacuum and mop"
    assert task_text(plan(mode={"operation_mode": "mop"})) == "mop"
    assert task_text(plan()) == "clean"
    assert rooms_text([]) == "the whole home"
    assert rooms_text(["Kitchen"]) == "the Kitchen"
    assert rooms_text(["Kitchen", "Hallway", "Bedroom"]) == "the Kitchen, Hallway and Bedroom"
    msg = format_message(DEFAULT_MESSAGES["reminder"], robot="Example Robot", task="vacuum and mop", rooms=rooms_text(["Kitchen", "Hallway"]))
    assert msg == "Example Robot would like to vacuum and mop the Kitchen and Hallway today. Please clear the floors."


def test_old_default_messages_are_upgraded_but_own_texts_kept():
    old = normalize_plan({"robot": "r", "notify": {"reminder": {"message": "The vacuum runs today. Please pick things up from the floor."}}})
    assert old["notify"]["reminder"]["message"] == DEFAULT_MESSAGES["reminder"]
    own = normalize_plan({"robot": "r", "notify": {"reminder": {"message": "Toys off the floor!"}}})
    assert own["notify"]["reminder"]["message"] == "Toys off the floor!"


def test_skip_dates():
    p = plan(id="p", repeat={"type": "weekly", "days": [0, 1, 2, 3, 4, 5, 6]}, skip_dates=["2026-12-15", "bad"])
    assert p["skip_dates"] == ["2026-12-15"]
    days = calendar([p], today=MON, weeks=1, last_done={}, moved={}, history=[], today_runs={}, rooms_by_robot={}, auto=True)
    assert days[1]["items"][0]["status"] == SKIPPED and days[2]["items"][0]["status"] == PLANNED
    assert next_run_text(p, date(2026, 12, 15), None, None) == "2026-12-16"
    # a skipped whole-home mop doesn't take the kitchen from the kitchen plan that day
    whole = plan(id="whole", mode={"operation_mode": "mop"}, skip_dates=["2026-12-18"])
    kitchen = plan(id="k", rooms=["16"], mode={"operation_mode": "mop"}, skip_overlap=True)
    assert effective_rooms(kitchen, [kitchen, whole], ["16", "17"], date(2026, 12, 18)) == ["16"]
    assert effective_rooms(kitchen, [kitchen, whole], ["16", "17"], date(2026, 12, 25)) is None
