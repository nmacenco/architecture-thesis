import type { LandingAsset } from "@/content/landing-page";

export type LandingMediaState = "approved" | "pending" | "unavailable";

export function getLandingMediaState(
  asset: LandingAsset | undefined,
): LandingMediaState {
  if (
    asset?.status === "approved" &&
    asset.src?.startsWith("/") &&
    !asset.src.startsWith("//")
  ) {
    return "approved";
  }

  if (!asset || asset.status === "unavailable" || asset.status === "approved") {
    return "unavailable";
  }

  return "pending";
}

/**
 * The catalog key of a reservation's label: the asset's own `placeholderKey`
 * while it is pending ("Imagen a completar"), otherwise the generic pending or
 * unavailable label.
 */
export function getPlaceholderLabelKey(asset: LandingAsset | undefined, state: LandingMediaState): string {
  if (state === "unavailable") return "landing.media.unavailableLabel";
  return asset?.placeholderKey ?? "landing.media.pendingLabel";
}

export function canPreviewLandingCandidate(
  asset: LandingAsset | undefined,
): boolean {
  return Boolean(
    asset?.status === "candidate" &&
      asset.src?.startsWith("/") &&
      !asset.src.startsWith("//"),
  );
}
