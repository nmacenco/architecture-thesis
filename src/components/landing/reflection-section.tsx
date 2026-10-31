import Image from "next/image";
import { getTranslations } from "next-intl/server";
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
      className="overflow-hidden bg-[var(--color-secondary-base)] px-5 py-20 text-white sm:px-8 md:px-[8vw] md:py-28 lg:py-36"
      data-scroll-scene
      id={section.navigation.anchor}
      aria-labelledby="reflection-title"
    >
      <div className="grid gap-8 md:grid-cols-12 md:gap-x-8 lg:gap-x-[6vw]">
        <div className="min-w-0 md:col-span-7">
          <p className="m-0 mb-4 text-[0.65rem] tracking-[0.13em] text-white/75 uppercase">
            {t(section.textKeys.eyebrow)}
          </p>
          <h2
            className="m-0 max-w-[14ch] text-[clamp(2.75rem,6.5vw,6rem)] leading-[0.96] font-normal tracking-[-0.055em] [overflow-wrap:anywhere]"
            id="reflection-title"
          >
            {t(section.textKeys.title)}
          </h2>
        </div>
        <p className="m-0 min-w-0 max-w-[38rem] text-base leading-[1.7] text-white/85 md:col-span-5 md:self-end sm:text-[1.08rem]">
          {t(section.textKeys.body)}
        </p>
      </div>

      <blockquote className="mt-20 mb-0 max-w-[64rem] border-l-2 border-white/60 pl-5 font-[Georgia,'Times_New_Roman',serif] text-[clamp(1.9rem,4.5vw,4.5rem)] leading-[1.15] tracking-[-0.045em] [overflow-wrap:anywhere] md:mt-28 md:pl-10">
        {t(section.textKeys.quote)}
      </blockquote>

      <figure className="relative mt-16 grid aspect-video min-w-0 overflow-hidden bg-[var(--color-terracotta-dark)] md:mt-24 md:ml-[12%]">
        {(state === "approved" || candidate) && asset?.src ? (
          <Image
            className="object-contain"
            src={asset.src}
            alt={description}
            aria-describedby={candidate ? "reflection-final-status" : undefined}
            fill
            sizes="(max-width: 767px) 100vw, 74vw"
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
            id="reflection-final-status"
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
    </section>
  );
}
