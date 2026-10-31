import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import { getLandingMediaState } from "@/components/landing/media-state";
import {
  canPreviewProposalCandidate,
  getProposalDrawings,
  getProposalScenes,
  getProposalSpaces,
} from "@/components/landing/proposal-section-data";
import type { LandingAsset, LandingSection } from "@/content/landing-page";

type ProposalSectionProps = {
  section: LandingSection;
  hasUnresolvedDecisions?: boolean;
};

export async function ProposalSection({
  section,
  hasUnresolvedDecisions = false,
}: ProposalSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const scenes = getProposalScenes(section, t.raw(section.textKeys.route));
  const spaces = getProposalSpaces(t.raw(section.textKeys.spaces));
  const drawings = getProposalDrawings(section);

  const renderFigure = (asset: LandingAsset | undefined, id: string) => {
    const mediaState = getLandingMediaState(asset);
    const isCandidatePreview = canPreviewProposalCandidate(asset);
    const description = asset
      ? t(asset.altKey)
      : t("landing.media.missingDescription");

    return (
      <figure className="relative m-0 grid aspect-video min-w-0 overflow-hidden bg-[var(--bg-surface)]">
        {(mediaState === "approved" || isCandidatePreview) && asset?.src ? (
          <Image
            className="object-contain"
            src={asset.src}
            alt={description}
            aria-describedby={isCandidatePreview ? `${id}-status` : undefined}
            fill
            sizes="(max-width: 767px) 100vw, 84vw"
          />
        ) : (
          <MediaPlaceholder
            className="h-full w-full"
            description={description}
            label={t(
              mediaState === "unavailable"
                ? "landing.media.unavailableLabel"
                : "landing.media.pendingLabel",
            )}
          />
        )}
        {isCandidatePreview ? (
          <figcaption
            className="absolute right-3 bottom-3 z-[1] bg-[var(--bg-surface)]/95 px-2 py-1 text-[0.61rem] tracking-[0.09em] text-[var(--text-primary)] uppercase"
            id={`${id}-status`}
          >
            {t("landing.media.pendingLabel")}
          </figcaption>
        ) : null}
        {mediaState === "approved" && asset?.credit ? (
          <figcaption className="absolute right-3 bottom-3 z-[1] bg-[var(--bg-surface)]/90 px-2 py-1 text-[0.61rem] tracking-[0.09em] text-[var(--text-primary)] uppercase">
            {asset.credit}
          </figcaption>
        ) : null}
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

      <ol className="mt-10 grid list-none gap-x-6 gap-y-10 p-0 md:mt-12 md:grid-cols-6 md:gap-y-12">
        {scenes.map(({ id, asset, label }, index) => (
          <li
            className={`min-w-0 ${index === 2 ? "md:col-span-6" : index > 3 ? "md:col-span-2" : "md:col-start-2 md:col-span-5"}`}
            key={id}
          >
            {label ? (
              <h3 className="m-0 mb-3 border-t border-white/35 pt-3 text-[clamp(1.3rem,2.5vw,2rem)] leading-tight font-normal tracking-[-0.03em] [overflow-wrap:anywhere]">
                {label}
              </h3>
            ) : null}
            {renderFigure(asset, id)}
          </li>
        ))}
      </ol>

      {spaces.length > 0 ? (
        <dl className="mt-12 grid gap-x-8 gap-y-8 border-t border-white/35 pt-6 md:mt-16 md:grid-cols-2">
          {spaces.map((space) => (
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

      <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3">
        {drawings.map(({ id, asset }) => (
          <div className="min-w-0" key={id}>
            {renderFigure(asset, id)}
          </div>
        ))}
      </div>
    </section>
  );
}
