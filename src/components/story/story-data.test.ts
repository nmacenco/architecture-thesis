import { describe, expect, it } from "vitest";
import type { LandingAct, LandingSection } from "@/content/landing-page";
import {
  canAnimateScenes,
  getActAnchor,
  getActEntryTone,
  getActiveStep,
  getActCoverageIssues,
  getInterludesAfter,
  getInterludeTones,
  getJourneyProgress,
  getPlayActs,
  getRevealProgress,
  getSceneProgress,
  resolveStoryActs,
  type StoryAct,
} from "./story-data";

const section = (id: string, enabled = true) =>
  ({ id, enabled, navigation: { included: true, anchor: id, labelKey: "x" } }) as unknown as LandingSection;
const act = (id: string, sectionIds: string[]): LandingAct =>
  ({ id, tone: "memory", labelKey: `acts.${id}`, sectionIds }) as LandingAct;

describe("story acts", () => {
  const sections = [section("hero"), section("concept"), section("site", false), section("credits")];

  it("resolves enabled sections per act and omits empty acts", () => {
    const resolved = resolveStoryActs([act("one", ["hero"]), act("two", ["concept", "site"]), act("three", ["site"]), act("four", ["credits"])], sections);
    expect(resolved.map(({ id }) => id)).toEqual(["one", "two", "four"]);
    expect(resolved[1].sections.map(({ id }) => id)).toEqual(["concept"]);
    expect(resolved[1].anchor).toBe(getActAnchor("two"));
    expect(getActAnchor("memory")).toBe("act-memory");
  });

  it("reports missing, repeated, unknown, empty and out-of-order assignments", () => {
    const ids = sections.map(({ id }) => ({ id }));
    expect(getActCoverageIssues([act("a", ["hero", "concept"]), act("b", ["site", "credits"])], ids)).toEqual([]);
    expect(getActCoverageIssues([act("a", ["hero"]), act("b", ["site", "credits"])], ids)).toContain("section without act: concept");
    expect(getActCoverageIssues([act("a", ["hero", "concept", "site"]), act("b", ["site", "credits"])], ids)).toContain("section in several acts: site");
    expect(getActCoverageIssues([act("a", ["hero", "concept", "ghost"]), act("b", ["site", "credits"])], ids)).toContain("unknown section in act: ghost");
    expect(getActCoverageIssues([act("a", ["concept", "hero"]), act("b", ["site", "credits"])], ids)).toEqual(["act order differs from section order"]);
    expect(getActCoverageIssues([act("a", ["hero", "concept", "site", "credits"]), act("a", [])], ids)).toEqual(["duplicate act id", "empty act: a"]);
  });

  it("declares an act card only when both title and intro keys exist", () => {
    const withCard = { ...act("one", ["hero"]), numeralKey: "n", titleKey: "t", introKey: "i" };
    const titleOnly = { ...act("two", ["concept"]), titleKey: "t" };
    const [first, second] = resolveStoryActs([withCard, titleOnly], sections);
    expect(first.card).toEqual({ numeralKey: "n", titleKey: "t", introKey: "i" });
    expect(second.card).toBeUndefined();
  });

  it("announces the play's acts without the opening and closing frames", () => {
    const resolved = resolveStoryActs([act("curtain", ["hero"]), act("memory", ["concept"]), act("epilogue", ["credits"])], sections);
    expect(getPlayActs(resolved).map(({ id }) => id)).toEqual(["memory"]);
    expect(getPlayActs(resolved.slice(0, 2))).toEqual([]);
  });

  it("fades an interlude into the next act only after the act's last section", () => {
    const acts: Pick<StoryAct, "tone" | "sections">[] = [
      { tone: "memory", sections: [section("concept"), section("history")] },
      { tone: "silence", sections: [section("process")] },
    ];
    expect(getInterludeTones(acts, 0, "history")).toEqual({ from: "memory", to: "silence" });
    expect(getInterludeTones(acts, 0, "concept")).toEqual({ from: "memory", to: "memory" });
    expect(getInterludeTones(acts, 1, "process")).toEqual({ from: "silence", to: "silence" });
    expect(getInterludeTones(acts, 2, "process")).toBeUndefined();
  });

  it("fades an act card in from the previous act only where no interlude bridges the boundary", () => {
    const acts: Pick<StoryAct, "tone" | "sections">[] = [
      { tone: "dark", sections: [section("hero")] },
      { tone: "memory", sections: [section("concept"), section("history")] },
      { tone: "silence", sections: [section("process")] },
      { tone: "afternoon", sections: [section("arc")] },
      { tone: "afternoon", sections: [section("programme")] },
      { tone: "dusk", sections: [] },
    ];
    const interludes = [{ id: "memory", afterSectionId: "history" as const, textKey: "k" }];
    expect(getActEntryTone(acts, 0, interludes)).toBeUndefined();
    expect(getActEntryTone(acts, 1, interludes)).toBe("dark");
    expect(getActEntryTone(acts, 2, interludes)).toBeUndefined();
    expect(getActEntryTone(acts, 3, interludes)).toBe("silence");
    expect(getActEntryTone(acts, 4, interludes)).toBeUndefined();
    expect(getActEntryTone(acts, 5, interludes)).toBe("afternoon");
    expect(getActEntryTone([{ tone: "dark", sections: [] }, { tone: "memory", sections: [] }], 1, interludes)).toBeUndefined();
    expect(getActEntryTone(acts, 9, interludes)).toBeUndefined();
  });

  it("finds interludes by the section they follow", () => {
    const interludes = [{ id: "x", afterSectionId: "hero", textKey: "k" }, { id: "y", afterSectionId: "credits", textKey: "k" }] as const;
    expect(getInterludesAfter("hero", [...interludes]).map(({ id }) => id)).toEqual(["x"]);
    expect(getInterludesAfter("concept", [...interludes])).toEqual([]);
  });
});

describe("scroll progress", () => {
  it("maps a sticky scene to 0–1 across its extra height", () => {
    expect(getSceneProgress(100, 3000, 1000)).toBe(0);
    expect(getSceneProgress(0, 3000, 1000)).toBe(0);
    expect(getSceneProgress(-1000, 3000, 1000)).toBe(0.5);
    expect(getSceneProgress(-2500, 3000, 1000)).toBe(1);
  });

  it("completes a scene no taller than the viewport once reached", () => {
    expect(getSceneProgress(20, 800, 1000)).toBe(0);
    expect(getSceneProgress(0, 1000, 1000)).toBe(1);
  });

  it("reveals a sentence in flow between 90 % and 40 % of the window", () => {
    expect(getRevealProgress(1000, 1000)).toBe(0);
    expect(getRevealProgress(900, 1000)).toBe(0);
    expect(getRevealProgress(650, 1000)).toBe(0.5);
    expect(getRevealProgress(400, 1000)).toBe(1);
    expect(getRevealProgress(-500, 1000)).toBe(1);
    expect(getRevealProgress(0, 0)).toBe(1);
  });

  it("measures the whole journey and handles a page without scroll", () => {
    expect(getJourneyProgress(0, 5000, 1000)).toBe(0);
    expect(getJourneyProgress(2000, 5000, 1000)).toBe(0.5);
    expect(getJourneyProgress(9000, 5000, 1000)).toBe(1);
    expect(getJourneyProgress(0, 800, 1000)).toBe(1);
  });

  it("picks the nearest step of a stepped scene and clamps both ends", () => {
    expect(getActiveStep(0, 7)).toBe(0);
    expect(getActiveStep(0.08, 7)).toBe(0);
    expect(getActiveStep(0.09, 7)).toBe(1);
    expect(getActiveStep(0.5, 7)).toBe(3);
    expect(getActiveStep(1, 7)).toBe(6);
    expect(getActiveStep(-1, 7)).toBe(0);
    expect(getActiveStep(2, 7)).toBe(6);
    expect(getActiveStep(0.7, 1)).toBe(0);
    expect(getActiveStep(0.7, 0)).toBe(0);
  });

  it("animates only with normal motion on large enough viewports", () => {
    expect(canAnimateScenes(1440, 900, false)).toBe(true);
    expect(canAnimateScenes(1440, 900, true)).toBe(false);
    expect(canAnimateScenes(1023, 900, false)).toBe(false);
    expect(canAnimateScenes(1440, 699, false)).toBe(false);
  });
});
