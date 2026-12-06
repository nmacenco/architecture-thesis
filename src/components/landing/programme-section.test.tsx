import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection } from "../../content/landing-page";
import { ProgrammeSection } from "./programme-section";

let locale: "es" | "en" = "es";
vi.mock("next-intl/server", () => ({
  getTranslations: async () => {
    const lookup = (key: string) => {
      let value: unknown = { es, en }[locale];
      for (const part of key.split(".")) value = (value as Record<string, unknown>)[part];
      return value;
    };
    return Object.assign((key: string) => lookup(key), { raw: lookup });
  },
}));

const section = getLandingSection("programme");
const render = async (target = section) =>
  renderToStaticMarkup(await ProgrammeSection({ section: target, hasUnresolvedDecisions: true }));

describe("Act III · programme as container and content", () => {
  it("stages the comparison after the heading and before the premises and uses", async () => {
    locale = "es";
    const html = await render();
    const { programme } = es.landing;
    const order = [
      programme.title,
      programme.compare.instruction,
      programme.compare.title,
      'data-story-media="site-aerial"',
      'data-story-media="programme-axonometry-new"',
      programme.premises[0].name,
      programme.narrative.ensembleOverview.title,
      programme.facts[0].value,
    ].map((text) => html.indexOf(text));
    expect(order.every((position) => position >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it("offers a labelled native range and keeps the overlay to scripting", async () => {
    locale = "es";
    const html = await render();
    const { compare } = es.landing.programme;
    expect(html).toMatch(new RegExp(`<input aria-label="${compare.rangeLabel}"[^>]*type="range"`));
    expect(html).toMatch(/<input[^>]*class="[^"]*hidden[^"]*js:block/);
    expect(html).toContain('min="0"');
    expect(html).toContain('max="100"');
    // Without scripting both drawings stand side by side with their labels.
    expect(html).toContain(`js:sr-only">${compare.beforeLabel}<`);
    expect(html).toContain(`js:sr-only">${compare.afterLabel}<`);
    // Only the new axonometry is a candidate.
    expect(html).toContain('id="programme-compare-after-status"');
    expect(html).not.toContain('id="programme-compare-before-status"');
    expect(html).toContain(`alt="${es.landing.site.assets.aerial.alt}"`);
  });

  it("omits the comparison when either drawing is not referenced", async () => {
    locale = "es";
    const html = await render({ ...section, sceneMedia: { compareBefore: section.sceneMedia!.compareBefore } });
    expect(html).not.toContain('type="range"');
    expect(html).not.toContain(es.landing.programme.compare.title);
  });

  it("keeps the comparison while the English copy is reserved", async () => {
    locale = "en";
    const html = await render();
    expect(html).toContain('type="range"');
    expect(html).not.toContain("<ul");
  });

  it("zooms the three use beats into the intervened axonometry, each marked A definir", async () => {
    locale = "es";
    const html = await render();
    const { focusPendingLabel } = es.landing.programme;
    expect(html.split(`>${focusPendingLabel}</span>`).length - 1).toBe(3);
    for (const beat of ["learn-and-remember", "make-and-rehearse", "meet-and-perform"]) {
      expect(html).toMatch(new RegExp(`data-camera-layer="programme-axonometry-new"[^>]*data-stop="programme-${beat}"`));
    }
    expect(html).toMatch(/data-camera-layer="programme-masterplan"[^>]*data-stop="programme-ensemble-overview"/);
    expect(html).toMatch(/data-layer="programme-axonometry-new"(?! data-placeholder)/);
    expect(html).not.toContain(es.landing.media.toCompleteLabel);
  });
});
