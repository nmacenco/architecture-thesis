import { describe, expect, it } from "vitest";
import type { LandingAsset, LandingSection } from "../../content/landing-page";
import {
  arcMediaSlots,
  canPreviewProcessCandidate,
  getProcessArcPrinciples,
  getProcessCriteria,
  getProcessPathologies,
  getProcessStages,
  historyMediaSlots,
  processCriterionIds,
  processCriterionMediaSlots,
} from "./process-section-data";

function asset(id: string): LandingAsset {
  return {
    id,
    src: null,
    type: "diagram",
    altKey: `landing.process.assets.${id}.alt`,
    credit: null,
    status: "pending",
    required: true,
  };
}

function section(assets: LandingAsset[]): LandingSection {
  return {
    id: "process",
    name: "Design process",
    translationKey: "landing.process",
    enabled: true,
    navigation: {
      included: true,
      anchor: "process",
      labelKey: "landing.process.navLabel",
    },
    textKeys: {},
    assets,
  };
}

describe("process section data", () => {
  it("previews only project-relative candidate diagrams", () => {
    const history = {
      ...asset("process-history"),
      src: "/images/process/HISTORIA 7.svg",
      status: "candidate" as const,
    };

    expect(canPreviewProcessCandidate(history)).toBe(true);
    expect(
      canPreviewProcessCandidate({ ...history, src: "//example.com/image.svg" }),
    ).toBe(false);
    expect(
      canPreviewProcessCandidate({ ...history, status: "approved" }),
    ).toBe(false);
    expect(canPreviewProcessCandidate(asset("process-history"))).toBe(false);
  });

  it("associates stage labels with stable manifest diagram identities", () => {
    const stages = getProcessStages(
      section([
        asset("process-diagnosis"),
        asset("process-heritage-value"),
        asset("process-intervention"),
      ]),
      ["Diagnosis", "Heritage", "Intervention"],
    );

    expect(stages.map(({ id }) => id)).toEqual([
      "process-diagnosis",
      "process-heritage-value",
      "process-intervention",
    ]);
    expect(stages.map(({ label }) => label)).toEqual([
      "Diagnosis",
      "Heritage",
      "Intervention",
    ]);
  });

  it("resolves the single history and arc stages moved out of process", () => {
    const history = getProcessStages(section([asset("process-history")]), "Historical research", historyMediaSlots);
    const arc = getProcessStages(section([asset("process-arc")]), ["Arc transformation"], arcMediaSlots);

    expect(history).toEqual([{ id: "process-history", asset: asset("process-history"), label: "Historical research" }]);
    expect(arc.map(({ id, label }) => [id, label])).toEqual([["process-arc", "Arc transformation"]]);
    expect(getProcessStages(section([]), "Several", undefined).every(({ label }) => !label)).toBe(true);
  });

  it("retains all required media slots for empty or malformed catalog data", () => {
    const emptyStages = getProcessStages(section([]), []);
    const malformedStages = getProcessStages(section([]), "History");

    expect(emptyStages).toHaveLength(3);
    expect(emptyStages.every(({ asset, label }) => !asset && !label)).toBe(true);
    expect(malformedStages.every(({ label }) => !label)).toBe(true);
  });

  it("keeps known pathology and criterion entries in catalog order", () => {
    expect(
      getProcessPathologies([
        { id: "mechanical", name: "Mechanical", description: "Cracks." },
        { id: "physical", name: "Physical", description: "Rising damp." },
        { id: "mechanical", name: "Repeated", description: "Dropped." },
        { id: "seismic", name: "Unknown", description: "Dropped." },
        { id: "biological", name: " ", description: "Dropped." },
        null,
      ]).map(({ id }) => id),
    ).toEqual(["mechanical", "physical"]);
    expect(
      getProcessCriteria([
        { id: "conserve", name: "Conserve", description: "Keep the highest value." },
        { id: "demolish", name: "Demolish", description: "" },
        { id: "intervene", name: "Intervene", description: "Adapt the rest." },
      ]),
    ).toEqual([
      { id: "conserve", name: "Conserve", description: "Keep the highest value." },
      { id: "intervene", name: "Intervene", description: "Adapt the rest." },
    ]);
    expect(getProcessCriteria("Conserve")).toEqual([]);
  });

  it("pairs every criterion with a scene media slot", () => {
    expect(processCriterionIds.map((id) => processCriterionMediaSlots[id])).toEqual([
      "decideConserve",
      "decideIntervene",
      "decideDemolish",
    ]);
  });

  it("keeps only complete arc principles and tolerates non-list values", () => {
    expect(
      getProcessArcPrinciples([
        { name: "Structure", description: "Curved steel geometry." },
        { name: "Missing description" },
        null,
        { name: "Memory", description: "The historic profile returns." },
      ]),
    ).toEqual([
      { name: "Structure", description: "Curved steel geometry." },
      { name: "Memory", description: "The historic profile returns." },
    ]);
    expect(getProcessArcPrinciples({})).toEqual([]);
  });
});
