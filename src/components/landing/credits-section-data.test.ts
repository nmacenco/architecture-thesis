import { describe, expect, it } from "vitest";
import es from "../../../messages/es.json";
import { getBorrowedTextKey, getPlaybillScenography } from "./credits-section-data";

describe("playbill data", () => {
  it("lists the reference names and flags pending verification", () => {
    expect(getPlaybillScenography(es.landing.references.items)).toEqual({
      names: es.landing.references.items.map(({ name }) => name),
      pendingVerification: true,
    });
    expect(getPlaybillScenography([{ name: "A", verification: "confirmed" }])).toEqual({
      names: ["A"],
      pendingVerification: false,
    });
  });

  it("skips malformed entries and yields nothing for empty or invalid catalogs", () => {
    expect(getPlaybillScenography([{ name: " " }, null, "x", { place: "y" }, { name: "B" }])).toEqual({
      names: ["B"],
      pendingVerification: false,
    });
    expect(getPlaybillScenography([])).toEqual({ names: [], pendingVerification: false });
    expect(getPlaybillScenography(undefined)).toEqual({ names: [], pendingVerification: false });
  });

  it("borrows text keys from their enabled owner only", () => {
    expect(getBorrowedTextKey("site", "facts")).toBe("landing.site.facts");
    expect(getBorrowedTextKey("references", "items")).toBe("landing.references.items");
    expect(getBorrowedTextKey("site", "missing")).toBeUndefined();
  });
});
