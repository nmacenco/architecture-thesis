import type { LandingAsset, LandingSection } from "@/content/landing-page";

export type ProcessArcPrinciple = {
  name: string;
  description: string;
};

/**
 * The research sequence spans three acts (D1): the timeline opens Act I in
 * `history`, diagnosis, valuation and criteria stay in `process` (Act II) and
 * the arc reinterpretation opens Act III in `arc`. Asset IDs are unchanged.
 */
export const historyMediaSlots = [{ id: "process-history", required: true }] as const;

export const processMediaSlots = [
  { id: "process-diagnosis", required: true },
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

export function getProcessArcPrinciples(value: unknown): ProcessArcPrinciple[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item) => {
    if (typeof item !== "object" || item === null) return [];

    const candidate = item as Record<string, unknown>;
    if (
      typeof candidate.name !== "string" ||
      candidate.name.trim().length === 0 ||
      typeof candidate.description !== "string" ||
      candidate.description.trim().length === 0
    ) {
      return [];
    }

    return [{ name: candidate.name, description: candidate.description }];
  });
}
