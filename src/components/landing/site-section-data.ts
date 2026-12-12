import type { LandingAsset, LandingSection } from "@/content/landing-page";

export type SiteFact = {
  label: string;
  value: string;
  verification?: string;
};

/**
 * `scene` slots stay owned by `site` but are staged elsewhere by reference: the
 * 1885 corner photograph is the curtain backdrop and the first half of the
 * same-corner scene in `history`; the aerial is the existing volumetry in
 * `process` and the "before" of the programme comparison. Since the author
 * review of 2026-12-12 the site module renders only its `context` maps.
 */
export const siteMediaSlots = [
  { id: "site-regional-map", required: true, group: "context" },
  { id: "site-location-plan", required: true, group: "context" },
  { id: "site-aerial", required: false, group: "scene" },
  { id: "site-historical", required: true, group: "scene" },
] as const;

export type SiteMediaId = (typeof siteMediaSlots)[number]["id"];
export type SiteMediaGroup = (typeof siteMediaSlots)[number]["group"];

export type SiteMediaSlot = {
  id: SiteMediaId;
  required: boolean;
  group: SiteMediaGroup;
  asset?: LandingAsset;
};

export function getSiteConditions(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return value.filter(
    (condition): condition is string =>
      typeof condition === "string" && condition.trim().length > 0,
  );
}

export function getSiteFacts(value: unknown): SiteFact[] {
  if (!Array.isArray(value)) return [];

  return value.filter((fact): fact is SiteFact => {
    if (typeof fact !== "object" || fact === null) return false;

    const candidate = fact as Record<string, unknown>;
    return (
      typeof candidate.label === "string" &&
      candidate.label.trim().length > 0 &&
      typeof candidate.value === "string" &&
      candidate.value.trim().length > 0
    );
  });
}

export function getSiteMediaSlots(section: LandingSection): SiteMediaSlot[] {
  return siteMediaSlots
    .map((slot) => ({
      ...slot,
      asset: section.assets.find((asset) => asset.id === slot.id),
    }))
    .filter((slot) => slot.required || slot.asset !== undefined);
}

export function canPreviewSiteCandidate(
  asset: LandingAsset | undefined,
): boolean {
  return Boolean(
    asset?.status === "candidate" &&
      asset.src?.startsWith("/") &&
      !asset.src.startsWith("//"),
  );
}
