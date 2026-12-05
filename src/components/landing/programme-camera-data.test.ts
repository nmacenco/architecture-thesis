import { describe, expect, it } from "vitest";
import { getCameraMove, getCameraViewBox } from "./programme-camera-data";

describe("programme camera", () => {
  it("brings the focus to the centre of the frame", () => {
    expect(getCameraMove({ x: 0.5, y: 0.5, scale: 2 })).toEqual({ x: -0.5, y: -0.5, scale: 2 });
    expect(getCameraMove({ x: 0.6, y: 0.4, scale: 1.5 })).toEqual({ x: -0.4, y: -0.1, scale: 1.5 });
  });

  it("never shows an edge of the drawing inside the frame", () => {
    expect(getCameraMove({ x: 0, y: 1, scale: 2 })).toEqual({ x: 0, y: -1, scale: 2 });
    expect(getCameraMove({ x: -3, y: 4, scale: 2 })).toEqual({ x: 0, y: -1, scale: 2 });
    expect(getCameraMove({ x: 0.9, y: 0.5, scale: 0.5 })).toEqual({ x: 0, y: 0, scale: 1 });
  });

  it("shows the whole drawing without a focus", () => {
    expect(getCameraMove()).toEqual({ x: 0, y: 0, scale: 1 });
    expect(getCameraViewBox(1440, 810)).toBe("0 0 1440 810");
  });

  it("gives the static reading the same view as a viewBox", () => {
    expect(getCameraViewBox(1440, 810, { x: 0.5, y: 0.5, scale: 2 })).toBe("360 202.5 720 405");
    expect(getCameraViewBox(1440, 810, { x: 0.05, y: 0.95, scale: 2 })).toBe("0 405 720 405");
  });
});
