import { describe, expect, it } from "vitest";
import type { LandingSection } from "../../content/landing-page";
import { getLandingSection } from "../../content/landing-page";
import { getPhysicalModelMediaSlots } from "./physical-model-section-data";

describe("physical model section data", () => {
  it("provides no media while the manifest section is disabled", () => {
    expect(getPhysicalModelMediaSlots(getLandingSection("physical-model"))).toEqual([]);
  });

  it("retains the required frame and omits an absent optional detail when enabled", () => {
    const section = {
      ...getLandingSection("physical-model"),
      enabled: true,
      assets: [],
    } as LandingSection;
    expect(getPhysicalModelMediaSlots(section)).toEqual([
      { id: "model-general", asset: undefined },
    ]);
  });
});
