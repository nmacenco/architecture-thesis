"use client";

import { useEffect, useRef, useState } from "react";
import {
  formatStopCounter,
  getAdjacentStop,
  getDefenseKeyAction,
  getStopAt,
  getStopTarget,
  parseStopKind,
  type StopMeasure,
} from "./defense-data";
import { motionChangeEvent, motionIsFull } from "./motion-preference";

export type DefenseModeLabels = {
  toggle: string;
  exit: string;
  /** "Escena {current} de {total}": the placeholders are filled here. */
  counter: string;
  fullscreen: string;
};

const docTop = (element: Element) => element.getBoundingClientRect().top + window.scrollY;

function measureStop(element: HTMLElement): StopMeasure {
  const kind = parseStopKind(element.dataset.stopAt);
  if (kind === "reveal") {
    return { kind, top: docTop(element.querySelector('[data-scene="reveal"]') ?? element) };
  }
  if (kind === "end" || kind === "step") {
    const scene = kind === "end"
      ? element.closest<HTMLElement>("[data-scene]")
      : element.parentElement?.closest<HTMLElement>("[data-scene]");
    const running = scene?.hasAttribute("data-scene-active");
    return {
      kind,
      top: docTop(element),
      scene: running && scene ? { top: docTop(scene), height: scene.offsetHeight } : undefined,
      step: Number(element.dataset.stopStep ?? 0),
      steps: scene?.querySelectorAll("[data-scene-step]").length ?? 1,
      centred: scene?.dataset.sceneSteps === "center" ? { height: element.offsetHeight } : undefined,
    };
  }
  return { kind, top: docTop(element) };
}

/** The element focus moves to: the stop's heading, or the stop itself. */
function getFocusTarget(stop: HTMLElement): HTMLElement {
  if (stop.matches("h1, h2, h3, h4")) return stop;
  return stop.querySelector<HTMLElement>("h1, h2, h3, h4") ?? stop;
}

function readStops() {
  const stops = Array.from(document.querySelectorAll<HTMLElement>("[data-stop]"));
  const viewportHeight = window.innerHeight;
  const offset = document.querySelector(".story-chrome-bar")?.getBoundingClientRect().height ?? 0;
  const maxScroll = document.documentElement.scrollHeight - viewportHeight;
  const targets = stops.map((stop) => getStopTarget(measureStop(stop), viewportHeight, offset, maxScroll));
  return { stops, targets };
}

/**
 * Defense mode (D9): an opt-in way to present the story scene by scene with
 * the keyboard or a presentation remote. Off by default; while on, →/PageDown
 * and ←/PageUp move between the scene stops marked in the page, Home/End go to
 * the first and last, focus moves to each stop's heading, a counter shows the
 * position and Esc exits. Space, the vertical arrows and ordinary scrolling
 * are never taken over. Without JavaScript and below 1024 px the toggle is not
 * shown.
 */
export function DefenseMode({ labels }: { labels: DefenseModeLabels }) {
  const [on, setOn] = useState(false);
  const [position, setPosition] = useState<{ current: number; total: number }>({ current: 0, total: 0 });
  const [fullscreen, setFullscreen] = useState(false);
  /** The last stop reached by a key, until the reader scrolls by other means. */
  const currentRef = useRef<number | null>(null);

  useEffect(() => {
    const sync = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    let frame = 0;
    currentRef.current = null;
    root.setAttribute("data-defense", "");

    const updateFromScroll = () => {
      frame = 0;
      const { targets } = readStops();
      const index = currentRef.current ?? getStopAt(targets, window.scrollY);
      setPosition({ current: targets.length ? index + 1 : 0, total: targets.length });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(updateFromScroll);
    };
    const release = () => {
      currentRef.current = null;
    };

    const go = (index: number, stops: HTMLElement[], targets: number[]) => {
      currentRef.current = index;
      stops.forEach((stop, stopIndex) => stop.toggleAttribute("data-stop-current", stopIndex === index));
      window.scrollTo({ top: targets[index], behavior: motionIsFull() ? "smooth" : "instant" });
      const focusTarget = getFocusTarget(stops[index]);
      if (!focusTarget.hasAttribute("tabindex")) {
        focusTarget.setAttribute("tabindex", "-1");
        focusTarget.setAttribute("data-stop-focus", "");
      }
      focusTarget.focus({ preventScroll: true });
      setPosition({ current: index + 1, total: targets.length });
    };

    const onKey = (event: KeyboardEvent) => {
      const target = event.target instanceof HTMLElement ? event.target : null;
      const action = event.defaultPrevented
        ? null
        : getDefenseKeyAction({
            key: event.key,
            altKey: event.altKey,
            ctrlKey: event.ctrlKey,
            metaKey: event.metaKey,
            shiftKey: event.shiftKey,
            target,
            inDialog: Boolean(target?.closest("dialog[open]")),
          });
      if (!action) {
        // Any other key (Space, the vertical arrows, Tab) may move the page.
        if (!["Shift", "Control", "Alt", "Meta"].includes(event.key)) release();
        return;
      }
      event.preventDefault();
      if (action === "exit") {
        setOn(false);
        return;
      }
      const { stops, targets } = readStops();
      if (!targets.length) return;
      const index =
        action === "first" ? 0
        : action === "last" ? targets.length - 1
        : getAdjacentStop(targets, window.scrollY, action === "next" ? 1 : -1, currentRef.current);
      if (index !== null) go(index, stops, targets);
    };

    updateFromScroll();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    window.addEventListener("pointerdown", release);
    window.addEventListener(motionChangeEvent, schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
      window.removeEventListener("pointerdown", release);
      window.removeEventListener(motionChangeEvent, schedule);
      root.removeAttribute("data-defense");
      document.querySelectorAll("[data-stop-current]").forEach((stop) => stop.removeAttribute("data-stop-current"));
      document.querySelectorAll("[data-stop-focus]").forEach((element) => {
        element.removeAttribute("tabindex");
        element.removeAttribute("data-stop-focus");
      });
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    };
  }, [on]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    else void document.documentElement.requestFullscreen().catch(() => undefined);
  };

  return (
    <div className="story-defense">
      <button aria-pressed={on} className="story-defense-button" onClick={() => setOn((value) => !value)} type="button">
        {labels.toggle}
      </button>
      {on ? (
        <>
          <p className="story-defense-counter">{formatStopCounter(labels.counter, position.current, position.total)}</p>
          {/* Rendered only after a click, so reading the document here cannot mismatch hydration. */}
          {document.fullscreenEnabled ? (
            <button aria-pressed={fullscreen} className="story-defense-button story-defense-fullscreen" onClick={toggleFullscreen} type="button">
              {labels.fullscreen}
            </button>
          ) : null}
          <p className="story-defense-hint">{labels.exit}</p>
        </>
      ) : null}
    </div>
  );
}
