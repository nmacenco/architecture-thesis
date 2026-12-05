"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { LandingActTone } from "@/content/landing-page";
import { DefenseMode, type DefenseModeLabels } from "./defense-mode";
import { MotionNotice, MotionToggle, type MotionLabels } from "./motion-notice";
import { applyMotion, motionChangeEvent, motionIsFull, reduceQuery } from "./motion-preference";
import {
  canAnimateScenes,
  getActiveStep,
  getCentredStep,
  getJourneyProgress,
  getRevealProgress,
  getSceneProgress,
  getStageTone,
  type ToneBand,
} from "./story-data";

export type StoryChromeAct = {
  id: string;
  anchor: string;
  tone: LandingActTone;
  label: string;
  sections: { anchor: string; label: string }[];
};

type StoryChromeProps = {
  acts: StoryChromeAct[];
  skipTarget?: string;
  labels: {
    indexLabel: string;
    indexTitle: string;
    closeIndex: string;
    skipCurtain: string;
    progressLabel: string;
    progressStart: string;
    progressEnd: string;
  };
  defenseLabels: DefenseModeLabels;
  motionLabels: MotionLabels;
  children?: ReactNode;
};

/**
 * Persistent act indicator, act index and skip-curtain link. It also owns the
 * single scroll loop of the story: journey progress and the 0–1 progress of
 * every `[data-scene]` (pinned scenes by default; `data-scene="reveal"` for an
 * element read in ordinary flow, such as an interlude sentence). In a stepped
 * scene it marks the current `[data-scene-step]` with `data-current` (in a
 * `data-scene-steps="center"` scene, the step crossing the middle of the
 * window) and every
 * step up to it with `data-reached`. It also lights the stage: the tone of the
 * innermost `[data-tone]` wrapper crossing the middle of the window is set on
 * `<html>` (`data-stage-tone`), and the page fades into it. Without JavaScript the links and the native disclosure
 * still work; with reduced motion or a small window every scene shows its final
 * state.
 */
/**
 * A camera scene (the programme): the current step's view of its drawing.
 * The step carries the move (`data-camera-x/y/scale`) and the drawing it looks
 * at (`data-camera-layer`); the pinned layers follow through CSS variables.
 */
function moveCamera(scene: HTMLElement, steps: NodeListOf<HTMLElement>, current: number) {
  if (scene.dataset.cameraStep === String(current)) return;
  const step = Array.from(steps).find((candidate) => Number(candidate.dataset.sceneStep) === current);
  if (!step) return;
  scene.dataset.cameraStep = String(current);
  scene.style.setProperty("--cam-x", step.dataset.cameraX ?? "0");
  scene.style.setProperty("--cam-y", step.dataset.cameraY ?? "0");
  scene.style.setProperty("--cam-scale", step.dataset.cameraScale ?? "1");
  scene.querySelectorAll<HTMLElement>("[data-layer]").forEach((layer) => {
    layer.toggleAttribute("data-shown", layer.dataset.layer === step.dataset.cameraLayer);
  });
}

function resetCamera(scene: HTMLElement) {
  delete scene.dataset.cameraStep;
  for (const name of ["--cam-x", "--cam-y", "--cam-scale"]) scene.style.removeProperty(name);
  scene.querySelectorAll("[data-layer]").forEach((layer) => layer.removeAttribute("data-shown"));
}

export function StoryChrome({ acts, skipTarget, labels, defenseLabels, motionLabels, children }: StoryChromeProps) {
  const [activeId, setActiveId] = useState<string | undefined>(acts[0]?.id);
  const rootRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef<HTMLDetailsElement>(null);
  const active = acts.find((act) => act.id === activeId) ?? acts[0];

  useEffect(() => {
    const wrappers = Array.from(document.querySelectorAll<HTMLElement>("[data-story-act]"));
    if (!wrappers.length || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.getAttribute("data-story-act") ?? undefined);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    wrappers.forEach((wrapper) => observer.observe(wrapper));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motion = window.matchMedia(reduceQuery);
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const animate = canAnimateScenes(window.innerWidth, viewportHeight, !motionIsFull());
      rootRef.current?.style.setProperty(
        "--journey",
        getJourneyProgress(window.scrollY, document.documentElement.scrollHeight, viewportHeight).toFixed(4),
      );
      // One stage, one light: the page takes the tone crossing the middle of the window.
      const bands: ToneBand[] = [];
      document.querySelectorAll<HTMLElement>("main [data-tone]:not([data-tone-local])").forEach((element) => {
        const { top, bottom } = element.getBoundingClientRect();
        bands.push({ tone: element.dataset.tone as LandingActTone, top, bottom });
      });
      const tone = getStageTone(bands, viewportHeight / 2);
      const root = document.documentElement;
      if (tone && root.dataset.stageTone !== tone) root.dataset.stageTone = tone;
      document.querySelectorAll<HTMLElement>("[data-scene]").forEach((scene) => {
        const top = scene.getBoundingClientRect().top;
        const progress = !animate
          ? 1
          : scene.dataset.scene === "reveal"
            ? getRevealProgress(top, viewportHeight)
            : getSceneProgress(top, scene.offsetHeight, viewportHeight);
        scene.style.setProperty("--p", progress.toFixed(4));
        scene.toggleAttribute("data-scene-active", animate);
        const steps = scene.querySelectorAll<HTMLElement>("[data-scene-step]");
        if (steps.length) {
          const current = animate && scene.dataset.sceneSteps === "center"
            ? getCentredStep(Array.from(steps, (step) => step.getBoundingClientRect()), viewportHeight / 2)
            : getActiveStep(progress, steps.length);
          steps.forEach((step) => {
            const index = Number(step.dataset.sceneStep);
            step.toggleAttribute("data-current", index === current);
            step.toggleAttribute("data-reached", index <= current);
          });
          if (scene.hasAttribute("data-camera")) moveCamera(scene, steps, current);
        }
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // The system preference can change while the page is open.
    const onSystemChange = () => {
      applyMotion();
      schedule();
    };

    applyMotion();
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener(motionChangeEvent, schedule);
    motion.addEventListener("change", onSystemChange);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener(motionChangeEvent, schedule);
      motion.removeEventListener("change", onSystemChange);
      delete document.documentElement.dataset.stageTone;
      document.querySelectorAll<HTMLElement>("[data-scene]").forEach((scene) => {
        scene.style.removeProperty("--p");
        scene.removeAttribute("data-scene-active");
        if (scene.hasAttribute("data-camera")) resetCamera(scene);
        scene.querySelectorAll("[data-scene-step]").forEach((step) => {
          step.removeAttribute("data-current");
          step.removeAttribute("data-reached");
        });
      });
    };
  }, []);

  const closeIndex = () => {
    if (indexRef.current) indexRef.current.open = false;
  };

  return (
    <div className="story-chrome" data-tone={active?.tone} ref={rootRef}>
      {skipTarget ? (
        <a className="story-skip" href={`#${skipTarget}`}>
          {labels.skipCurtain}
        </a>
      ) : null}
      <div className="story-chrome-bar">
        <p className="story-chrome-act" aria-hidden="true">{active?.label}</p>
        <div className="story-chrome-journey" aria-hidden="true" title={labels.progressLabel}>
          <span>{labels.progressStart}</span>
          <span className="story-chrome-track"><span className="story-chrome-dot" /></span>
          <span>{labels.progressEnd}</span>
        </div>
        <details className="story-index" ref={indexRef}>
          <summary>{labels.indexLabel}</summary>
          <nav aria-label={labels.indexTitle} className="story-index-panel">
            <p className="story-index-title">{labels.indexTitle}</p>
            <ol>
              {acts.map((act) => (
                <li key={act.id}>
                  <a aria-current={act.id === active?.id ? "location" : undefined} href={`#${act.anchor}`} onClick={closeIndex}>
                    {act.label}
                  </a>
                  {act.sections.length ? (
                    <ul>
                      {act.sections.map((section) => (
                        <li key={section.anchor}>
                          <a href={`#${section.anchor}`} onClick={closeIndex}>{section.label}</a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ol>
            <MotionToggle labels={motionLabels} />
            <button className="story-index-close" onClick={closeIndex} type="button">
              {labels.closeIndex}
            </button>
          </nav>
        </details>
        <DefenseMode labels={defenseLabels} />
        {children}
      </div>
      <MotionNotice labels={motionLabels} />
    </div>
  );
}
