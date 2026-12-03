import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { captureNarrativeAnchor, observeNarrativeSteps, prepareNarrativeMedia } from "./spatial-narrative-controller";
import type { NarrativeBeat, NarrativeMedia } from "./spatial-narrative-data";

let frames: Map<number, FrameRequestCallback>;
let listeners: Map<string, EventListener>;
let observers: { callback: () => void; disconnect: ReturnType<typeof vi.fn> }[];
let nextFrame: number;
const beat = (id: string, available = true) => ({ id, available }) as NarrativeBeat;
const media = { src: "/images/proposal/optimized/proposal-silos.svg" } as NarrativeMedia;
const flush = () => { const pending = [...frames.values()]; frames.clear(); pending.forEach(callback => callback(0)); };
const settle = async () => { await new Promise(resolve => setTimeout(resolve, 0)); };

beforeEach(() => {
  frames = new Map(); listeners = new Map(); observers = []; nextFrame = 0;
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { frames.set(++nextFrame, callback); return nextFrame; });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => frames.delete(id));
  const Observer = class {
    observe = vi.fn(); disconnect = vi.fn();
    constructor(public callback: () => void) { observers.push(this); }
  };
  vi.stubGlobal("IntersectionObserver", Observer);
  vi.stubGlobal("ResizeObserver", Observer);
  vi.stubGlobal("window", {
    innerHeight: 900,
    addEventListener: (name: string, callback: EventListener) => listeners.set(name, callback),
    removeEventListener: (name: string) => listeners.delete(name),
  });
});
afterEach(() => vi.unstubAllGlobals());

const fixture = () => {
  const nodes = [
    { dataset: { narrativeStep: "a" } as Record<string, string>, getBoundingClientRect: () => ({ top: 0, bottom: 300 }) },
    { dataset: { narrativeStep: "b" } as Record<string, string>, getBoundingClientRect: () => ({ top: 310, bottom: 800 }) },
  ];
  const root = { querySelectorAll: () => nodes, querySelector: () => ({ getBoundingClientRect: () => ({ top: 2000 }) }) } as unknown as HTMLElement;
  return { root, nodes };
};

describe("spatial narrative browser lifecycle", () => {
  it("preserves a visible native hash target across a layout change without pulling back a departed target", () => {
    let top = 96;
    const anchor = { getBoundingClientRect: () => ({ top }) };
    const root = { contains: () => true } as unknown as HTMLElement;
    vi.stubGlobal("document", { getElementById: () => anchor });
    Object.assign(window, { location: { hash: "#experience" }, scrollBy: vi.fn() });
    const restore = captureNarrativeAnchor(root);
    top = -2600;
    restore();
    expect(window.scrollBy).toHaveBeenCalledWith({ top: -2696, behavior: "instant" });
    vi.mocked(window.scrollBy).mockClear();
    captureNarrativeAnchor(root)();
    expect(window.scrollBy).not.toHaveBeenCalled();
    window.location.hash = "#%invalid";
    captureNarrativeAnchor(root)();
    expect(window.scrollBy).not.toHaveBeenCalled();
  });

  it("selects current geometry and cleans all listeners, observers, frames and active markers", () => {
    const { root, nodes } = fixture();
    const selected = vi.fn();
    const cleanup = observeNarrativeSteps(root, [beat("a"), beat("b")], selected, vi.fn());
    flush();
    expect(selected).toHaveBeenLastCalledWith("b");
    expect(nodes[1].dataset.spatialActive).toBe("true");
    listeners.get("scroll")!(new Event("scroll"));
    expect(frames.size).toBe(1);
    cleanup();
    expect(frames.size).toBe(0);
    expect(listeners.size).toBe(0);
    expect(observers.every(observer => observer.disconnect.mock.calls.length === 1)).toBe(true);
    expect(nodes.every(node => !node.dataset.spatialActive)).toBe(true);
    observers.forEach(observer => observer.callback());
    expect(frames.size).toBe(0);
    flush();
    expect(selected).toHaveBeenCalledTimes(1);
  });

  it("refuses an unavailable beat or incomplete mounted sequence", () => {
    const { root } = fixture();
    const unavailable = vi.fn(), selected = vi.fn();
    const cleanup = observeNarrativeSteps(root, [beat("a"), beat("b", false)], selected, unavailable);
    flush(); expect(unavailable).toHaveBeenCalledOnce(); expect(selected).not.toHaveBeenCalled(); cleanup();
    observeNarrativeSteps(root, [beat("missing")], selected, unavailable)();
    expect(frames.size).toBe(0);
  });

  it("ignores a decode completing after teardown and removes image handlers", async () => {
    let resolveDecode!: () => void;
    const images: { onload: (() => void) | null; onerror: (() => void) | null; decode: () => Promise<void>; src: string }[] = [];
    window.Image = class {
      onload = null; onerror = null; src = "";
      decode = () => new Promise<void>(resolve => { resolveDecode = resolve; });
      constructor() { images.push(this); }
    } as unknown as typeof Image;
    const ready = vi.fn(), failed = vi.fn();
    const cleanup = prepareNarrativeMedia([media], ready, failed);
    images[0].onload!(); cleanup(); resolveDecode(); await settle();
    expect(ready).not.toHaveBeenCalled(); expect(failed).not.toHaveBeenCalled();
    expect(images[0].onload).toBeNull(); expect(images[0].onerror).toBeNull();
  });

  it("reports decoded media or actual load failure without stale success", async () => {
    const images: { onload: (() => void) | null; onerror: (() => void) | null }[] = [];
    window.Image = class {
      onload = null; onerror = null; src = "";
      decode = () => Promise.resolve();
      constructor() { images.push(this); }
    } as unknown as typeof Image;
    const ready = vi.fn(), failed = vi.fn();
    const cleanup = prepareNarrativeMedia([media], ready, failed);
    images[0].onload!(); await settle(); expect(ready).toHaveBeenCalledOnce(); cleanup();
    const stop = prepareNarrativeMedia([media], ready, failed);
    images[1].onerror!(); await settle(); expect(failed).toHaveBeenCalledOnce(); expect(ready).toHaveBeenCalledTimes(1); stop();
  });
});
