import { ChevronDown } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getHistoryEras } from "@/components/landing/history-section-data";
import { getProcessStages, historyMediaSlots } from "@/components/landing/process-section-data";
import { StageFigure } from "@/components/landing/stage-figure";
import { StoryImage } from "@/components/story/story-image";
import { getStoryMedia } from "@/components/story/story-media";
import { resolveSceneMedia, type LandingSection } from "@/content/landing-page";

type HistorySectionProps = { section: LandingSection };

/**
 * Act I timeline and the same-corner scene.
 *
 * On a large window with motion allowed, the era track is pinned with sticky
 * positioning and slides horizontally while a large year follows the active
 * era; the corner then wipes from the 1885 photograph to the 2026 render.
 * Everywhere else the eras are a vertical list and the corner is a labelled
 * side-by-side pair. The approved research sheet stays one disclosure away.
 */
export async function HistorySection({ section }: HistorySectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const eras = getHistoryEras(t.raw(section.textKeys.eras), section);
  const [sheet] = getProcessStages(section, t.raw(section.textKeys.stage), historyMediaSlots);
  const cornerBefore = resolveSceneMedia(section, "cornerBefore");
  const cornerAfter = resolveSceneMedia(section, "cornerAfter");
  const hasCandidateEras = eras.some(
    ({ asset }) => asset?.status === "candidate" && getStoryMedia(section.id, asset.id) !== null,
  );
  const unavailableLabel = t("landing.media.unavailableLabel");

  return (
    <section
      className="relative border-t border-[var(--border-color)]"
      id={section.navigation.anchor}
      aria-labelledby="history-title"
    >
      <div className="relative scene:h-[600vh]" data-scene>
        <div className="@container relative px-5 pt-20 pb-14 sm:px-8 md:px-[8vw] md:pt-28 scene:sticky scene:top-0 scene:flex scene:h-[100svh] scene:flex-col scene:overflow-hidden scene:px-0 scene:pt-24 scene:pb-[9vh]">
          <div className="flex min-w-0 items-end justify-between gap-8 scene:px-[6vw]">
            <div className="min-w-0">
              <p className="m-0 mb-4 font-mono text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
                {t(section.textKeys.eyebrow)}
              </p>
              <h2
                className="m-0 max-w-[14ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.96] font-light tracking-[-0.04em] [overflow-wrap:anywhere] scene:text-[clamp(2.2rem,4vw,3.8rem)]"
                id="history-title"
              >
                {t(section.textKeys.title)}
              </h2>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.6rem] tracking-[0.1em] text-[var(--text-secondary)] uppercase">
                <p className="m-0 flex items-center gap-2 before:block before:size-1.5 before:bg-[var(--color-primary-base)] before:content-['']" id="history-captions-status">
                  {t(section.textKeys.captionsStatus)}
                </p>
                {hasCandidateEras ? (
                  <p className="m-0 flex items-center gap-2 before:block before:size-1.5 before:border before:border-current before:content-['']" id="history-media-status">
                    {t("landing.media.pendingLabel")}
                  </p>
                ) : null}
              </div>
            </div>
            {eras.length > 0 ? (
              <div className="hidden min-w-0 shrink-0 text-right scene:grid" aria-hidden="true">
                {eras.map((era, index) => (
                  <span
                    className="history-year max-w-[9ch] self-end text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.85] font-light tracking-[-0.04em] tabular-nums [grid-area:1/1]"
                    data-scene-step={index}
                    key={era.id}
                  >
                    {era.mark}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          {eras.length > 0 ? (
            <ol className="history-track m-0 mt-12 grid list-none gap-14 p-0 md:mt-16 md:grid-cols-2 md:gap-x-8 md:gap-y-16 scene:my-auto scene:flex scene:w-max scene:gap-[6vw] scene:px-[6vw] scene:pt-6">
              {eras.map((era, index) => (
                <li
                  className="min-w-0 scene:w-[min(46vw,48rem)]"
                  data-stop={era.id}
                  data-stop-at="step"
                  data-stop-step={index}
                  key={era.id}
                >
                  {era.asset ? (
                    <StoryImage
                      sectionId={section.id}
                      assetId={era.asset.id}
                      alt={t(era.asset.altKey)}
                      unavailableLabel={unavailableLabel}
                      sizes="(max-width: 767px) 100vw, 46vw"
                      caption={null}
                      fit="cover"
                      describedBy={era.asset.status === "candidate" ? "history-media-status" : undefined}
                      frameClassName="aspect-[8/3]"
                    />
                  ) : null}
                  <p className="mt-4 mb-0 grid min-w-0 gap-x-6 gap-y-1 sm:grid-cols-[minmax(8rem,auto)_1fr] sm:items-baseline">
                    <strong className="text-[1.35rem] leading-[1.1] font-normal [overflow-wrap:anywhere]">{era.mark}</strong>
                    <span className="text-[1rem] leading-[1.55] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
                      {era.caption}
                      {era.needsConfirmation ? (
                        <span className="ml-2 inline-block border border-[var(--color-primary-base)] px-1.5 py-0.5 align-middle font-mono text-[0.56rem] tracking-[0.1em] text-[var(--color-primary-base)] uppercase">
                          {t(section.textKeys.confirmLabel)}
                        </span>
                      ) : null}
                    </span>
                  </p>
                </li>
              ))}
            </ol>
          ) : null}

          <div className="absolute right-[6vw] bottom-[5vh] left-[6vw] hidden h-px bg-[var(--border-color)] scene:block" aria-hidden="true">
            <span className="history-rail-fill block h-full bg-[var(--text-primary)]" />
          </div>
        </div>
      </div>

      {sheet ? (
        <details className="group mx-5 border-y border-[var(--border-color)] sm:mx-8 md:mx-[8vw]">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-mono text-[0.64rem] tracking-[0.12em] text-[var(--text-secondary)] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current [&::-webkit-details-marker]:hidden">
            {sheet.label ?? t(sheet.asset?.altKey ?? "landing.media.missingDescription")}
            <ChevronDown aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180" size={16} />
          </summary>
          <StageFigure className="mb-6" stage={sheet} sizes="(max-width: 767px) 100vw, 84vw" />
        </details>
      ) : null}

      {cornerBefore && cornerAfter ? (
        <div className="relative px-5 pt-20 pb-24 sm:px-8 md:px-[8vw] md:pt-28 scene:h-[250vh] scene:p-0" data-scene data-stop="corner" data-stop-at="end">
          <div className="relative scene:sticky scene:top-0 scene:h-[100svh] scene:overflow-hidden">
            <div className="text-center scene:absolute scene:inset-x-0 scene:top-[14vh] scene:z-[3] scene:px-[8vw] scene:text-white scene:[text-shadow:0_2px_30px_rgb(0_0_0/60%)]">
              <p className="m-0 font-mono text-[0.65rem] tracking-[0.13em] uppercase">{t(section.textKeys.cornerEyebrow)}</p>
              <h3 className="mx-auto mt-3 mb-0 max-w-[24ch] text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.12] font-light italic">
                {t(section.textKeys.cornerLine)}
              </h3>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-6 scene:absolute scene:inset-0 scene:m-0 scene:block">
              <div className="relative min-w-0 scene:absolute scene:inset-0">
                <p className="m-0 mb-3 font-serif text-[1.25rem] scene:absolute scene:bottom-14 scene:left-12 scene:z-[3] scene:mb-0 scene:text-[clamp(2rem,4vw,3.4rem)] scene:font-light scene:text-white scene:[text-shadow:0_1px_18px_rgb(0_0_0/60%)]">
                  {t(section.textKeys.cornerBefore)}
                </p>
                <StoryImage
                  sectionId={cornerBefore.section.id}
                  assetId={cornerBefore.asset.id}
                  alt={t(cornerBefore.asset.altKey)}
                  unavailableLabel={unavailableLabel}
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 100vw"
                  caption={null}
                  fit="cover"
                  className="scene:h-full"
                  frameClassName="aspect-video scene:aspect-auto scene:h-full"
                />
              </div>
              <div className="relative min-w-0 scene:absolute scene:inset-0">
                <p className="m-0 mb-3 font-serif text-[1.25rem] scene:absolute scene:right-12 scene:bottom-14 scene:z-[3] scene:mb-0 scene:text-right scene:text-[clamp(2rem,4vw,3.4rem)] scene:font-light scene:text-white scene:[text-shadow:0_1px_18px_rgb(0_0_0/60%)]">
                  {t(section.textKeys.cornerAfter)}
                </p>
                <StoryImage
                  sectionId={cornerAfter.section.id}
                  assetId={cornerAfter.asset.id}
                  alt={t(cornerAfter.asset.altKey)}
                  unavailableLabel={unavailableLabel}
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 100vw"
                  caption={null}
                  fit="cover"
                  candidateStatus={
                    cornerAfter.asset.status === "candidate"
                      ? { id: "history-corner-status", label: t("landing.media.pendingLabel") }
                      : undefined
                  }
                  className="corner-after scene:h-full"
                  frameClassName="aspect-video scene:aspect-auto scene:h-full"
                />
              </div>
              <div className="corner-seam absolute inset-y-0 z-[2] hidden w-0.5 bg-white/90 shadow-[0_0_24px_rgb(255_240_220/70%)] scene:block" aria-hidden="true" />
              <div className="absolute inset-x-0 top-0 z-[2] hidden h-[38%] bg-linear-to-b from-black/60 to-transparent scene:block" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 z-[2] hidden h-[38%] bg-linear-to-t from-black/60 to-transparent scene:block" aria-hidden="true" />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
