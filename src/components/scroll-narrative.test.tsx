import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from "vitest";

const harness = vi.hoisted(() => ({
  classes: new Set<string>(),
  reduced: false,
  onChange: undefined as (() => void) | undefined,
  cleanup: undefined as (() => void) | void,
  controllers: [] as { nativeScroll(): void; stop: Mock; destroy: Mock }[],
}));

vi.mock("react", async (original) => ({
  ...await original<typeof import("react")>(),
  useEffect: (effect: () => (() => void) | void) => { harness.cleanup = effect(); },
}));
vi.mock("gsap", () => ({ gsap: {
  registerPlugin: vi.fn(),
  utils: { toArray: () => [] },
  context: (effect: () => void) => { effect(); return { revert: vi.fn() }; },
} }));
vi.mock("gsap/ScrollTrigger", () => ({ ScrollTrigger: { update: vi.fn() } }));
vi.mock("lenis", () => ({ default: class {
  constructor() {
    let nativeScrolling = false;
    harness.classes.add("lenis");
    const controller = {
      on: vi.fn(), raf: vi.fn(),
      stop: vi.fn(() => { nativeScrolling = false; }),
      destroy: vi.fn(() => { harness.classes.delete("lenis"); }),
      nativeScroll() {
        nativeScrolling = true;
        // Lenis's deferred native-velocity reset survives destroy(). Without
        // stop()/reset(), its state setter restores the removed root class.
        setTimeout(() => {
          if (nativeScrolling) harness.classes.add("lenis");
          nativeScrolling = false;
        }, 400);
      },
    };
    harness.controllers.push(controller);
    return controller;
  }
} }));

import { ScrollNarrative } from "./scroll-narrative";

beforeEach(() => {
  vi.useFakeTimers();
  harness.classes.clear();
  harness.controllers.length = 0;
  harness.reduced = false;
  harness.cleanup = undefined;
  harness.onChange = undefined;
  vi.stubGlobal("window", { matchMedia: () => ({
    get matches() { return harness.reduced; },
    addEventListener: (_event: string, listener: () => void) => { harness.onChange = listener; },
    removeEventListener: () => { harness.onChange = undefined; },
  }) });
  vi.stubGlobal("requestAnimationFrame", vi.fn(() => 1));
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
});
afterEach(() => {
  harness.cleanup?.();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("scroll narrative deferred native scroll cleanup", () => {
  it.each(["reduced motion", "unmount"])("does not restore Lenis after %s", (reason) => {
    ScrollNarrative({ children: null });
    const controller = harness.controllers[0];
    controller.nativeScroll();
    if (reason === "reduced motion") {
      harness.reduced = true;
      harness.onChange?.();
    } else harness.cleanup?.();
    expect(controller.stop).toHaveBeenCalledBefore(controller.destroy);
    vi.advanceTimersByTime(1200);
    expect(harness.classes.has("lenis")).toBe(false);
    if (reason === "reduced motion") {
      harness.reduced = false;
      harness.onChange?.();
      expect(harness.controllers).toHaveLength(2);
      expect(harness.classes.has("lenis")).toBe(true);
    }
  });
});
