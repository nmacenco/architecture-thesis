/**
 * Defense mode (plan Phase 8, D9): pure helpers that turn the scene stops
 * marked in the page (`data-stop`) into scroll targets and resolve which stop
 * a key press moves to. The client controller only measures the DOM and
 * applies the result.
 */

/**
 * How a stop is reached:
 * - `flow`: the element's top, under the chrome bar;
 * - `end`: a pinned scene's final state (curtain open, corner revealed, arch
 *   passed, lights on), so one key press shows a completed image;
 * - `step`: one step of a stepped pinned scene (an era); in a centred stepped
 *   scene (the arch readings) the step's middle at the middle of the window,
 *   where the controller makes it current;
 * - `reveal`: an interlude sentence fully lit (its top at 40 % of the window).
 * Without a running scene (small window, reduced motion), `end` and `step`
 * fall back to `flow`.
 */
export const stopKinds = ["flow", "end", "step", "reveal"] as const;
export type StopKind = (typeof stopKinds)[number];

export type StopMeasure = {
  kind: StopKind;
  /** Document top of the stop element (for `reveal`, of its sentence). */
  top: number;
  /** The pinned scene, only while it runs. */
  scene?: { top: number; height: number };
  step?: number;
  steps?: number;
  /** A centred stepped scene: the step element's height (its top is `top`). */
  centred?: { height: number };
};

export function parseStopKind(value: string | undefined): StopKind {
  return stopKinds.includes(value as StopKind) ? (value as StopKind) : "flow";
}

/** The reveal scene completes when its top reaches 40 % of the window (`getRevealProgress`). */
const revealComplete = 0.4;

/** Scroll position (clamped to the document) that shows a stop. */
export function getStopTarget(
  stop: StopMeasure,
  viewportHeight: number,
  offset: number,
  maxScroll: number,
): number {
  let target: number;
  const span = stop.scene ? Math.max(0, stop.scene.height - viewportHeight) : 0;

  if (stop.scene && stop.kind === "end") {
    target = Math.ceil(stop.scene.top + span);
  } else if (stop.scene && stop.kind === "step" && stop.centred) {
    target = Math.round(stop.top + stop.centred.height / 2 - viewportHeight / 2);
  } else if (stop.scene && stop.kind === "step") {
    const steps = stop.steps ?? 1;
    const step = Math.min(Math.max(stop.step ?? 0, 0), Math.max(steps - 1, 0));
    target = Math.round(stop.scene.top + (steps > 1 ? (span * step) / (steps - 1) : 0));
  } else if (stop.kind === "reveal") {
    target = Math.ceil(stop.top - viewportHeight * revealComplete);
  } else {
    target = Math.round(stop.top - offset);
  }

  return Math.min(Math.max(target, 0), Math.max(maxScroll, 0));
}

/**
 * The stop a move goes to, or null at either end. While the reader has not
 * scrolled by other means, `current` (the last stop reached) is authoritative,
 * so stops that share one scroll position (three rooms in a row) are still
 * visited one by one and a smooth scroll in progress does not repeat a stop.
 * Otherwise the move is resolved from the scroll position.
 */
export function getAdjacentStop(
  targets: readonly number[],
  scrollY: number,
  direction: 1 | -1,
  current: number | null,
  tolerance = 2,
): number | null {
  if (!targets.length) return null;

  if (current !== null && current >= 0 && current < targets.length) {
    const next = current + direction;
    return next >= 0 && next < targets.length ? next : null;
  }

  if (direction === 1) {
    const next = targets.findIndex((target) => target > scrollY + tolerance);
    return next === -1 ? null : next;
  }

  for (let index = targets.length - 1; index >= 0; index -= 1) {
    if (targets[index] < scrollY - tolerance) return index;
  }
  return null;
}

/** The stop shown at a scroll position: the last one reached, or the first. */
export function getStopAt(targets: readonly number[], scrollY: number, tolerance = 2): number {
  let found = 0;
  targets.forEach((target, index) => {
    if (target <= scrollY + tolerance) found = index;
  });
  return found;
}

export type DefenseAction = "next" | "previous" | "first" | "last" | "exit";

export type DefenseKeyEvent = {
  key: string;
  altKey?: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  /** The focused element: keys stay with fields and range inputs. */
  target?: { tagName?: string; isContentEditable?: boolean } | null;
  /** The key was pressed inside an open dialog (the diagram viewer): it stays there, Escape included. */
  inDialog?: boolean;
};

const keyActions: Record<string, DefenseAction> = {
  ArrowRight: "next",
  PageDown: "next",
  ArrowLeft: "previous",
  PageUp: "previous",
  Home: "first",
  End: "last",
  Escape: "exit",
};

const editableTags = new Set(["INPUT", "TEXTAREA", "SELECT"]);

/**
 * The action of a key press in defense mode. Space, the vertical arrows and
 * ordinary scrolling are never taken over; modified keys and keys typed into
 * a field or a range input are left alone (Escape still exits). Keys pressed
 * in an open dialog belong to it: there Escape closes the dialog, not the mode.
 */
export function getDefenseKeyAction(event: DefenseKeyEvent): DefenseAction | null {
  if (event.inDialog) return null;
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return null;
  const action = keyActions[event.key];
  if (!action) return null;
  if (action === "exit") return action;
  const target = event.target;
  if (target && (target.isContentEditable || editableTags.has(String(target.tagName).toUpperCase()))) return null;
  return action;
}

/** Fills the counter template ("Escena {current} de {total}"). */
export function formatStopCounter(template: string, current: number, total: number): string {
  return template.replace("{current}", String(current)).replace("{total}", String(total));
}
