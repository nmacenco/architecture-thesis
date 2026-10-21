import type { LandingSection } from "@/content/landing-page";

export function getExperienceItems(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is string => typeof item === "string" && item.trim().length > 0,
  );
}

export function getExperienceDiagram(section: LandingSection) {
  return section.assets.find((asset) => asset.id === "journey-circulation");
}
