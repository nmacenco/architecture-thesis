import type { ComponentType } from "react";
import type { LandingSection, LandingSectionId } from "@/content/landing-page";
import { ConceptSection } from "@/components/landing/concept-section";
import { CreditsSection } from "@/components/landing/credits-section";
import { ExperienceSection } from "@/components/landing/experience-section";
import { HeroSection } from "@/components/landing/hero-section";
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
  | "references"
  | "process"
  | "programme"
  | "experience"
  | "proposal"
  | "materiality"
  | "physical-model"
  | "reflection"
  | "credits";

export const landingSectionRegistry = {
  hero: HeroSection,
  concept: ConceptSection,
  site: SiteSection,
  references: ReferencesSection,
  process: ProcessSection,
  programme: ProgrammeSection,
  experience: ExperienceSection,
  proposal: ProposalSection,
  materiality: MaterialitySection,
  "physical-model": PhysicalModelSection,
  reflection: ReflectionSection,
  credits: CreditsSection,
} satisfies Record<
  ImplementedLandingSectionId,
  ComponentType<LandingSectionProps>
> & Partial<Record<LandingSectionId, ComponentType<LandingSectionProps>>>;
