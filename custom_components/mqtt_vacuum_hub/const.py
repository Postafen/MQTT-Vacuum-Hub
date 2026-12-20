"""Constants for MQTT Vacuum Hub."""

DOMAIN = "mqtt_vacuum_hub"

CONF_PREFIX = "prefix"
CONF_IDENTIFIER = "identifier"
CONF_HOST = "host"
CONF_AREAS = "areas"  # options: segment_id -> area_id
CONF_RENAME_SEGMENTS = "rename_segments"
CONF_KNOWN_SEGMENTS = "known_segments"  # options: room ids on the map when last linked

DEFAULT_PREFIX = "valetudo"

FRONTEND_URL = f"/{DOMAIN}/frontend"
FRONTEND_FILE = "mqtt-vacuum-hub.js"

SERVICE_CLEAN_AREA = "clean_area"
SERVICE_CLEAN_SEGMENTS = "clean_segments"

SIGNAL_ROBOTS_CHANGED = f"{DOMAIN}_robots_changed"

SCHEDULER = f"{DOMAIN}_scheduler"
