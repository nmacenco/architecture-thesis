import { describe, expect, it } from "vitest";
import type { LandingAsset } from "../../content/landing-page";
import { canPreviewLandingCandidate, getLandingMediaState, getPlaceholderLabelKey } from "./media-state";

function asset(overrides: Partial<LandingAsset> = {}): LandingAsset {
  return {
    id: "example-media",
    src: null,
    type: "render",
    altKey: "landing.example.assets.media.alt",
    credit: null,
    status: "pending",
    required: true,
    ...overrides,
  };
}

describe("landing media state", () => {
  it("renders only approved project-relative media as final", () => {
    expect(getLandingMediaState(asset({ status: "approved", src: "/media.webp" }))).toBe(
      "approved",
    );
  });

  it("keeps pending and candidate media as placeholders", () => {
    expect(getLandingMediaState(asset())).toBe("pending");
    expect(
      getLandingMediaState(asset({ status: "candidate", src: "/candidate.webp" })),
    ).toBe("pending");
  });

  it("uses the unavailable state for absent or malformed approved media", () => {
    expect(getLandingMediaState(undefined)).toBe("unavailable");
    expect(getLandingMediaState(asset({ status: "unavailable" }))).toBe("unavailable");
    expect(getLandingMediaState(asset({ status: "approved", src: null }))).toBe(
      "unavailable",
    );
    expect(
      getLandingMediaState(
        asset({ status: "approved", src: "https://example.com/media.webp" }),
      ),
    ).toBe("unavailable");
  });

  it("permits only project-relative candidate previews", () => {
    expect(canPreviewLandingCandidate(asset({ status: "candidate", src: "/image.svg" }))).toBe(true);
    expect(canPreviewLandingCandidate(asset({ status: "candidate", src: "//example.com/image.svg" }))).toBe(false);
    expect(canPreviewLandingCandidate(asset({ status: "candidate", src: null }))).toBe(false);
    expect(canPreviewLandingCandidate(asset({ status: "approved", src: "/image.svg" }))).toBe(false);
  });

  it("labels a pending reservation with its own key, never an unavailable one", () => {
    const custom = asset({ placeholderKey: "landing.media.toCompleteLabel" });
    expect(getPlaceholderLabelKey(custom, "pending")).toBe("landing.media.toCompleteLabel");
    expect(getPlaceholderLabelKey(asset(), "pending")).toBe("landing.media.pendingLabel");
    expect(getPlaceholderLabelKey(custom, "unavailable")).toBe("landing.media.unavailableLabel");
    expect(getPlaceholderLabelKey(undefined, "pending")).toBe("landing.media.pendingLabel");
  });
});
