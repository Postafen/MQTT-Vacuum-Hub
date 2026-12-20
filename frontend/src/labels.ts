// Friendly names for the values Valetudo uses.

const PRESETS: Record<string, string> = {
  off: "Off",
  min: "Min",
  low: "Low",
  medium: "Medium",
  high: "High",
  max: "Max",
  turbo: "Turbo",
  vacuum: "Vacuum",
  mop: "Mop",
  vacuum_and_mop: "Both",
  vacuum_then_mop: "Vacuum, then mop",
  lift: "Lift mop",
  avoid: "Avoid",
};

export function presetLabel(value: string | null | undefined): string {
  if (!value) return "–";
  return PRESETS[value] ?? value.charAt(0).toUpperCase() + value.slice(1).replace(/_/g, " ");
}

const STATUS: Record<string, string> = {
  docked: "Docked",
  idle: "Idle",
  cleaning: "Cleaning",
  returning: "Returning to dock",
  paused: "Paused",
  error: "Error",
  manual_control: "Manual control",
  moving: "Moving",
};

export function statusLabel(status: string | null): string {
  return status ? STATUS[status] ?? status : "Unknown";
}

const DOCK: Record<string, string> = {
  emptying: "Emptying dustbin",
  cleaning: "Washing mops",
  drying: "Drying mops",
  pause: "Paused",
  error: "Dock error",
};

export function dockLabel(status: string | null): string | null {
  return status && DOCK[status] ? DOCK[status] : null;
}

export function consumableLabel(id: string): string {
  // ids look like "brush-main", "filter-main", "mop-main", "sensor-all", "bin-dock"
  const [type, sub] = id.split("-");
  const t: Record<string, string> = {
    brush: "brush",
    filter: "Filter",
    mop: "Mop",
    sensor: "Sensors",
    cleaning: "Cleaning",
    detergent: "Detergent",
    bin: "Bag",
    dustbag: "Dust bag",
  };
  if (type === "brush") return `${sub === "side_right" || sub === "side" ? "Side" : sub === "main" ? "Main" : sub ?? ""} brush`.trim();
  const base = t[type] ?? type;
  if (sub === "dock") return `Dock ${base.toLowerCase()}`;
  return base.charAt(0).toUpperCase() + base.slice(1);
}

export function formatMinutes(min: number | null | undefined): string {
  if (min == null) return "–";
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  return h < 100 && min % 60 ? `${h} h ${min % 60} min` : `${h} h`;
}
