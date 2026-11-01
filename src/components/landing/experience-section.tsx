import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import { getLandingMediaState } from "@/components/landing/media-state";
import {
  getExperienceDiagram,
  getExperienceItems,
} from "@/components/landing/experience-section-data";
import type { LandingSection } from "@/content/landing-page";

type ExperienceSectionProps = {
  section: LandingSection;
  hasUnresolvedDecisions?: boolean;
};

export async function ExperienceSection({
  section,
  hasUnresolvedDecisions = false,
}: ExperienceSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const groups = getExperienceItems(t.raw(section.textKeys.userGroups));
  const route = getExperienceItems(t.raw(section.textKeys.route));
  const diagram = getExperienceDiagram(section);
  const mediaState = getLandingMediaState(diagram);
  const description = diagram
    ? t(diagram.altKey)
    : t("landing.media.missingDescription");

  return (
    <section
      className="overflow-hidden bg-[var(--bg-surface)] px-5 pt-6 pb-4 sm:px-8 md:px-[8vw] md:pt-4 md:pb-6"
      data-scroll-scene
      id={section.navigation.anchor}
      aria-labelledby="experience-title"
    >
      <div className="min-w-0 md:ml-[16.666%]">
        <div className="min-w-0">
          <p className="m-0 mb-4 text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">
            {t(section.textKeys.eyebrow)}
          </p>
          <h2
            className="m-0 text-[clamp(2rem,3.5vw,3.5rem)] leading-[1.03] font-normal tracking-[-0.05em] [overflow-wrap:anywhere]"
            id="experience-title"
          >
            {t(section.textKeys.title)}
          </h2>
          {hasUnresolvedDecisions ? (
            <p className="mt-7 mb-0 w-fit border border-[var(--color-primary-base)] px-3 py-2 text-[0.61rem] tracking-[0.08em] text-[var(--text-secondary)] uppercase">
              {t("landing.status.editorialReviewLabel")}
            </p>
          ) : null}
        </div>
        <p className="mt-6 mb-0 min-w-0 max-w-[42rem] text-base leading-[1.7] text-[var(--text-secondary)] sm:text-[1.08rem]">
          {t(section.textKeys.body)}
        </p>
      </div>

      {groups.length > 0 ? (
        <ul className="mt-8 flex list-none flex-wrap gap-x-5 gap-y-2 border-y border-[var(--border-color)] py-4 pl-0 md:ml-[16.666%]">
          {groups.map((group) => (
            <li className="text-sm text-[var(--text-secondary)] [overflow-wrap:anywhere]" key={group}>
              {group}
            </li>
          ))}
        </ul>
      ) : null}

      {route.length > 0 ? (
        <ol className="mt-8 grid list-none gap-0 border-t border-[var(--border-color)] p-0 md:ml-[16.666%] md:grid-cols-2 lg:grid-cols-3">
          {route.map((stop, index) => (
            <li
              className="grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-b border-[var(--border-color)] py-3 md:pr-6"
              key={`${index}-${stop}`}
            >
              <span className="text-[0.65rem] tracking-[0.1em] text-[var(--color-primary-base)]" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[clamp(1.25rem,2.2vw,1.9rem)] leading-tight tracking-[-0.03em] [overflow-wrap:anywhere]">
                {stop}
              </span>
            </li>
          ))}
        </ol>
      ) : null}

      <figure className="relative mt-8 grid aspect-[4/5] min-w-0 overflow-hidden bg-[var(--bg-main)] md:ml-[16.666%] md:mt-10 md:aspect-video md:max-w-[30rem]">
        {mediaState === "approved" && diagram?.src ? (
          <Image
            className="object-contain"
            src={diagram.src}
            alt={description}
            fill
            sizes="(max-width: 767px) 100vw, 30rem"
          />
        ) : (
          <MediaPlaceholder
            className="h-full w-full"
            description={description}
            label={t(
              mediaState === "unavailable"
                ? "landing.media.unavailableLabel"
                : "landing.media.pendingLabel",
            )}
          />
        )}
      </figure>
    </section>
  );
}
