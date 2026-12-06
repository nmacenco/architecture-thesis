import { getTranslations } from "next-intl/server";
import { DiagramViewer } from "./diagram-viewer";
import { LandingImage } from "./landing-image";
import { MediaPlaceholder } from "./media-placeholder";
import { getBeatCopy } from "./narrative-copy";
import { getProposalDrawings, getProposalRooms } from "./proposal-section-data";
import { canPreviewLandingCandidate, getLandingMediaState } from "./media-state";
import { RoomSpotlight } from "./room-spotlight";
import { StoryImage } from "@/components/story/story-image";
import { resolveSceneMedia, type LandingAsset, type LandingSection } from "@/content/landing-page";

type ProposalSectionProps = { section: LandingSection; hasUnresolvedDecisions?: boolean };

const monoLabel = "m-0 font-mono text-[0.65rem] tracking-[0.13em] uppercase";
const sceneTitle = "m-0 text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.08] font-light [overflow-wrap:anywhere]";
const sceneBody = "mt-4 mb-0 max-w-[34rem] text-base leading-[1.7] text-[var(--text-secondary)]";
const silosBeats = ["silosSound", "silosImmersion", "silosMicrotheatres"] as const;
/** The escantillón is a 16:9 materiality sheet (1440 × 810). */
const detailSheetSize = { width: 1440, height: 810 } as const;

/**
 * Act IV · Performance stages the proposal as the evening of a show: the
 * public space and the silos at dusk (IV2), the theatre lights coming on as
 * the tone turns to night (IV3), the hall that gathers the rooms (IV4), the
 * billing of the three rooms with a follow spot for fine pointers (IV5) and
 * the technical drawings still reserved (IV6).
 */
export async function ProposalSection({ section, hasUnresolvedDecisions = false }: ProposalSectionProps) {
  if (!section.enabled) return null;
  const t = await getTranslations();
  const { textKeys } = section;
  const narrative = t.raw(textKeys.narrative);
  const unavailableLabel = t("landing.media.unavailableLabel");
  const find = (id: string) => section.assets.find((asset) => asset.id === id);
  const publicSpace = find("proposal-public-space");
  const silos = find("proposal-silos");
  const night = find("proposal-theatre-night");
  const hall = find("proposal-hall");
  const publicSpaceBeat = getBeatCopy(narrative, "publicSpace");
  const facadeBeat = getBeatCopy(narrative, "theatreExterior");
  const hallBeat = getBeatCopy(narrative, "centralHall");
  const silosSteps = silosBeats.flatMap((key) => {
    const beat = getBeatCopy(narrative, key);
    return beat ? [{ key, ...beat }] : [];
  });
  const rooms = getProposalRooms(section, t.raw(textKeys.spaces), narrative, t.raw(textKeys.roomAcoustics));
  const detailSheet = resolveSceneMedia(section, "detailSheet");
  const drawings = getProposalDrawings(section).filter(({ asset }) => isShown(asset));
  const viewerLabels = {
    open: t("landing.media.viewer.open"),
    close: t("landing.media.viewer.close"),
    zoomIn: t("landing.media.viewer.zoomIn"),
    zoomOut: t("landing.media.viewer.zoomOut"),
  };

  return (
    <section className="relative overflow-x-clip" id={section.navigation.anchor} aria-labelledby="proposal-title">
      {/* Dusk: the heading, the public space and the silos. */}
      <div className="px-5 pt-16 pb-24 sm:px-8 md:px-[8vw] md:pt-24 md:pb-32" data-stop="proposal">
        <div className="grid gap-8 border-t border-[var(--border-color)] pt-6 md:grid-cols-12 md:gap-x-8">
          <p className={`${monoLabel} text-[var(--text-secondary)] md:col-span-12`}>{t(textKeys.eyebrow)}</p>
          <h2
            className="m-0 max-w-[16ch] text-[clamp(2.4rem,5.4vw,5rem)] leading-[1] font-light tracking-[-0.015em] [overflow-wrap:anywhere] md:col-span-8"
            id="proposal-title"
          >
            {t(textKeys.title)}
          </h2>
          <div className="min-w-0 md:col-span-6 md:col-start-7">
            <p className="m-0 text-base leading-[1.7] text-[var(--text-secondary)] sm:text-[1.05rem]">{t(textKeys.body)}</p>
            {hasUnresolvedDecisions ? (
              <p className="mt-6 mb-0 w-fit max-w-full border border-[var(--color-primary-base)] px-3 py-2 text-xs leading-[1.5] text-[var(--text-secondary)]">
                {t("landing.status.editorialReviewLabel")}
              </p>
            ) : null}
          </div>
        </div>

        {/* IV2 · The public space opens the ensemble: a wide render with its reading beside it. */}
        <div className="mt-20 grid gap-6 md:mt-28 md:grid-cols-12 md:items-end md:gap-x-8">
          <figure className="m-0 min-w-0 md:col-span-9" data-asset="proposal-public-space">
            <ProposalFigure asset={publicSpace} sizes="(max-width: 767px) 100vw, 64vw" t={t} />
          </figure>
          {publicSpaceBeat ? (
            <div className="min-w-0 md:col-span-3 md:pb-10">
              <h3 className={sceneTitle}>{publicSpaceBeat.title}</h3>
              <p className={sceneBody}>{publicSpaceBeat.body}</p>
            </div>
          ) : null}
        </div>

        {/* IV2 · One silo, three ways of inhabiting it, around a single drawing. */}
        <div className="mt-24 md:mt-36">
          <figure className="relative m-0 min-w-0 md:mx-auto md:max-w-[56rem]" data-asset="proposal-silos">
            <ProposalFigure asset={silos} sizes="(max-width: 767px) 100vw, 56rem" t={t} />
            {silos && getLandingMediaState(silos) === "approved" && silos.src ? (
              <DiagramViewer
                alt={t(silos.altKey)}
                height={810}
                labels={{
                  open: t("landing.media.viewer.open"),
                  close: t("landing.media.viewer.close"),
                  zoomIn: t("landing.media.viewer.zoomIn"),
                  zoomOut: t("landing.media.viewer.zoomOut"),
                }}
                src={silos.src}
                width={1440}
              />
            ) : null}
          </figure>
          {silosSteps.length > 0 ? (
            <ol className="m-0 mt-10 grid list-none gap-10 p-0 md:mt-14 md:grid-cols-3 md:gap-x-8">
              {silosSteps.map((step, index) => (
                <li className="min-w-0 border-t border-[var(--color-primary-base)] pt-5" data-narrative-step={`proposal:${step.key}`} key={step.key}>
                  <span aria-hidden="true" className="font-mono text-[0.65rem] tracking-[0.1em] text-[var(--color-primary-base)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 mb-0 text-[clamp(1.4rem,2.2vw,1.8rem)] leading-[1.12] font-light [overflow-wrap:anywhere]">{step.title}</h3>
                  <p className="mt-3 mb-0 text-[0.98rem] leading-[1.65] text-[var(--text-secondary)]">{step.body}</p>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </div>

      {/* Night: from the lights coming on to the end of the act. */}
      <div className="bg-[var(--bg-main)] text-[var(--text-primary)]" data-tone="night">
        {/* IV3 · Lights on: the night render goes from dark to lit; the static reading shows it lit with both lines. */}
        {night ? (
          <div className="relative scene:h-[220vh]" data-scene data-stop="lights" data-stop-at="end">
            <div className="relative scene:sticky scene:top-0 scene:h-[100svh] scene:overflow-hidden">
              <StoryImage
                sectionId={section.id}
                assetId={night.id}
                alt={t(night.altKey)}
                unavailableLabel={unavailableLabel}
                sizes="100vw"
                caption={null}
                fit="cover"
                candidateStatus={night.status === "candidate" ? { id: "proposal-theatre-night-status", label: t("landing.media.pendingLabel") } : undefined}
                className="lights-photo scene:h-full"
                frameClassName="aspect-[4/3] sm:aspect-video scene:aspect-auto scene:h-full"
              />
              <div aria-hidden="true" className="absolute inset-0 hidden bg-radial-[at_50%_45%] from-black/10 via-black/30 to-black/80 scene:block" />
              <div className="grid gap-3 px-5 pt-8 sm:px-8 md:px-[8vw] scene:absolute scene:inset-0 scene:z-[2] scene:grid-rows-[auto_1fr] scene:p-0 scene:px-[8vw] scene:pt-[18vh] scene:pb-[12vh] scene:text-center scene:text-white scene:[text-shadow:0_1px_24px_rgb(0_0_0/60%)]">
                <h3 className={`${monoLabel} font-mono! text-[var(--text-secondary)] scene:text-white/80`}>{t(textKeys.lightsEyebrow)}</h3>
                <div className="grid gap-3 scene:place-items-center scene:[grid-template-areas:'line']">
                  <p className="lights-before m-0 text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.2] font-light italic text-[var(--text-secondary)] scene:[grid-area:line] scene:text-white">
                    {t(textKeys.lightsBefore)}
                  </p>
                  <p className="lights-after m-0 text-[clamp(2.4rem,6vw,5.6rem)] leading-[1] font-light [overflow-wrap:anywhere] scene:[grid-area:line]">
                    {t(textKeys.lightsAfter)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <div className="px-5 pt-16 pb-24 sm:px-8 md:px-[8vw] md:pt-24 md:pb-32">
          {/* The facade reading follows the lit entrance it describes. */}
          {facadeBeat ? (
            <div className="grid gap-4 md:grid-cols-12 md:gap-x-8">
              <h3 className={`${sceneTitle} md:col-span-5`}>{facadeBeat.title}</h3>
              <p className="m-0 max-w-[36rem] text-base leading-[1.7] text-[var(--text-secondary)] md:col-span-6 md:col-start-7">{facadeBeat.body}</p>
            </div>
          ) : null}
        </div>

        {/* IV4 · The hall: one wide interior, its reading set off to the right. */}
        {hall ? (
          <div className="pb-24 md:pb-32" data-stop="hall">
            <StoryImage
              sectionId={section.id}
              assetId={hall.id}
              alt={t(hall.altKey)}
              unavailableLabel={unavailableLabel}
              sizes="100vw"
              caption={null}
              fit="cover"
              frameClassName="aspect-video md:aspect-[21/9]"
            />
            {hallBeat ? (
              <div className="mt-8 px-5 sm:px-8 md:mt-10 md:ml-[42%] md:max-w-[38rem] md:px-0">
                <h3 className={sceneTitle}>{hallBeat.title}</h3>
                <p className={sceneBody}>{hallBeat.body}</p>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* IV5 · The billing: three rooms as posters on one marquee. */}
        <div className="px-5 pb-24 sm:px-8 md:px-[8vw] md:pb-32">
          <div className="border-y-4 border-double border-[var(--color-primary-base)] py-6 text-center">
            <p className={`${monoLabel} text-[var(--color-primary-base)]`}>{t(textKeys.billingEyebrow)}</p>
            <h3 className="mx-auto mt-3 mb-0 max-w-[22ch] text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] font-light italic [overflow-wrap:anywhere]">
              {t(textKeys.billingTitle)}
            </h3>
            <p className="room-spotlight-hint mt-3 mb-0 font-mono text-[0.62rem] tracking-[0.12em] text-[var(--text-secondary)] uppercase">
              {t(textKeys.spotlightHint)}
            </p>
          </div>
          <ol className="m-0 mt-12 grid list-none gap-16 p-0 md:grid-cols-3 md:gap-x-8 md:gap-y-0" data-stop-group>
            {rooms.map((room, index) => (
              <li className="min-w-0" data-room={room.id} data-stop={`room-${room.id}`} key={room.id}>
                <p aria-hidden="true" className="m-0 font-mono text-[0.65rem] tracking-[0.12em] text-[var(--color-primary-base)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                {room.name ? (
                  <h4 className="mt-2 mb-4 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.05] font-light [overflow-wrap:anywhere]">{room.name}</h4>
                ) : null}
                {room.asset ? (
                  <RoomSpotlight>
                    <StoryImage
                      sectionId={section.id}
                      assetId={room.asset.id}
                      alt={t(room.asset.altKey)}
                      unavailableLabel={unavailableLabel}
                      sizes="(max-width: 767px) 100vw, 30vw"
                      caption={null}
                      fit="cover"
                      frameClassName="aspect-[4/3]"
                    />
                  </RoomSpotlight>
                ) : null}
                {room.title ? <p className="mt-5 mb-0 text-[1.2rem] leading-[1.3] italic [overflow-wrap:anywhere]">{room.title}</p> : null}
                {room.body ? <p className="mt-2 mb-0 text-[0.98rem] leading-[1.65] text-[var(--text-secondary)]">{room.body}</p> : null}
                {room.acoustics ? (
                  <p className="mt-4 mb-0 border-l-2 border-[var(--color-primary-base)] pl-3 text-[0.92rem] leading-[1.6] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
                    <span className="mb-1 block font-mono text-[0.6rem] tracking-[0.12em] text-[var(--color-primary-base)] uppercase">
                      {t(textKeys.acousticsLabel)}
                    </span>
                    {room.acoustics}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </div>

        {/* IV6 · The technical drawings: the escantillón detail (owned by materiality) as a secondary sheet, then any drawing set already available. */}
        <div className="px-5 pb-20 sm:px-8 md:px-[8vw] md:pb-28" data-narrative-end>
          <p className={`${monoLabel} border-t border-[var(--border-color)] pt-6 text-[var(--text-secondary)]`}>{t(textKeys.drawingsLabel)}</p>
          {detailSheet && isShown(detailSheet.asset) && detailSheet.asset.src ? (
            <figure className="relative m-0 mt-6 min-w-0 md:w-7/12" data-asset={detailSheet.asset.id}>
              <LandingImage
                src={detailSheet.asset.src}
                alt={t(detailSheet.asset.altKey)}
                sizes="(max-width: 767px) 100vw, 50vw"
                credit={detailSheet.asset.credit}
                unavailableLabel={unavailableLabel}
              />
              <DiagramViewer
                alt={t(detailSheet.asset.altKey)}
                height={detailSheetSize.height}
                labels={viewerLabels}
                src={detailSheet.asset.src}
                width={detailSheetSize.width}
              />
            </figure>
          ) : null}
          {/* Plans, sections and elevations appear once they exist; their pending reservations are not shown (architect review). */}
          {drawings.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-3 md:gap-x-8">
              {drawings.map(({ id, asset }) => (
                <figure className="m-0 min-w-0" data-asset={id} key={id}>
                  <ProposalFigure asset={asset} sizes="(max-width: 767px) 100vw, 28vw" t={t} />
                </figure>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

const isShown = (asset: LandingAsset | undefined) =>
  Boolean((getLandingMediaState(asset) === "approved" || canPreviewLandingCandidate(asset)) && asset?.src);

type Translate = Awaited<ReturnType<typeof getTranslations>>;

/**
 * An approved (or previewable candidate) proposal image in its figure, or the
 * pending/unavailable reservation with its description.
 */
function ProposalFigure({ asset, sizes, t }: { asset: LandingAsset | undefined; sizes: string; t: Translate }) {
  const state = getLandingMediaState(asset);
  const description = asset ? t(asset.altKey) : t("landing.media.missingDescription");
  if (isShown(asset) && asset?.src) {
    return (
      <LandingImage
        key={asset.src}
        src={asset.src}
        alt={description}
        sizes={sizes}
        credit={asset.credit}
        unavailableLabel={t("landing.media.unavailableLabel")}
        candidateStatus={asset.status === "candidate" ? { id: `${asset.id}-status`, label: t("landing.media.pendingLabel") } : undefined}
      />
    );
  }
  return (
    <>
      <div className="relative grid aspect-video min-w-0 overflow-hidden [&>div]:min-h-0" aria-hidden="true">
        <MediaPlaceholder className="h-full w-full" label="" />
      </div>
      <figcaption className="text-sm leading-[1.6] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
        <span className="mb-1 block font-mono text-[0.62rem] tracking-[0.08em] uppercase">
          {t(state === "unavailable" ? "landing.media.unavailableLabel" : "landing.media.pendingLabel")}
        </span>
        {description}
      </figcaption>
    </>
  );
}
