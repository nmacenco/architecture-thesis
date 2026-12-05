import { getTranslations } from "next-intl/server";
import { StoryImage } from "@/components/story/story-image";
import { resolveSceneMedia, type LandingSection } from "@/content/landing-page";

type ReflectionSectionProps = { section: LandingSection };

/**
 * Epilogue, first scene (E1). It answers the curtain: there a centred title
 * stood over the 1885 corner; here the closing quote stands over the general
 * render of the recovered complex, borrowed from `hero` (D3). The render
 * fades out of the night at its top and back into it under the quote, which
 * overlaps the image from 768 px and follows it on narrow screens. The
 * section's own `reflection-final` record keeps its identity but is not shown
 * again: the Act IV night scene already stages the same original.
 */
export async function ReflectionSection({ section }: ReflectionSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const { textKeys } = section;
  const render = resolveSceneMedia(section, "epilogue");

  return (
    <section
      className="overflow-x-clip pt-20 pb-16 md:pt-28 md:pb-24"
      id={section.navigation.anchor}
      aria-labelledby="reflection-title"
      data-stop="reflection"
    >
      <div className="mx-auto max-w-[46rem] px-5 text-center sm:px-8">
        <p className="m-0 font-mono text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
          {t(textKeys.eyebrow)}
        </p>
        <h2
          className="mt-4 mb-0 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.05] font-light [overflow-wrap:anywhere]"
          id="reflection-title"
        >
          {t(textKeys.title)}
        </h2>
      </div>

      <div className="relative mt-12 md:mt-16">
        {render ? (
          <>
            <StoryImage
              sectionId={render.section.id}
              assetId={render.asset.id}
              alt={t(render.asset.altKey)}
              unavailableLabel={t("landing.media.unavailableLabel")}
              sizes="100vw"
              caption={null}
              fit="cover"
              tone="dark"
              frameClassName="aspect-[4/3] sm:aspect-video md:max-h-[100svh] md:w-full"
            />
            {/* Night fades: into the render from above, out of it under the quote. */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-[var(--bg-main)] to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-3/5 bg-linear-to-t from-[var(--bg-main)] via-[var(--bg-main)]/75 to-transparent md:block"
              aria-hidden="true"
            />
          </>
        ) : null}
        <blockquote
          className={`mx-auto mt-10 mb-0 max-w-[56rem] px-5 text-center text-[clamp(1.7rem,3.6vw,3.2rem)] leading-[1.22] font-light italic [overflow-wrap:anywhere] sm:px-8 ${render ? "md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:pb-[6vh] md:[text-shadow:0_2px_24px_rgb(0_0_0/55%)]" : ""}`}
          data-over-render={render ? "" : undefined}
        >
          {t(textKeys.quote)}
        </blockquote>
      </div>

      <p className="mx-auto mt-12 mb-0 max-w-[40rem] px-5 text-base leading-[1.75] text-[var(--text-secondary)] sm:px-8 sm:text-[1.05rem] md:mt-16">
        {t(textKeys.body)}
      </p>
    </section>
  );
}
