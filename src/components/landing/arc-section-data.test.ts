import { describe, expect, it } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection, type LandingAsset } from "../../content/landing-page";
import { arcReadingAssetIds, getArcDiagramPicture, getArcReadings } from "./arc-section-data";

const asset = (id: string, overrides: Partial<LandingAsset> = {}): LandingAsset => ({
  id,
  src: `/images/${id}.svg`,
  type: "diagram",
  altKey: `landing.arc.assets.${id}.alt`,
  credit: null,
  status: "approved",
  required: false,
  ...overrides,
});

describe("arc readings", () => {
  it("pairs each reading with its diagram by ID in the fixed order", () => {
    const section = { assets: [asset("process-arc"), asset("arc-protection"), asset("arc-memory")] };
    const readings = getArcReadings(section, [
      { id: "memory", name: "Memory", description: "The lost profile." },
      { id: "structure", name: "Structure", description: "Curved steel." },
      { id: "protection", name: "Protection", description: "Sunshades." },
    ]);

    expect(readings.map(({ id, asset: paired, name }) => [id, paired?.id, name])).toEqual([
      ["structure", "process-arc", "Structure"],
      ["protection", "arc-protection", "Protection"],
      ["memory", "arc-memory", "Memory"],
    ]);
  });

  it("drops unknown, duplicated and incomplete entries without shifting pairs", () => {
    const section = { assets: [asset("process-arc"), asset("arc-protection")] };
    const readings = getArcReadings(section, [
      { id: "structure", name: "Structure", description: "First." },
      { id: "structure", name: "Duplicate", description: "Ignored." },
      { id: "protection", name: "Protection" },
      { id: "roof", name: "Roof", description: "Unknown." },
      null,
      "text",
    ]);

    expect(readings).toEqual([
      { id: "structure", asset: section.assets[0], name: "Structure", description: "First." },
      { id: "protection", asset: section.assets[1] },
    ]);
    expect(getArcReadings({ assets: [] }, { not: "a list" })).toEqual([]);
  });

  it("keeps every manifest diagram when the English text is reserved", () => {
    const section = getLandingSection("arc");
    expect(en.landing.arc.principles).toEqual([]);
    expect(getArcReadings(section, en.landing.arc.principles).map(({ asset: paired, name }) => [paired?.id, name])).toEqual([
      ["process-arc", undefined],
      ["arc-protection", undefined],
      ["arc-memory", undefined],
    ]);
    const spanish = getArcReadings(section, es.landing.arc.principles);
    expect(spanish.map(({ id }) => id)).toEqual(Object.keys(arcReadingAssetIds));
    expect(spanish.every(({ name, description }) => name && description)).toBe(true);
  });

  it("serves the prepared drawing, the approved original or nothing to the decorative copy", () => {
    const section = getLandingSection("arc");
    const byId = (id: string) => section.assets.find((candidate) => candidate.id === id);

    expect(getArcDiagramPicture("arc", byId("arc-protection"))).toEqual({
      sources: [],
      src: "/images/arc/optimized/arc-protection.svg",
      width: 1440,
      height: 810,
    });
    expect(getArcDiagramPicture("arc", byId("process-arc"))).toEqual({
      sources: [],
      src: "/images/proposal/arc-reinterpretation/GRAFICO%20REINT%20ARCO%20COMO%20ESTRUCTURA.svg",
      width: 1440,
      height: 810,
    });
    expect(getArcDiagramPicture("arc", asset("x", { status: "pending", src: null }))).toBeNull();
    expect(getArcDiagramPicture("arc", asset("x", { src: "//cdn.example/x.svg" }))).toBeNull();
    expect(getArcDiagramPicture("arc", undefined)).toBeNull();
  });
});
