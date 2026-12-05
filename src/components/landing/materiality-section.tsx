import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { LandingImage } from "@/components/landing/landing-image";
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
  "material-envelope": "md:col-span-10 md:col-start-3",
  "material-sustainability": "md:col-span-6",
  "material-acoustics": "md:col-span-6",
};

/**
 * Act III closes on how the building is made: the structure, envelope, roof
 * and energy systems as a ruled register, the acoustics of the three halls
 * (which Act IV stages next) and the technical sheets. The sustainability and
 * acoustics diagrams stay visible as pending reservations.
 */
export async function MaterialitySection({ section }: MaterialitySectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const systems = getMaterialEntries(t.raw(section.textKeys.systems));
  const acoustics = getMaterialEntries(t.raw(section.textKeys.acoustics));
  const mediaSlots = getMaterialMediaSlots(section);

  return (
    <section
      className="overflow-x-clip px-5 pt-16 pb-16 sm:px-8 md:px-[8vw] md:pt-24 md:pb-24"
      id={section.navigation.anchor}
      aria-labelledby="materiality-title"
      data-stop="materiality"
    >
      <div className="max-w-[52rem] border-t border-[var(--border-color)] pt-6">
        <p className="m-0 mb-4 font-mono text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
          {t(section.textKeys.eyebrow)}
        </p>
        <h2
          className="m-0 max-w-[22ch] text-[clamp(2.1rem,4.2vw,3.8rem)] leading-[1.04] font-light tracking-[-0.015em] [overflow-wrap:anywhere]"
          id="materiality-title"
        >
          {t(section.textKeys.title)}
        </h2>
        <p className="mt-6 mb-0 max-w-[44rem] text-base leading-[1.7] text-[var(--text-secondary)]">
          {t(section.textKeys.body)}
        </p>
      </div>

      {systems.length > 0 ? (
        <dl className="mt-10 max-w-[58rem] border-t border-[var(--border-color)] md:mt-12">
          {systems.map((item) => (
            <div className="grid min-w-0 gap-2 border-b border-[var(--border-color)] py-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 md:py-5" key={`${item.name}-${item.description}`}>
              <dt className="text-xl leading-tight tracking-[-0.01em] [overflow-wrap:anywhere]">
                {item.name}
              </dt>
              <dd className="m-0 max-w-[38rem] text-sm leading-[1.65] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {acoustics.length > 0 ? (
        <dl className="mt-10 grid gap-6 border-l-2 border-[var(--color-primary-base)] pl-5 md:mt-12 md:grid-cols-3 md:gap-8 md:pl-6">
          {acoustics.map((item) => (
            <div className="min-w-0" key={`${item.name}-${item.description}`}>
              <dt className="text-xl leading-tight tracking-[-0.01em] [overflow-wrap:anywhere]">
                {item.name}
              </dt>
              <dd className="mt-2 ml-0 text-sm leading-[1.65] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="mt-10 grid gap-x-8 gap-y-10 md:mt-14 md:grid-cols-12">
        {mediaSlots.map(({ id, asset }) => {
          if (!asset && id === "material-acoustics") return null;
          const state = getLandingMediaState(asset);
          const candidate = canPreviewLandingCandidate(asset);
          const hasImage = (state === "approved" || candidate) && asset?.src;
          const isSheet = id === "material-structure" || id === "material-envelope";
          const compact = !isSheet && !hasImage;
          const description = asset
            ? t(asset.altKey)
            : t("landing.media.missingDescription");
          const status = t(state === "unavailable" ? "landing.media.unavailableLabel" : "landing.media.pendingLabel");
          return (
            <figure
              className={`m-0 min-w-0 ${compact ? "grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-4 border-t border-[var(--border-color)] pt-4 sm:grid-cols-[7.5rem_minmax(0,1fr)]" : ""} ${mediaLayout[id]}`}
              data-asset={id}
              key={id}
            >
              {hasImage && asset?.src ? (
                <LandingImage
                  key={asset.src}
                  src={asset.src}
                  alt={description}
                  sizes="(max-width: 767px) 100vw, 84vw"
                  credit={asset.credit}
                  unavailableLabel={t("landing.media.unavailableLabel")}
                  candidateStatus={candidate ? { id: `${id}-status`, label: t("landing.media.pendingLabel") } : undefined}
                />
              ) : (
                <>
                  <div className="relative grid aspect-video min-w-0 overflow-hidden [&>div]:min-h-0" aria-hidden="true" data-media-frame>
                    <MediaPlaceholder className="h-full w-full" label="" />
                  </div>
                  <figcaption className={`${compact ? "" : "mt-2"} text-sm leading-[1.6] text-[var(--text-secondary)] [overflow-wrap:anywhere]`}>
                    <span className="mb-1 block text-[0.65rem] tracking-[0.06em] uppercase">{status}</span>
                    {description}
                  </figcaption>
                </>
              )}
              {isSheet && hasImage && asset?.src ? (
                <details className="mt-2 min-w-0" data-diagram-enlargement>
                  <summary
                    className="min-h-11 cursor-pointer py-3 text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                    aria-label={`${t("landing.media.enlargeDiagramLabel")}: ${description}`}
                  >
                    {t("landing.media.enlargeDiagramLabel")}
                  </summary>
                  <div
                    className="mt-2 max-h-[65vh] min-w-0 overflow-auto overscroll-contain border border-[var(--border-color)] bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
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
            </figure>
          );
        })}
      </div>
    </section>
  );
}
