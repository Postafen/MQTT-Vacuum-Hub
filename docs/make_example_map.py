"""A made-up apartment that looks like a real Valetudo map: ragged walls, furniture specks,
odd-shaped rooms, doorways and a dense cleaning path. Written to map_real.json.

Used for the example picture in the README (docs/cards.png). The apartment is invented."""
import json, math, random

random.seed(7)
W, H = 210, 170          # pixels, 5 cm each: about 10.5 m x 8.5 m
PS = 5
OX, OY = 300, 300        # offset on the robot's map, in pixels

def rect(x0, y0, x1, y1):
    return {(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)}

# rooms as unions of rectangles, minus built-in furniture; 2 px gaps between rooms are the walls
rooms = {
    "16": ("Living room", rect(2, 2, 92, 74) | rect(2, 75, 60, 104), rect(2, 2, 14, 20)),
    "17": ("Kitchen", rect(95, 2, 140, 56), rect(126, 2, 140, 13) | rect(95, 2, 103, 30)),
    "18": ("Office", rect(143, 2, 206, 50), rect(193, 38, 206, 50)),
    "19": ("Hallway", rect(63, 77, 206, 93) | rect(96, 59, 116, 76), set()),
    "22": ("Kids room", rect(111, 96, 206, 166), rect(188, 96, 206, 112)),
    "20": ("Bedroom", rect(2, 107, 74, 166), rect(2, 107, 13, 131)),
    "21": ("Bathroom", rect(77, 96, 108, 128), rect(77, 96, 85, 104)),
    "23": ("Laundry", rect(77, 131, 108, 166), rect(98, 155, 108, 166)),
}
cells = {sid: (name, shape - cut) for sid, (name, shape, cut) in rooms.items()}

# doorways through the walls, given to the room they open into
doors = [
    ("19", rect(61, 80, 62, 90)),      # living room - hallway
    ("17", rect(100, 57, 112, 58)),    # kitchen - hallway
    ("18", rect(150, 51, 162, 52)),    # office - hallway
    ("20", rect(40, 105, 52, 106)),    # bedroom - living room
    ("21", rect(88, 94, 98, 95)),      # bathroom - hallway
    ("23", rect(88, 129, 98, 130)),    # laundry - bathroom
    ("22", rect(130, 94, 144, 95)),    # kids room - hallway
]
for sid, px in doors:
    name, c = cells[sid]
    cells[sid] = (name, c | px)

floor = set().union(*(c for _, c in cells.values()))

# ragged outer walls: nibble the edge of the floor with smooth noise, like a lidar scan
def edge(p):
    x, y = p
    return any((x + dx, y + dy) not in floor for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))

phase = [random.random() * 6.28 for _ in range(4)]
nibble = set()
for p in list(floor):
    if edge(p):
        x, y = p
        n = math.sin(x * 0.21 + phase[0]) + math.sin(y * 0.17 + phase[1]) + math.sin((x + y) * 0.09 + phase[2])
        if n > 1.3 or random.random() < 0.04:
            nibble.add(p)
floor -= nibble

# furniture the robot can't get under: specks and small blocks (table and chair legs, plant pots)
specks = set()
def legs(cx, cy, w, h):
    for x, y in ((cx, cy), (cx + w, cy), (cx, cy + h), (cx + w, cy + h)):
        specks.update(rect(x, y, x + 1, y + 1))
legs(30, 30, 26, 14)          # living room table
legs(22, 26, 4, 4); legs(58, 26, 4, 4); legs(22, 46, 4, 4); legs(58, 46, 4, 4)  # chairs
specks |= rect(70, 6, 88, 9)  # sideboard
legs(110, 34, 16, 10)         # kitchen table
specks |= rect(160, 8, 162, 10) | rect(186, 20, 188, 22)  # office chair base, plant
legs(20, 135, 36, 22)         # bed frame
specks |= rect(140, 140, 146, 146) | rect(176, 128, 178, 130)  # toy box, lamp
for _ in range(70):           # small clutter the lidar sees here and there
    x, y = random.choice(sorted(floor))
    if not edge((x, y)):
        specks.add((x, y))
floor -= specks

# walls: every pixel next to the floor that isn't floor (a 1-2 px band, like a scan)
walls = set()
for x, y in floor:
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            q = (x + dx, y + dy)
            if q not in floor and q not in specks:
                walls.add(q)
for p in random.sample(sorted(specks), len(specks) // 3):
    walls.add(p)  # some furniture shows as wall, some as a gap

def runs(px):
    out = []
    by_y = {}
    for x, y in px:
        by_y.setdefault(y, []).append(x)
    for y in sorted(by_y):
        xs = sorted(by_y[y])
        start = prev = xs[0]
        for x in xs[1:] + [None]:
            if x is not None and x == prev + 1:
                prev = x
                continue
            out += [start + OX, y + OY, prev - start + 1]
            if x is not None:
                start = prev = x
    return out

layers = [{"type": "floor", "pixels": runs(floor), "segmentId": None, "name": None, "active": False, "area": None, "material": None, "mid": [None, None]}]
for sid, (name, c) in cells.items():
    px = c & floor
    xs = [x for x, _ in px]; ys = [y for _, y in px]
    # label spot: the room pixel nearest the middle of its bounding box
    mx, my = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    lx, ly = min(px, key=lambda p: (p[0] - mx) ** 2 + (p[1] - my) ** 2)
    layers.append({"type": "segment", "pixels": runs(px), "segmentId": sid, "name": name, "active": False,
                   "area": len(px) * PS * PS, "material": None, "mid": [lx + OX, ly + OY]})
layers.append({"type": "wall", "pixels": runs(walls), "segmentId": None, "name": None, "active": False, "area": None, "material": None, "mid": [None, None]})

cm = lambda x, y: [(x + OX) * PS, (y + OY) * PS]

# a cleaning path: an edge lap, then lanes 6 px (30 cm) apart, with a little wobble
def lanes(room, step=6, upto=1.0):
    _, c = cells[room]
    px = c & floor
    xs = sorted({x for x, _ in px})
    pts, down = [], True
    lane_xs = list(range(xs[0] + 3, xs[-1] - 2, step))
    lane_xs = lane_xs[: max(1, int(len(lane_xs) * upto))]
    for x in lane_xs:
        col = sorted(y for (xx, y) in px if xx == x)
        if not col:
            continue
        y0, y1 = col[0] + 2, col[-1] - 2
        seq = [(x, y) for y in range(y0, y1 + 1, 3) if (x, y) in floor]
        if not down:
            seq.reverse()
        pts += seq
        down = not down
    return pts

def lap(room):
    """Along the walls: the pixels a few steps in from the room's edge, chained to the nearest next one."""
    _, c = cells[room]
    px = c & floor
    inside = lambda p, r: all((p[0] + dx, p[1] + dy) in px for dx in range(-r, r + 1, r) for dy in range(-r, r + 1, r))
    ring = {p for p in px if inside(p, 2) and not inside(p, 4)}
    if not ring:
        return []
    cur = min(ring)
    out = [cur]
    ring.discard(cur)
    while ring:
        nxt = min(ring, key=lambda q: (q[0] - cur[0]) ** 2 + (q[1] - cur[1]) ** 2)
        if (nxt[0] - cur[0]) ** 2 + (nxt[1] - cur[1]) ** 2 > 36:
            break  # the lap is closed; leftovers are bits around furniture
        ring.discard(nxt)
        cur = nxt
        out.append(cur)
    return out[::3]

wob = lambda pts: [v + random.uniform(-0.7, 0.7) for p in pts for v in cm(*p)]
path_today = wob(lap("16") + lanes("16"))          # living room, done this morning
path_now = wob(lap("17") + lanes("17", upto=0.75))  # kitchen, being cleaned now
robot = path_now[-2:]

ents = [
    {"type": "charger_location", "points": cm(204, 84)},
    {"type": "robot_position", "points": [round(robot[0]), round(robot[1])], "metaData": {"angle": 180}},
    {"type": "path", "points": [round(v) for v in path_today]},
    {"type": "path", "points": [round(v) for v in path_now]},
    {"type": "no_go_area", "points": cm(16, 112) + cm(36, 112) + cm(36, 128) + cm(16, 128)},
    {"type": "virtual_wall", "points": cm(94, 58) + cm(94, 72)},
    {"type": "carpet", "points": cm(26, 52) + cm(64, 52) + cm(64, 70) + cm(26, 70)},
    {"type": "carpet", "points": cm(126, 118) + cm(170, 118) + cm(170, 150) + cm(126, 150)},
]
m = {"size": {"x": 2000, "y": 2000}, "pixelSize": PS, "layers": layers, "entities": ents}
json.dump(m, open("map_real.json", "w"))
print("rooms", {sid: n for sid, (n, _) in cells.items()}, "path points", len(path_today) // 2 + len(path_now) // 2, "bytes", len(json.dumps(m)))
