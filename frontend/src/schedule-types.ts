// Shapes of the schedule the integration streams to the schedule card.

export interface NotifyCfg {
  enabled: boolean;
  message: string;
  to: string[];
  time?: string;
}

export interface Plan {
  id: string;
  name: string;
  enabled: boolean;
  robot: string; // the first robot, kept for older versions
  robots: string[];
  repeat: { type: "interval" | "weekly"; every: number; start: string | null; from_last_run: boolean; days: number[] };
  rooms: string[]; // "robot/segment"; empty = each robot's whole home
  mode: { operation_mode: string | null; fan_speed: string | null; water_usage: string | null; iterations: number };
  window: { start: string; end: string };
  presence: { only_when_away: boolean; people?: string[]; on_return: string; if_never_empty: string };
  skip_overlap: boolean;
  notify: { reminder: NotifyCfg; start: NotifyCfg; end: NotifyCfg };
  skip_next: boolean;
  skip_dates?: string[];
}

export interface Run {
  date: string;
  state: string;
  detail?: string;
  rooms?: string[] | null;
  done_rooms?: string[];
  started?: string;
}

export interface PlanView extends Plan {
  next: string | null;
  today: Run | null;
}

export interface ScheduleRobot {
  entry_id: string;
  name: string;
  rooms: Record<string, string>;
  modes: string[];
  fan_speeds: string[];
  water: string[];
  status: string | null;
}

export interface DayItem {
  plan: string;
  status: string;
  detail?: string;
  by_you?: boolean; // skipped from the calendar or with skip next
  manual?: boolean; // cleaning started by hand (card, Valetudo, the robot's button), not by a plan
  robot?: string; // for manual: which robot
}

export interface Schedule {
  auto: boolean;
  auto_resume: string | null;
  people: string[];
  recipients: { name: string; service: string }[];
  plans: PlanView[];
  robots: ScheduleRobot[];
  today: string;
  calendar: { date: string; items: DayItem[] }[];
  history: { plan: string; date: string; result: string; detail: string }[];
  new_plan: Plan;
}

export interface ScheduleCardConfig {
  type: string;
  title?: string;
  robots?: string[];
  weeks?: number;
}
