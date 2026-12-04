import { getTranslations } from "next-intl/server";
import { arcMediaSlots, getProcessArcPrinciples, getProcessStages } from "@/components/landing/process-section-data";
import { StageFigure } from "@/components/landing/stage-figure";
import type { LandingSection } from "@/content/landing-page";

type ArcSectionProps = { section: LandingSection };

/**
 * Act III entrance: the arc reinterpretation and its three readings, moved out
 * of `process`. The arch-mask scene arrives in Phase 5.
 */
export async function ArcSection({ section }: ArcSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const [stage] = getProcessStages(section, t.raw(section.textKeys.stage), arcMediaSlots);
  const principles = getProcessArcPrinciples(t.raw(section.textKeys.principles));

  return (
    <section
      className="overflow-hidden px-5 py-20 sm:px-8 md:px-[8vw] md:py-28 lg:py-36"
      id={section.navigation.anchor}
      aria-labelledby="arc-title"
    >
      <div className="grid gap-8 md:grid-cols-12 md:gap-x-8 lg:gap-x-[6vw]">
        <div className="min-w-0 md:col-span-5">
          <p className="m-0 mb-4 text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
            {t(section.textKeys.eyebrow)}
          </p>
          <h2
            className="m-0 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.94] font-normal tracking-[-0.06em] [overflow-wrap:anywhere]"
            id="arc-title"
          >
            {t(section.textKeys.title)}
          </h2>
          <p className="mt-6 mb-0 max-w-[28rem] text-lg leading-[1.6] text-[var(--text-secondary)] italic">
            {t(section.textKeys.caption)}
          </p>
        </div>
        {stage ? (
          <div className="min-w-0 md:col-span-7">
            {stage.label ? (
              <p className="m-0 mb-4 border-b border-[var(--border-color)] pb-3 text-[0.65rem] tracking-[0.12em] text-[var(--color-primary-base)] uppercase">{stage.label}</p>
            ) : null}
            <StageFigure stage={stage} sizes="(max-width: 767px) 100vw, 58vw" />
          </div>
        ) : null}
      </div>

      {principles.length > 0 ? (
        <ol className="mt-20 grid list-none grid-cols-1 gap-px bg-[var(--border-color)] p-px md:mt-28 md:grid-cols-3">
          {principles.map((principle, index) => (
            <li className="min-w-0 bg-[var(--bg-main)] p-6 sm:p-8 lg:p-10" key={`${principle.name}-${principle.description}`}>
              <span className="text-[0.61rem] tracking-[0.1em] text-[var(--color-primary-base)] uppercase">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 mb-0 text-[clamp(1.65rem,3vw,2.35rem)] leading-none font-normal tracking-[-0.04em] [overflow-wrap:anywhere]">
                {principle.name}
              </h3>
              <p className="mt-4 mb-0 text-sm leading-[1.65] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
                {principle.description}
              </p>
            </li>
          ))}
        </ol>
      ) : null}
    </section>
  );
}
