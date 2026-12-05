import { describe, expect, it } from "vitest";
import {
  formatStopCounter,
  getAdjacentStop,
  getDefenseKeyAction,
  getStopAt,
  getStopTarget,
  parseStopKind,
} from "./defense-data";

const viewport = 900;
const offset = 72;
const max = 10_000;

describe("defense stop targets", () => {
  it("places a flow stop under the chrome bar", () => {
    expect(getStopTarget({ kind: "flow", top: 3000 }, viewport, offset, max)).toBe(2928);
  });

  it("shows the final state of a running pinned scene", () => {
    expect(getStopTarget({ kind: "end", top: 1000, scene: { top: 1000, height: 2250 } }, viewport, offset, max)).toBe(2350);
    // A scene no taller than the window ends where it starts.
    expect(getStopTarget({ kind: "end", top: 1000, scene: { top: 1000, height: 600 } }, viewport, offset, max)).toBe(1000);
  });

  it("centres the step of a running centred scene in the window", () => {
    const scene = { top: 20000, height: 2400 };
    expect(getStopTarget({ kind: "step", top: 21000, scene, step: 1, steps: 3, centred: { height: 720 } }, 900, 70, 50000)).toBe(20910);
    expect(getStopTarget({ kind: "step", top: 100, scene, step: 0, steps: 3, centred: { height: 300 } }, 900, 70, 50000)).toBe(0);
    expect(getStopTarget({ kind: "step", top: 21000, step: 1, steps: 3, centred: { height: 720 } }, 900, 70, 50000)).toBe(20930);
  });

  it("spreads the steps of a running stepped scene over its span", () => {
    const scene = { top: 5000, height: 5400 };
    const targets = [0, 1, 2, 3, 4, 5, 6].map((step) =>
      getStopTarget({ kind: "step", top: 0, scene, step, steps: 7 }, viewport, offset, max),
    );
    expect(targets).toEqual([5000, 5750, 6500, 7250, 8000, 8750, 9500]);
    expect(getStopTarget({ kind: "step", top: 0, scene, step: 9, steps: 7 }, viewport, offset, max)).toBe(9500);
    expect(getStopTarget({ kind: "step", top: 0, scene, step: 0, steps: 1 }, viewport, offset, max)).toBe(5000);
  });

  it("falls back to the element's top when the scene does not run", () => {
    expect(getStopTarget({ kind: "end", top: 1000 }, viewport, offset, max)).toBe(928);
    expect(getStopTarget({ kind: "step", top: 6200, step: 2, steps: 7 }, viewport, offset, max)).toBe(6128);
  });

  it("lights an interlude sentence completely", () => {
    expect(getStopTarget({ kind: "reveal", top: 8400 }, viewport, offset, max)).toBe(8040);
  });

  it("clamps targets to the document", () => {
    expect(getStopTarget({ kind: "flow", top: 10 }, viewport, offset, max)).toBe(0);
    expect(getStopTarget({ kind: "flow", top: 20_000 }, viewport, offset, max)).toBe(max);
    expect(getStopTarget({ kind: "flow", top: 500 }, viewport, offset, -5)).toBe(0);
  });

  it("reads unknown kinds as flow", () => {
    expect(parseStopKind("end")).toBe("end");
    expect(parseStopKind("sideways")).toBe("flow");
    expect(parseStopKind(undefined)).toBe("flow");
  });
});

describe("defense stop navigation", () => {
  const targets = [0, 900, 2000, 2000, 2000, 3500];

  it("moves forward and backward from the scroll position after manual scrolling", () => {
    expect(getAdjacentStop(targets, 0, 1, null)).toBe(1);
    expect(getAdjacentStop(targets, 1200, 1, null)).toBe(2);
    expect(getAdjacentStop(targets, 1200, -1, null)).toBe(1);
    expect(getAdjacentStop(targets, 901, -1, null)).toBe(0);
    expect(getAdjacentStop(targets, 3000, -1, null)).toBe(4);
  });

  it("stops at both ends", () => {
    expect(getAdjacentStop(targets, 3500, 1, null)).toBeNull();
    expect(getAdjacentStop(targets, 0, -1, null)).toBeNull();
    expect(getAdjacentStop(targets, 0, 1, 5)).toBeNull();
    expect(getAdjacentStop(targets, 0, -1, 0)).toBeNull();
    expect(getAdjacentStop([], 0, 1, null)).toBeNull();
  });

  it("visits stops that share a position one by one from the last stop reached", () => {
    expect(getAdjacentStop(targets, 2000, 1, 2)).toBe(3);
    expect(getAdjacentStop(targets, 2000, 1, 3)).toBe(4);
    expect(getAdjacentStop(targets, 2000, -1, 4)).toBe(3);
    // A smooth scroll still on its way does not repeat the stop.
    expect(getAdjacentStop(targets, 1400, 1, 2)).toBe(3);
    // An index outside the list falls back to the position.
    expect(getAdjacentStop(targets, 1200, 1, 42)).toBe(2);
  });

  it("names the stop shown at a scroll position", () => {
    expect(getStopAt(targets, 0)).toBe(0);
    expect(getStopAt(targets, 899)).toBe(1);
    expect(getStopAt(targets, 2500)).toBe(4);
    expect(getStopAt(targets, 99_999)).toBe(5);
    expect(getStopAt([800], 0)).toBe(0);
  });

  it("fills the counter", () => {
    expect(formatStopCounter("Escena {current} de {total}", 3, 36)).toBe("Escena 3 de 36");
  });
});

describe("defense keys", () => {
  it("maps the presentation keys and leaves Space and the vertical arrows alone", () => {
    expect(getDefenseKeyAction({ key: "ArrowRight" })).toBe("next");
    expect(getDefenseKeyAction({ key: "PageDown" })).toBe("next");
    expect(getDefenseKeyAction({ key: "ArrowLeft" })).toBe("previous");
    expect(getDefenseKeyAction({ key: "PageUp" })).toBe("previous");
    expect(getDefenseKeyAction({ key: "Home" })).toBe("first");
    expect(getDefenseKeyAction({ key: "End" })).toBe("last");
    expect(getDefenseKeyAction({ key: "Escape" })).toBe("exit");
    for (const key of [" ", "ArrowDown", "ArrowUp", "Enter", "Tab", "b"]) expect(getDefenseKeyAction({ key })).toBeNull();
  });

  it("ignores modified keys and keys typed into fields or range inputs", () => {
    expect(getDefenseKeyAction({ key: "ArrowRight", altKey: true })).toBeNull();
    expect(getDefenseKeyAction({ key: "PageDown", ctrlKey: true })).toBeNull();
    expect(getDefenseKeyAction({ key: "Home", metaKey: true })).toBeNull();
    expect(getDefenseKeyAction({ key: "End", shiftKey: true })).toBeNull();
    expect(getDefenseKeyAction({ key: "ArrowLeft", target: { tagName: "INPUT" } })).toBeNull();
    expect(getDefenseKeyAction({ key: "ArrowRight", target: { tagName: "textarea" } })).toBeNull();
    expect(getDefenseKeyAction({ key: "PageDown", target: { tagName: "DIV", isContentEditable: true } })).toBeNull();
    expect(getDefenseKeyAction({ key: "Escape", target: { tagName: "INPUT" } })).toBe("exit");
    expect(getDefenseKeyAction({ key: "ArrowRight", target: { tagName: "BUTTON" } })).toBe("next");
    expect(getDefenseKeyAction({ key: "ArrowRight", target: null })).toBe("next");
  });

  it("leaves every key to an open dialog, Escape included", () => {
    expect(getDefenseKeyAction({ key: "Escape", inDialog: true })).toBeNull();
    expect(getDefenseKeyAction({ key: "ArrowRight", inDialog: true })).toBeNull();
    expect(getDefenseKeyAction({ key: "ArrowRight", inDialog: false })).toBe("next");
  });
});
