"""Which rooms the robot cleaned today, and whether it mopped them.

Valetudo doesn't keep this, so we note it ourselves: a room counts as cleaned
once the robot has spent a while in it while cleaning. Pure, no Home Assistant.
"""

from __future__ import annotations

from typing import Any

DWELL_SECONDS = 45  # without a path: time in a room, while cleaning, before it counts as cleaned
CLEANED_SHARE = 0.5  # with a path: share of the room covered before it counts as cleaned
MOP_MODES = ("mop", "vacuum_and_mop", "vacuum_then_mop")


def is_mopping(summary: dict[str, Any]) -> bool:
    """Does the robot mop as it cleans right now?"""
    op = (summary.get("presets") or {}).get("OperationModeControlCapability")
    if op is not None:
        return op.get("value") in MOP_MODES
    # robots without an operation mode: mopping if the mop is on and water is flowing
    water = ((summary.get("presets") or {}).get("WaterUsageControlCapability") or {}).get("value")
    return bool((summary.get("attachments") or {}).get("mop")) and water not in (None, "off", "min_off")


class CleanedToday:
    """Rooms cleaned on one day: {segment id: "vacuum" or "mop"}."""

    def __init__(self, stored: dict[str, Any] | None = None) -> None:
        stored = stored or {}
        self.date: str | None = stored.get("date")
        self.rooms: dict[str, str] = dict(stored.get("rooms") or {})
        # the robot sends its path (remembered, so a restart or a run's first minute before the path
        # arrives doesn't fall back to "time spent in a room" for a robot that has a path)
        self.uses_path: bool = bool(stored.get("uses_path"))
        self._room: str | None = None
        self._since: float | None = None

    def as_dict(self) -> dict[str, Any]:
        return {"date": self.date, "rooms": self.rooms, "uses_path": self.uses_path}

    def rooms_on(self, today: str) -> dict[str, str]:
        return dict(self.rooms) if self.date == today else {}

    def _mark(self, room: str, mopping: bool) -> bool:
        want = "mop" if mopping or self.rooms.get(room) == "mop" else "vacuum"
        if self.rooms.get(room) == want:
            return False
        self.rooms[room] = want
        return True

    def update(
        self,
        *,
        today: str,
        now: float,
        cleaning: bool,
        room: str | None,
        mopping: bool,
        coverage: dict[str, float] | None = None,
        at_dock: bool = False,
    ) -> bool:
        """Feed the robot's current state. Returns True when the list changed.

        With `coverage` (share of each room covered by the path this run) a room counts
        once enough of it is covered; without it, once the robot has spent a while in it.
        """
        changed = False
        if self.date != today:
            changed = bool(self.rooms)
            self.date, self.rooms = today, {}
        if coverage is not None:  # the robot sends its path: go by coverage only
            if cleaning:
                for seg, share in coverage.items():
                    if share >= CLEANED_SHARE:
                        changed |= self._mark(seg, mopping)
            return changed
        # without a path: time spent in a room, but not at the dock (it washes its mops there)
        if not cleaning or room is None or at_dock:
            self._room = self._since = None
            return changed
        if room != self._room:
            self._room, self._since = room, now
            return changed
        if self._since is not None and now - self._since >= DWELL_SECONDS:
            changed |= self._mark(room, mopping)
        return changed
