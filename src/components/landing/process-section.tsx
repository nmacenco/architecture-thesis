import { getTranslations } from "next-intl/server";
import { getProcessStages } from "@/components/landing/process-section-data";
import { StageFigure } from "@/components/landing/stage-figure";
import type { LandingSection } from "@/content/landing-page";

type ProcessSectionProps = {
  section: LandingSection;
};

export async function ProcessSection({ section }: ProcessSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const stages = getProcessStages(section, t.raw(section.textKeys.steps));

  return (
    <section
      className="overflow-hidden border-t border-[var(--border-color)] px-5 py-20 sm:px-8 md:px-[8vw] md:py-28 lg:py-40"
      id={section.navigation.anchor}
      aria-labelledby="process-title"
    >
      <div className="grid gap-8 md:grid-cols-12 md:gap-x-8 lg:gap-x-[6vw]">
        <div className="min-w-0 md:col-span-5">
          <p className="m-0 mb-4 text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
            {t(section.textKeys.eyebrow)}
          </p>
          <h2
            className="m-0 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.94] font-normal tracking-[-0.065em] [overflow-wrap:anywhere]"
            id="process-title"
          >
            {t(section.textKeys.title)}
          </h2>
        </div>

        <p className="m-0 min-w-0 text-base leading-[1.7] text-[var(--text-secondary)] md:col-span-7 md:pt-8 sm:text-[1.08rem] lg:pt-14">
          {t(section.textKeys.body)}
        </p>
      </div>

      <ol className="mt-14 grid list-none grid-cols-1 gap-10 p-0 md:mt-20 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:mt-28 lg:gap-x-[6vw]">
        {stages.map((stage, index) => {
          const { id, label } = stage;

          return (
            <li
              className={`min-w-0 ${index === 1 ? "md:translate-y-16" : ""}`}
              key={id}
            >
              <div className="min-w-0">
                <div className="mb-4 flex items-end justify-between gap-4 border-b border-[var(--border-color)] pb-3">
                  <span className="text-[0.65rem] tracking-[0.12em] text-[var(--color-primary-base)] uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {label ? (
                    <h3 className="m-0 text-right text-[clamp(1.35rem,3vw,2rem)] leading-[1.05] font-normal tracking-[-0.035em] [overflow-wrap:anywhere]">
                      {label}
                    </h3>
                  ) : null}
                </div>

                <StageFigure stage={stage} sizes="(max-width: 767px) 100vw, 33vw" />
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
