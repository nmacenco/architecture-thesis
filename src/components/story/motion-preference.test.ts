import { describe, expect, it } from "vitest";
import { getMotionNotice, motionBootScript, motionStorageKey, resolveMotion } from "./motion-preference";

const base = { systemReduces: false, optedIn: false, dismissed: false, width: 1440, height: 900, minWidth: 1024, minHeight: 700 };

describe("motion preference", () => {
  it("keeps full motion unless the system reduces it and the visitor has not opted in", () => {
    expect(resolveMotion(false, false)).toBe("full");
    expect(resolveMotion(true, false)).toBe("reduced");
    expect(resolveMotion(true, true)).toBe("full");
    expect(resolveMotion(false, true)).toBe("full");
  });

  it("explains the reduced version until the visitor opts in or dismisses it", () => {
    expect(getMotionNotice({ ...base, systemReduces: true })).toBe("reduced");
    expect(getMotionNotice({ ...base, systemReduces: true, optedIn: true })).toBeNull();
    expect(getMotionNotice({ ...base, systemReduces: true, dismissed: true })).toBeNull();
    expect(getMotionNotice(base)).toBeNull();
  });

  it("suggests a taller window only on desktop widths, never on narrow ones", () => {
    expect(getMotionNotice({ ...base, height: 650 })).toBe("short");
    expect(getMotionNotice({ ...base, height: 650, systemReduces: true })).toBe("reduced");
    expect(getMotionNotice({ ...base, width: 800, height: 600 })).toBeNull();
    expect(getMotionNotice({ ...base, width: 800, systemReduces: true })).toBeNull();
  });

  it("decides the mode before paint from the same key", () => {
    expect(motionBootScript).toContain(`localStorage.getItem("${motionStorageKey}")`);
    expect(motionBootScript).toContain("prefers-reduced-motion: reduce");
    expect(motionBootScript).toContain('"data-motion"');
  });
});
