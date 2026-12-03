import { getTranslations } from "next-intl/server";
import { NarrativeBeats } from "./narrative-beats";
import { getProgrammeFacts, getProgrammePremises } from "./programme-section-data";
import type { LandingSection } from "@/content/landing-page";

type ProgrammeSectionProps = { section: LandingSection; hasUnresolvedDecisions?: boolean };

export async function ProgrammeSection({ section, hasUnresolvedDecisions = false }: ProgrammeSectionProps) {
  if (!section.enabled) return null;
  const t = await getTranslations();
  const narrative = await NarrativeBeats({ section });
  const premises = getProgrammePremises(t.raw(section.textKeys.premises));
  const facts = getProgrammeFacts(t.raw(section.textKeys.facts));
  return (
    <section className="min-w-0 bg-[var(--bg-surface)] px-5 pt-12 pb-8 sm:px-8 md:px-[8vw] group-data-[enhanced=true]/spatial:px-0" id={section.navigation.anchor} aria-labelledby="programme-title">
      <header className="border-t border-[var(--border-color)] pt-8">
        <p className="mt-0 mb-4 text-[0.65rem] tracking-[0.13em] text-[var(--text-secondary)] uppercase">{t(section.textKeys.eyebrow)}</p>
        <h2 className="m-0 max-w-[20ch] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] font-normal tracking-[-0.05em] group-data-[enhanced=true]/spatial:text-[clamp(2rem,3.2vw,3rem)] [overflow-wrap:anywhere]" id="programme-title">{t(section.textKeys.title)}</h2>
      </header>
      {premises.length ? (
        <ul className="mt-8 mb-2 list-none border-t border-[var(--border-color)] p-0">
          {premises.map(item => <li className="border-b border-[var(--border-color)] py-4" key={item.name}><h3 className="m-0 font-sans text-sm font-medium">{item.name}</h3><p className="mt-2 mb-0 max-w-[44rem] text-sm leading-[1.65] text-[var(--text-secondary)]">{item.description}</p></li>)}
        </ul>
      ) : null}
      {narrative}
      {facts.length ? (
        <aside className="my-6 border-l-2 border-[var(--color-primary-base)] pl-5">
          {hasUnresolvedDecisions ? <p className="mt-0 mb-5 text-xs leading-[1.5] text-[var(--text-secondary)]">{t("landing.status.editorialReviewLabel")}</p> : null}
          <dl className="m-0 grid gap-5 sm:grid-cols-2">
            {facts.map(fact => <div key={fact.label}><dt className="text-xs leading-[1.5] text-[var(--text-secondary)]">{fact.label}</dt><dd className="mt-2 ml-0 font-[Georgia,'Times_New_Roman',serif] text-3xl tracking-[-0.03em]">{fact.value}</dd></div>)}
          </dl>
        </aside>
      ) : null}
    </section>
  );
}
