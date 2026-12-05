import { describe, expect, it } from "vitest";
import { getBeatCopy } from "./narrative-copy";

describe("narrative beat copy", () => {
  it("reads a complete beat and trims it", () => {
    expect(getBeatCopy({ hall: { title: " Hall ", body: "Shared. " } }, "hall")).toEqual({ title: "Hall", body: "Shared." });
  });

  it("returns undefined for a missing, malformed or incomplete beat", () => {
    expect(getBeatCopy({ hall: { title: "Hall", body: " " } }, "hall")).toBeUndefined();
    expect(getBeatCopy({ hall: "Hall" }, "hall")).toBeUndefined();
    expect(getBeatCopy({}, "hall")).toBeUndefined();
    expect(getBeatCopy(null, "hall")).toBeUndefined();
    expect(getBeatCopy("hall", "hall")).toBeUndefined();
  });
});
