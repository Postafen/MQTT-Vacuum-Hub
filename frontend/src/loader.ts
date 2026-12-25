/**
 * The file Home Assistant loads on every dashboard (mqtt-vacuum-hub.js). It only waits, then
 * loads the cards themselves (mqtt-vacuum-cards.js).
 *
 * Why wait: while starting, Home Assistant replaces the browser's custom element registry with a
 * scoped one. On versions that don't hold extra scripts back until then, a card that registers
 * itself before that is lost, and the dashboard shows "Configuration error" on some page loads.
 * The whole bundle is loaded late, not only its define() calls, as Lit's base class would
 * otherwise still be set up against the old registry.
 */

const READY_TIMEOUT_MS = 10_000;

const ready = Promise.race([
  customElements.whenDefined("home-assistant"),
  new Promise<void>((resolve) => setTimeout(resolve, READY_TIMEOUT_MS)),
]);

// pass this file's ?v= on, so an update isn't hidden behind a cached copy of the cards
const self = new URL(import.meta.url);
const cards = new URL("./mqtt-vacuum-cards.js", self);
const version = self.searchParams.get("v");
if (version) cards.searchParams.set("v", version);

void ready.then(() =>
  import(/* @vite-ignore */ cards.href).catch((err) => console.error("MQTT Vacuum Hub: couldn't load the cards", err))
);
