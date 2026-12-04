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

/**
 * The tones an interlude fades from and into: the tone of the act it sits in,
 * and the next act's tone when it follows that act's last enabled section.
 */
export function getInterludeTones(
  acts: readonly Pick<StoryAct, "tone" | "sections">[],
  actIndex: number,
  sectionId: LandingSectionId,
): { from: LandingActTone; to: LandingActTone } | undefined {
  const act = acts[actIndex];
  if (!act) return undefined;
  const isLast = act.sections.at(-1)?.id === sectionId;
  return { from: act.tone, to: isLast ? (acts[actIndex + 1]?.tone ?? act.tone) : act.tone };
}

/**
 * The tone an act card fades in from: the previous act's tone, unless an
 * interlude closes that act (the interlude already fades into this act) or
 * both acts share a tone.
 */
export function getActEntryTone(
  acts: readonly Pick<StoryAct, "tone" | "sections">[],
  actIndex: number,
  interludes: readonly LandingInterlude[],
): LandingActTone | undefined {
  const previous = acts[actIndex - 1];
  const current = acts[actIndex];
  const last = previous?.sections.at(-1);
  if (!previous || !current || !last) return undefined;
  if (getInterludesAfter(last.id, interludes).length > 0) return undefined;
  return previous.tone === current.tone ? undefined : previous.tone;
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

export function canAnimateScenes(width: number, height: number, reducedMotion: boolean): boolean {
  return !reducedMotion && width >= sceneViewportGate.minWidth && height >= sceneViewportGate.minHeight;
}
