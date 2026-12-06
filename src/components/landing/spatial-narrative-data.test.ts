import { describe, expect, it } from "vitest";
import es from "../../../messages/es.json";
import { getLandingSection, landingPageManifest, type LandingSection } from "../../content/landing-page";
import { getNarrativeBeats, type NarrativeBeat } from "./spatial-narrative-data";

const read = (key: string): unknown => key.split(".").reduce<unknown>((value, part) => value && typeof value === "object" ? (value as Record<string, unknown>)[part] : undefined, es);
const sections = landingPageManifest.sections as unknown as LandingSection[];
const getNarrativeMediaKey = (beat: Pick<NarrativeBeat, "media">): string => beat.media.map(asset => `${asset.owner}:${asset.id}:${asset.src}`).join("|");

describe("narrative beat data", () => {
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

  it("retains the axonometry through the human bridge without reassigning ownership", () => {
    const programme = getNarrativeBeats(getLandingSection("programme"), sections, read);
    const experience = getNarrativeBeats(getLandingSection("experience"), sections, read);
    expect(programme).toHaveLength(4);
    expect(experience).toHaveLength(3);
    // Since the architect review the three use beats zoom into the intervened
    // axonometry (a candidate the camera previews) with a provisional framing;
    // the experience bridge keeps the programme axonometry under its owner.
    for (const beat of programme.slice(1)) {
      expect(beat.media[0]).toMatchObject({ id: "programme-axonometry-new", shown: true, approved: false });
      expect(beat.focusPending).toBe(true);
    }
    expect(programme[0].focusPending).toBe(false);
    expect(experience[0].media[0].id).toBe("programme-axonometry");
    expect(experience[0].media[0].owner).toBe("programme");
    const disabled = sections.map(section => section.id === "programme" ? { ...section, enabled: false } : section);
    expect(getNarrativeBeats(getLandingSection("experience"), disabled, read)[0].available).toBe(false);
  });
});
