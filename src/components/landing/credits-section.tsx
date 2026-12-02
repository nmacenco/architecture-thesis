import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { LandingSection } from "@/content/landing-page";

type CreditsSectionProps = {
  section: LandingSection;
  hasUnresolvedDecisions?: boolean;
};

export async function CreditsSection({
  section,
  hasUnresolvedDecisions = false,
}: CreditsSectionProps) {
  if (!section.enabled) return null;

  const t = await getTranslations();
  const authors = t(section.textKeys.authors);
  const institution = t(section.textKeys.institution);
  const year = t(section.textKeys.year);

  return (
    <footer
      className="bg-[var(--text-primary)] px-5 pt-10 pb-6 text-[var(--bg-main)] sm:px-8 md:px-[8vw] md:pt-12"
      id={section.navigation.anchor}
      aria-labelledby="credits-title"
    >
      <div className="grid gap-5 md:grid-cols-12 md:gap-x-8 lg:gap-x-[6vw]">
        <div className="min-w-0 md:col-span-8">
          <p className="m-0 mb-4 text-[0.65rem] tracking-[0.13em] text-white/70 uppercase">
            {t(section.textKeys.eyebrow)}
          </p>
          <h2
            className="m-0 max-w-[32ch] text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-normal tracking-[-0.035em] [overflow-wrap:anywhere]"
            id="credits-title"
          >
            {t(section.textKeys.title)}
          </h2>
        </div>
        {hasUnresolvedDecisions ? (
          <p className="m-0 h-fit w-fit border border-white/50 px-3 py-2 max-w-full text-xs leading-[1.5] tracking-[0.04em] [overflow-wrap:anywhere] text-white/85 uppercase md:col-span-4 md:self-end">
            {t("landing.status.editorialReviewLabel")}
          </p>
        ) : null}
      </div>

      <ul className="mt-8 grid list-none gap-x-8 gap-y-5 border-t border-white/25 pt-6 pl-0 md:mt-10 md:grid-cols-2 lg:grid-cols-3">
        {[
          { key: section.textKeys.authors, value: authors },
          { key: section.textKeys.institution, value: institution },
          { key: section.textKeys.degree, value: t(section.textKeys.degree) },
          { key: section.textKeys.year, value: year },
          { key: section.textKeys.tutor, value: t(section.textKeys.tutor) },
        ].map(({ key, value }) => (
          <li className="min-w-0 text-sm leading-[1.55] text-white/90 [overflow-wrap:anywhere]" key={key}>
            {value}
          </li>
        ))}
      </ul>

      <div className="mt-8 max-w-[64rem] border-t border-white/25 pt-5 text-sm leading-[1.7] text-white/80 md:mt-10">
        <p className="m-0">
          {t(section.textKeys.copyrightNotice, { year, authors, institution })}
        </p>
        <p className="mt-4 mb-0">{t(section.textKeys.rightsNotice)}</p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/25 pt-4 text-sm md:mt-10">
        <span className="text-white/75">{t(section.textKeys.downloadLabel)}</span>
        <span className="text-white/75">{t(section.textKeys.contactLabel)}</span>
        <a
          className="ml-auto inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          href="#top"
          aria-label={t("accessibility.backToTop")}
        >
          {t("accessibility.backToTop")}
          <ArrowUp aria-hidden="true" size={18} />
        </a>
      </div>
    </footer>
  );
}
