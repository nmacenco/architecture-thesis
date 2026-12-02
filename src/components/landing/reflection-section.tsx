import { getTranslations } from "next-intl/server";
import { LandingImage } from "@/components/landing/landing-image";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import {
  canPreviewLandingCandidate,
  getLandingMediaState,
} from "@/components/landing/media-state";
import type { LandingSection } from "@/content/landing-page";

type ReflectionSectionProps = { section: LandingSection };

export async function ReflectionSection({ section }: ReflectionSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const asset = section.assets.find((item) => item.id === "reflection-final");
  const state = getLandingMediaState(asset);
  const candidate = canPreviewLandingCandidate(asset);
  const description = asset
    ? t(asset.altKey)
    : t("landing.media.missingDescription");

  return (
    <section
      className="overflow-hidden px-5 pt-4 pb-10 sm:px-8 md:px-[8vw] md:pt-6 md:pb-14"
      id={section.navigation.anchor}
      aria-labelledby="reflection-title"
    >
      <div className="border-t border-[var(--border-color)] pt-8 md:pt-10">
        <p className="m-0 mb-4 text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
          {t(section.textKeys.eyebrow)}
        </p>
        <h2
          className="m-0 max-w-[30ch] text-[clamp(1.5rem,2.5vw,2.5rem)] leading-[1.15] font-normal tracking-[-0.03em] [overflow-wrap:anywhere]"
          id="reflection-title"
        >
          {t(section.textKeys.title)}
        </h2>
        <p className="mt-5 mb-0 max-w-[44rem] text-base leading-[1.7] text-[var(--text-secondary)]">
          {t(section.textKeys.body)}
        </p>
      </div>

      <blockquote className="mt-10 mb-0 max-w-[52rem] font-[Georgia,'Times_New_Roman',serif] text-[clamp(1.9rem,4vw,3.75rem)] leading-[1.2] tracking-[-0.035em] [overflow-wrap:anywhere] md:mt-16 md:ml-[16%]">
        {t(section.textKeys.quote)}
      </blockquote>

      <figure className="mt-8 mb-0 min-w-0 md:mt-12 md:ml-[16%]" data-asset="reflection-final">
        {(state === "approved" || candidate) && asset?.src ? (
          <LandingImage
            key={asset.src}
            src={asset.src}
            alt={description}
            sizes="(max-width: 767px) 100vw, 71vw"
            credit={asset.credit}
            unavailableLabel={t("landing.media.unavailableLabel")}
            candidateStatus={candidate ? { id: "reflection-final-status", label: t("landing.media.pendingLabel") } : undefined}
          />
        ) : (
          <>
            <div className="relative grid aspect-video min-w-0 overflow-hidden [&>div]:min-h-0" aria-hidden="true" data-media-frame>
              <MediaPlaceholder className="h-full w-full" label="" />
            </div>
            <figcaption className="mt-2 text-sm leading-[1.6] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
              <span className="mb-1 block text-[0.65rem] tracking-[0.06em] uppercase">
                {t(state === "unavailable" ? "landing.media.unavailableLabel" : "landing.media.pendingLabel")}
              </span>
              {description}
            </figcaption>
          </>
        )}
      </figure>
    </section>
  );
}
