import type { LandingActTone } from "@/content/landing-page";

type ActCardProps = {
  actId: string;
  /** Tone of the act before, when no interlude bridges the boundary: the card fades in from it. */
  fromTone?: LandingActTone;
  numeral?: string;
  title: string;
  intro: string;
};

/**
 * The opening card of an act: a large numeral, the act title and a short
 * introduction. Static and complete without JavaScript or motion; the numeral
 * repeats the act label shown in the chrome, so it is decorative.
 */
export function ActCard({ actId, fromTone, numeral, title, intro }: ActCardProps) {
  if (!title.trim() || !intro.trim()) return null;
  const titleId = `act-${actId}-title`;

  return (
    <header
      className="act-card grid min-h-[70svh] place-content-center justify-items-center gap-5 px-5 pt-28 pb-20 text-center sm:px-8 md:min-h-[85svh] md:px-[8vw]"
      aria-labelledby={titleId}
      data-from={fromTone}
      data-stop={`card-${actId}`}
    >
      {numeral ? (
        <p
          className="m-0 text-[clamp(5rem,18vw,12rem)] leading-[0.8] font-light text-[var(--color-primary-base)] italic"
          aria-hidden="true"
        >
          {numeral}
        </p>
      ) : null}
      <h2
        className="m-0 text-[clamp(2.2rem,6vw,4rem)] leading-none font-light tracking-[-0.02em] [overflow-wrap:anywhere]"
        id={titleId}
      >
        {title}
      </h2>
      <p className="m-0 max-w-[34rem] text-[1.05rem] leading-[1.65] text-[var(--text-secondary)] sm:text-[1.12rem]">
        {intro}
      </p>
    </header>
  );
}
