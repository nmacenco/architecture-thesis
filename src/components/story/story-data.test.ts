import { describe, expect, it } from "vitest";
import type { LandingAct, LandingSection } from "@/content/landing-page";
import {
  canAnimateScenes,
  getActAnchor,
  getActCoverageIssues,
  getInterludesAfter,
  getJourneyProgress,
  getSceneProgress,
  resolveStoryActs,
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

  it("measures the whole journey and handles a page without scroll", () => {
    expect(getJourneyProgress(0, 5000, 1000)).toBe(0);
    expect(getJourneyProgress(2000, 5000, 1000)).toBe(0.5);
    expect(getJourneyProgress(9000, 5000, 1000)).toBe(1);
    expect(getJourneyProgress(0, 800, 1000)).toBe(1);
  });

  it("animates only with normal motion on large enough viewports", () => {
    expect(canAnimateScenes(1440, 900, false)).toBe(true);
    expect(canAnimateScenes(1440, 900, true)).toBe(false);
    expect(canAnimateScenes(1023, 900, false)).toBe(false);
    expect(canAnimateScenes(1440, 699, false)).toBe(false);
  });
});
