import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import {
  getProcessCriteria,
  getProcessPathologies,
  getProcessStages,
  processSequence,
  type ProcessSequenceId,
} from "@/components/landing/process-section-data";
import { ProcessVerdict } from "@/components/landing/process-verdict";
import { StageFigure } from "@/components/landing/stage-figure";
import { StoryImage } from "@/components/story/story-image";
import { getStoryMedia } from "@/components/story/story-media";
import { resolveSceneMedia, type LandingSection } from "@/content/landing-page";

type ProcessSectionProps = { section: LandingSection };

const confirmMarker =
  "ml-2 inline-block border border-current px-1.5 py-0.5 align-middle font-mono text-[0.56rem] tracking-[0.1em] uppercase";
const statusLine =
  "m-0 flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.1em] text-[var(--text-secondary)] uppercase before:block before:size-1.5 before:bg-[var(--color-primary-base)] before:content-['']";

/**
 * Act II · Silence. The building is listened to before it is changed: the
 * current state falls silent in a full-bleed photograph, the survey names four
 * families of damage, and the reader chooses between three readings in the
 * order the architect review asked for: the heritage valuation, the
 * conservation diagram with the conserve / intervene / demolish criteria as
 * its legend, and the existing volumetry (its image still to be confirmed).
 */
export async function ProcessSection({ section }: ProcessSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const { textKeys } = section;
  // The three research steps label the diagnosis, the valuation and the criteria.
  const [diagnosis, valuation, conservationStage] = getProcessStages(section, t.raw(textKeys.steps));
  const diagnosisLabel = diagnosis?.label;
  const titles: Record<ProcessSequenceId, string | undefined> = {
    valuation: valuation?.label,
    conservation: conservationStage?.label,
    volumetry: t(textKeys.volumetryTitle),
  };
  const pathologies = getProcessPathologies(t.raw(textKeys.pathologies));
  const criteria = getProcessCriteria(t.raw(textKeys.criteria));
  const currentState = section.assets.find(({ id }) => id === "process-current-state");
  const hasCurrentState = currentState ? getStoryMedia(section.id, currentState.id) !== null : false;
  const unavailableLabel = t("landing.media.unavailableLabel");

  const criteriaLegend =
    criteria.length > 0 ? (
      <dl className="m-0 grid gap-0">
        {criteria.map((criterion) => (
          <div className="min-w-0 border-t border-[var(--border-color)] py-3" key={criterion.id}>
            <dt className="text-[1.25rem] leading-[1.1] font-light text-[var(--text-primary)]">{criterion.name}</dt>
            <dd className="mt-1 ml-0 text-[0.98rem] leading-[1.55]">{criterion.description}</dd>
          </div>
        ))}
      </dl>
    ) : null;
  const descriptions: Record<ProcessSequenceId, ReactNode> = {
    valuation: null,
    conservation: criteriaLegend,
    volumetry: <span className={`${confirmMarker} ml-0`}>{t(textKeys.confirmLabel)}</span>,
  };
  // One selector, three readings in the architect's order: value, conserve, the existing volume.
  const verdictOptions = processSequence.flatMap(({ id, slot }) => {
    const name = titles[id];
    if (!name) return [];
    const media = resolveSceneMedia(section, slot);
    return [{
      id,
      name,
      description: descriptions[id],
      figure: media ? (
        <StoryImage
          sectionId={media.section.id}
          assetId={media.asset.id}
          alt={t(media.asset.altKey)}
          unavailableLabel={unavailableLabel}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 33vw, 56vw"
        />
      ) : null,
    }];
  });

  return (
    <section
      className="relative overflow-x-clip border-t border-[var(--border-color)]"
      id={section.navigation.anchor}
      aria-labelledby="process-title"
    >
      {currentState && hasCurrentState ? (
        <div className="relative scene:h-[170vh]" data-scene data-stop="ruin" data-stop-at="end">
          <div className="relative scene:sticky scene:top-0 scene:h-[100svh] scene:overflow-hidden">
            <StoryImage
              sectionId={section.id}
              assetId={currentState.id}
              alt={t(currentState.altKey)}
              unavailableLabel={unavailableLabel}
              sizes="100vw"
              caption={null}
              fit="cover"
              candidateStatus={
                currentState.status === "candidate"
                  ? { id: "process-current-state-status", label: t("landing.media.pendingLabel") }
                  : undefined
              }
              className="process-ruin scene:h-full"
              frameClassName="aspect-[4/3] sm:aspect-video scene:aspect-auto scene:h-full"
            />
            <div className="absolute inset-x-0 bottom-0 z-0 hidden h-[55%] bg-linear-to-t from-black/70 to-transparent scene:block" aria-hidden="true" />
            <div className="process-ruin-caption px-5 pt-6 sm:px-8 md:px-[8vw] scene:absolute scene:bottom-[12vh] scene:left-0 scene:z-[2] scene:max-w-[44rem] scene:p-0 scene:pl-[6vw] scene:text-white scene:[text-shadow:0_1px_24px_rgb(0_0_0/55%)]">
              <p className="m-0 font-mono text-[0.65rem] tracking-[0.13em] uppercase">{t(textKeys.currentStateEyebrow)}</p>
              <p className="mt-3 mb-0 text-[clamp(2.2rem,5vw,4.4rem)] leading-[1] font-light tracking-[-0.02em] [overflow-wrap:anywhere]">
                {t(textKeys.currentStateTitle)}
              </p>
              <p className="mt-4 mb-0 text-[1.05rem] leading-[1.55] italic">
                {t(textKeys.currentStateCaption)}
                <span className={confirmMarker}>{t(textKeys.confirmLabel)}</span>
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <div className="px-5 pt-20 pb-12 sm:px-8 md:px-[8vw] md:pt-28 md:pb-16 lg:pt-36 lg:pb-20" data-stop="process">
        <div className="grid gap-8 md:grid-cols-12 md:gap-x-8">
          <p className="m-0 font-mono text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase md:col-span-12">
            {t(textKeys.eyebrow)}
          </p>
          <h2
            className="m-0 max-w-[13ch] text-[clamp(2.6rem,6.5vw,6rem)] leading-[0.98] font-light tracking-[-0.015em] [overflow-wrap:anywhere] md:col-span-9"
            id="process-title"
          >
            {t(textKeys.title)}
          </h2>
          <p className="m-0 max-w-[40rem] border-t border-[var(--border-color)] pt-6 text-base leading-[1.7] text-[var(--text-secondary)] sm:text-[1.08rem] md:col-span-7 md:col-start-6">
            {t(textKeys.body)}
          </p>
        </div>

        <p className={`${statusLine} mt-16 md:mt-24`} id="process-copy-status">
          {t(textKeys.copyStatus)}
        </p>

        <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-x-8 lg:gap-x-[5vw]">
          <div className="min-w-0 md:col-span-7">
            {diagnosisLabel ? (
              <h3 className="m-0 mb-6 text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.05] font-light tracking-[-0.02em] [overflow-wrap:anywhere]">
                {diagnosisLabel}
              </h3>
            ) : null}
            {/* A photograph of the eroded building is still to come: the stage shows its reservation. */}
            {diagnosis ? <StageFigure stage={diagnosis} sizes="(max-width: 767px) 100vw, 56vw" /> : null}
          </div>
          {pathologies.length > 0 ? (
            <ol
              aria-describedby="process-copy-status"
              className="m-0 grid min-w-0 list-none content-end gap-0 p-0 sm:grid-cols-2 md:col-span-5 md:grid-cols-1"
            >
              {pathologies.map((pathology, index) => (
                <li className="grid min-w-0 grid-cols-[2.5rem_1fr] gap-x-3 border-t border-[var(--border-color)] py-5" key={pathology.id}>
                  <span className="pt-1 font-mono text-[0.65rem] tracking-[0.1em] text-[var(--color-primary-base)]" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="m-0 min-w-0">
                    <strong className="block text-[1.45rem] leading-[1.1] font-normal">{pathology.name}</strong>
                    <span className="mt-1.5 block text-[0.98rem] leading-[1.55] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
                      {pathology.description}
                    </span>
                  </p>
                </li>
              ))}
            </ol>
          ) : null}
        </div>

        {verdictOptions.length > 0 ? (
          <div className="mt-24 border-t border-[var(--text-primary)] pt-6 md:mt-36" data-stop="criteria">
            <p className="m-0 max-w-[46rem] text-[1.05rem] leading-[1.6] text-[var(--text-secondary)] italic">
              {t(textKeys.sequenceLead)}
            </p>
            <ProcessVerdict describedBy="process-copy-status" groupLabel={t(textKeys.criteriaGroupLabel)} options={verdictOptions} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
