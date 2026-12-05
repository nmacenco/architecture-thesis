import type { LandingSection } from "@/content/landing-page";

export function getPhysicalModelMediaSlots(section: LandingSection) {
  if (!section.enabled) return [];

  const general = section.assets.find((asset) => asset.id === "model-general");
  const detail = section.assets.find((asset) => asset.id === "model-detail");

  return [
    { id: "model-general", asset: general },
    ...(detail ? [{ id: "model-detail", asset: detail }] : []),
  ];
}
