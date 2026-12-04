import { describe, expect, it } from "vitest";
import type { LandingSection } from "../../content/landing-page";
import { getExperienceBeats, getExperienceDiagram, getExperienceItems } from "./experience-section-data";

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

  it("reads the three beats by role and leaves a missing beat empty", () => {
    const beats = getExperienceBeats({
      sharedGround: { title: "Shared", body: "Ground." },
      manyWaysToInhabit: { title: "Route", body: "Conceptual." },
    });
    expect(beats.sharedGround).toEqual({ title: "Shared", body: "Ground." });
    expect(beats.route?.title).toBe("Route");
    expect(beats.handoff).toBeUndefined();
  });
});
