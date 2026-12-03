import { SpatialNarrative } from "@/components/landing/spatial-narrative";
import { getNarrativeBeats, getNarrativeGroupSections } from "@/components/landing/spatial-narrative-data";
import type { LandingSection } from "@/content/landing-page";
import { Menu } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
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
  const materialitySection = getLandingSection("materiality");
  const physicalModelSection = getLandingSection("physical-model");
  const reflectionSection = getLandingSection("reflection");
  const creditsSection = getLandingSection("credits");
  const creditsDecisions = getUnresolvedDecisionsForSection("credits");
  const storyGroup = landingPageManifest.narrativeGroups.find(group => group.id === "spatial-journey");
  const storySections = getNarrativeGroupSections(storyGroup?.sectionIds ?? [], landingPageManifest.sections as unknown as LandingSection[]);
  const storyBeats = storySections.flatMap(section => getNarrativeBeats(section, landingPageManifest.sections as unknown as LandingSection[], key => t.raw(key)));
  const HeroModule = landingSectionRegistry.hero;
  const ConceptModule = landingSectionRegistry.concept;
  const SiteModule = landingSectionRegistry.site;
  const ReferencesModule = landingSectionRegistry.references;
  const ProcessModule = landingSectionRegistry.process;
  const ProgrammeModule = landingSectionRegistry.programme;
  const ExperienceModule = landingSectionRegistry.experience;
  const ProposalModule = landingSectionRegistry.proposal;
  const MaterialityModule = landingSectionRegistry.materiality;
  const PhysicalModelModule = landingSectionRegistry["physical-model"];
  const ReflectionModule = landingSectionRegistry.reflection;
  const CreditsModule = landingSectionRegistry.credits;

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

      <SpatialNarrative beats={storyBeats} label={t("landing.spatial.stageLabel")} loadingLabel={t("landing.spatial.loadingLabel")}>
        <ProgrammeModule section={programmeSection} hasUnresolvedDecisions={programmeDecisions.length > 0} />
        <ExperienceModule section={experienceSection} hasUnresolvedDecisions={experienceDecisions.length > 0} />
        <ProposalModule section={proposalSection} hasUnresolvedDecisions={proposalDecisions.length > 0} />
      </SpatialNarrative>

      <MaterialityModule section={materialitySection} />

      <PhysicalModelModule section={physicalModelSection} />

      <ReflectionModule section={reflectionSection} />

      <CreditsModule
        section={creditsSection}
        hasUnresolvedDecisions={creditsDecisions.length > 0}
      />
    </main>
    </ScrollNarrative>
  );
}
