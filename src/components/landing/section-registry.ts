import type { ComponentType } from "react";
import type { LandingSection, LandingSectionId } from "@/content/landing-page";
import { ArcSection } from "@/components/landing/arc-section";
import { ConceptSection } from "@/components/landing/concept-section";
import { CreditsSection } from "@/components/landing/credits-section";
import { DigitalModelSection } from "@/components/landing/digital-model-section";
import { ExperienceSection } from "@/components/landing/experience-section";
import { HeroSection } from "@/components/landing/hero-section";
import { HistorySection } from "@/components/landing/history-section";
import { MaterialitySection } from "@/components/landing/materiality-section";
import { PhysicalModelSection } from "@/components/landing/physical-model-section";
import { ProcessSection } from "@/components/landing/process-section";
import { ProgrammeSection } from "@/components/landing/programme-section";
import { ProposalSection } from "@/components/landing/proposal-section";
import { ReferencesSection } from "@/components/landing/references-section";
import { ReflectionSection } from "@/components/landing/reflection-section";
import { SiteSection } from "@/components/landing/site-section";

type LandingSectionProps = {
  section: LandingSection;
  nextAnchor?: string;
  hasUnresolvedDecisions?: boolean;
};

type ImplementedLandingSectionId =
  | "hero"
  | "concept"
  | "site"
  | "history"
  | "process"
  | "arc"
  | "references"
  | "programme"
  | "materiality"
  | "experience"
  | "proposal"
  | "physical-model"
  | "digital-model"
  | "reflection"
  | "credits";

export const landingSectionRegistry = {
  hero: HeroSection,
  concept: ConceptSection,
  site: SiteSection,
  history: HistorySection,
  process: ProcessSection,
  arc: ArcSection,
  references: ReferencesSection,
  programme: ProgrammeSection,
  materiality: MaterialitySection,
  experience: ExperienceSection,
  proposal: ProposalSection,
  "physical-model": PhysicalModelSection,
  "digital-model": DigitalModelSection,
  reflection: ReflectionSection,
  credits: CreditsSection,
} satisfies Record<
  ImplementedLandingSectionId,
  ComponentType<LandingSectionProps>
> & Partial<Record<LandingSectionId, ComponentType<LandingSectionProps>>>;
