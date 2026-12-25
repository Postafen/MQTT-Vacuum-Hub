# MQTT Vacuum Hub

A Home Assistant integration and dashboard cards for robot vacuums running [Valetudo](https://valetudo.cloud). This is an independent project and is not affiliated with or endorsed by the Valetudo project.

![The vacuum card cleaning a kitchen, next to the schedule card with its calendar and plans](docs/cards.png)

- **Live map card**: tap rooms to clean them in the order you tap. Also zone cleaning and "go to".
- **Everything on your map**: no-go and no-mop zones, virtual walls, carpets, ramps, thresholds, curtains and obstacles, with a legend that only lists what your map has.
- **One tap to clean**: pick Vacuum, Mop or Both and press Start. Suction, water and passes are tucked under Options.
- **Rooms linked to your Home Assistant areas**: clean an area from automations or voice with `mqtt_vacuum_hub.clean_area`, and the map shows your area names.
- **Animated status** on the map: charging, asleep, vacuuming, mopping, heading home, and the dock emptying, washing or drying. Can be turned off, and stays still with reduced motion.
- **Follows your Home Assistant theme**, light or dark.
- **Shows only what your robot supports**, so different models just get a shorter list of controls.

- **Drive by hand with a joystick**, with a live view from any Home Assistant camera if you pick one (needs the robot's address, and a robot that supports manual control).

- **Schedule card**: cleaning plans for one or more vacuums in a Monday-first calendar, with done, skipped, moved and missed runs marked.
- **Several robots in one plan**, for homes on more than one floor: each robot cleans its own rooms (or its whole home), and you get one reminder, one start and one finished message. A robot that can't mop vacuums only, or sits out a mop-only plan, and the calendar notes it.
- **Every N days or on weekdays**: "every 3 days whatever the weekday", "mop the kitchen on Fridays", "Monday and Thursday".
- **Only when nobody is home**, with a choice of what happens when someone comes back, and what to do if the house never empties.
- **No double cleaning**: a vacuum-only plan can skip rooms that a vacuum and mop plan cleans the same day.
- **Notifications** per plan: a reminder on cleaning days (pick things up from the floor), and messages when cleaning starts and finishes, each sent to the phones you pick.
- **Auto cleaning switch** to pause every plan, for example on holiday, with an optional date to turn back on. It is also a Home Assistant switch, `switch.auto_cleaning`, for dashboards, automations and voice.
- **Cleaning history** as a sensor, `sensor.last_cleaning`: when the last cleaning finished, planned or started by hand, with its robot, rooms, area and time, and the 20 most recent cleanings in its attributes.

Coming next: dock controls that are only available through Valetudo's web API.

## Requirements

- Home Assistant 2024.8 or newer, with the MQTT integration set up.
- A robot running Valetudo, connected to the same MQTT broker.

## Install

1. In HACS, open the menu › **Custom repositories**, add `https://github.com/Postafen/MQTT-Vacuum-Hub` with type **Integration**.
2. Install **MQTT Vacuum Hub** and restart Home Assistant.
3. Go to **Settings › Devices & services**. Robots on the default `valetudo` prefix are found automatically; otherwise choose **Add integration › MQTT Vacuum Hub**.
4. Optionally enter the robot's IP address (needed for features that MQTT doesn't offer), then link each room on the map to a Home Assistant area.

   Each room is shown with its ID on the robot's map, for example `Kitchen (16)`. In Valetudo you can see a room's ID by zooming in on the small triangle on that room. If you entered the robot's address, you can also choose to rename the rooms in Valetudo to match your area names.

The cards are loaded automatically. You don't need to add a dashboard resource.

## Vacuum card

```yaml
type: custom:mqtt-vacuum-card
robot: <config entry id>   # optional; picked in the visual editor. Defaults to the first robot.
title: Downstairs           # optional
rotate: 90                  # optional: 0, 90, 180 or 270 (clockwise)
mirror_x: false             # optional: flip the map left–right
mirror_y: false             # optional: flip the map up–down
animations: true            # optional: status badges, the gliding robot and room effects (glow, sparkles, bubbles)
seasonal_decor: true        # optional: a seasonal surprise for the robot now and then
camera_entity: camera.hallway # optional: adds a camera view with a joystick for driving by hand
room_icons: false           # optional: show rooms linked to an area as that area's icon instead of its name
map_shape: same             # optional: same (every card the same size, the default) or fit (shaped like this map)
```

All options can also be set in the card's visual editor.

## Schedule card

```yaml
type: custom:mqtt-schedule-card
title: Cleaning             # optional
robots: [<config entry id>] # optional; picked in the visual editor. Defaults to all robots.
weeks: 3                    # optional: weeks in the calendar, 1 to 6
```

Plans are created and edited in the card and stored by the integration, so they run even when no dashboard is open, and every schedule card shows the same plans.

How a plan runs:

- It starts at the earliest start time, as long as the robot is docked or idle. A robot only runs one plan at a time.
- With **only when nobody is home** it waits until all the people you pick in that plan are away (by default everyone, including people added later). If someone comes home while it cleans, it can pause and finish later (only the rooms that are left), finish the room it's in, start over later, or keep cleaning.
- If it can't start before the latest start time, it moves to the next day, cleans anyway, or is skipped, as you choose.
- In messages, `{robot}`, `{plan}`, `{rooms}`, `{area}` and `{time}` are filled in.

## Actions

| Action | What it does |
| --- | --- |
| `mqtt_vacuum_hub.clean_area` | Cleans the rooms linked to one or more areas, with whichever robots have them on their map. Optional `iterations`, `operation_mode`, `fan_speed`, `water_usage`. |
| `mqtt_vacuum_hub.clean_segments` | Cleans rooms on one robot by room ID. |

Example:

```yaml
action: mqtt_vacuum_hub.clean_area
data:
  area_id: kitchen
  operation_mode: mop
```

## How it talks to the robot

Everything that Valetudo publishes over MQTT is used directly: status, map, rooms, presets, consumables and commands. Some features (mop washing and drying, manual driving, renaming rooms) are only in Valetudo's REST API, so they need the robot's address and are only shown when the robot supports them.

## Development

```bash
cd frontend
npm install
npm run build     # writes custom_components/mqtt_vacuum_hub/frontend/mqtt-vacuum-hub.js

pip install pytest-homeassistant-custom-component
pytest
```

## Licence

MIT
