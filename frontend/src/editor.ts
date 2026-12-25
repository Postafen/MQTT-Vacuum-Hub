import { LitElement, html, css } from "lit";
import type { Hass, RobotInfo, VacuumCardConfig } from "./types";

const LABELS: Record<string, string> = {
  robot: "Robot",
  title: "Title (optional)",
  rotate: "Rotate map",
  mirror_x: "Mirror left–right",
  mirror_y: "Mirror up–down",
  animations: "Animations: status badges, gliding robot, room glow, sparkles and bubbles",
  seasonal_decor: "Seasonal decor",
  map_shape: "Map size",
  room_icons: "Show rooms as their Home Assistant area icon instead of their name",
  camera_entity: "Camera (optional, adds a camera view with a joystick)",
};

export class MqttVacuumCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _robots: { state: true },
  };

  hass?: Hass;
  private _config?: VacuumCardConfig;
  private _robots: RobotInfo[] = [];
  private _loaded = false;

  setConfig(config: VacuumCardConfig) {
    this._config = config;
  }

  protected updated() {
    if (this.hass && !this._loaded) {
      this._loaded = true;
      this.hass
        .callWS<RobotInfo[]>({ type: "mqtt_vacuum_hub/robots" })
        .then((r) => (this._robots = r))
        .catch(() => (this._robots = []));
    }
  }

  protected render() {
    if (!this.hass || !this._config) return html``;
    const schema = [
      {
        name: "robot",
        selector: {
          select: {
            mode: "dropdown",
            options: this._robots.map((r) => ({ value: r.entry_id, label: r.name })),
          },
        },
      },
      { name: "title", selector: { text: {} } },
      {
        name: "rotate",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "0", label: "No rotation" },
              { value: "90", label: "90° clockwise" },
              { value: "180", label: "180°" },
              { value: "270", label: "90° counter-clockwise" },
            ],
          },
        },
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "mirror_x", selector: { boolean: {} } },
          { name: "mirror_y", selector: { boolean: {} } },
        ],
      },
      {
        name: "map_shape",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "same", label: "Same on every card" },
              { value: "fit", label: "Fit this map's shape" },
            ],
          },
        },
      },
      { name: "camera_entity", selector: { entity: { domain: "camera" } } },
      { name: "animations", selector: { boolean: {} } },
      { name: "seasonal_decor", selector: { boolean: {} } },
      { name: "room_icons", selector: { boolean: {} } },
    ];
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${{ ...this._config, rotate: String(this._config.rotate ?? 0), animations: this._config.animations !== false, seasonal_decor: this._config.seasonal_decor !== false, map_shape: this._config.map_shape ?? "same" }}
        .schema=${schema}
        .computeLabel=${(s: { name: string }) => LABELS[s.name] ?? s.name}
        @value-changed=${this._changed}
      ></ha-form>
      ${this._robots.length === 0
        ? html`<p>No robots found. Set one up under Settings › Devices & services › Add integration › MQTT Vacuum Hub.</p>`
        : ""}
    `;
  }

  private _changed(ev: CustomEvent) {
    const raw = { ...ev.detail.value } as Record<string, unknown>;
    const rot = Number(raw.rotate) || 0;
    if (rot) raw.rotate = rot;
    else delete raw.rotate;
    for (const k of ["title", "mirror_x", "mirror_y", "camera_entity", "room_icons"]) if (!raw[k]) delete raw[k];
    if (raw.animations !== false) delete raw.animations; // on is the default
    if (raw.seasonal_decor !== false) delete raw.seasonal_decor; // on is the default
    if (raw.map_shape !== "fit") delete raw.map_shape; // the same shape on every card is the default
    const config = raw as unknown as VacuumCardConfig;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  static styles = css`
    p {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `;
}
