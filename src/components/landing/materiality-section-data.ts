import type { LandingSection } from "@/content/landing-page";

export type MaterialEntry = { name: string; description: string };

/**
 * The structure sheet is rendered here; the envelope (escantillón) sheet is
 * owned here but staged in `proposal`. The sustainability and acoustics
 * diagrams were withdrawn in the author review of 2026-12-12.
 */
export const materialMediaIds = [
  "material-structure",
  "material-envelope",
] as const;

export type MaterialMediaId = (typeof materialMediaIds)[number];

export function getMaterialEntries(value: unknown): MaterialEntry[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (typeof item !== "object" || item === null) return [];
    const candidate = item as Record<string, unknown>;
    if (
      typeof candidate.name !== "string" ||
      candidate.name.trim().length === 0 ||
      typeof candidate.description !== "string" ||
      candidate.description.trim().length === 0
    ) return [];
    return [{ name: candidate.name, description: candidate.description }];
  });
}

export function getMaterialMediaSlots(section: LandingSection) {
  return materialMediaIds.map((id) => ({
    id,
    asset: section.assets.find((asset) => asset.id === id),
  }));
}
