import type { LandingSection } from "./landing-page";
import { getActCoverageIssues, resolveStoryActs } from "../components/story/story-data";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";
import manifest from "../../content/landing-page.json";
import english from "../../messages/en.json";
import spanish from "../../messages/es.json";
import {
  getLandingActs,
  getLandingInterludes,
  getLandingSection,
  getNextEnabledSection,
  getUnresolvedDecisionsForSection,
  landingActTones,
  resolveSceneMedia,
} from "./landing-page";
import { getOriginalSource, getStoryMedia } from "../components/story/story-media";

const expectedSectionIds = [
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
];

const expectedAssetIds = [
  "hero-primary",
  "concept-collage",
  "concept-diagram",
  "concept-existing",
  "site-regional-map",
  "site-location-plan",
  "site-aerial",
  "site-historical",
  "site-current",
  "process-history",
  "history-era-1",
  "history-era-2",
  "history-era-3",
  "history-era-4",
  "history-era-5",
  "history-era-6",
  "history-era-7",
  "process-diagnosis",
  "process-heritage-value",
  "process-intervention",
  "process-diagnosis-photo",
  "process-current-state",
  "process-arc",
  "arc-protection",
  "arc-memory",
  "reference-marconetti",
  "reference-agueda",
  "reference-san-martin",
  "programme-masterplan",
  "programme-axonometry",
  "programme-axonometry-new",
  "material-structure",
  "material-envelope",
  "material-sustainability",
  "material-acoustics",
  "journey-circulation",
  "proposal-public-space",
  "proposal-silos",
  "proposal-theatre-exterior",
  "proposal-hall",
  "proposal-italian-hall",
  "proposal-circular-hall",
  "proposal-experimental-hall",
  "proposal-plans",
  "proposal-sections",
  "proposal-elevations",
  "proposal-corner",
  "proposal-theatre-night",
  "model-general",
  "model-detail",
  "model-3d-poster",
  "model-3d",
  "reflection-final",
];

const allowedAssetStatuses = new Set(["pending", "candidate", "approved", "unavailable"]);

function getValue(source: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((value, key) => {
    if (typeof value !== "object" || value === null || !(key in value)) return undefined;
    return (value as Record<string, unknown>)[key];
  }, source);
}

describe("landing-page content manifest", () => {
  it("resolves implemented sections and their next enabled neighbors", () => {
    expect(getLandingSection("hero").translationKey).toBe("landing.hero");
    expect(getLandingSection("concept").translationKey).toBe("landing.concept");
    expect(getLandingSection("site").translationKey).toBe("landing.site");
    expect(getLandingSection("references").translationKey).toBe("landing.references");
    expect(getLandingSection("process").translationKey).toBe("landing.process");
    expect(getLandingSection("programme").translationKey).toBe("landing.programme");
    expect(getLandingSection("history").translationKey).toBe("landing.history");
    expect(getLandingSection("arc").translationKey).toBe("landing.arc");
    expect(getNextEnabledSection("hero")?.id).toBe("concept");
    expect(getNextEnabledSection("concept")?.id).toBe("site");
    expect(getNextEnabledSection("site")?.id).toBe("history");
    expect(getNextEnabledSection("history")?.id).toBe("process");
    expect(getNextEnabledSection("process")?.id).toBe("arc");
    expect(getNextEnabledSection("arc")?.id).toBe("references");
    expect(getNextEnabledSection("references")?.id).toBe("programme");
    expect(getNextEnabledSection("materiality")?.id).toBe("experience");
    expect(getNextEnabledSection("proposal")?.id).toBe("physical-model");
    expect(getNextEnabledSection("physical-model")?.id).toBe("digital-model");
    expect(getNextEnabledSection("digital-model")?.id).toBe("reflection");
    expect(getNextEnabledSection("credits")).toBeUndefined();
    expect(getUnresolvedDecisionsForSection("hero").map(({ id }) => id)).toEqual([
      "official-title",
      "author-names",
      "institution-degree",
      "presentation-year",
      "story-working-copy",
      "theatrical-vocabulary",
    ]);
    expect(getUnresolvedDecisionsForSection("history").map(({ id }) => id)).toEqual([
      "history-captions",
      "story-candidate-assets",
      "story-working-copy",
    ]);
    expect(getUnresolvedDecisionsForSection("site").map(({ id }) => id)).toEqual([
      "historical-and-area-claims",
    ]);
    expect(getUnresolvedDecisionsForSection("references").map(({ id }) => id)).toEqual([
      "reference-credits",
      "story-working-copy",
    ]);
    expect(getUnresolvedDecisionsForSection("process").map(({ id }) => id)).toEqual([
      "historical-and-area-claims",
      "story-candidate-assets",
      "story-working-copy",
    ]);
    expect(getUnresolvedDecisionsForSection("programme").map(({ id }) => id)).toEqual([
      "historical-and-area-claims",
      "story-candidate-assets",
      "story-working-copy",
    ]);
    expect(getUnresolvedDecisionsForSection("arc").map(({ id }) => id)).toEqual([
      "story-candidate-assets",
      "story-working-copy",
    ]);
    expect(getUnresolvedDecisionsForSection("materiality")).toEqual([]);
    expect(getUnresolvedDecisionsForSection("proposal").map(({ id }) => id)).toEqual([
      "experience-narrative",
      "story-candidate-assets",
      "story-working-copy",
    ]);
    expect(getUnresolvedDecisionsForSection("digital-model").map(({ id }) => id)).toEqual([
      "digital-model",
      "story-working-copy",
    ]);
  });

  it("keeps the approved section order and the visible model reservation", () => {
    expect(manifest.status).toBe("editorial-review");
    expect(manifest.localization).toEqual({ es: "editorial-review", en: "pending" });
    expect(manifest.sections.map(({ id }) => id)).toEqual(expectedSectionIds);
    expect(manifest.sections.find(({ id }) => id === "physical-model")?.enabled).toBe(true);
    expect(manifest.sections.filter(({ enabled }) => enabled)).toHaveLength(15);
    expect(getLandingSection("physical-model").assets.every(({ status }) => status === "pending")).toBe(true);
    expect(getLandingSection("digital-model").enabled).toBe(true);
    expect(getLandingSection("digital-model").navigation.included).toBe(false);
    expect(getLandingSection("digital-model").assets.every(({ status, src }) => status === "pending" && src === null)).toBe(true);
  });

  it("assigns every section to exactly one act in manifest order", () => {
    const acts = getLandingActs();
    expect(acts.map(({ id }) => id)).toEqual(["curtain", "memory", "silence", "transformation", "performance", "epilogue"]);
    expect(getActCoverageIssues(acts, manifest.sections as unknown as LandingSection[])).toEqual([]);
    for (const act of acts) {
      expect(landingActTones).toContain(act.tone);
      expect(getValue(spanish, act.labelKey), act.labelKey).toBeTypeOf("string");
      expect(getValue(english, act.labelKey), act.labelKey).toBeTypeOf("string");
    }
    const resolved = resolveStoryActs(acts, manifest.sections as unknown as LandingSection[]);
    expect(resolved.flatMap(({ sections }) => sections.map(({ id }) => id))).toEqual(expectedSectionIds);
  });

  it("declares act cards whose keys resolve in both locales", () => {
    const withCards = getLandingActs().filter(({ titleKey }) => titleKey);
    expect(withCards.map(({ id }) => id)).toEqual(["memory", "silence", "performance"]);
    for (const act of withCards) {
      for (const key of [act.numeralKey, act.titleKey, act.introKey]) {
        expect(key, act.id).toBeTypeOf("string");
        expect(String(getValue(spanish, key!) ?? "").trim(), key).not.toBe("");
        expect(String(getValue(english, key!) ?? "").trim(), key).not.toBe("");
      }
    }
  });

  it("resolves scene media references to prepared assets their owners still list", () => {
    const references = (manifest.sections as unknown as LandingSection[]).flatMap((section) =>
      Object.keys(section.sceneMedia ?? {}).map((slot) => [section.id, slot] as const),
    );
    expect(references).toEqual([
      ["hero", "backdrop"],
      ["history", "cornerBefore"],
      ["history", "cornerAfter"],
      ["process", "valuation"],
      ["process", "conservation"],
      ["process", "existingVolume"],
      ["arc", "throughArch"],
      ["programme", "compareBefore"],
      ["programme", "compareAfter"],
      ["proposal", "detailSheet"],
      ["reflection", "epilogue"],
    ]);
    for (const [sectionId, slot] of references) {
      const resolved = resolveSceneMedia(getLandingSection(sectionId), slot);
      expect(resolved, `${sectionId}.${slot}`).toBeDefined();
      // A story derivative, or a sheet already prepared by the closing/spatial pipelines.
      const { section: owner, asset } = resolved!;
      const prepared = getStoryMedia(owner.id, asset.id) !== null || getOriginalSource(asset.src) !== asset.src;
      expect(prepared, `${sectionId}.${slot}`).toBe(true);
    }
    expect(resolveSceneMedia(getLandingSection("hero"), "missing")).toBeUndefined();
    expect(resolveSceneMedia({ sceneMedia: { x: { sectionId: "site", assetId: "ghost" } } }, "x")).toBeUndefined();
    expect(resolveSceneMedia({}, "backdrop")).toBeUndefined();
  });

  it("keeps the same pathology and criterion IDs in both locales", () => {
    const ids = (catalog: unknown, key: string) =>
      (getValue(catalog, key) as { id: string }[]).map(({ id }) => id);
    for (const key of ["landing.process.pathologies", "landing.process.criteria"]) {
      expect(ids(english, key), key).toEqual(ids(spanish, key));
    }
    expect(ids(spanish, "landing.process.pathologies")).toEqual(["physical", "mechanical", "biological", "anthropic"]);
    expect(ids(spanish, "landing.process.criteria")).toEqual(["conserve", "intervene", "demolish"]);
  });

  it("pairs every history era with its candidate crop in both locales", () => {
    const assetIds = getLandingSection("history").assets.map(({ id }) => id);
    const ids = (catalog: unknown) =>
      (getValue(catalog, "landing.history.eras") as { id: string }[]).map(({ id }) => id);
    expect(ids(spanish)).toEqual(["era-1", "era-2", "era-3", "era-4", "era-5", "era-6", "era-7"]);
    expect(ids(english)).toEqual(ids(spanish));
    for (const id of ids(spanish)) expect(assetIds).toContain(`history-${id}`);
  });

  it("keeps the playbill keys in both locales, with English reserved", () => {
    const keys = ["playbillSeason", "castLabel", "directionLabel", "productionLabel", "scenographyLabel", "stageLabel", "stage", "scriptLabel", "confirmLabel", "end"];
    for (const key of keys) {
      const path = getLandingSection("credits").textKeys[key];
      expect(path, key).toBe(`landing.credits.playbill.${key === "playbillSeason" ? "season" : key}`);
      expect(String(getValue(spanish, path) ?? "").trim(), path).not.toBe("");
      expect(getValue(english, path), path).toBe("Pending English translation");
    }
    expect(getValue(spanish, "landing.credits.playbill.season")).toContain("{year}");
    const decisions = (id: string) => manifest.unresolvedDecisions.find((decision) => decision.id === id)?.sections;
    expect(decisions("story-working-copy")).toContain("credits");
    expect(decisions("theatrical-vocabulary")).toContain("credits");
    expect(decisions("historical-and-area-claims")).toContain("credits");
  });

  it("keeps the Act IV scene keys in both locales, with English reserved", () => {
    const keys = ["lightsEyebrow", "lightsBefore", "lightsAfter", "billingEyebrow", "billingTitle", "spotlightHint", "drawingsLabel"];
    for (const key of keys) {
      const path = getLandingSection("proposal").textKeys[key];
      expect(path, key).toBeTypeOf("string");
      expect(String(getValue(spanish, path) ?? "").trim(), path).not.toBe("");
      expect(getValue(english, path), path).toBe("Pending English translation");
    }
    // The invented "20:30 h" from the ledger is not used (user decision, 2026-12-04).
    expect(getValue(spanish, "landing.proposal.lights.eyebrow")).toBe("Nave Teatro");
  });

  it("resolves every story chrome label in both locales", () => {
    const keys = ["indexLabel", "indexTitle", "closeIndex", "skipCurtain", "progressLabel", "progressStart", "progressEnd"]
      .map((key) => `landing.story.chrome.${key}`)
      .concat("landing.story.interludeLabel");
    for (const key of keys) {
      expect(String(getValue(spanish, key) ?? "").trim(), key).not.toBe("");
      expect(String(getValue(english, key) ?? "").trim(), key).not.toBe("");
    }
  });

  it("places interludes after enabled sections with copy in both locales", () => {
    const interludes = getLandingInterludes();
    expect(interludes.map(({ id, afterSectionId }) => [id, afterSectionId])).toEqual([["memory", "history"], ["silence", "process"]]);
    for (const interlude of interludes) {
      expect(getLandingSection(interlude.afterSectionId).enabled).toBe(true);
      expect(String(getValue(spanish, interlude.textKey)).trim()).not.toBe("");
      expect(getValue(english, interlude.textKey)).toBeTypeOf("string");
    }
    expect(getLandingSection("concept").textKeys.quote).toBeUndefined();
  });

  it("uses unique section IDs, navigation anchors, and asset IDs", () => {
    const sectionIds = manifest.sections.map(({ id }) => id);
    const anchors = manifest.sections.map(({ navigation }) => navigation.anchor);
    const assetIds = manifest.sections.flatMap(({ assets }) => assets.map(({ id }) => id));

    expect(new Set(sectionIds).size).toBe(sectionIds.length);
    expect(new Set(anchors).size).toBe(anchors.length);
    expect(assetIds).toEqual(expectedAssetIds);
    expect(new Set(assetIds).size).toBe(assetIds.length);
  });

  it("keeps asset status, source, and translation metadata consistent", () => {
    for (const section of manifest.sections) {
      expect(section.navigation.labelKey.startsWith(`${section.translationKey}.`)).toBe(true);
      expect(Object.values(section.textKeys).every((key) => key.startsWith(`${section.translationKey}.`))).toBe(true);

      for (const asset of section.assets) {
        expect(allowedAssetStatuses.has(asset.status)).toBe(true);
        expect(asset.altKey.startsWith(`${section.translationKey}.assets.`)).toBe(true);

        // A custom reservation label belongs to a pending asset and exists in both locales.
        if ("placeholderKey" in asset && asset.placeholderKey !== undefined) {
          expect(asset.status, asset.id).toBe("pending");
          expect(typeof getValue(spanish, asset.placeholderKey), asset.placeholderKey).toBe("string");
          expect(typeof getValue(english, asset.placeholderKey), asset.placeholderKey).toBe("string");
        }

        if (asset.status === "pending" || asset.status === "unavailable") {
          expect(asset.src).toBeNull();
        } else {
          expect(typeof asset.src).toBe("string");

          if (typeof asset.src === "string") {
            expect(asset.src.startsWith("/")).toBe(true);
            expect(asset.src.startsWith("//")).toBe(false);
            expect(
              existsSync(resolve(process.cwd(), "public", asset.src.slice(1))),
              `Missing public asset: ${asset.src}`,
            ).toBe(true);
          }
        }
      }
    }
  });

  it("resolves every manifest content key in both locale catalogs", () => {
    for (const section of manifest.sections) {
      const keys = [
        section.navigation.labelKey,
        ...Object.values(section.textKeys),
        ...section.assets.map(({ altKey }) => altKey),
      ];

      for (const key of keys) {
        const spanishValue = getValue(spanish, key);

        expect(spanishValue, `Missing Spanish key: ${key}`).toBeDefined();
        expect(getValue(english, key), `Missing English key: ${key}`).toBeDefined();

        if (typeof spanishValue === "string") {
          expect(spanishValue.trim(), `Empty Spanish value: ${key}`).not.toBe("");
        }

        if (Array.isArray(spanishValue)) {
          expect(spanishValue, `Empty Spanish collection: ${key}`).not.toHaveLength(0);
        }
      }
    }
  });

  it("validates narrative ownership, stable beat IDs and copy in both locales", () => {
    const sections = manifest.sections as unknown as LandingSection[];
    const allIds: string[] = [];
    for (const section of sections) {
      for (const beat of section.narrative?.beats ?? []) {
        expect(beat.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
        allIds.push(`${section.id}:${beat.id}`);
        expect(beat.textKey.startsWith(`${section.translationKey}.narrative.`)).toBe(true);
        for (const catalog of [spanish, english]) {
          const copy = getValue(catalog, beat.textKey) as Record<string, unknown>;
          expect(typeof copy.title).toBe("string");
          expect(typeof copy.body).toBe("string");
          expect(String(copy.title).trim()).not.toBe("");
          expect(String(copy.body).trim()).not.toBe("");
        }
        expect(beat.media.length).toBeGreaterThan(0);
        for (const ref of beat.media) {
          const owner = sections.find(candidate => candidate.id === ref.sectionId);
          expect(owner?.enabled).toBe(true);
          expect(owner?.assets.some(asset => asset.id === ref.assetId)).toBe(true);
        }
        if (beat.focusAssetId) expect(beat.media.some(ref => ref.assetId === beat.focusAssetId)).toBe(true);
        if (beat.focus) {
          for (const value of [beat.focus.x, beat.focus.y]) expect(value >= 0 && value <= 1).toBe(true);
          expect(beat.focus.scale >= 1 && beat.focus.scale <= 4).toBe(true);
        }
      }
    }
    expect(new Set(allIds).size).toBe(allIds.length);
    expect("narrativeGroups" in manifest).toBe(false);
  });

  it("records unresolved decisions against known sections", () => {
    const sectionIds = new Set(manifest.sections.map(({ id }) => id));
    const decisionIds = manifest.unresolvedDecisions.map(({ id }) => id);

    expect(new Set(decisionIds).size).toBe(decisionIds.length);
    expect(manifest.unresolvedDecisions).not.toHaveLength(0);

    for (const decision of manifest.unresolvedDecisions) {
      expect(decision.status).toBe("unresolved");
      expect(decision.question.length).toBeGreaterThan(0);
      expect(decision.sections.every((id) => sectionIds.has(id))).toBe(true);
    }
  });
});
