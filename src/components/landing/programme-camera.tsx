import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MediaPlaceholder } from "./media-placeholder";
import { getCameraMove, getCameraViewBox } from "./programme-camera-data";
import { getNarrativeBeats, type NarrativeMedia } from "./spatial-narrative-data";
import { landingPageManifest, type LandingSection } from "@/content/landing-page";

/** The programme drawings are 16:9 sheets (1440 × 810). */
const sheet = { width: 1440, height: 810 } as const;

const monoLabel = "m-0 font-mono text-[0.65rem] tracking-[0.13em] text-[var(--color-primary-base)] uppercase";
const pendingMarker =
  "ml-3 inline-block border border-current px-1.5 py-0.5 align-middle font-mono text-[0.56rem] tracking-[0.1em] text-[var(--text-secondary)] uppercase";

/**
 * Act III · the uses across the naves, as a camera over the plan. On large
 * windows one drawing stays pinned while the four beats step past, and the
 * camera pans and zooms to the naves each beat names (the beat's `focus` in
 * the manifest; the controller moves it). Elsewhere each beat shows its view
 * of the drawing at a moderate size: the whole sheet, or its crop.
 */
export async function ProgrammeCamera({ section }: { section: LandingSection }) {
  const t = await getTranslations();
  const sections = landingPageManifest.sections as unknown as LandingSection[];
  const beats = getNarrativeBeats(section, sections, (key) => t.raw(key)).filter((beat) => beat.title && beat.body);
  if (!beats.length) return null;

  const drawings = new Map<string, NarrativeMedia>();
  for (const beat of beats) {
    const drawing = beat.media[0];
    // Every beat's drawing gets a pinned layer: a shown sheet (approved or candidate), or its reservation.
    if (drawing && !drawings.has(drawing.id)) drawings.set(drawing.id, drawing);
  }
  const described = new Set<string>();

  return (
    <div
      className="programme-camera relative mt-16 md:mt-24 scene:mt-10 scene:grid scene:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] scene:gap-x-[4vw]"
      data-camera
      data-scene
      data-scene-steps="center"
    >
      <ol className="m-0 grid list-none gap-14 p-0 md:gap-20 scene:block">
        {beats.map((beat, index) => {
          const drawing = beat.media[0];
          const move = getCameraMove(beat.focus);
          // A drawing is described once; later views of it are crops the beat's text names.
          const firstView = drawing ? !described.has(drawing.id) : false;
          if (drawing) described.add(drawing.id);
          return (
            <li
              className="programme-beat min-w-0 scroll-mt-24 scene:flex scene:min-h-[72vh] scene:flex-col scene:justify-center"
              data-camera-layer={drawing?.id}
              data-camera-scale={move.scale}
              data-camera-x={move.x}
              data-camera-y={move.y}
              data-scene-step={index}
              data-stop={beat.anchor}
              data-stop-at="step"
              data-stop-step={index}
              id={beat.anchor}
              key={beat.id}
            >
              <p className={monoLabel} aria-hidden="true">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 mb-0 max-w-[20ch] text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.06] font-light tracking-[-0.015em] [overflow-wrap:anywhere]">
                {beat.title}
                {beat.focusPending ? <span className={pendingMarker}>{t(section.textKeys.focusPendingLabel)}</span> : null}
              </h3>
              <p className="mt-4 mb-0 max-w-[34rem] text-base leading-[1.7] text-[var(--text-secondary)] [overflow-wrap:anywhere]">
                {beat.body}
              </p>
              {drawing ? (
                <figure className="programme-beat-view m-0 mt-7 w-full max-w-[calc(45vh*16/9)] min-w-0 scene:sr-only">
                  {drawing.shown && drawing.src ? (
                    <svg
                      aria-hidden={firstView ? undefined : true}
                      aria-label={firstView ? drawing.description : undefined}
                      className="block h-auto w-full bg-white shadow-[0_24px_48px_-28px_rgb(44_19_11/40%)]"
                      focusable="false"
                      role={firstView ? "img" : undefined}
                      viewBox={getCameraViewBox(sheet.width, sheet.height, beat.focus)}
                    >
                      <image height={sheet.height} href={drawing.src} preserveAspectRatio="xMidYMid meet" width={sheet.width} />
                    </svg>
                  ) : (
                    <div className="relative grid aspect-video min-w-0 overflow-hidden">
                      <MediaPlaceholder
                        className="h-full w-full"
                        description={drawing.description}
                        label={t(drawing.placeholderKey)}
                      />
                    </div>
                  )}
                </figure>
              ) : null}
            </li>
          );
        })}
      </ol>
      {/* Decorative pinned copies; each beat's figure above carries the alternative. */}
      {/* The plan lies on the table: larger than the other Act III sheets, running off the right edge, with no card. */}
      <div className="hidden scene:-mr-[8vw] scene:block" aria-hidden="true">
        <div className="sticky top-[12vh] grid h-[76vh] place-items-center">
          <div className="relative aspect-video w-full max-w-[calc(76vh*16/9)] overflow-hidden bg-white">
            {[...drawings.values()].map((drawing) => (
              <div
                className="programme-camera-layer absolute inset-0"
                data-layer={drawing.id}
                data-placeholder={drawing.shown && drawing.src ? undefined : ""}
                key={drawing.id}
              >
                {drawing.shown && drawing.src ? (
                  <Image alt="" className="object-contain" fill sizes="(min-width: 1024px) 60vw, 100vw" src={drawing.src} />
                ) : (
                  <MediaPlaceholder className="h-full w-full" label={t(drawing.placeholderKey)} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
