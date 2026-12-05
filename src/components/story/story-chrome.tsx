"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { LandingActTone } from "@/content/landing-page";
import { DefenseMode, type DefenseModeLabels } from "./defense-mode";
import { canAnimateScenes, getActiveStep, getJourneyProgress, getRevealProgress, getSceneProgress } from "./story-data";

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
  children?: ReactNode;
};

/**
 * Persistent act indicator, act index and skip-curtain link. It also owns the
 * single scroll loop of the story: journey progress and the 0–1 progress of
 * every `[data-scene]` (pinned scenes by default; `data-scene="reveal"` for an
 * element read in ordinary flow, such as an interlude sentence). In a stepped
 * scene it marks the current `[data-scene-step]` with `data-current` and every
 * step up to it with `data-reached`. Without JavaScript the links and the native disclosure
 * still work; with reduced motion or a small window every scene shows its final
 * state.
 */
export function StoryChrome({ acts, skipTarget, labels, defenseLabels, children }: StoryChromeProps) {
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
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const animate = canAnimateScenes(window.innerWidth, viewportHeight, motion.matches);
      rootRef.current?.style.setProperty(
        "--journey",
        getJourneyProgress(window.scrollY, document.documentElement.scrollHeight, viewportHeight).toFixed(4),
      );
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
          const current = getActiveStep(progress, steps.length);
          steps.forEach((step) => {
            const index = Number(step.dataset.sceneStep);
            step.toggleAttribute("data-current", index === current);
            step.toggleAttribute("data-reached", index <= current);
          });
        }
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      document.querySelectorAll<HTMLElement>("[data-scene]").forEach((scene) => {
        scene.style.removeProperty("--p");
        scene.removeAttribute("data-scene-active");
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
            <button className="story-index-close" onClick={closeIndex} type="button">
              {labels.closeIndex}
            </button>
          </nav>
        </details>
        <DefenseMode labels={defenseLabels} />
        {children}
      </div>
    </div>
  );
}
