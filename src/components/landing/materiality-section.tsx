import { getTranslations } from "next-intl/server";
import { DiagramViewer } from "@/components/landing/diagram-viewer";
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

/** The materiality sheets are 16:9 drawings (1440 × 810). */
const sheetSize = { width: 1440, height: 810 } as const;

/**
 * Act III closes on how the building is made. On large windows the exploded
 * structure sheet stays pinned on the left while the four systems (structure,
 * envelope, roof, energy) step past beside it as its numbered legend; elsewhere the systems are a ruled register followed
 * by the sheet. The envelope section sits beside the acoustics of the three
 * halls (which Act IV stages next). A sheet opens enlarged in a viewer; the
 * sustainability and acoustics diagrams stay visible as pending reservations.
 */
export async function MaterialitySection({ section }: MaterialitySectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const systems = getMaterialEntries(t.raw(section.textKeys.systems));
  const acoustics = getMaterialEntries(t.raw(section.textKeys.acoustics));
  const slots = new Map(getMaterialMediaSlots(section).map(({ id, asset }) => [id, asset]));
  const viewerLabels = {
    open: t("landing.media.viewer.open"),
    close: t("landing.media.viewer.close"),
    zoomIn: t("landing.media.viewer.zoomIn"),
    zoomOut: t("landing.media.viewer.zoomOut"),
  };

  const figure = (id: MaterialMediaId, sizes: string, className = "") => {
    const asset = slots.get(id);
    if (!asset && id === "material-acoustics") return null;
    const state = getLandingMediaState(asset);
    const candidate = canPreviewLandingCandidate(asset);
    const hasImage = Boolean((state === "approved" || candidate) && asset?.src);
    const isSheet = id === "material-structure" || id === "material-envelope";
    const compact = !isSheet && !hasImage;
    const description = asset ? t(asset.altKey) : t("landing.media.missingDescription");
    const status = t(state === "unavailable" ? "landing.media.unavailableLabel" : "landing.media.pendingLabel");
    return (
      <figure
        className={`relative m-0 min-w-0 ${compact ? "grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-4 border-t border-[var(--border-color)] pt-4 sm:grid-cols-[7.5rem_minmax(0,1fr)]" : ""} ${className}`}
        data-asset={id}
        key={id}
      >
        {hasImage && asset?.src ? (
          <>
            <LandingImage
              key={asset.src}
              src={asset.src}
              alt={description}
              sizes={sizes}
              credit={asset.credit}
              unavailableLabel={t("landing.media.unavailableLabel")}
              candidateStatus={candidate ? { id: `${id}-status`, label: t("landing.media.pendingLabel") } : undefined}
            />
            {isSheet ? (
              <DiagramViewer alt={description} height={sheetSize.height} labels={viewerLabels} src={asset.src} width={sheetSize.width} />
            ) : null}
          </>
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
      </figure>
    );
  };

  const structure = figure("material-structure", "(min-width: 1024px) 56vw, 100vw");
  const reservations = [figure("material-sustainability", "50vw"), figure("material-acoustics", "50vw")].filter(Boolean);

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
        <div
          className="materiality-systems mt-10 md:mt-12 scene:grid scene:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] scene:gap-x-[5vw]"
          data-scene
          data-scene-steps="center"
        >
          <dl className="m-0 max-w-[58rem] border-t border-[var(--border-color)] scene:border-t-0">
            {systems.map((item, index) => (
              <div
                className="material-system grid min-w-0 gap-2 border-b border-[var(--border-color)] py-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 md:py-5 scene:flex scene:min-h-[52vh] scene:flex-col scene:justify-center scene:gap-3 scene:border-b-0"
                data-scene-step={index}
                data-stop={`material-system-${index + 1}`}
                data-stop-at="step"
                data-stop-step={index}
                key={`${item.name}-${item.description}`}
              >
                <dt className="text-xl leading-tight tracking-[-0.01em] [overflow-wrap:anywhere] scene:text-[clamp(1.6rem,2.6vw,2.4rem)] scene:font-light">
                  <span aria-hidden="true" className="mb-2 hidden font-mono text-[0.65rem] tracking-[0.13em] text-[var(--color-primary-base)] scene:block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.name}
                </dt>
                <dd className="m-0 max-w-[38rem] text-sm leading-[1.65] text-[var(--text-secondary)] [overflow-wrap:anywhere] scene:max-w-[28rem] scene:text-base">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
          {/* The sheet leads and the systems read beside it as its legend (sheet on the left, off the edge). */}
          <div className="mt-10 w-full max-w-[calc(50vh*16/9)] scene:order-first scene:mt-0 scene:-ml-[8vw] scene:max-w-none">
            <div className="scene:sticky scene:top-[15vh] scene:grid scene:h-[70vh] scene:place-items-center">
              <div className="w-full scene:max-w-[calc(70vh*16/9)] scene:[&_figcaption]:ml-[8vw]">{structure}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-10 w-full max-w-[calc(50vh*16/9)] md:mt-12">{structure}</div>
      )}

      <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:items-center md:gap-x-10">
        <div className="min-w-0 md:col-span-7">{figure("material-envelope", "(min-width: 768px) 50vw, 100vw")}</div>
        {acoustics.length > 0 ? (
          <dl className="m-0 grid gap-6 border-l-2 border-[var(--color-primary-base)] pl-5 md:col-span-5 md:gap-8 md:pl-6">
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
      </div>

      {reservations.length > 0 ? (
        <div className="mt-14 grid gap-x-8 gap-y-6 md:mt-20 md:grid-cols-2">{reservations}</div>
      ) : null}
    </section>
  );
}
