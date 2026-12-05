import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getBorrowedTextKey, getPlaybillScenography } from "@/components/landing/credits-section-data";
import { getSiteFacts } from "@/components/landing/site-section-data";
import type { LandingSection } from "@/content/landing-page";

type CreditsSectionProps = {
  section: LandingSection;
  hasUnresolvedDecisions?: boolean;
};

type PlaybillRow = {
  id: string;
  label: string;
  value: string;
  /** A value that is itself a pending placeholder (tutor, thesis PDF). */
  pending?: boolean;
  /** A value whose facts still need the authors' confirmation. */
  confirm?: boolean;
};

const monoLabel = "font-mono text-[0.64rem] tracking-[0.14em] uppercase";
const pendingValue = "underline decoration-dotted decoration-1 underline-offset-4";

/**
 * Epilogue, last scene (E2): the credits as a hand programme. One paper sheet
 * on the night tone carries the cast and roles as a definition list with
 * dotted leaders, the site facts (borrowed from `site`, with their
 * verification markers), the notices and the pending contact, and ends with
 * "Fin.". Reference names come from `references` and the facts from `site`,
 * so the copy stays with its owner.
 */
export async function CreditsSection({
  section,
  hasUnresolvedDecisions = false,
}: CreditsSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const { textKeys } = section;
  const authors = t(textKeys.authors);
  const institution = t(textKeys.institution);
  const year = t(textKeys.year);
  const confirmLabel = t(textKeys.confirmLabel);

  const referencesKey = getBorrowedTextKey("references", "items");
  const factsKey = getBorrowedTextKey("site", "facts");
  const scenography = getPlaybillScenography(referencesKey ? t.raw(referencesKey) : undefined);
  const facts = getSiteFacts(factsKey ? t.raw(factsKey) : undefined);

  const rows: PlaybillRow[] = [
    { id: "cast", label: t(textKeys.castLabel), value: authors },
    { id: "direction", label: t(textKeys.directionLabel), value: t(textKeys.tutor), pending: true },
    { id: "production", label: t(textKeys.productionLabel), value: institution },
    ...(scenography.names.length > 0
      ? [{
          id: "scenography",
          label: t(textKeys.scenographyLabel),
          value: scenography.names.join(" · "),
          confirm: scenography.pendingVerification,
        }]
      : []),
    { id: "stage", label: t(textKeys.stageLabel), value: t(textKeys.stage) },
    { id: "script", label: t(textKeys.scriptLabel), value: t(textKeys.downloadLabel), pending: true },
  ];

  const confirmMarker = (
    <span className={`${monoLabel} mt-1 block text-[0.56rem] text-[var(--color-primary-base)]`}>{confirmLabel}</span>
  );

  return (
    <footer
      className="px-5 pt-10 pb-12 sm:px-8 md:px-[8vw] md:pt-16 md:pb-16"
      id={section.navigation.anchor}
      aria-labelledby="credits-title"
      data-stop="credits"
    >
      <p className={`${monoLabel} m-0 text-center text-[var(--text-secondary)]`}>{t(textKeys.eyebrow)}</p>

      <div
        className="paper-sheet relative mx-auto mt-6 max-w-[48rem] bg-[var(--bg-main)] px-6 pt-12 pb-10 text-[var(--text-primary)] shadow-[0_40px_90px_-30px_rgb(0_0_0/70%)] before:pointer-events-none before:absolute before:inset-3 before:border before:border-[var(--border-color)] before:content-[''] sm:px-12 sm:pt-16 sm:pb-12 md:px-16"
        data-playbill
      >
        <header className="border-b border-[var(--border-color)] pb-8 text-center">
          <p className={`${monoLabel} m-0 text-[var(--text-secondary)]`}>
            {t(textKeys.playbillSeason, { year })}
          </p>
          <h2
            className="mx-auto mt-4 mb-0 max-w-[18ch] text-[clamp(2rem,5vw,2.9rem)] leading-[1.02] font-light [overflow-wrap:anywhere]"
            id="credits-title"
          >
            {t(textKeys.title)}
          </h2>
          <p className="mt-3 mb-0 text-[1.02rem] text-[var(--text-secondary)] italic">{t(textKeys.degree)}</p>
          {hasUnresolvedDecisions ? (
            <p className={`${monoLabel} mx-auto mt-5 mb-0 w-fit max-w-full border border-[var(--color-primary-base)] px-3 py-2 text-[0.58rem] leading-[1.5] text-[var(--text-secondary)] [overflow-wrap:anywhere]`}>
              {t("landing.status.editorialReviewLabel")}
            </p>
          ) : null}
        </header>

        <dl className="m-0 mt-8 grid gap-y-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-x-5 sm:gap-y-4">
          {rows.map((row) => (
            <div className="min-w-0 sm:contents" key={row.id} data-role={row.id}>
              <dt className={`${monoLabel} flex min-w-0 items-baseline gap-2 pt-1 text-[var(--text-secondary)]`}>
                <span className="shrink-0">{row.label}</span>
                <span className="hidden min-w-4 flex-1 border-b border-dotted border-[var(--text-secondary)]/45 sm:block" aria-hidden="true" />
              </dt>
              <dd className="m-0 mt-1 min-w-0 text-[1.08rem] leading-[1.45] [overflow-wrap:anywhere] sm:mt-0">
                <span className={row.pending ? pendingValue : undefined}>{row.value}</span>
                {row.confirm ? confirmMarker : null}
              </dd>
            </div>
          ))}
        </dl>

        {facts.length > 0 ? (
          <dl
            aria-label={t("landing.media.projectDetailsLabel")}
            className="m-0 mt-10 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[var(--border-color)] pt-8 text-center sm:grid-cols-3 md:grid-cols-5"
          >
            {facts.map((fact) => (
              <div className="flex min-w-0 flex-col" key={fact.label}>
                <dt className={`${monoLabel} order-2 mt-2 text-[0.56rem] leading-[1.45] tracking-[0.1em] text-[var(--text-secondary)] [overflow-wrap:anywhere]`}>
                  {fact.label}
                </dt>
                <dd className="order-1 m-0 text-[1.3rem] leading-tight [overflow-wrap:anywhere]">{fact.value}</dd>
                {fact.verification === "pending" ? <dd className="order-3 m-0">{confirmMarker}</dd> : null}
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-10 border-t border-[var(--border-color)] pt-6 text-[0.82rem] leading-[1.65] text-[var(--text-secondary)]">
          <p className="m-0">{t(textKeys.copyrightNotice, { year, authors, institution })}</p>
          <p className="mt-3 mb-0">{t(textKeys.rightsNotice)}</p>
          <p className="mt-3 mb-0">
            <span className={pendingValue}>{t(textKeys.contactLabel)}</span>
          </p>
        </div>

        <p className="mt-10 mb-0 text-center text-[1.7rem] font-light italic">{t(textKeys.end)}</p>
      </div>

      <div className="mt-10 flex justify-center">
        <a
          className={`${monoLabel} inline-flex min-h-11 items-center gap-2 text-[var(--text-secondary)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current`}
          href="#top"
        >
          {t("accessibility.backToTop")}
          <ArrowUp aria-hidden="true" size={16} />
        </a>
      </div>
    </footer>
  );
}
