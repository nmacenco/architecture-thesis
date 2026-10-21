import { ArrowDown, ArrowUpRight, Download, Menu } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import { landingSectionRegistry } from "@/components/landing/section-registry";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ScrollNarrative } from "@/components/scroll-narrative";
import {
  getLandingSection,
  getNextEnabledSection,
  getUnresolvedDecisionsForSection,
  landingPageManifest,
} from "@/content/landing-page";

const navigation = landingPageManifest.sections.filter(
  (section) => section.enabled && section.navigation.included,
);

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const heroSection = getLandingSection("hero");
  const heroNextSection = getNextEnabledSection("hero");
  const heroDecisions = getUnresolvedDecisionsForSection("hero");
  const conceptSection = getLandingSection("concept");
  const siteSection = getLandingSection("site");
  const siteDecisions = getUnresolvedDecisionsForSection("site");
  const referencesSection = getLandingSection("references");
  const referencesDecisions = getUnresolvedDecisionsForSection("references");
  const processSection = getLandingSection("process");
  const programmeSection = getLandingSection("programme");
  const programmeDecisions = getUnresolvedDecisionsForSection("programme");
  const experienceSection = getLandingSection("experience");
  const experienceDecisions = getUnresolvedDecisionsForSection("experience");
  const proposalSection = getLandingSection("proposal");
  const proposalDecisions = getUnresolvedDecisionsForSection("proposal");
  const creditsSection = getLandingSection("credits");
  const HeroModule = landingSectionRegistry.hero;
  const ConceptModule = landingSectionRegistry.concept;
  const SiteModule = landingSectionRegistry.site;
  const ReferencesModule = landingSectionRegistry.references;
  const ProcessModule = landingSectionRegistry.process;
  const ProgrammeModule = landingSectionRegistry.programme;
  const ExperienceModule = landingSectionRegistry.experience;
  const ProposalModule = landingSectionRegistry.proposal;

  return (
    <ScrollNarrative>
    <main>
      <header className="site-header">
        <nav aria-label={t("nav.menu")}>
          {navigation.map((section) => (
            <a href={`#${section.navigation.anchor}`} key={section.id}>
              {t(section.navigation.labelKey)}
            </a>
          ))}
        </nav>
        <LanguageSwitcher />
        <Menu className="menu-icon" aria-hidden="true" size={20} />
      </header>

      <HeroModule
        section={heroSection}
        nextAnchor={heroNextSection?.navigation.anchor}
        hasUnresolvedDecisions={heroDecisions.length > 0}
      />

      <ConceptModule section={conceptSection} />

      <SiteModule
        section={siteSection}
        hasUnresolvedDecisions={siteDecisions.length > 0}
      />

      <ReferencesModule
        section={referencesSection}
        hasUnresolvedDecisions={referencesDecisions.length > 0}
      />

      <ProcessModule section={processSection} />

      <ProgrammeModule
        section={programmeSection}
        hasUnresolvedDecisions={programmeDecisions.length > 0}
      />

      <ExperienceModule
        section={experienceSection}
        hasUnresolvedDecisions={experienceDecisions.length > 0}
      />

      <ProposalModule
        section={proposalSection}
        hasUnresolvedDecisions={proposalDecisions.length > 0}
      />

      <section className="editorial-section material-grid" data-scroll-scene>
        <div><p className="eyebrow">{t("material.label")}</p><h2>{t("material.title")}</h2><p className="intro-copy">{t("material.body")}</p></div>
        <MediaPlaceholder label={t("material.imageLabel")} variant="material" />
      </section>

      <section className="editorial-section model-grid" data-scroll-scene>
        <MediaPlaceholder label={t("model.imageLabel")} variant="model" />
        <div><p className="eyebrow">{t("model.label")}</p><h2>{t("model.title")}</h2><p className="intro-copy">{t("model.body")}</p></div>
      </section>

      <section className="reflection" data-scroll-scene><p className="eyebrow">{t("reflection.label")}</p><blockquote>“{t("reflection.quote")}”</blockquote></section>

      <footer id="credits">
        <p className="eyebrow light">{t("credits.label")}</p><h2>{t("credits.title")}</h2>
        <div className="credits-grid"><p><span>{t("credits.author")}</span>{t("hero.author")}</p><p><span>{t("credits.tutor")}</span>—</p><p><span>{t("credits.institution")}</span>{t("hero.institution")}</p></div>
        <div className="mt-16 max-w-[62rem] border-t border-white/23 pt-4 text-[0.72rem] leading-[1.65] text-white/65">
          <p className="m-0">
            {t(creditsSection.textKeys.copyrightNotice, {
              year: t(heroSection.textKeys.year),
              authors: t(heroSection.textKeys.authors),
              institution: t(heroSection.textKeys.institution),
            })}
          </p>
          <p className="mt-3 mb-0">{t(creditsSection.textKeys.rightsNotice)}</p>
        </div>
        <div className="footer-actions"><button disabled><Download size={16} />{t("credits.pdf")}</button><a href="mailto:hello@example.com">{t("credits.contact")} <ArrowUpRight size={16} /></a><a href="#top" aria-label={t("accessibility.backToTop")}><ArrowDown className="up-arrow" size={19} /></a></div>
      </footer>
    </main>
    </ScrollNarrative>
  );
}
