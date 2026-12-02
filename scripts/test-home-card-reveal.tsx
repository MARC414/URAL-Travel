import assert from "node:assert/strict";
import { Window } from "happy-dom";

const win = new Window({ url: "https://uraltravel.co.uk" });
Object.assign(globalThis, { window: win, document: win.document, HTMLElement: win.HTMLElement, IS_REACT_ACT_ENVIRONMENT: true });
const React = await import("react");
const { createRoot } = await import("react-dom/client");
const { HomeEditorialCardsSection } = await import("../src/components/HomeEditorialCardsSection");
let reduced = false;
Object.defineProperty(win, "matchMedia", { value: () => ({ matches: reduced, addEventListener() {}, removeEventListener() {} }) });
let callback: IntersectionObserverCallback;
let observes = 0, disconnects = 0, unobserves = 0;
class Observer {
  constructor(fn: IntersectionObserverCallback) { callback = fn; }
  observe() { observes++; }
  unobserve() { unobserves++; }
  disconnect() { disconnects++; }
}
const host = document.createElement("div"); document.body.append(host);
async function mount() {
  const root = createRoot(host);
  await React.act(async () => root.render(React.createElement(HomeEditorialCardsSection, { lang: "bn" })));
  assert.equal(host.querySelectorAll("a").length, 4);
  assert.equal(host.querySelectorAll("picture").length, 4);
  return root;
}
// Missing observer: no hidden content and working native links.
Reflect.deleteProperty(globalThis, "IntersectionObserver");
let root = await mount();
assert.equal(host.querySelectorAll("[data-card-revealed]").length, 0);
await React.act(async () => root.unmount());
Object.assign(globalThis, { IntersectionObserver: Observer });
root = await mount();
assert.equal(observes, 4);
const cards = [...host.querySelectorAll("a")];
cards[0].focus();
callback!([{ target: cards[0], isIntersecting: true }, { target: cards[1], isIntersecting: false }, { target: cards[2], isIntersecting: true }] as unknown as IntersectionObserverEntry[], {} as IntersectionObserver);
assert.equal(cards[0].hasAttribute("data-card-revealed"), false, "focused links do not fade");
assert.equal(cards[1].hasAttribute("data-card-revealed"), false, "offscreen cards do not animate");
assert.equal(cards[2].getAttribute("data-card-revealed"), "true");
assert.equal(unobserves, 2, "revealed and focused links are observed only once");
await React.act(async () => root.unmount());
assert.equal(disconnects, 1);
reduced = true; observes = 0;
root = await mount();
assert.equal(observes, 0, "reduced motion skips the observer");
assert.equal(host.querySelectorAll("[data-card-revealed]").length, 0);
await React.act(async () => root.unmount());
host.remove(); win.happyDOM.abort();
console.log("Homepage card reveal: mount, focus, no-observer, cleanup and reduced-motion checks passed.");
