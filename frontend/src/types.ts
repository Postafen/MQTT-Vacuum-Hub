// Minimal shapes of what Home Assistant and the integration hand us.

export interface HassConnection {
  subscribeMessage<T>(cb: (msg: T) => void, msg: Record<string, unknown>): Promise<() => void>;
}

export interface Hass {
  connection: HassConnection;
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  states: Record<string, { state: string; attributes: Record<string, unknown> }>;
  themes?: { darkMode?: boolean };
  services?: Record<string, Record<string, unknown>>;
  language?: string;
}

export interface RobotInfo {
  entry_id: string;
  name: string;
  identifier: string;
  has_rest: boolean;
  manual_control?: boolean;
  areas: Record<string, string>;
  area_names: Record<string, string>;
  area_icons?: Record<string, string>;
}

export interface Preset {
  value: string | null;
  options: string[];
}

export interface RobotSummary {
  name: string | null;
  online: boolean;
  capabilities: string[];
  status: string | null;
  flag: string | null;
  error: string | null;
  battery: number | null;
  battery_status: string | null;
  dock_status: string | null;
  dock_components?: Record<string, string>; // ok, missing, empty, full or unknown
  cleaned_today?: Record<string, "vacuum" | "mop">; // rooms cleaned today, noted by the integration
  cleaned_date?: string;
  presets: Record<string, Preset>;
  toggles: Record<string, boolean>;
  carpet_sensor_mode: Preset | null;
  volume: number | null;
  current: { area: number | null; time: number | null };
  total: { area: number | null; time: number | null; count: number | null };
  consumables: Record<string, { value: number | null; unit: "%" | "min"; name: string; max: number | null }>;
  attachments: Record<string, boolean>;
  segments: Record<string, string>;
}

export interface MapLayer {
  type: "floor" | "wall" | "segment";
  pixels: number[]; // runs of [xStart, y, count]
  segmentId: string | null;
  name: string | null;
  active: boolean;
  area: number | null;
  mid: [number | null, number | null];
}

export interface MapEntity {
  type: string;
  points: number[]; // centimetres, [x, y, x, y, ...]
  angle?: number;
}

export interface RobotMap {
  size: { x: number; y: number } | null;
  pixelSize: number;
  layers: MapLayer[];
  entities: MapEntity[];
}

export interface SubscribeEvent {
  info?: RobotInfo;
  state?: RobotSummary;
  map?: RobotMap | null;
  removed?: boolean;
}

export interface VacuumCardConfig {
  type: string;
  robot?: string; // config entry id
  title?: string;
  show_options?: boolean;
  rotate?: 0 | 90 | 180 | 270;
  mirror_x?: boolean;
  mirror_y?: boolean;
  animations?: boolean; // status badges on the robot and dock, default on
  map_shape?: "same" | "fit"; // same: every card's map the same shape (default); fit: shaped like the map
  seasonal_decor?: boolean; // Santa hat in December, pumpkin in October, default on
  camera_entity?: string;
  room_icons?: boolean;
}
