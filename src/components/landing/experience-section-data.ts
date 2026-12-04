import type { LandingSection } from "@/content/landing-page";
import { getBeatCopy } from "./narrative-copy";

export function getExperienceItems(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is string => typeof item === "string" && item.trim().length > 0,
  );
}

export function getExperienceDiagram(section: LandingSection) {
  return section.assets.find((asset) => asset.id === "journey-circulation");
}

/** The three experience beats, by role: who meets, the conceptual route, the handoff to the proposal. */
export function getExperienceBeats(narrative: unknown) {
  return {
    sharedGround: getBeatCopy(narrative, "sharedGround"),
    route: getBeatCopy(narrative, "manyWaysToInhabit"),
    handoff: getBeatCopy(narrative, "publicSpaceHandoff"),
  };
}
