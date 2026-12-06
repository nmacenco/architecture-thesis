import { MoveDown } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { StoryImage } from "@/components/story/story-image";
import { getPlayActs, resolveStoryActs } from "@/components/story/story-data";
import {
  getLandingActs,
  landingPageManifest,
  resolveSceneMedia,
  type LandingSection,
} from "@/content/landing-page";

type HeroSectionProps = {
  section: LandingSection;
  nextAnchor?: string;
  hasUnresolvedDecisions?: boolean;
};

const sections = landingPageManifest.sections as unknown as LandingSection[];

/**
 * The curtain. On a large window with motion allowed, the drapes open over
 * the 1885 corner photograph as the reader scrolls through 1.5 viewports, and
 * the title and the play line appear only as they open (the h1 stays in the
 * document and the accessibility tree throughout);
 * everywhere else the curtain is shown open, with the complete hero reading
 * (title, subtitle, body, metadata, act list and next-section link).
 */
export async function HeroSection({
  section,
  nextAnchor,
  hasUnresolvedDecisions = false,
}: HeroSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const backdrop = resolveSceneMedia(section, "backdrop");
  const playActs = getPlayActs(resolveStoryActs(getLandingActs(), sections));

  return (
    <section
      className="relative scene:h-[150vh]"
      id={section.navigation.anchor}
      aria-labelledby="hero-title"
      data-scene
      data-stop="curtain"
      data-stop-at="end"
    >
      <div className="relative isolate flex min-h-[100svh] flex-col overflow-hidden scene:sticky scene:top-0 scene:h-[100svh] scene:min-h-0">
        {backdrop ? (
          <StoryImage
            sectionId={backdrop.section.id}
            assetId={backdrop.asset.id}
            alt={t(backdrop.asset.altKey)}
            unavailableLabel={t("landing.media.unavailableLabel")}
            sizes="100vw"
            caption={null}
            fit="cover"
            priority
            tone="dark"
            className="absolute inset-0 -z-20"
            frameClassName="curtain-photo h-full"
          />
        ) : null}
        <div className="curtain-scrim absolute inset-0 -z-10" aria-hidden="true" />

        <div className="curtain-drape absolute inset-y-0 left-0 z-[3] hidden w-[51%] scene:block" data-side="left" aria-hidden="true" />
        <div className="curtain-drape absolute inset-y-0 right-0 z-[3] hidden w-[51%] scene:block" data-side="right" aria-hidden="true" />
        <div className="curtain-valance absolute inset-x-0 top-0 z-[3] hidden h-[9vh] scene:block" aria-hidden="true" />

        <div className="relative z-[4] mx-auto flex w-full max-w-[96rem] min-w-0 flex-1 flex-col px-5 pt-24 pb-6 sm:px-8 md:px-[8vw] md:pt-28 scene:pt-20 scene:pb-5">
          <div className="flex flex-1 flex-col items-center justify-center gap-4 py-6 text-center [text-shadow:0_2px_30px_rgb(0_0_0/70%)]">
            <p className="curtain-early m-0 font-mono text-[0.68rem] leading-[1.6] tracking-[0.14em] uppercase">
              {t(section.textKeys.curtainPresents)}
            </p>
            <h1
              className="curtain-late m-0 max-w-[14ch] text-[clamp(2.6rem,11vw,4.4rem)] leading-[0.92] font-light tracking-[-0.03em] [overflow-wrap:anywhere] md:text-[clamp(4.2rem,7.2vw,7rem)]"
              id="hero-title"
            >
              {t(section.textKeys.title)}
            </h1>
            <p className="curtain-late m-0 text-[clamp(1.4rem,4.5vw,2rem)] leading-[1.1] font-light text-[var(--color-primary-hover)] italic md:text-[clamp(1.9rem,3vw,2.9rem)]">
              {t(section.textKeys.curtainPlayTitle)}
            </p>
            {playActs.length > 0 ? (
              <ol
                className="curtain-late m-0 mt-3 flex max-w-[48rem] list-none flex-wrap justify-center gap-x-5 gap-y-2 p-0 font-mono text-[0.64rem] leading-[1.5] tracking-[0.12em] uppercase"
                aria-label={t("landing.story.chrome.indexTitle")}
              >
                {playActs.map((act) => (
                  <li key={act.id}>{t(act.labelKey)}</li>
                ))}
              </ol>
            ) : null}
          </div>

          <div className="curtain-late grid min-w-0 gap-5 border-t border-[var(--text-primary)]/35 pt-5 md:grid-cols-12 md:gap-x-8">
            <div className="min-w-0 md:col-span-7">
              <p className="m-0 font-mono text-[0.64rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
                {t(section.textKeys.eyebrow)}
              </p>
              <p className="mt-2 mb-0 font-serif text-[clamp(1.15rem,2vw,1.6rem)] leading-[1.15]">
                {t(section.textKeys.subtitle)}
              </p>
              <p className="mt-3 mb-0 max-w-[40rem] text-[0.9rem] leading-[1.6] text-[var(--text-secondary)]">
                {t(section.textKeys.body)}
              </p>
            </div>
            <div className="flex min-w-0 flex-col gap-3 md:col-span-5 md:items-end md:justify-end md:text-right">
              <ul
                className="m-0 grid min-w-0 list-none gap-1 p-0 font-mono text-[0.64rem] leading-[1.6] tracking-[0.08em] uppercase"
                aria-label={t("landing.media.projectDetailsLabel")}
              >
                <li className="min-w-0 [overflow-wrap:anywhere]">{t(section.textKeys.authors)}</li>
                <li className="min-w-0 [overflow-wrap:anywhere]">{t(section.textKeys.institution)}</li>
                <li className="min-w-0 [overflow-wrap:anywhere]">{t(section.textKeys.year)}</li>
              </ul>
              {hasUnresolvedDecisions ? (
                <p className="m-0 w-fit border border-[var(--text-primary)]/50 bg-black/35 px-[0.65rem] py-[0.45rem] font-mono text-[0.58rem] tracking-[0.08em] uppercase">
                  {t("landing.status.editorialReviewLabel")}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-4 flex min-w-0 items-end justify-between gap-4">
            <p className="curtain-early curtain-cue m-0 hidden font-mono text-[0.64rem] tracking-[0.12em] uppercase scene:block" aria-hidden="true">
              {t(section.textKeys.curtainCue)}
            </p>
            {nextAnchor ? (
              <a
                className="ml-auto flex min-h-11 items-center gap-[0.55rem] py-1 font-mono text-[0.64rem] tracking-[0.1em] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                href={`#${nextAnchor}`}
              >
                <MoveDown aria-hidden="true" size={18} />
                {t(section.textKeys.scrollLabel)}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
