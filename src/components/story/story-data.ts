import type {
  LandingAct,
  LandingActTone,
  LandingInterlude,
  LandingSection,
  LandingSectionId,
} from "@/content/landing-page";

export type StoryAct = {
  id: string;
  tone: LandingActTone;
  labelKey: string;
  card?: { numeralKey?: string; titleKey: string; introKey: string };
  anchor: string;
  sections: LandingSection[];
};

/** Anchor of an act wrapper; also the target of the act index and skip link. */
export const getActAnchor = (actId: string): string => `act-${actId}`;

/**
 * Resolve declared acts to their enabled sections in manifest order.
 * Acts without an enabled section are omitted so the index never points to an
 * empty wrapper.
 */
export function resolveStoryActs(
  acts: readonly LandingAct[],
  sections: readonly LandingSection[],
): StoryAct[] {
  return acts.flatMap((act) => {
    const resolved = sections.filter(
      (section) => section.enabled && act.sectionIds.includes(section.id),
    );
    if (!resolved.length) return [];
    return [{
      id: act.id,
      tone: act.tone,
      labelKey: act.labelKey,
      card: act.titleKey && act.introKey
        ? { numeralKey: act.numeralKey, titleKey: act.titleKey, introKey: act.introKey }
        : undefined,
      anchor: getActAnchor(act.id),
      sections: resolved,
    }];
  });
}

/**
 * Structural problems between acts and sections: each section must belong to
 * exactly one act, and concatenating the acts must reproduce manifest order.
 */
export function getActCoverageIssues(
  acts: readonly LandingAct[],
  sections: readonly Pick<LandingSection, "id">[],
): string[] {
  const issues: string[] = [];
  const sectionIds = sections.map(({ id }) => id);
  const assigned = acts.flatMap(({ sectionIds: ids }) => ids);
  const actIds = acts.map(({ id }) => id);

  if (new Set(actIds).size !== actIds.length) issues.push("duplicate act id");
  for (const id of assigned) {
    if (!sectionIds.includes(id)) issues.push(`unknown section in act: ${id}`);
  }
  for (const id of sectionIds) {
    const count = assigned.filter((candidate) => candidate === id).length;
    if (count === 0) issues.push(`section without act: ${id}`);
    if (count > 1) issues.push(`section in several acts: ${id}`);
  }
  if (!issues.length && assigned.join("|") !== sectionIds.join("|")) {
    issues.push("act order differs from section order");
  }
  for (const act of acts) {
    if (!act.sectionIds.length) issues.push(`empty act: ${act.id}`);
  }
  return issues;
}

/**
 * The acts of the play proper, as the curtain announces them: every resolved
 * act except the opening frame (the curtain) and the closing one (the epilogue).
 */
export function getPlayActs(acts: readonly StoryAct[]): StoryAct[] {
  return acts.length > 2 ? acts.slice(1, -1) : [];
}

export function getInterludesAfter(
  sectionId: LandingSectionId,
  interludes: readonly LandingInterlude[],
): LandingInterlude[] {
  return interludes.filter((interlude) => interlude.afterSectionId === sectionId);
}

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Progress (0–1) of a sticky scene: 0 when its top reaches the viewport top,
 * 1 when its bottom reaches the viewport bottom. A scene no taller than the
 * viewport is complete as soon as its top has been reached.
 */
export function getSceneProgress(top: number, height: number, viewportHeight: number): number {
  const span = height - viewportHeight;
  if (span <= 0) return top <= 0 ? 1 : 0;
  return clamp(-top / span);
}

/**
 * Progress (0–1) of an element read in ordinary flow (no pinning): 0 while its
 * top is below 90 % of the viewport, 1 once its top reaches 40 %, so a
 * centred sentence is complete by the time it sits in the middle of the window.
 */
export function getRevealProgress(top: number, viewportHeight: number): number {
  if (viewportHeight <= 0) return 1;
  return clamp((viewportHeight * 0.9 - top) / (viewportHeight * 0.5));
}

/** Overall reading progress (0–1) of the document. */
export function getJourneyProgress(scrollY: number, scrollHeight: number, viewportHeight: number): number {
  const span = scrollHeight - viewportHeight;
  if (span <= 0) return 1;
  return clamp(scrollY / span);
}

/** Scroll-linked scenes need room: small or short viewports keep the final state. */
export const sceneViewportGate = { minWidth: 1024, minHeight: 700 } as const;

/**
 * Index of the active step in a stepped scene (for example, the timeline era
 * whose large year is shown): the nearest of `count` evenly spaced stops.
 */
export function getActiveStep(progress: number, count: number): number {
  if (count <= 1) return 0;
  return Math.round(clamp(progress) * (count - 1));
}

/**
 * Index of the active step in a centred stepped scene (the arch readings, as in
 * the prototype): the step crossing the line (the middle of the window), or
 * the nearest one when the line falls between or outside them.
 */
export function getCentredStep(steps: readonly { top: number; bottom: number }[], line: number): number {
  const crossing = steps.findIndex(({ top, bottom }) => top <= line && bottom > line);
  if (crossing >= 0) return crossing;
  let best = 0;
  let bestDistance = Number.POSITIVE_INFINITY;
  steps.forEach(({ top, bottom }, index) => {
    const distance = line < top ? top - line : line - bottom;
    if (distance < bestDistance) {
      best = index;
      bestDistance = distance;
    }
  });
  return best;
}

export function canAnimateScenes(width: number, height: number, reducedMotion: boolean): boolean {
  return !reducedMotion && width >= sceneViewportGate.minWidth && height >= sceneViewportGate.minHeight;
}

/** A tone wrapper's vertical extent in the window. */
export type ToneBand = { tone: LandingActTone; top: number; bottom: number };

/**
 * The stage tone: the tone of the innermost wrapper that crosses the line
 * (the middle of the window). Bands come in document order, so a nested
 * wrapper (the night part of Act IV) follows and wins over its act.
 */
export function getStageTone(bands: readonly ToneBand[], line: number): LandingActTone | undefined {
  let tone: LandingActTone | undefined;
  for (const band of bands) {
    if (band.top <= line && band.bottom > line) tone = band.tone;
  }
  return tone;
}
