"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ProgrammeCompareProps = {
  before: ReactNode;
  after: ReactNode;
  beforeLabel: string;
  afterLabel: string;
  rangeLabel: string;
};

/**
 * Container and content: the current state laid over the proposal and cut
 * at a native range input (keyboard, touch and pointer). The overlay is laid
 * out with the `js` variant, decided before hydration; without scripting the
 * two drawings stand side by side with their labels. The cut position is a CSS
 * variable on the frame, so moving it never re-renders the drawings.
 */
export function ProgrammeCompare({ before, after, beforeLabel, afterLabel, rangeLabel }: ProgrammeCompareProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  // Labels stay for assistive technology over the overlay; the legend below repeats them visually.
  const label = "m-0 mb-3 font-mono text-[0.62rem] tracking-[0.12em] text-[var(--text-secondary)] uppercase js:sr-only";
  const setCut = (value: string) => frameRef.current?.style.setProperty("--x", `${value}%`);

  // A restored form value (back navigation) must match the cut.
  useEffect(() => {
    const value = rangeRef.current?.value;
    if (value) frameRef.current?.style.setProperty("--x", `${value}%`);
  }, []);

  return (
    <div className="programme-compare">
      <div className="grid gap-8 md:grid-cols-2 js:relative js:block" ref={frameRef}>
        <div className="programme-compare-before min-w-0 js:absolute js:inset-x-0 js:top-0 js:z-[1]">
          <p className={label}>{beforeLabel}</p>
          {before}
        </div>
        <div className="min-w-0">
          <p className={label}>{afterLabel}</p>
          {after}
        </div>
        <div
          aria-hidden="true"
          className="programme-compare-handle pointer-events-none absolute inset-y-0 z-[2] hidden w-0.5 -translate-x-1/2 bg-[var(--color-primary-base)] js:block"
        />
      </div>
      <input
        aria-label={rangeLabel}
        className="mt-5 hidden min-h-11 w-full cursor-ew-resize accent-[var(--color-primary-base)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current js:block"
        defaultValue={50}
        max={100}
        min={0}
        onChange={(event) => setCut(event.currentTarget.value)}
        ref={rangeRef}
        step={1}
        type="range"
      />
      <div aria-hidden="true" className="mt-1 hidden justify-between gap-6 font-mono text-[0.62rem] tracking-[0.12em] text-[var(--text-secondary)] uppercase js:flex">
        <span className="flex items-center gap-2 before:block before:size-2 before:bg-[var(--color-secondary-base)] before:content-['']">{beforeLabel}</span>
        <span className="flex items-center gap-2 after:block after:size-2 after:bg-[var(--color-primary-base)] after:content-['']">{afterLabel}</span>
      </div>
    </div>
  );
}
