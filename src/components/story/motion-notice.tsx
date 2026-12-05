"use client";

import { useEffect, useState } from "react";
import {
  dismissNotice,
  getMotionNotice,
  motionChangeEvent,
  readNoticeDismissed,
  readOptIn,
  reduceQuery,
  setOptIn,
  systemReducesMotion,
  type MotionNoticeKind,
} from "./motion-preference";
import { sceneViewportGate } from "./story-data";

export type MotionLabels = {
  reducedNotice: string;
  shortNotice: string;
  enable: string;
  disable: string;
  dismiss: string;
};

/** Re-reads the motion state whenever the system preference, the window or the choice changes. */
function useMotionState<T>(read: () => T, initial: T): T {
  const [state, setState] = useState<T>(initial);
  useEffect(() => {
    const update = () => setState(read());
    const media = window.matchMedia(reduceQuery);
    update();
    window.addEventListener("resize", update);
    window.addEventListener(motionChangeEvent, update);
    media.addEventListener("change", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener(motionChangeEvent, update);
      media.removeEventListener("change", update);
    };
  }, [read]);
  return state;
}

const readNotice = (): MotionNoticeKind =>
  getMotionNotice({
    systemReduces: systemReducesMotion(),
    optedIn: readOptIn(),
    dismissed: readNoticeDismissed(),
    width: window.innerWidth,
    height: window.innerHeight,
    ...sceneViewportGate,
  });

/**
 * Tells the visitor why they see the reduced version (their system asks for
 * reduced motion) and offers the full experience on this site; on a desktop
 * window too short for the scenes, suggests a taller window. Rendered only
 * after hydration, as a fixed panel, so it never shifts the page; it can be
 * dismissed for the session.
 */
export function MotionNotice({ labels }: { labels: MotionLabels }) {
  const kind = useMotionState(readNotice, null);
  const [closed, setClosed] = useState(false);
  if (!kind || closed) return null;

  return (
    <aside className="motion-notice" role="status">
      <p className="motion-notice-text">{kind === "reduced" ? labels.reducedNotice : labels.shortNotice}</p>
      <div className="motion-notice-actions">
        {kind === "reduced" ? (
          <button className="motion-notice-button" onClick={() => setOptIn(true)} type="button">
            {labels.enable}
          </button>
        ) : null}
        <button
          className="motion-notice-button"
          onClick={() => {
            dismissNotice();
            setClosed(true);
          }}
          type="button"
        >
          {labels.dismiss}
        </button>
      </div>
    </aside>
  );
}

const readToggle = (): "enable" | "disable" | null =>
  systemReducesMotion() ? (readOptIn() ? "disable" : "enable") : null;

/**
 * The lasting way to change the choice, in the act index: only when the
 * system asks for reduced motion, offering the full experience or the way
 * back to the reduced version.
 */
export function MotionToggle({ labels }: { labels: MotionLabels }) {
  const action = useMotionState(readToggle, null);
  if (!action) return null;
  return (
    <button className="story-index-motion" onClick={() => setOptIn(action === "enable")} type="button">
      {action === "enable" ? labels.enable : labels.disable}
    </button>
  );
}
