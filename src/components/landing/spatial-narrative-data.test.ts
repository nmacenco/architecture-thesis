import { describe, expect, it } from "vitest";
import es from "../../../messages/es.json";
import { getLandingSection, landingPageManifest, type LandingSection } from "../../content/landing-page";
import { getNarrativeBeats, getNarrativeGroupSections, getNarrativeMediaKey, selectNarrativeBeat } from "./spatial-narrative-data";

const read = (key: string): unknown => key.split(".").reduce<unknown>((value, part) => value && typeof value === "object" ? (value as Record<string, unknown>)[part] : undefined, es);
const sections = landingPageManifest.sections as unknown as LandingSection[];

describe("spatial narrative data", () => {
  it("keeps three silos explanations attached to the same approved evidence", () => {
    const beats = getNarrativeBeats(getLandingSection("proposal"), sections, read);
    const silos = beats.filter(beat => beat.id.startsWith("proposal:silos-"));
    expect(silos).toHaveLength(3);
    expect(silos.every(beat => beat.available)).toBe(true);
    expect(new Set(silos.map(getNarrativeMediaKey)).size).toBe(1);
    expect(new Set(silos.map(beat => beat.body)).size).toBe(3);
  });

  it("keeps figure identity when copy is missing and disables that projection", () => {
    const beats = getNarrativeBeats(getLandingSection("proposal"), sections, () => undefined);
    expect(beats.length).toBeGreaterThan(0);
    expect(beats.every(beat => !beat.available && beat.title === "" && beat.body === "")).toBe(true);
    expect(beats[0].media[0].id).toBe("proposal-public-space");
    expect(getNarrativeBeats({ ...getLandingSection("proposal"), enabled: false }, sections, read)).toEqual([]);
  });

  it("does not borrow a missing, pending or invalid source as final media", () => {
    const original = getLandingSection("proposal");
    for (const assets of [[], original.assets.map(asset => ({ ...asset, status: "pending" as const, src: null }))]) {
      const beats = getNarrativeBeats({ ...original, assets }, sections, read);
      expect(beats.every(beat => !beat.available)).toBe(true);
    }
  });

  it("accepts only a unique, contiguous, enabled group in manifest order", () => {
    expect(getNarrativeGroupSections(["programme", "experience", "proposal"], sections).map(section => section.id)).toEqual(["programme", "experience", "proposal"]);
    for (const ids of [[], ["proposal", "experience"], ["programme", "proposal"], ["proposal", "proposal"], ["unknown"], ["physical-model"]]) {
      expect(getNarrativeGroupSections(ids, sections)).toEqual([]);
    }
  });

  it("retains the axonometry through the human bridge without reassigning ownership", () => {
    const programme = getNarrativeBeats(getLandingSection("programme"), sections, read);
    const experience = getNarrativeBeats(getLandingSection("experience"), sections, read);
    expect(programme).toHaveLength(4);
    expect(experience).toHaveLength(3);
    expect(getNarrativeMediaKey(programme.at(-1)!)).toBe(getNarrativeMediaKey(experience[0]));
    expect(experience[0].media[0].owner).toBe("programme");
    const disabled = sections.map(section => section.id === "programme" ? { ...section, enabled: false } : section);
    expect(getNarrativeBeats(getLandingSection("experience"), disabled, read)[0].available).toBe(false);
  });

  const bounds = [{ id: "one", top: 50, bottom: 300 }, { id: "two", top: 350, bottom: 700 }, { id: "three", top: 750, bottom: 1100 }];
  it("selects from current geometry in both scroll directions and on direct entry", () => {
    expect(selectNarrativeBeat(bounds, 380, 1000)).toBe("two");
    expect(selectNarrativeBeat(bounds, 800, 1000)).toBe("three");
    expect(selectNarrativeBeat(bounds, 100, 1000)).toBe("one");
    expect(selectNarrativeBeat(bounds, 0, 1000)).toBe("one");
  });

  it("releases before/after the story and at its technical exit", () => {
    expect(selectNarrativeBeat([], 380, 1000)).toBeUndefined();
    expect(selectNarrativeBeat(bounds, 380, 1000, 300)).toBeUndefined();
    expect(selectNarrativeBeat([{ id: "late", top: 2000, bottom: 2500 }], 380, 1000)).toBeUndefined();
    expect(selectNarrativeBeat([{ id: "past", top: -1000, bottom: -100 }], 380, 1000)).toBeUndefined();
  });
});
