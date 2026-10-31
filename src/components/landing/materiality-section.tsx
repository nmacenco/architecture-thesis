import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import {
  canPreviewLandingCandidate,
  getLandingMediaState,
} from "@/components/landing/media-state";
import {
  getMaterialEntries,
  getMaterialMediaSlots,
  type MaterialMediaId,
} from "@/components/landing/materiality-section-data";
import type { LandingSection } from "@/content/landing-page";

type MaterialitySectionProps = { section: LandingSection };

const mediaLayout: Record<MaterialMediaId, string> = {
  "material-structure": "md:col-span-12",
  "material-envelope": "md:col-span-8 md:col-start-5",
  "material-sustainability": "md:col-span-6",
  "material-acoustics": "md:col-span-6",
};

export async function MaterialitySection({ section }: MaterialitySectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const systems = getMaterialEntries(t.raw(section.textKeys.systems));
  const acoustics = getMaterialEntries(t.raw(section.textKeys.acoustics));
  const mediaSlots = getMaterialMediaSlots(section);

  return (
    <section
      className="overflow-hidden px-5 py-20 sm:px-8 md:px-[8vw] md:py-28 lg:py-36"
      data-scroll-scene
      id={section.navigation.anchor}
      aria-labelledby="materiality-title"
    >
      <div className="grid gap-8 border-t border-[var(--border-color)] pt-8 md:grid-cols-12 md:gap-x-8 lg:gap-x-[6vw]">
        <div className="min-w-0 md:col-span-6">
          <p className="m-0 mb-4 text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
            {t(section.textKeys.eyebrow)}
          </p>
          <h2
            className="m-0 max-w-[14ch] text-[clamp(2.75rem,6.5vw,6rem)] leading-[0.96] font-normal tracking-[-0.06em] [overflow-wrap:anywhere]"
            id="materiality-title"
          >
            {t(section.textKeys.title)}
          </h2>
        </div>
        <p className="m-0 min-w-0 max-w-[40rem] text-base leading-[1.7] text-[var(--text-secondary)] md:col-span-6 md:self-end sm:text-[1.08rem]">
          {t(section.textKeys.body)}
        </p>
      </div>

      {systems.length > 0 ? (
        <dl className="mt-16 grid gap-x-8 gap-y-0 border-t border-[var(--border-color)] md:mt-24 md:grid-cols-2">
          {systems.map((item) => (
            <div className="min-w-0 border-b border-[var(--border-color)] py-6 md:py-8" key={`${item.name}-${item.description}`}>
              <dt className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight tracking-[-0.035em] [overflow-wrap:anywhere]">
                {item.name}
              </dt>
              <dd className="mt-3 ml-0 max-w-[32rem] text-sm leading-[1.65] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {acoustics.length > 0 ? (
        <dl className="mt-16 grid gap-6 border-l-2 border-[var(--color-primary-base)] pl-5 md:mt-24 md:grid-cols-3 md:gap-8 md:pl-8">
          {acoustics.map((item) => (
            <div className="min-w-0" key={`${item.name}-${item.description}`}>
              <dt className="text-[clamp(1.25rem,2vw,1.75rem)] leading-tight tracking-[-0.03em] [overflow-wrap:anywhere]">
                {item.name}
              </dt>
              <dd className="mt-3 ml-0 text-sm leading-[1.65] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="mt-20 grid gap-6 md:mt-28 md:grid-cols-12 lg:gap-10">
        {mediaSlots.map(({ id, asset }) => {
          if (!asset && id === "material-acoustics") return null;
          const state = getLandingMediaState(asset);
          const candidate = canPreviewLandingCandidate(asset);
          const description = asset
            ? t(asset.altKey)
            : t("landing.media.missingDescription");
          return (
            <figure
              className={`relative m-0 grid aspect-video min-w-0 overflow-hidden border border-[var(--border-color)] bg-[var(--bg-surface)] ${mediaLayout[id]}`}
              key={id}
            >
              {(state === "approved" || candidate) && asset?.src ? (
                <Image
                  className="object-contain"
                  src={asset.src}
                  alt={description}
                  aria-describedby={candidate ? `${id}-status` : undefined}
                  fill
                  sizes="(max-width: 767px) 100vw, 84vw"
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
