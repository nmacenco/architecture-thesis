import { describe, expect, it } from "vitest";
import type { LandingSection } from "../../content/landing-page";
import { getExperienceDiagram, getExperienceItems } from "./experience-section-data";

describe("experience section data", () => {
  it("keeps only nonempty localized labels", () => {
    expect(getExperienceItems(["City", " ", null, "Hall"])).toEqual([
      "City",
      "Hall",
    ]);
    expect(getExperienceItems(null)).toEqual([]);
  });

  it("resolves the required diagram by stable manifest identity", () => {
    const section = {
      assets: [
        { id: "other" },
        { id: "journey-circulation", src: null, status: "pending" },
      ],
    } as LandingSection;
    expect(getExperienceDiagram(section)?.id).toBe("journey-circulation");
    expect(getExperienceDiagram({ assets: [] } as unknown as LandingSection)).toBeUndefined();
  });
});
