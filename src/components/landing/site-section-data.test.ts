import { describe, expect, it } from "vitest";
import type { LandingAsset, LandingSection } from "../../content/landing-page";
import {
  canPreviewSiteCandidate,
  getSiteConditions,
  getSiteFacts,
  getSiteMediaSlots,
} from "./site-section-data";

function asset(id: string, required: boolean): LandingAsset {
  return {
    id,
    src: null,
    type: "photograph",
    altKey: `landing.site.assets.${id}.alt`,
    credit: null,
    status: "pending",
    required,
  };
}

function section(assets: LandingAsset[]): LandingSection {
  return {
    id: "site",
    name: "Context and site",
    translationKey: "landing.site",
    enabled: true,
    navigation: {
      included: true,
      anchor: "site",
      labelKey: "landing.site.navLabel",
    },
    textKeys: {},
    assets,
  };
}

describe("site section data", () => {
  it("keeps valid conditions while tolerating empty and malformed collections", () => {
    expect(getSiteConditions(["Transit", "", 3, "Heritage"])).toEqual([
      "Transit",
      "Heritage",
    ]);
    expect(getSiteConditions([])).toEqual([]);
    expect(getSiteConditions("Transit")).toEqual([]);
  });

  it("keeps only facts with readable labels and values", () => {
    expect(
      getSiteFacts([
        { label: "Area", value: "100 m²", verification: "pending" },
        { label: "", value: "Missing label" },
        { label: "Missing value" },
        null,
      ]),
    ).toEqual([{ label: "Area", value: "100 m²", verification: "pending" }]);
    expect(getSiteFacts([])).toEqual([]);
  });

  it("retains missing required slots and omits an absent optional aerial", () => {
    const slots = getSiteMediaSlots(section([asset("site-regional-map", true)]));

    expect(slots.map(({ id }) => id)).toEqual([
      "site-regional-map",
      "site-location-plan",
      "site-historical",
      "site-current",
    ]);
    expect(slots.find(({ id }) => id === "site-location-plan")?.asset).toBeUndefined();
  });

  it("stages the 1885 corner photograph in the curtain and corner scenes, not in the site photographs", () => {
    const slots = getSiteMediaSlots(section([asset("site-historical", true), asset("site-current", true)]));
    expect(slots.filter(({ group }) => group === "photographs").map(({ id }) => id)).toEqual(["site-current"]);
    expect(slots.find(({ id }) => id === "site-historical")?.group).toBe("scene");
  });

  it("preserves the optional aerial when its manifest slot exists", () => {
    const slots = getSiteMediaSlots(
      section([
        asset("site-regional-map", true),
        asset("site-location-plan", true),
        asset("site-aerial", false),
        asset("site-historical", true),
        asset("site-current", true),
      ]),
    );

    expect(slots.map(({ id }) => id)).toEqual([
      "site-regional-map",
      "site-location-plan",
      "site-aerial",
      "site-historical",
      "site-current",
    ]);
  });

  it("previews only project-relative candidate sources", () => {
    expect(
      canPreviewSiteCandidate({
        ...asset("site-regional-map", true),
        src: "/images/site/map.svg",
        status: "candidate",
      }),
    ).toBe(true);
    expect(
      canPreviewSiteCandidate({
        ...asset("site-regional-map", true),
        src: "https://example.com/map.svg",
        status: "candidate",
      }),
    ).toBe(false);
    expect(
      canPreviewSiteCandidate({
        ...asset("site-regional-map", true),
        src: "/images/site/map.svg",
        status: "approved",
      }),
    ).toBe(false);
  });
});
