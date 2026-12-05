/**
 * Motion opt-in (prototype recovery, Phase 5; ADR 2026-12-05). A visitor whose
 * system asks for reduced motion sees the complete static reading, and may
 * choose the full experience on this site only. The choice is stored in
 * `localStorage`; `<html data-motion="full|reduced">` carries the result for
 * CSS (the `scene` variant) and the controllers.
 */

export const motionStorageKey = "tomba-motion";
export const motionChangeEvent = "tomba-motion-change";
const noticeDismissKey = "tomba-motion-notice";

export type MotionMode = "full" | "reduced";

/** Full motion unless the system asks to reduce it and the visitor has not opted in. */
export function resolveMotion(systemReduces: boolean, optedIn: boolean): MotionMode {
  return !systemReduces || optedIn ? "full" : "reduced";
}

export type MotionNoticeKind = "reduced" | "short" | null;

/**
 * Which notice to show: the reduced-version notice when the system reduces
 * motion and the visitor has not opted in; the short-window notice on a
 * desktop-wide window too short for the scenes (R3). Never on narrow windows,
 * whose linear reading is the designed one, and never once dismissed.
 */
export function getMotionNotice(input: {
  systemReduces: boolean;
  optedIn: boolean;
  dismissed: boolean;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
}): MotionNoticeKind {
  if (input.dismissed || input.width < input.minWidth) return null;
  if (resolveMotion(input.systemReduces, input.optedIn) === "reduced") return "reduced";
  return input.height < input.minHeight ? "short" : null;
}

/**
 * Runs in <head> before the first paint (R1), so an opted-in visitor's page
 * is laid out for the scenes from the start. Kept tiny and free of input.
 */
export const motionBootScript = `(function(){var d=document.documentElement,o=false;try{o=localStorage.getItem("${motionStorageKey}")==="full"}catch(e){}var r=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;d.setAttribute("data-motion",!r||o?"full":"reduced")})();`;

export const reduceQuery = "(prefers-reduced-motion: reduce)";

const safely = <T,>(read: () => T, fallback: T): T => {
  try {
    return read();
  } catch {
    return fallback;
  }
};

export const systemReducesMotion = () => window.matchMedia(reduceQuery).matches;
export const readOptIn = () => safely(() => window.localStorage.getItem(motionStorageKey) === "full", false);
export const readNoticeDismissed = () => safely(() => window.sessionStorage.getItem(noticeDismissKey) === "1", false);

/** Sets `<html data-motion>` from the system and the stored choice, and tells the controllers. */
export function applyMotion(): MotionMode {
  const mode = resolveMotion(systemReducesMotion(), readOptIn());
  const root = document.documentElement;
  if (root.dataset.motion !== mode) {
    root.dataset.motion = mode;
    window.dispatchEvent(new Event(motionChangeEvent));
  }
  return mode;
}

export function setOptIn(optedIn: boolean): MotionMode {
  safely(() => {
    if (optedIn) window.localStorage.setItem(motionStorageKey, "full");
    else window.localStorage.removeItem(motionStorageKey);
  }, undefined);
  return applyMotion();
}

export function dismissNotice() {
  safely(() => window.sessionStorage.setItem(noticeDismissKey, "1"), undefined);
}

/** Whether scenes may move: the resolved mode, read from the page. */
export const motionIsFull = () => document.documentElement.dataset.motion === "full";

