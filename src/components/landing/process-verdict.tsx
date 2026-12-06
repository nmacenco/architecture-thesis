"use client";

import { useState, type ReactNode } from "react";

export type ProcessVerdictOption = {
  id: string;
  name: string;
  /** The panel's reading: a sentence, or a richer block such as the criteria legend. */
  description?: ReactNode;
  /** Server-rendered diagram paired with the criterion. */
  figure: ReactNode;
};

type ProcessVerdictProps = {
  groupLabel: string;
  describedBy?: string;
  options: ProcessVerdictOption[];
};

/**
 * Valuation / conservation / existing volumetry (since the architect review,
 * 2026-12-06; before it, conserve / intervene / demolish). With scripting, three native toggle
 * buttons (`aria-pressed`) show one criterion and its diagram at a time; the
 * layout is decided by the `js` media variant, so it does not shift on
 * hydration. Without scripting the buttons are not rendered visible and every
 * criterion is listed with its diagram.
 */
export function ProcessVerdict({ groupLabel, describedBy, options }: ProcessVerdictProps) {
  const [selected, setSelected] = useState(options[0]?.id);
  if (!options.length) return null;

  return (
    <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:gap-x-[5vw]">
      <div
        aria-describedby={describedBy}
        aria-label={groupLabel}
        className="hidden min-w-0 flex-wrap gap-x-6 gap-y-1 js:flex lg:col-span-5 lg:flex-col lg:gap-y-2"
        role="group"
      >
        {options.map((option) => {
          const pressed = option.id === selected;
          return (
            <button
              aria-controls={`process-criterion-${option.id}`}
              aria-pressed={pressed}
              className={`flex min-h-11 min-w-0 cursor-pointer items-center gap-3 border-0 bg-transparent p-0 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                pressed ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
              key={option.id}
              onClick={() => setSelected(option.id)}
              type="button"
            >
              <span
                aria-hidden="true"
                className={`size-2.5 shrink-0 rounded-full border border-current ${pressed ? "bg-[var(--color-primary-base)] border-[var(--color-primary-base)]" : ""}`}
              />
              {/* The global `button { font: inherit }` rule would reset these on the button itself. */}
              <span
                className={`min-w-0 font-serif text-[clamp(1.5rem,2.8vw,2.6rem)] leading-[1.1] font-light tracking-[-0.025em] [overflow-wrap:anywhere] ${
                  pressed ? "underline decoration-1 underline-offset-[0.18em]" : ""
                }`}
              >
                {option.name}
              </span>
            </button>
          );
        })}
      </div>

      <ol className="m-0 grid min-w-0 list-none gap-12 p-0 md:grid-cols-3 md:gap-x-8 js:block lg:col-span-12 js:lg:col-span-7">
        {options.map((option) => (
          <li
            className={`min-w-0 ${option.id === selected ? "" : "js:hidden"}`}
            id={`process-criterion-${option.id}`}
            key={option.id}
          >
            <h3 className="m-0 border-b border-[var(--border-color)] pb-3 text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.05] font-light tracking-[-0.02em] js:sr-only">
              {option.name}
            </h3>
            {option.description ? (
              <div className="mt-4 mb-5 max-w-[34rem] text-[1.02rem] leading-[1.6] text-[var(--text-secondary)] js:mt-0 js:text-[1.12rem] [overflow-wrap:anywhere]">
                {option.description}
              </div>
            ) : null}
            {option.figure}
          </li>
        ))}
      </ol>
    </div>
  );
}
