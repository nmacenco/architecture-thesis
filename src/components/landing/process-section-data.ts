import type { LandingAsset, LandingSection } from "@/content/landing-page";

/**
 * The research sequence spans three acts (D1): the timeline opens Act I in
 * `history`, diagnosis, valuation and criteria stay in `process` (Act II) and
 * the arc reinterpretation opens Act III in `arc`. Asset IDs are unchanged.
 */
export const historyMediaSlots = [{ id: "process-history", required: true }] as const;

export const processMediaSlots = [
  { id: "process-diagnosis-photo", required: true },
  { id: "process-heritage-value", required: true },
  { id: "process-intervention", required: true },
] as const;

export const arcMediaSlots = [{ id: "process-arc", required: true }] as const;

type StageSlots =
  | typeof historyMediaSlots
  | typeof processMediaSlots
  | typeof arcMediaSlots;

export type ProcessMediaId = StageSlots[number]["id"];

export type ProcessStage = {
  id: ProcessMediaId;
  asset?: LandingAsset;
  label?: string;
};

export function canPreviewProcessCandidate(
  asset: LandingAsset | undefined,
): boolean {
  return Boolean(
    asset?.status === "candidate" &&
      asset.src?.startsWith("/") &&
      !asset.src.startsWith("//"),
  );
}

export function getProcessStages(
  section: LandingSection,
  value: unknown,
  slots: StageSlots = processMediaSlots,
): ProcessStage[] {
  const labels = Array.isArray(value) ? value : typeof value === "string" && slots.length === 1 ? [value] : [];

  return slots.map((slot, index) => {
    const label = labels[index];

    return {
      id: slot.id,
      asset: section.assets.find((asset) => asset.id === slot.id),
      label:
        typeof label === "string" && label.trim().length > 0
          ? label
          : undefined,
    };
  });
}

export type ProcessListEntry<Id extends string = string> = {
  id: Id;
  name: string;
  description: string;
};

export const processPathologyIds = ["physical", "mechanical", "biological", "anthropic"] as const;
export const processCriterionIds = ["conserve", "intervene", "demolish"] as const;
export type ProcessCriterionId = (typeof processCriterionIds)[number];

/**
 * The reading order after the architect review (2026-12-06): what exists is
 * valued first, then what is conserved, intervened or demolished is decided,
 * then the existing volumetry is shown. They are the three options of the
 * process selector; each borrows its diagram through a manifest `sceneMedia` slot.
 */
export const processSequence = [
  { id: "valuation", slot: "valuation" },
  { id: "conservation", slot: "conservation" },
  { id: "volumetry", slot: "existingVolume" },
] as const;

export type ProcessSequenceId = (typeof processSequence)[number]["id"];

const isText = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;

/**
 * Validates catalog entries `{id, name, description}` against known IDs, in
 * catalog order. Unknown, duplicated or incomplete entries are dropped, so a
 * bad entry never pairs another entry's text with the wrong diagram.
 */
function getKnownEntries<Id extends string>(value: unknown, ids: readonly Id[]): ProcessListEntry<Id>[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();

  return value.flatMap((entry): ProcessListEntry<Id>[] => {
    if (typeof entry !== "object" || entry === null) return [];
    const { id, name, description } = entry as Record<string, unknown>;
    if (typeof id !== "string" || !ids.includes(id as Id) || seen.has(id) || !isText(name) || !isText(description)) {
      return [];
    }
    seen.add(id);
    return [{ id: id as Id, name, description }];
  });
}

export const getProcessPathologies = (value: unknown) => getKnownEntries(value, processPathologyIds);
export const getProcessCriteria = (value: unknown) => getKnownEntries(value, processCriterionIds);
