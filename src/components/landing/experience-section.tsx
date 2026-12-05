import { getTranslations } from "next-intl/server";
import { LandingImage } from "./landing-image";
import { MediaPlaceholder } from "./media-placeholder";
import { getExperienceBeats, getExperienceDiagram, getExperienceItems } from "./experience-section-data";
import { getLandingMediaState } from "./media-state";
import type { LandingSection } from "@/content/landing-page";

type ExperienceSectionProps = { section: LandingSection; hasUnresolvedDecisions?: boolean };

const monoLabel = "m-0 font-mono text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase";

/**
 * Act IV opens on the people who will use the building (IV1). The user groups
 * are drawn converging into one route, from the city to the rooms: on large
 * windows the groups' lines meet where the route line begins; elsewhere the
 * groups wrap above a vertical route. The route is conceptual and the
 * circulation diagram stays a reservation (`experience-narrative`).
 */
export async function ExperienceSection({ section, hasUnresolvedDecisions = false }: ExperienceSectionProps) {
  if (!section.enabled) return null;
  const t = await getTranslations();
  const { textKeys } = section;
  const groups = getExperienceItems(t.raw(textKeys.userGroups));
  const route = getExperienceItems(t.raw(textKeys.route));
  const beats = getExperienceBeats(t.raw(textKeys.narrative));
  const asset = getExperienceDiagram(section);
  const state = getLandingMediaState(asset);
  const description = asset ? t(asset.altKey) : t("landing.media.missingDescription");

  return (
    <section
      className="relative overflow-x-clip px-5 pt-16 pb-24 sm:px-8 md:px-[8vw] md:pt-24 md:pb-32"
      id={section.navigation.anchor}
      aria-labelledby="experience-title"
      data-stop="experience"
    >
      <div className="grid gap-8 md:grid-cols-12 md:gap-x-8">
        <p className={`${monoLabel} md:col-span-12`}>{t(textKeys.eyebrow)}</p>
        <h2
          className="m-0 text-[clamp(3rem,8vw,7.5rem)] leading-[0.92] font-light italic tracking-[-0.01em] [overflow-wrap:anywhere] md:col-span-7"
          id="experience-title"
        >
          {t(textKeys.title)}
        </h2>
        <div className="min-w-0 md:col-span-5 md:self-end">
          <p className="m-0 max-w-[36rem] border-t border-[var(--border-color)] pt-6 text-base leading-[1.7] text-[var(--text-secondary)] sm:text-[1.05rem]">
            {t(textKeys.body)}
          </p>
          {hasUnresolvedDecisions ? (
            <p className="mt-6 mb-0 w-fit max-w-full border border-[var(--color-primary-base)] px-3 py-2 text-xs leading-[1.5] text-[var(--text-secondary)]">
              {t("landing.status.editorialReviewLabel")}
            </p>
          ) : null}
        </div>
      </div>

      {/* The meeting of routes: every group's line ends where the route begins. */}
      {groups.length > 0 && route.length > 0 ? (
        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-[minmax(0,13rem)_minmax(4rem,9rem)_minmax(0,1fr)] lg:gap-0">
          <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 lg:block">
            {groups.map((group) => (
              <li
                className="text-[clamp(1.4rem,2.4vw,2rem)] leading-[1.15] font-light italic [overflow-wrap:anywhere] lg:flex lg:h-14 lg:items-center lg:justify-end lg:pr-4 lg:text-right"
                key={group}
              >
                {group}
              </li>
            ))}
          </ul>
          <svg
            aria-hidden="true"
            className="hidden h-full w-full text-[var(--color-primary-base)] lg:block"
            focusable="false"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            {groups.map((group, index) => {
              const y = ((index + 0.5) / groups.length) * 100;
              return (
                <path
                  d={`M0 ${y} C 55 ${y}, 45 50, 100 50`}
                  fill="none"
                  key={group}
                  stroke="currentColor"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>
          <ol className="relative m-0 grid list-none gap-4 border-l border-[var(--color-primary-base)] p-0 pl-6 lg:grid-flow-col lg:auto-cols-fr lg:gap-0 lg:self-center lg:border-l-0 lg:pl-0 lg:before:absolute lg:before:inset-x-0 lg:before:top-1/2 lg:before:h-px lg:before:bg-[var(--color-primary-base)] lg:before:content-['']">
            {route.map((stop, index) => (
              <li className="relative min-w-0 lg:grid lg:grid-rows-[3.5rem_0.75rem_3.5rem] lg:items-center" key={stop}>
                <span
                  aria-hidden="true"
                  className="absolute top-[0.45em] -left-[calc(1.5rem+5px)] size-2.5 rounded-full bg-[var(--color-primary-base)] lg:relative lg:top-auto lg:left-auto lg:row-start-2 lg:size-3"
                />
                <span
                  className={`block text-[1.05rem] leading-[1.3] [overflow-wrap:anywhere] lg:pr-3 lg:text-[0.98rem] ${index % 2 === 0 ? "lg:row-start-1 lg:self-end lg:pb-2" : "lg:row-start-3 lg:self-start lg:pt-2"}`}
                >
                  {stop}
                </span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-x-8">
        {beats.sharedGround ? (
          <div className="min-w-0 md:col-span-5">
            <h3 className="m-0 text-[clamp(1.6rem,2.8vw,2.3rem)] leading-[1.1] font-light [overflow-wrap:anywhere]">
              {beats.sharedGround.title}
            </h3>
            <p className="mt-4 mb-0 max-w-[32rem] text-base leading-[1.7] text-[var(--text-secondary)]">{beats.sharedGround.body}</p>
          </div>
        ) : null}
        <div className="min-w-0 md:col-span-6 md:col-start-7">
          {beats.route ? (
            <>
              <h3 className="m-0 text-[clamp(1.6rem,2.8vw,2.3rem)] leading-[1.1] font-light [overflow-wrap:anywhere]">{beats.route.title}</h3>
              <p className="mt-4 mb-0 max-w-[34rem] text-base leading-[1.7] text-[var(--text-secondary)]">{beats.route.body}</p>
            </>
          ) : null}
          {/* The differentiated circulation stays a reservation until its diagram is documented. */}
          <figure
            className={
              state === "approved" && asset?.src
                ? "m-0 mt-8 max-w-[30rem]"
                : "m-0 mt-8 grid max-w-[34rem] grid-cols-[5rem_minmax(0,1fr)] items-start gap-4 border-t border-[var(--border-color)] pt-4"
            }
            data-asset="journey-circulation"
          >
            {state === "approved" && asset?.src ? (
              <LandingImage
                key={asset.src}
                src={asset.src}
                alt={description}
                sizes="30rem"
                credit={asset.credit}
                unavailableLabel={t("landing.media.unavailableLabel")}
              />
            ) : (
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
            )}
          </figure>
        </div>
      </div>

      {beats.handoff ? (
        <div className="mt-20 max-w-[40rem] border-t border-[var(--color-primary-base)] pt-6 md:mt-28 md:ml-[33%]">
          <h3 className="m-0 text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.1] font-light italic [overflow-wrap:anywhere]">
            {beats.handoff.title}
          </h3>
          <p className="mt-4 mb-0 text-base leading-[1.7] text-[var(--text-secondary)]">{beats.handoff.body}</p>
        </div>
      ) : null}
    </section>
  );
}
