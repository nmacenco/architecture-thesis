import { getTranslations } from "next-intl/server";
import { ProgrammeCamera } from "./programme-camera";
import { ProgrammeCompare } from "./programme-compare";
import { getProgrammeFacts, getProgrammePremises } from "./programme-section-data";
import { StoryImage } from "@/components/story/story-image";
import { resolveSceneMedia, type LandingSection } from "@/content/landing-page";

type ProgrammeSectionProps = { section: LandingSection; hasUnresolvedDecisions?: boolean };

const monoLabel = "m-0 font-mono text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase";

/**
 * Act III · container and content. The rehearsals' first lesson is staged as
 * one drawing: the current ensemble laid over the proposal and cut by the
 * reader. Then the four premises, the uses distributed across the naves (a
 * camera over the plan) and the area figures (pending verification).
 */
export async function ProgrammeSection({ section, hasUnresolvedDecisions = false }: ProgrammeSectionProps) {
  if (!section.enabled) return null;
  const t = await getTranslations();
  const { textKeys } = section;
  const narrative = await ProgrammeCamera({ section });
  const premises = getProgrammePremises(t.raw(textKeys.premises));
  const facts = getProgrammeFacts(t.raw(textKeys.facts));
  const before = resolveSceneMedia(section, "compareBefore");
  const after = resolveSceneMedia(section, "compareAfter");
  const unavailableLabel = t("landing.media.unavailableLabel");

  const drawing = (media: NonNullable<typeof before>, candidateId: string) => (
    <StoryImage
      sectionId={media.section.id}
      assetId={media.asset.id}
      alt={t(media.asset.altKey)}
      unavailableLabel={unavailableLabel}
      sizes="(max-width: 767px) 100vw, 84vw"
      caption={null}
      candidateStatus={
        media.asset.status === "candidate" ? { id: candidateId, label: t("landing.media.pendingLabel") } : undefined
      }
    />
  );

  return (
    <section
      className="min-w-0 px-5 pt-16 pb-16 sm:px-8 md:px-[8vw] md:pt-24 md:pb-24"
      id={section.navigation.anchor}
      aria-labelledby="programme-title"
      data-stop="programme"
    >
      <header className="grid gap-6 border-t border-[var(--border-color)] pt-6 md:grid-cols-12 md:gap-x-8">
        <p className={`${monoLabel} md:col-span-12`}>{t(textKeys.eyebrow)}</p>
        <h2
          className="m-0 max-w-[18ch] text-[clamp(2.3rem,4.8vw,4.4rem)] leading-[1.02] font-light tracking-[-0.015em] [overflow-wrap:anywhere] md:col-span-8"
          id="programme-title"
        >
          {t(textKeys.title)}
        </h2>
      </header>

      {before && after ? (
        <div className="mt-14 md:mt-20">
          <p className={`${monoLabel} hidden js:block`}>{t(textKeys.compareInstruction)}</p>
          <h3 className="mt-3 mb-8 max-w-[26ch] text-[clamp(1.7rem,3.2vw,2.8rem)] leading-[1.08] font-light tracking-[-0.015em] [overflow-wrap:anywhere] md:mb-10">
            {t(textKeys.compareTitle)}
          </h3>
          <ProgrammeCompare
            before={drawing(before, "programme-compare-before-status")}
            after={drawing(after, "programme-compare-after-status")}
            beforeLabel={t(textKeys.compareBeforeLabel)}
            afterLabel={t(textKeys.compareAfterLabel)}
            rangeLabel={t(textKeys.compareRangeLabel)}
          />
        </div>
      ) : null}

      {premises.length ? (
        <ul className="mt-16 mb-4 grid list-none gap-0 border-t border-[var(--border-color)] p-0 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {premises.map((item) => (
            <li className="min-w-0 border-b border-[var(--border-color)] py-5 sm:pr-6 lg:border-b-0 lg:border-l lg:px-5 lg:first:border-l-0 lg:first:pl-0" key={item.name}>
              <h3 className="m-0 text-[1.35rem] leading-[1.1] font-normal [overflow-wrap:anywhere]">{item.name}</h3>
              <p className="mt-2 mb-0 max-w-[34rem] text-[0.95rem] leading-[1.6] text-[var(--text-secondary)] [overflow-wrap:anywhere]">{item.description}</p>
            </li>
          ))}
        </ul>
      ) : null}
      {narrative}
      {facts.length ? (
        <aside className="my-6 border-l-2 border-[var(--color-primary-base)] pl-5">
          {hasUnresolvedDecisions ? <p className="mt-0 mb-5 text-xs leading-[1.5] text-[var(--text-secondary)]">{t("landing.status.editorialReviewLabel")}</p> : null}
          <dl className="m-0 grid gap-5 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs leading-[1.5] text-[var(--text-secondary)]">{fact.label}</dt>
                <dd className="mt-2 ml-0 font-serif text-3xl tracking-[-0.01em]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      ) : null}
    </section>
  );
}
