import type { LandingAsset, LandingSection } from "@/content/landing-page";

export type HistoryEra = {
  id: string;
  mark: string;
  caption: string;
  /** The event or date still needs the authors' confirmation. */
  needsConfirmation: boolean;
  asset?: LandingAsset;
};

const eraIdPattern = /^era-[1-9][0-9]*$/;
const isText = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;

/**
 * Validates the catalog eras and pairs each one with its `history-<id>` asset.
 * Malformed or duplicated entries are dropped, so one bad entry never shifts
 * the photographs of the others.
 */
export function getHistoryEras(value: unknown, section: Pick<LandingSection, "assets">): HistoryEra[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();

  return value.flatMap((entry): HistoryEra[] => {
    if (typeof entry !== "object" || entry === null) return [];
    const { id, mark, caption, verification } = entry as Record<string, unknown>;
    if (!isText(id) || !eraIdPattern.test(id) || seen.has(id) || !isText(mark) || !isText(caption)) return [];
    seen.add(id);
    return [{
      id,
      mark,
      caption,
      needsConfirmation: verification === "pending",
      asset: section.assets.find((asset) => asset.id === `history-${id}`),
    }];
  });
}
