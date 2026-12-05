import { getTranslations } from "next-intl/server";
import { getArcDiagramPicture, getArcReadings, type ArcReading } from "@/components/landing/arc-section-data";
import { StageFigure } from "@/components/landing/stage-figure";
import { StoryImage } from "@/components/story/story-image";
import { StoryPicture } from "@/components/story/story-picture";
import { resolveSceneMedia, type LandingSection } from "@/content/landing-page";

type ArcSectionProps = { section: LandingSection };

const monoLabel = "m-0 font-mono text-[0.65rem] tracking-[0.13em] uppercase";
/** The prototype's sheet: the drawing on white, with a margin and a soft shadow (no cream frame around it). */
const sheetFrame =
  "bg-white p-4 shadow-[0_30px_60px_-30px_rgb(44_19_11/40%)] [&_[data-media-frame]]:bg-white [&_figure]:bg-white";
const statusLine =
  "m-0 flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.1em] text-[var(--text-secondary)] uppercase before:block before:size-1.5 before:bg-[var(--color-primary-base)] before:content-['']";

/**
 * Act III · Transformation opens here, without a separate act card: the
 * reader goes through the arch. On large windows an arch-shaped opening in a
 * brick wall grows until the theatre entrance fills the window; elsewhere the
 * entrance is framed in a static arch. Then the three readings of the arch
 * (structure, protection, memory), each paired with its diagram; on large
 * windows the diagram stays pinned while the readings step past it, and a
 * reading becomes current as it crosses the middle of the window.
 */
export async function ArcSection({ section }: ArcSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const { textKeys } = section;
  const unavailableLabel = t("landing.media.unavailableLabel");
  const through = resolveSceneMedia(section, "throughArch");
  const readings = getArcReadings(section, t.raw(textKeys.principles));
  const hasCandidate = readings.some(({ asset }) => asset?.status === "candidate");
  const candidateStatusId = "arc-candidate-status";

  const diagram = (reading: ArcReading) => {
    const { asset } = reading;
    // The approved structure diagram is a light original SVG served as is; the
    // candidate readings use their prepared drawings.
    if (reading.id === "structure") {
      return <StageFigure stage={{ id: "process-arc", asset }} sizes="(max-width: 767px) 100vw, 56vw" />;
    }
    if (asset) {
      return (
        <StoryImage
          sectionId={section.id}
          assetId={asset.id}
          alt={t(asset.altKey)}
          unavailableLabel={unavailableLabel}
          sizes="(max-width: 767px) 100vw, 56vw"
          caption={null}
          describedBy={asset.status === "candidate" ? candidateStatusId : undefined}
        />
      );
    }
    return null;
  };

  return (
    <section className="relative overflow-x-clip" id={section.navigation.anchor} aria-labelledby="arc-title">
      {/* III1 · Going through the arch. */}
      <div className="relative scene:h-[250vh]" data-scene data-stop="arch" data-stop-at="end">
        <div className="relative px-5 pt-20 pb-16 text-center sm:px-8 md:px-[8vw] md:pt-28 md:pb-20 scene:sticky scene:top-0 scene:h-[100svh] scene:overflow-hidden scene:bg-[var(--color-terracotta-dark)] scene:p-0">
          <div className="arch-bricks absolute inset-0 hidden scene:block" aria-hidden="true" />
          <div className="arch-words relative z-[2] scene:absolute scene:inset-x-0 scene:top-[15vh] scene:px-[8vw] scene:text-white">
            <p className={`${monoLabel} text-[var(--text-secondary)] scene:text-white/80`}>{t(textKeys.eyebrow)}</p>
            <h2
              className="mx-auto mt-4 mb-0 max-w-[14ch] text-[clamp(2.6rem,6vw,5.4rem)] leading-[1] font-light tracking-[-0.015em] [overflow-wrap:anywhere]"
              id="arc-title"
            >
              {t(textKeys.title)}
            </h2>
          </div>
          {through ? (
            <div className="arch-through relative z-[1] mx-auto mt-10 w-full max-w-[26rem] overflow-hidden rounded-t-full border-[0.75rem] border-b-0 border-[var(--color-secondary-base)] md:mt-14 scene:absolute scene:inset-0 scene:m-0 scene:h-full scene:max-w-none scene:rounded-none scene:border-0">
              <StoryImage
                sectionId={through.section.id}
                assetId={through.asset.id}
                alt={t(through.asset.altKey)}
                unavailableLabel={unavailableLabel}
                sizes="(max-width: 1023px) 26rem, 100vw"
                caption={null}
                fit="cover"
                className="scene:h-full"
                frameClassName="aspect-[3/4] scene:aspect-auto scene:h-full"
              />
            </div>
          ) : null}
          <div className="absolute inset-x-0 bottom-0 z-[1] hidden h-[45%] bg-linear-to-t from-black/65 to-transparent scene:block" aria-hidden="true" />
          <p className="arch-after relative z-[2] mx-auto mt-8 mb-0 max-w-[26rem] text-[clamp(1.35rem,2.6vw,2.4rem)] leading-[1.2] font-light italic [overflow-wrap:anywhere] scene:absolute scene:bottom-[10vh] scene:left-[6vw] scene:m-0 scene:max-w-[34rem] scene:text-left scene:text-white scene:[text-shadow:0_1px_24px_rgb(0_0_0/55%)]">
            {t(textKeys.caption)}
          </p>
        </div>
      </div>

      {/* III2 · Three readings of the arch. */}
      {readings.length > 0 ? (
        <div className="px-5 pt-20 pb-24 sm:px-8 md:px-[8vw] md:pt-28 md:pb-32 scene:pt-[16vh]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-color)] pt-6">
            <p className={`${monoLabel} text-[var(--color-primary-base)]`}>{t(textKeys.stage)}</p>
            {hasCandidate ? (
              <p className={statusLine} id={candidateStatusId}>
                {t("landing.media.pendingLabel")}
              </p>
            ) : null}
          </div>
          <div
            className="arc-readings relative mt-12 scene:mt-0 scene:grid scene:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] scene:gap-x-[6vw]"
            data-scene
            data-scene-steps="center"
          >
            <ol className="m-0 grid list-none gap-16 p-0 md:gap-24 scene:block">
              {readings.map((reading, index) => (
                <li
                  className="arc-reading grid min-w-0 gap-6 md:grid-cols-12 md:items-center md:gap-x-8 scene:flex scene:min-h-[80vh] scene:flex-col scene:justify-center"
                  data-scene-step={index}
                  data-stop={`reading-${reading.id}`}
                  data-stop-at="step"
                  data-stop-step={index}
                  key={reading.id}
                >
                  <div className="min-w-0 md:col-span-5">
                    <p className={`${monoLabel} text-[var(--text-secondary)]`}>
                      {t(textKeys.readingLabel, { number: String(index + 1).padStart(2, "0") })}
                    </p>
                    {reading.name ? (
                      <h3 className="mt-3 mb-0 text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02] font-light tracking-[-0.015em] [overflow-wrap:anywhere]">
                        {reading.name}
                      </h3>
                    ) : null}
                    {reading.description ? (
                      <p className="mt-4 mb-0 max-w-[28rem] text-[1.08rem] leading-[1.6] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
                        {reading.description}
                      </p>
                    ) : null}
                  </div>
                  <div className={`min-w-0 md:col-span-7 scene:sr-only ${sheetFrame} md:max-w-[calc(45vh*16/9)]`}>{diagram(reading)}</div>
                </li>
              ))}
            </ol>
            {/* Decorative copies for the pinned frame; the paired figures above carry the alternatives. */}
            <div className="hidden scene:block" aria-hidden="true">
              <div className="sticky top-[15vh] h-[70vh]">
                {readings.map((reading, index) => {
                  const picture = getArcDiagramPicture(section.id, reading.asset);
                  return picture ? (
                    <div className="arc-stack-figure absolute inset-0 grid place-items-center" data-figure={index} key={reading.id}>
                      <div className={`w-full max-w-[calc(70vh*16/9)] ${sheetFrame}`}>
                        <StoryPicture
                          {...picture}
                          alt=""
                          fit="intrinsic"
                          priority={false}
                          sizes="56vw"
                          unavailableLabel={unavailableLabel}
                        />
                      </div>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
