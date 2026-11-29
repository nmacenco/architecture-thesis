import Image from "next/image";
import { LandingImage } from "@/components/landing/landing-image";
import { getTranslations } from "next-intl/server";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import { getLandingMediaState } from "@/components/landing/media-state";
import {
  canPreviewProposalCandidate,
  getProposalDrawings,
  getProposalScenes,
  getProposalSpaceGroups,
  type ProposalSceneId,
} from "@/components/landing/proposal-section-data";
import type { LandingAsset, LandingSection } from "@/content/landing-page";

type ProposalSectionProps = {
  section: LandingSection;
  hasUnresolvedDecisions?: boolean;
};

const sceneLayout: Record<ProposalSceneId, string> = {
  "proposal-public-space": "-mx-5 [&_figcaption]:px-5 sm:mx-0 sm:[&_figcaption]:px-0 md:col-span-10 md:col-start-3",
  "proposal-silos": "mt-6 md:col-span-9 md:mt-10",
  "proposal-theatre-exterior": "-mx-5 mt-12 [&_figcaption]:px-5 sm:mx-0 sm:[&_figcaption]:px-0 md:col-span-12 md:mt-16",
  "proposal-hall": "mt-6 mb-10 ml-4 md:col-span-9 md:col-start-4 md:mt-8 md:mb-12 md:ml-0",
  "proposal-italian-hall": "grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-3 border-t border-white/35 py-3 md:col-span-4 md:block md:pt-4 md:pb-0",
  "proposal-circular-hall": "grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-3 border-t border-white/35 py-3 md:col-span-4 md:block md:pt-4 md:pb-0",
  "proposal-experimental-hall": "grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-3 border-t border-white/35 py-3 md:col-span-4 md:block md:pt-4 md:pb-0",
};

const sceneHeading: Record<ProposalSceneId, string> = {
  "proposal-public-space": "mb-3 px-5 font-sans text-sm sm:px-0",
  "proposal-silos": "mb-3 font-sans text-sm",
  "proposal-theatre-exterior": "mb-3 px-5 text-[clamp(2rem,4vw,3.5rem)] sm:px-0",
  "proposal-hall": "mb-3 text-[clamp(1.3rem,2.5vw,2rem)]",
  "proposal-italian-hall": "text-sm md:mb-3 md:min-h-[2.5em] md:text-2xl",
  "proposal-circular-hall": "text-sm md:mb-3 md:min-h-[2.5em] md:text-2xl",
  "proposal-experimental-hall": "text-sm md:mb-3 md:min-h-[2.5em] md:text-2xl",
};

const sceneSizes: Record<ProposalSceneId, string> = {
  "proposal-public-space": "(max-width: 639px) 100vw, (max-width: 767px) calc(100vw - 4rem), 70vw",
  "proposal-silos": "(max-width: 639px) calc(100vw - 2.5rem), (max-width: 767px) calc(100vw - 4rem), 63vw",
  "proposal-theatre-exterior": "(max-width: 639px) 100vw, (max-width: 767px) calc(100vw - 4rem), 84vw",
  "proposal-hall": "(max-width: 639px) calc(100vw - 3.5rem), (max-width: 767px) calc(100vw - 5rem), 63vw",
  "proposal-italian-hall": "(max-width: 639px) calc(100vw - 9.25rem), (max-width: 767px) calc(100vw - 10.75rem), 28vw",
  "proposal-circular-hall": "(max-width: 639px) calc(100vw - 9.25rem), (max-width: 767px) calc(100vw - 10.75rem), 28vw",
  "proposal-experimental-hall": "(max-width: 639px) calc(100vw - 9.25rem), (max-width: 767px) calc(100vw - 10.75rem), 28vw",
};

export async function ProposalSection({
  section,
  hasUnresolvedDecisions = false,
}: ProposalSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const scenes = getProposalScenes(section, t.raw(section.textKeys.route));
  const { halls, silos } = getProposalSpaceGroups(t.raw(section.textKeys.spaces));
  const drawings = getProposalDrawings(section);

  const renderFigure = (
    asset: LandingAsset | undefined,
    id: string,
    sizes: string,
    technical = false,
  ) => {
    const mediaState = getLandingMediaState(asset);
    const isCandidatePreview = canPreviewProposalCandidate(asset);
    const description = asset
      ? t(asset.altKey)
      : t("landing.media.missingDescription");

    return (
      <figure
        className={`relative m-0 min-w-0 ${technical ? "grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-4" : ""}`}
        data-asset={id}
      >
        {(mediaState === "approved" || isCandidatePreview) && asset?.src ? (
          <LandingImage
            key={asset.src}
            src={asset.src}
            alt={description}
            sizes={sizes}
            credit={asset.credit}
            tone="dark"
            unavailableLabel={t("landing.media.unavailableLabel")}
            candidateStatus={isCandidatePreview ? { id: `${id}-status`, label: t("landing.media.pendingLabel") } : undefined}
          />
        ) : (
          <>
            <div
              className={`relative grid aspect-video min-w-0 overflow-hidden bg-[var(--bg-surface)] [&>div]:min-h-0 ${technical ? "[&_span]:p-2 [&_span]:text-[0.5rem]" : ""}`}
              aria-hidden="true"
              data-media-frame
            >
              <MediaPlaceholder
                className="h-full w-full"
                label={t(mediaState === "unavailable" ? "landing.media.unavailableLabel" : "landing.media.pendingLabel")}
              />
            </div>
            <figcaption className={`${technical ? "" : "mt-2"} text-xs leading-[1.5] text-white/80 [overflow-wrap:anywhere]`}>
              <span className="sr-only">{t(mediaState === "unavailable" ? "landing.media.unavailableLabel" : "landing.media.pendingLabel")}. </span>
              {description}
            </figcaption>
          </>
        )}
      </figure>
    );
  };

  return (
    <section
      className="overflow-hidden bg-[var(--color-terracotta-dark)] px-5 pt-8 pb-12 text-[var(--bg-main)] sm:px-8 md:px-[8vw] md:pt-10 md:pb-16"
      id={section.navigation.anchor}
      aria-labelledby="proposal-title"
    >
      <div className="grid gap-6 md:grid-cols-12 md:gap-x-8 lg:gap-x-[6vw]">
        <div className="min-w-0 md:col-span-4">
          <p className="m-0 mb-4 text-[0.65rem] tracking-[0.13em] uppercase text-white/70">
            {t(section.textKeys.eyebrow)}
          </p>
          <h2
            className="m-0 max-w-[18ch] text-[clamp(2.1rem,6vw,3.5rem)] leading-[1.02] font-normal tracking-[-0.05em] [overflow-wrap:anywhere]"
            id="proposal-title"
          >
            {t(section.textKeys.title)}
          </h2>
        </div>
        <div className="min-w-0 md:col-span-8 md:self-end">
          <p className="m-0 text-base leading-[1.7] text-white/80 sm:text-[1.08rem]">
            {t(section.textKeys.body)}
          </p>
          {hasUnresolvedDecisions ? (
            <p className="mt-6 mb-0 w-fit border border-white/50 px-3 py-2 text-[0.61rem] tracking-[0.08em] uppercase text-white/85">
              {t("landing.status.editorialReviewLabel")}
            </p>
          ) : null}
        </div>
      </div>

      <ol className="mt-10 mb-0 grid list-none gap-x-6 p-0 md:mt-12 md:grid-cols-12">
        {scenes.map(({ id, asset, label }) => (
          <li
            className={`min-w-0 ${sceneLayout[id]} ${!label ? "[&>figure]:col-span-full" : ""}`}
            key={id}
          >
            {label ? (
              <h3 className={`m-0 leading-tight font-normal tracking-[-0.03em] [overflow-wrap:anywhere] ${sceneHeading[id]}`}>
                {label}
              </h3>
            ) : null}
            {renderFigure(asset, id, sceneSizes[id])}
            {id === "proposal-silos" ? (
              <>
                {silos ? (
                  <dl className="mt-4 mb-0 max-w-[42rem] border-t border-white/35 pt-4">
                    <dt className="text-xl leading-tight tracking-[-0.03em]">{silos.name}</dt>
                    <dd className="mt-2 ml-0 text-sm leading-[1.65] text-white/80">{silos.description}</dd>
                  </dl>
                ) : null}
                {(getLandingMediaState(asset) === "approved" || canPreviewProposalCandidate(asset)) && asset?.src ? (
                  <details className="mt-4 min-w-0" data-diagram-enlargement>
                    <summary className="min-h-11 cursor-pointer py-3 text-sm underline decoration-white/50 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">
                      {t("landing.media.enlargeDiagramLabel")}
                    </summary>
                    <div
                      className="mt-2 max-h-[65vh] min-w-0 overflow-auto overscroll-contain border border-white/35 bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                      role="region"
                      aria-label={t("landing.media.enlargedDiagramInstructions")}
                      tabIndex={0}
                    >
                      <div className="relative aspect-video w-[80rem]">
                        <Image src={asset.src} alt="" aria-hidden="true" fill sizes="80rem" className="object-contain" />
                      </div>
                    </div>
                  </details>
                ) : null}
              </>
            ) : null}
          </li>
        ))}
      </ol>

      {halls.length > 0 ? (
        <dl className="mt-12 grid gap-x-8 gap-y-8 border-t border-white/35 pt-6 md:mt-16 md:grid-cols-2">
          {halls.map((space) => (
            <div className="min-w-0" key={`${space.name}-${space.description}`}>
              <dt className="text-[clamp(1.4rem,2.5vw,2rem)] leading-tight tracking-[-0.03em] [overflow-wrap:anywhere]">
                {space.name}
              </dt>
              <dd className="mt-3 ml-0 max-w-[34rem] text-sm leading-[1.65] text-white/75 [overflow-wrap:anywhere]">
                {space.description}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="mt-10 grid gap-4 border-t border-white/35 pt-6 md:mt-12 xl:grid-cols-3 xl:gap-6">
        {drawings.map(({ id, asset }) => (
          <div className="min-w-0" key={id}>
            {renderFigure(asset, id, "7.5rem", true)}
          </div>
        ))}
      </div>
    </section>
  );
}
