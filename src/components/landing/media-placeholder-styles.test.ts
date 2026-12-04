import { describe, expect, it } from "vitest";
import {
  getMediaPlaceholderClasses,
  mediaPlaceholderVariantClasses,
} from "./media-placeholder-styles";

describe("media placeholder variants", () => {
  it("gives the hero one absolute positioning mode and one background", () => {
    const heroClasses = getMediaPlaceholderClasses("hero");

    expect(heroClasses.split(" ")).toContain("absolute");
    expect(heroClasses.split(" ")).not.toContain("relative");
    expect(heroClasses.match(/bg-\[linear-gradient/g)).toHaveLength(1);
  });

  // Regression (2026-12-04): a failed story picture passed `absolute inset-0` over the
  // default variant's `relative min-h-60`, so the placeholder fell below the ratio
  // spacer and doubled the frame height.
  it("lets a failed story picture fill its reserved frame without a minimum height", () => {
    const classes = getMediaPlaceholderClasses("fill").split(" ");

    expect(classes).toContain("absolute");
    expect(classes).toContain("inset-0");
    expect(classes).not.toContain("relative");
    expect(classes.some((name) => name.startsWith("min-h-") && name !== "min-h-0")).toBe(false);
  });

  it("keeps every variant complete instead of layering conflicting overrides", () => {
    for (const variant of Object.keys(mediaPlaceholderVariantClasses) as Array<
      keyof typeof mediaPlaceholderVariantClasses
    >) {
      const classes = getMediaPlaceholderClasses(variant);

      expect(classes).toMatch(/\b(?:absolute|relative)\b/);
      expect(classes.match(/bg-\[linear-gradient/g)).toHaveLength(1);
    }
  });
});
