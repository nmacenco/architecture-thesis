import { LandingImage } from "./landing-image";
import { getTranslations } from "next-intl/server";
import { MediaPlaceholder } from "./media-placeholder";
import { NarrativeBeats } from "./narrative-beats";
import { getProposalDrawings } from "./proposal-section-data";
import { canPreviewLandingCandidate, getLandingMediaState } from "./media-state";
import type { LandingSection } from "@/content/landing-page";

type ProposalSectionProps = { section: LandingSection; hasUnresolvedDecisions?: boolean };

export async function ProposalSection({ section, hasUnresolvedDecisions = false }: ProposalSectionProps) {
  if (!section.enabled) return null;
  const t = await getTranslations();
  const narrative = await NarrativeBeats({ section });
  return (
    <section className="min-w-0 bg-[var(--bg-surface)] px-5 pt-10 pb-12 sm:px-8 md:px-[8vw] group-data-[enhanced=true]/spatial:px-0" id={section.navigation.anchor} aria-labelledby="proposal-title">
      <header className="border-t border-[var(--border-color)] pt-8">
        <p className="mt-0 mb-4 text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">{t(section.textKeys.eyebrow)}</p>
        <h2 className="m-0 max-w-[21ch] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] font-normal tracking-[-0.05em] group-data-[enhanced=true]/spatial:text-[clamp(2rem,3.2vw,3rem)] [overflow-wrap:anywhere]" id="proposal-title">{t(section.textKeys.title)}</h2>
        {hasUnresolvedDecisions ? <p className="mt-6 mb-0 w-fit max-w-full border border-[var(--color-primary-base)] px-3 py-2 text-xs leading-[1.5] text-[var(--text-secondary)]">{t("landing.status.editorialReviewLabel")}</p> : null}
      </header>
      {narrative}
      <div className="mt-8 grid gap-5 border-t border-[var(--border-color)] pt-6" data-narrative-end>
        {getProposalDrawings(section).map(({ id, asset }) => {
          const state = getLandingMediaState(asset);
          const sourced = (state === "approved" || canPreviewLandingCandidate(asset)) && asset?.src;
          const description = asset ? t(asset.altKey) : t("landing.media.missingDescription");
          return (
            <figure className={sourced ? "m-0 min-w-0" : "m-0 grid min-w-0 grid-cols-[5rem_minmax(0,1fr)] items-start gap-4"} data-asset={id} key={id}>
              {sourced && asset?.src ? (
                <LandingImage key={asset.src} src={asset.src} alt={description} sizes="80vw" credit={asset.credit} unavailableLabel={t("landing.media.unavailableLabel")} candidateStatus={asset.status === "candidate" ? { id: `${id}-status`, label: t("landing.media.pendingLabel") } : undefined} />
              ) : (
                <>
                  <div className="relative grid aspect-video min-w-0 overflow-hidden [&>div]:min-h-0" aria-hidden="true"><MediaPlaceholder className="h-full w-full" label="" /></div>
                  <figcaption className="text-sm leading-[1.6] text-[var(--text-secondary)]"><span className="mb-1 block text-[0.65rem] tracking-[0.05em] uppercase">{t(state === "unavailable" ? "landing.media.unavailableLabel" : "landing.media.pendingLabel")}</span>{description}</figcaption>
                </>
              )}
            </figure>
          );
        })}
      </div>
    </section>
  );
}
