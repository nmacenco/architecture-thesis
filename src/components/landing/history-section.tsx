import { getTranslations } from "next-intl/server";
import { getProcessStages, historyMediaSlots } from "@/components/landing/process-section-data";
import { StageFigure } from "@/components/landing/stage-figure";
import type { LandingSection } from "@/content/landing-page";

type HistorySectionProps = { section: LandingSection };

/**
 * Act I timeline. Phase 1 keeps the approved history sheet as one figure; the
 * horizontal era sequence and the same-corner scene arrive in Phase 3.
 */
export async function HistorySection({ section }: HistorySectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const [stage] = getProcessStages(section, t.raw(section.textKeys.stage), historyMediaSlots);

  return (
    <section
      className="overflow-hidden border-t border-[var(--border-color)] px-5 py-20 sm:px-8 md:px-[8vw] md:py-28 lg:py-36"
      id={section.navigation.anchor}
      aria-labelledby="history-title"
    >
      <div className="grid gap-8 md:grid-cols-12 md:gap-x-8 lg:gap-x-[6vw]">
        <div className="min-w-0 md:col-span-4">
          <p className="m-0 mb-4 text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
            {t(section.textKeys.eyebrow)}
          </p>
          <h2
            className="m-0 text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.96] font-normal tracking-[-0.05em] [overflow-wrap:anywhere]"
            id="history-title"
          >
            {t(section.textKeys.title)}
          </h2>
          {stage?.label ? (
            <p className="mt-6 mb-0 text-[0.65rem] tracking-[0.12em] text-[var(--color-primary-base)] uppercase">{stage.label}</p>
          ) : null}
        </div>
        {stage ? (
          <StageFigure className="md:col-span-8" stage={stage} sizes="(max-width: 767px) 100vw, 66vw" />
        ) : null}
      </div>
    </section>
  );
}
