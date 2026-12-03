"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { getNarrativeMediaKey, type NarrativeBeat } from "./spatial-narrative-data";

import { captureNarrativeAnchor, observeNarrativeSteps, prepareNarrativeMedia } from "./spatial-narrative-controller";

type SpatialNarrativeProps = {
  children: ReactNode;
  beats: NarrativeBeat[];
  label: string;
  loadingLabel: string;
};

export function SpatialNarrative({ children, beats, label, loadingLabel }: SpatialNarrativeProps) {
  const root = useRef<HTMLDivElement>(null);
  const restoreAnchor = useRef<(() => void) | undefined>(undefined);
  const [allowed, setAllowed] = useState(false);
  const [failed, setFailed] = useState(false);
  const [enhanced, setEnhanced] = useState(false);
  const [activeId, setActiveId] = useState<string>();
  const [decoded, setDecoded] = useState<Set<string>>(() => new Set());
  const active = beats.find(beat => beat.id === activeId);
  const mediaKey = active ? getNarrativeMediaKey(active) : "";
  const ready = decoded.has(mediaKey);

  useEffect(() => {
    const width = window.matchMedia("(min-width: 1024px) and (min-height: 700px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (root.current) restoreAnchor.current = captureNarrativeAnchor(root.current);
      setFailed(false);
      const supported = typeof IntersectionObserver !== "undefined" && typeof ResizeObserver !== "undefined" && typeof HTMLImageElement.prototype.decode === "function" && CSS.supports("position", "sticky");
      setAllowed(supported && width.matches && !motion.matches);
      setEnhanced(false);
      setActiveId(undefined);
    };
    width.addEventListener("change", sync);
    motion.addEventListener("change", sync);
    sync();
    return () => {
      width.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
    };
  }, [beats]);

  useEffect(() => {
    const element = root.current;
    if (!element || !allowed || failed || !beats.length) return;
    return observeNarrativeSteps(element, beats, setActiveId, () => { setFailed(true); setEnhanced(false); });
  }, [allowed, failed, beats]);

  useEffect(() => {
    if (!allowed || failed || !active) return;
    if (!active.available) return;
    if (decoded.has(mediaKey)) {
      const frame = requestAnimationFrame(() => {
        if (!enhanced && root.current) restoreAnchor.current = captureNarrativeAnchor(root.current);
        setEnhanced(true);
      });
      return () => cancelAnimationFrame(frame);
    }
    return prepareNarrativeMedia(active.media, () => {
      if (!enhanced && root.current) restoreAnchor.current = captureNarrativeAnchor(root.current);
      setDecoded(previous => new Set(previous).add(mediaKey));
      setEnhanced(true);
    }, () => { setFailed(true); setEnhanced(false); });
  }, [active, mediaKey, allowed, failed, decoded, enhanced]);

  const isEnhanced = allowed && !failed && enhanced;
  useLayoutEffect(() => {
    restoreAnchor.current?.();
    restoreAnchor.current = undefined;
  }, [isEnhanced]);
  return (
    <div
      ref={root}
      className="group/spatial relative min-w-0 bg-[var(--bg-surface)] data-[enhanced=true]:grid data-[enhanced=true]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] data-[enhanced=true]:gap-x-[5vw] data-[enhanced=true]:px-[6vw]"
      data-spatial-narrative
      data-enhanced={isEnhanced}
      data-active-beat={isEnhanced ? activeId : undefined}
      data-stage-ready={ready}
    >
      <div className="min-w-0">{children}</div>
      <aside
        className="sticky top-[8vh] col-start-2 row-start-1 hidden min-w-0 self-start pt-10 pb-8 group-data-[enhanced=true]/spatial:block"
        aria-hidden="true"
        data-spatial-stage
        data-media-key={mediaKey}
      >
        {active ? (
          <div>
            <div className="mb-4 flex items-baseline justify-between gap-4 border-t border-[var(--border-color)] pt-4 text-[0.65rem] tracking-[0.08em] text-[var(--text-secondary)] uppercase">
              <span>{label}</span>
              <span>{String(beats.indexOf(active) + 1).padStart(2, "0")} / {String(beats.length).padStart(2, "0")}</span>
            </div>
            <div className={active.media.length > 1 ? "grid gap-3" : ""} key={mediaKey}>
              {ready ? active.media.map(asset => (
                <div
                  key={asset.id}
                  className={`relative aspect-video overflow-hidden bg-[var(--bg-main)] ${active.media.length > 1 ? "max-h-[20vh] border-2 border-transparent data-[focused=true]:border-[var(--color-primary-base)]" : ""}`}
                  data-stage-asset={asset.id}
                  data-focused={active.focusAssetId === asset.id}
                >
                  <Image src={asset.src!} alt="" fill sizes="55vw" loading="eager" className="object-contain" onError={() => { setFailed(true); setEnhanced(false); }} />
                </div>
              )) : <div className="grid aspect-video place-items-center border border-[var(--border-color)] text-sm text-[var(--text-secondary)]">{loadingLabel}</div>}
            </div>
            <p className="mt-4 mb-0 font-[Georgia,'Times_New_Roman',serif] text-[clamp(1.25rem,2vw,2rem)] leading-[1.2] tracking-[-0.025em]">{active.title}</p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
