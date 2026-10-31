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

export async function PhysicalModelSection({ section }: PhysicalModelSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const media = getPhysicalModelMediaSlots(section);

  return (
    <section
      className="overflow-hidden border-t border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-20 sm:px-8 md:px-[8vw] md:py-28"
      id={section.navigation.anchor}
      aria-labelledby="physical-model-title"
    >
      <div className="max-w-[52rem]">
        <p className="m-0 mb-4 text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
          {t(section.textKeys.eyebrow)}
        </p>
        <h2
          className="m-0 text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.96] font-normal tracking-[-0.055em] [overflow-wrap:anywhere]"
          id="physical-model-title"
        >
          {t(section.textKeys.title)}
        </h2>
        <p className="mt-8 mb-0 max-w-[40rem] text-base leading-[1.7] text-[var(--text-secondary)] sm:text-[1.08rem]">
          {t(section.textKeys.body)}
        </p>
      </div>
      <div className="mt-16 grid gap-6 md:grid-cols-12 md:gap-8">
        {media.map(({ id, asset }) => {
          const state = getLandingMediaState(asset);
          const candidate = canPreviewLandingCandidate(asset);
          const description = asset
            ? t(asset.altKey)
            : t("landing.media.missingDescription");
          return (
            <figure
              className={`relative m-0 grid aspect-[4/3] min-w-0 overflow-hidden bg-[var(--bg-main)] ${id === "model-general" ? "md:col-span-8" : "md:col-span-4"}`}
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
