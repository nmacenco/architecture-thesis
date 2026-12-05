import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import {
  canPreviewLandingCandidate,
  getLandingMediaState,
} from "@/components/landing/media-state";
import { getPhysicalModelMediaSlots } from "@/components/landing/physical-model-section-data";
import type { LandingSection } from "@/content/landing-page";

type PhysicalModelSectionProps = { section: LandingSection };

/**
 * Backstage, first half (IV7): the physical model. The night tone continues
 * from the billing; the two photographs stay pending reservations until the
 * `physical-model` decision supplies approved images (plan Phase 9 builds the
 * approach sequence then).
 */
export async function PhysicalModelSection({ section }: PhysicalModelSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const media = getPhysicalModelMediaSlots(section);

  return (
    <section
      className="overflow-x-clip bg-[var(--bg-main)] px-5 pb-20 text-[var(--text-primary)] sm:px-8 md:px-[8vw] md:pb-28"
      data-tone="night"
      id={section.navigation.anchor}
      aria-labelledby="physical-model-title"
      data-stop="physical-model"
    >
      <div className="grid gap-6 border-t border-[var(--border-color)] pt-6 md:grid-cols-12 md:gap-x-8">
        <p className="m-0 font-mono text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase md:col-span-12">
          {t(section.textKeys.eyebrow)}
        </p>
        <h2
          className="m-0 max-w-[18ch] text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.02] font-light [overflow-wrap:anywhere] md:col-span-7"
          id="physical-model-title"
        >
          {t(section.textKeys.title)}
        </h2>
        <p className="m-0 max-w-[36rem] text-base leading-[1.7] text-[var(--text-secondary)] md:col-span-5 md:self-end">
          {t(section.textKeys.body)}
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-12 md:items-end md:gap-8">
        {media.map(({ id, asset }) => {
          const state = getLandingMediaState(asset);
          const candidate = canPreviewLandingCandidate(asset);
          const description = asset
            ? t(asset.altKey)
            : t("landing.media.missingDescription");
          return (
            <figure
              className={`relative m-0 grid min-w-0 overflow-hidden bg-[var(--bg-surface)] ${id === "model-general" ? "aspect-[3/2] md:col-span-7" : "aspect-[4/3] md:col-span-4 md:col-start-9"}`}
              key={id}
            >
              {(state === "approved" || candidate) && asset?.src ? (
                <Image
                  className="object-contain"
                  src={asset.src}
                  alt={description}
                  aria-describedby={candidate ? `${id}-status` : undefined}
                  fill
                  sizes="(max-width: 767px) 100vw, 70vw"
                />
              ) : (
                <MediaPlaceholder
                  className="h-full w-full"
                  description={description}
                  label={t(state === "unavailable" ? "landing.media.unavailableLabel" : "landing.media.pendingLabel")}
                />
              )}
              {candidate ? (
                <figcaption
                  className="absolute right-3 bottom-3 z-[1] bg-[var(--bg-surface)]/95 px-2 py-1 text-[0.61rem] tracking-[0.09em] text-[var(--text-primary)] uppercase"
                  id={`${id}-status`}
                >
                  {t("landing.media.pendingLabel")}
                </figcaption>
              ) : null}
              {state === "approved" && asset?.credit ? (
                <figcaption className="absolute right-3 bottom-3 z-[1] bg-[var(--bg-surface)]/95 px-2 py-1 text-[0.61rem] tracking-[0.09em] text-[var(--text-primary)] uppercase">
                  {asset.credit}
                </figcaption>
              ) : null}
            </figure>
          );
        })}
      </div>
    </section>
  );
}
