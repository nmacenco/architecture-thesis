import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { getDigitalModelSlots } from "@/components/landing/digital-model-section-data";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import { getLandingMediaState } from "@/components/landing/media-state";
import type { LandingSection } from "@/content/landing-page";

type DigitalModelSectionProps = { section: LandingSection };

const statusLine =
  "m-0 flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.1em] text-[var(--text-secondary)] uppercase before:block before:size-1.5 before:shrink-0 before:bg-[var(--color-primary-base)] before:content-['']";

/**
 * Backstage, second half (IV7): the 3D slot. A poster frame, the download
 * budget and a load control that stays disabled until a model exists (D9).
 * Nothing is fetched: the runtime is chosen when the model arrives (Phase 9),
 * and it will load only after the visitor asks for it.
 */
export async function DigitalModelSection({ section }: DigitalModelSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const { textKeys } = section;
  const { poster } = getDigitalModelSlots(section);
  const posterState = getLandingMediaState(poster);
  const posterDescription = poster ? t(poster.altKey) : t("landing.media.missingDescription");
  const statusId = "digital-model-status";

  return (
    <section
      className="overflow-x-clip bg-[var(--bg-main)] px-5 pb-24 text-[var(--text-primary)] sm:px-8 md:px-[8vw] md:pb-32"
      data-tone="night"
      id={section.navigation.anchor}
      aria-labelledby="digital-model-title"
    >
      <div className="grid gap-10 border-t border-[var(--border-color)] pt-6 md:grid-cols-12 md:items-center md:gap-x-8">
        <figure className="m-0 min-w-0 md:order-2 md:col-span-7" data-asset="model-3d-poster">
          <div className="relative grid aspect-video min-w-0 overflow-hidden bg-[var(--bg-surface)] [&>div]:min-h-0">
            {posterState === "approved" && poster?.src ? (
              <Image className="object-cover" src={poster.src} alt={posterDescription} fill sizes="(max-width: 767px) 100vw, 56vw" />
            ) : (
              <MediaPlaceholder
                className="h-full w-full"
                description={posterDescription}
                label={t(posterState === "unavailable" ? "landing.media.unavailableLabel" : "landing.media.pendingLabel")}
              />
            )}
          </div>
        </figure>
        <div className="min-w-0 md:order-1 md:col-span-5">
          <p className="m-0 font-mono text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">{t(textKeys.eyebrow)}</p>
          <h2
            className="mt-4 mb-0 text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.02] font-light [overflow-wrap:anywhere]"
            id="digital-model-title"
          >
            {t(textKeys.title)}
          </h2>
          <p className="mt-5 mb-0 max-w-[30rem] text-[1.08rem] leading-[1.6] italic">{t(textKeys.body)}</p>
          <p className="mt-3 mb-0 max-w-[30rem] text-[0.95rem] leading-[1.6] text-[var(--text-secondary)]">{t(textKeys.budget)}</p>
          {/* Disabled until the model exists (plan Phase 9 adds the loader). */}
          <button
            aria-describedby={statusId}
            className="mt-8 min-h-11 cursor-not-allowed border border-[var(--border-color)] bg-transparent px-5 text-[var(--text-secondary)]"
            disabled
            type="button"
          >
            {/* The global button rule resets the font; the label carries its own typography. */}
            <span className="font-mono text-[0.68rem] tracking-[0.12em] uppercase">{t(textKeys.loadLabel)}</span>
          </button>
          <p className={`${statusLine} mt-4`} id={statusId}>
            {t(textKeys.status)}
          </p>
        </div>
      </div>
    </section>
  );
}
