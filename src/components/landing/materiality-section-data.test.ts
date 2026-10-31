import { describe, expect, it } from "vitest";
import type { LandingSection } from "../../content/landing-page";
import {
  getMaterialEntries,
  getMaterialMediaSlots,
  materialMediaIds,
} from "./materiality-section-data";

describe("materiality section data", () => {
  it("keeps only complete localized system and acoustic entries", () => {
    expect(
      getMaterialEntries([
        { name: "Structure", description: "Steel frame" },
        { name: "Incomplete" },
        null,
        { name: " ", description: "Ignored" },
      ]),
    ).toEqual([{ name: "Structure", description: "Steel frame" }]);
    expect(getMaterialEntries(null)).toEqual([]);
  });

  it("keeps diagram slots in manifest order when records are missing", () => {
    const section = {
      assets: [{ id: "material-envelope", src: "/images/materiality/detail.svg" }],
    } as LandingSection;
    const slots = getMaterialMediaSlots(section);
    expect(slots.map(({ id }) => id)).toEqual(materialMediaIds);
    expect(slots[0].asset).toBeUndefined();
    expect(slots[1].asset?.id).toBe("material-envelope");
  });
});
