import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import { getLandingMediaState } from "@/components/landing/media-state";
import {
  canPreviewReferenceCandidate,
  getReferenceCards,
  type ReferenceMediaId,
} from "@/components/landing/references-section-data";
import type { LandingSection } from "@/content/landing-page";

type ReferencesSectionProps = {
  section: LandingSection;
  hasUnresolvedDecisions?: boolean;
};

/**
 * Each still keeps its photograph's own ratio; from 768 px the strip shares
 * one height, so every entry's width follows its ratio (flex-grow = ratio).
 */
const stillLayout: Record<ReferenceMediaId, { ratio: string; grow: string }> = {
  "reference-marconetti": { ratio: "aspect-[1582/690]", grow: "md:flex-[2.29_1_0%]" },
  "reference-agueda": { ratio: "aspect-[3/2]", grow: "md:flex-[1.5_1_0%]" },
  "reference-san-martin": { ratio: "aspect-[1351/1000]", grow: "md:flex-[1.35_1_0%]" },
};

/**
 * Act III · the rehearsals. Three precedents read as rehearsal stills in one
 * strip, each with the lesson the project takes from it, set as the line the
 * project learns. The first lesson (container and content) is staged next in
 * `programme`.
 */
export async function ReferencesSection({
  section,
  hasUnresolvedDecisions = false,
}: ReferencesSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const cards = getReferenceCards(section, t.raw(section.textKeys.items));

  return (
    <section
      className="overflow-x-clip px-5 pt-16 pb-20 sm:px-8 md:px-[4vw] md:pt-20 md:pb-28"
      id={section.navigation.anchor}
      aria-labelledby="references-title"
      data-stop="references"
    >
      <div className="grid gap-6 md:grid-cols-12 md:gap-x-8 md:px-[4vw]">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 md:col-span-12">
          <p className="m-0 font-mono text-[0.65rem] tracking-[0.13em] text-[var(--color-primary-base)] uppercase">
            {t(section.textKeys.rehearsalsEyebrow)}
          </p>
          <p className="m-0 border-l border-[var(--border-color)] pl-4 font-mono text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
            {t(section.textKeys.eyebrow)}
          </p>
        </div>
        <h2
          className="m-0 max-w-[16ch] text-[clamp(2.3rem,4.8vw,4.4rem)] leading-[1.02] font-light tracking-[-0.015em] [overflow-wrap:anywhere] md:col-span-6"
          id="references-title"
        >
          {t(section.textKeys.title)}
        </h2>
        <div className="min-w-0 md:col-span-5 md:col-start-8 md:self-end">
          <p className="m-0 max-w-[40rem] text-base leading-[1.7] text-[var(--text-secondary)]">
            {t(section.textKeys.body)}
          </p>
          {hasUnresolvedDecisions ? (
            <p className="mt-6 mb-0 w-fit border border-[var(--color-primary-base)] px-3 py-2 font-mono text-[0.6rem] tracking-[0.08em] text-[var(--text-secondary)] uppercase">
              {t("landing.status.editorialReviewLabel")}
            </p>
          ) : null}
        </div>
      </div>

      <ol className="mt-14 grid list-none gap-12 p-0 md:mt-20 md:flex md:items-start md:gap-[2vw]">
        {cards.map(({ id, asset, item }, index) => {
          const mediaState = getLandingMediaState(asset);
          const isCandidatePreview = canPreviewReferenceCandidate(asset);
          const description = asset
            ? t(asset.altKey)
            : t("landing.media.missingDescription");

          return (
            <li className={`min-w-0 ${stillLayout[id].grow}`} key={id}>
              <article
                className="min-w-0"
                aria-label={item ? undefined : description}
                aria-labelledby={item ? `${id}-title` : undefined}
              >
                <figure className={`relative m-0 grid min-w-0 overflow-hidden bg-[var(--bg-surface)] ${stillLayout[id].ratio}`}>
                  {(mediaState === "approved" || isCandidatePreview) && asset?.src ? (
                    <Image
                      className="object-cover"
                      src={asset.src}
                      alt={description}
                      aria-describedby={isCandidatePreview ? `${id}-status` : undefined}
                      fill
                      sizes="(max-width: 767px) 100vw, 44vw"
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
                    <figcaption className="absolute right-3 bottom-3 z-[1] bg-[var(--bg-surface)]/90 px-2 py-1 text-[0.61rem] tracking-[0.09em] uppercase">
                      {asset.credit}
                    </figcaption>
                  ) : null}
                </figure>

                <div className="mt-5 grid min-w-0 grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 border-t border-[var(--border-color)] pt-4">
                  <span className="pt-0.5 font-mono text-[0.65rem] tracking-[0.12em] text-[var(--color-primary-base)]" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item ? (
                    <div className="min-w-0">
                      <p className="m-0 font-mono text-[0.62rem] tracking-[0.1em] text-[var(--text-secondary)] uppercase [overflow-wrap:anywhere]">
                        {item.place}
                      </p>
                      <h3
                        className="mt-2 mb-0 text-[clamp(1.35rem,2vw,1.75rem)] leading-[1.1] font-normal tracking-[-0.01em] [overflow-wrap:anywhere]"
                        id={`${id}-title`}
                      >
                        {item.name}
                      </h3>
                      <p className="mt-4 mb-0 max-w-[30rem] text-[1.12rem] leading-[1.45] font-light italic [overflow-wrap:anywhere]">
                        {item.lesson}
                      </p>
                    </div>
                  ) : null}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
