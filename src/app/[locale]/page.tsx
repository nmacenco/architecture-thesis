import type { ComponentType } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { landingSectionRegistry } from "@/components/landing/section-registry";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ActCard } from "@/components/story/act-card";
import { Interlude } from "@/components/story/interlude";
import { StoryChrome, type StoryChromeAct } from "@/components/story/story-chrome";
import { getInterludesAfter, resolveStoryActs } from "@/components/story/story-data";
import {
  getLandingActs,
  getLandingInterludes,
  getNextEnabledSection,
  getUnresolvedDecisionsForSection,
  landingPageManifest,
  type LandingSection,
} from "@/content/landing-page";

type SectionModuleProps = {
  section: LandingSection;
  nextAnchor?: string;
  hasUnresolvedDecisions?: boolean;
};

const sections = landingPageManifest.sections as unknown as LandingSection[];

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const acts = resolveStoryActs(getLandingActs(), sections);
  const interludes = getLandingInterludes();

  const chromeActs: StoryChromeAct[] = acts.map((act) => ({
    id: act.id,
    anchor: act.anchor,
    tone: act.tone,
    label: t(act.labelKey),
    sections: act.sections
      .filter((section) => section.navigation.included)
      .map((section) => ({ anchor: section.navigation.anchor, label: t(section.navigation.labelKey) })),
  }));

  const renderSection = (section: LandingSection) => {
    const Module = landingSectionRegistry[section.id] as ComponentType<SectionModuleProps> | undefined;
    if (!Module) return null;
    return (
      <Module
        key={section.id}
        section={section}
        nextAnchor={section.id === "hero" ? getNextEnabledSection("hero")?.navigation.anchor : undefined}
        hasUnresolvedDecisions={getUnresolvedDecisionsForSection(section.id).length > 0}
      />
    );
  };

  return (
    <>
      <StoryChrome
        acts={chromeActs}
        skipTarget={acts[1]?.anchor}
        labels={{
          indexLabel: t("landing.story.chrome.indexLabel"),
          indexTitle: t("landing.story.chrome.indexTitle"),
          closeIndex: t("landing.story.chrome.closeIndex"),
          skipCurtain: t("landing.story.chrome.skipCurtain"),
          progressLabel: t("landing.story.chrome.progressLabel"),
          progressStart: t("landing.story.chrome.progressStart"),
          progressEnd: t("landing.story.chrome.progressEnd"),
        }}
        defenseLabels={{
          toggle: t("landing.story.chrome.defenseToggle"),
          exit: t("landing.story.chrome.defenseExit"),
          counter: t.raw("landing.story.chrome.defenseCounter") as string,
          fullscreen: t("landing.story.chrome.defenseFullscreen"),
        }}
        motionLabels={{
          reducedNotice: t("landing.story.motion.reducedNotice"),
          shortNotice: t("landing.story.motion.shortNotice"),
          enable: t("landing.story.motion.enable"),
          disable: t("landing.story.motion.disable"),
          dismiss: t("landing.story.motion.dismiss"),
        }}
      >
        <LanguageSwitcher />
      </StoryChrome>
      <main>
        {acts.map((act) => (
          <div className="story-act" data-story-act={act.id} data-tone={act.tone} id={act.anchor} key={act.id}>
            {act.card ? (
              <ActCard
                actId={act.id}
                numeral={act.card.numeralKey ? t(act.card.numeralKey) : undefined}
                title={t(act.card.titleKey)}
                intro={t(act.card.introKey)}
              />
            ) : null}
            {act.sections.map((section) => [
              renderSection(section),
              ...getInterludesAfter(section.id, interludes).map((interlude) => (
                <Interlude
                  id={interlude.id}
                  key={`interlude-${interlude.id}`}
                  label={t("landing.story.interludeLabel")}
                  text={t(interlude.textKey)}
                />
              )),
            ])}
          </div>
        ))}
      </main>
    </>
  );
}
