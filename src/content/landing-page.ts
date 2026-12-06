import manifest from "../../content/landing-page.json";

export const landingSectionIds = [
  "hero",
  "concept",
  "site",
  "history",
  "process",
  "arc",
  "references",
  "programme",
  "materiality",
  "experience",
  "proposal",
  "physical-model",
  "digital-model",
  "reflection",
  "credits",
] as const;

export type LandingSectionId = (typeof landingSectionIds)[number];
export type LandingAssetStatus = "pending" | "candidate" | "approved" | "unavailable";

export type LandingAsset = {
  id: string;
  src: string | null;
  type: string;
  altKey: string;
  credit: string | null;
  status: LandingAssetStatus;
  required: boolean;
  /** Catalog key of the label a pending reservation shows instead of the generic pending label. */
  placeholderKey?: string;
};

export type NarrativeMediaReference = { sectionId: LandingSectionId; assetId: string };
/**
 * Where a camera looks on a drawing: the centre (`x`, `y`, fractions of the
 * drawing's width and height) and the zoom (`scale`, 1 = the whole drawing).
 */
export type CameraFocus = { x: number; y: number; scale: number };

export type NarrativeBeatDescriptor = {
  id: string;
  textKey: string;
  media: NarrativeMediaReference[];
  focusAssetId?: string;
  /** The programme camera's view of the beat's first drawing. */
  focus?: CameraFocus;
  /** The framing is provisional: the beat shows an "A definir" marker. */
  focusPending?: boolean;
};

export type LandingSection = {
  id: LandingSectionId;
  name: string;
  translationKey: string;
  enabled: boolean;
  navigation: {
    included: boolean;
    anchor: string;
    labelKey: string;
  };
  textKeys: Record<string, string>;
  assets: LandingAsset[];
  narrative?: { beats: NarrativeBeatDescriptor[] };
  /** Media a scene borrows by reference; owner, status and credit stay with the owner. */
  sceneMedia?: Record<string, NarrativeMediaReference>;
};

export type LandingUnresolvedDecision = {
  id: string;
  sections: LandingSectionId[];
  status: "unresolved";
  question: string;
};

export const landingActTones = ["dark", "memory", "silence", "afternoon", "dusk", "night"] as const;
export type LandingActTone = (typeof landingActTones)[number];

export type LandingAct = {
  id: string;
  tone: LandingActTone;
  labelKey: string;
  /** Act card keys; the card renders only when title and intro are declared. */
  numeralKey?: string;
  titleKey?: string;
  introKey?: string;
  sectionIds: LandingSectionId[];
};

export type LandingInterlude = {
  id: string;
  afterSectionId: LandingSectionId;
  textKey: string;
};

export const landingPageManifest = manifest;

export function getLandingActs(): LandingAct[] {
  return manifest.acts as unknown as LandingAct[];
}

export function getLandingInterludes(): LandingInterlude[] {
  return manifest.interludes as unknown as LandingInterlude[];
}

export function getLandingSection(id: LandingSectionId): LandingSection {
  const section = manifest.sections.find((candidate) => candidate.id === id);

  if (!section) {
    throw new Error(`Missing landing-page section: ${id}`);
  }

  return section as unknown as LandingSection;
}

/**
 * Resolves a scene media reference to its owning section and asset. Returns
 * undefined when the reference is absent, its owner is disabled or the owner
 * no longer lists the asset, so a scene never shows media the manifest dropped.
 */
export function resolveSceneMedia(
  section: Pick<LandingSection, "sceneMedia">,
  slot: string,
): { section: LandingSection; asset: LandingAsset } | undefined {
  const reference = section.sceneMedia?.[slot];
  if (!reference) return undefined;
  const owner = manifest.sections.find((candidate) => candidate.id === reference.sectionId) as unknown as
    | LandingSection
    | undefined;
  const asset = owner?.enabled ? owner.assets.find((candidate) => candidate.id === reference.assetId) : undefined;
  return owner && asset ? { section: owner, asset } : undefined;
}

export function getNextEnabledSection(id: LandingSectionId): LandingSection | undefined {
  const currentIndex = manifest.sections.findIndex((section) => section.id === id);

  if (currentIndex === -1) {
    throw new Error(`Missing landing-page section: ${id}`);
  }

  return manifest.sections.slice(currentIndex + 1).find((section) => section.enabled) as unknown as
    | LandingSection
    | undefined;
}

export function getUnresolvedDecisionsForSection(
  id: LandingSectionId,
): LandingUnresolvedDecision[] {
  return manifest.unresolvedDecisions.filter((decision) => decision.sections.includes(id)) as unknown as
    LandingUnresolvedDecision[];
}
