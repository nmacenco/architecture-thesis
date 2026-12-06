import type { ReactElement } from "react";
import { renderToReadableStream } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection } from "../../content/landing-page";
import { ProcessSection } from "./process-section";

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

const section = getLandingSection("process");

// The diagnosis sheet is a nested async Server Component, so render with a stream.
async function render(element: ReactElement | null): Promise<string> {
  if (!element) return "";
  const stream = await renderToReadableStream(element);
  await stream.allReady;
  return new Response(stream).text();
}

describe("Act II · process", () => {
  it("reads current state, heading, diagnosis and the three readings in order", async () => {
    locale = "es";
    const html = await render(await ProcessSection({ section }));
    const { process } = es.landing;
    const order = [
      process.currentState.title,
      process.title,
      process.steps[0],
      ...process.pathologies.map(({ name }) => name),
      process.sequenceLead,
      process.steps[1],
      process.steps[2],
      process.volumetryTitle,
    ].map((text) => html.indexOf(text));
    expect(order.every((position) => position >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(html).toMatch(/<h2[^>]*id="process-title"/);
    expect(html).toContain('data-story-media="process-current-state"');
    expect(html).toContain('id="process-current-state-status"');
    expect(html).toContain(`${process.currentState.caption}<span`);
  });

  it("selects valuation first and pairs each reading with its diagram", async () => {
    locale = "es";
    const html = await render(await ProcessSection({ section }));
    expect(html).toMatch(new RegExp(`aria-label="${es.landing.process.criteriaGroupLabel}"[^>]*role="group"`));
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(2);
    expect(html).toMatch(/aria-controls="process-criterion-valuation" aria-pressed="true"/);
    for (const [reading, asset] of [["valuation", "process-heritage-value"], ["conservation", "process-intervention"], ["volumetry", "site-aerial"]]) {
      const panel = html.slice(html.indexOf(`id="process-criterion-${reading}"`));
      expect(panel.indexOf(`data-story-media="${asset}"`), reading).toBeGreaterThan(-1);
      expect(panel.indexOf(`data-story-media="${asset}"`)).toBeLessThan(panel.indexOf("</li>"));
    }
    // The conservation panel carries the three criteria; the volumetry panel its "A confirmar" marker.
    const conservation = html.slice(html.indexOf('id="process-criterion-conservation"'));
    for (const { description } of es.landing.process.criteria) {
      expect(conservation.indexOf(description)).toBeLessThan(conservation.indexOf("</li>"));
    }
    const volumetry = html.slice(html.indexOf('id="process-criterion-volumetry"'));
    expect(volumetry.indexOf(es.landing.process.confirmLabel)).toBeLessThan(volumetry.indexOf("</li>"));
    // Unselected readings are hidden only where scripting works; every heading stays in the markup.
    expect(html.match(/<li class="min-w-0 js:hidden"/g)).toHaveLength(2);
    expect(html).toContain('data-stop="criteria"');
  });

  it("keeps the English structure while its copy is pending", async () => {
    locale = "en";
    const html = await render(await ProcessSection({ section }));
    expect(html.match(/<button/g)).toHaveLength(3);
    expect(html.match(/<li class="grid min-w-0/g)).toHaveLength(4);
  });

  it("renders nothing for a disabled section", async () => {
    expect(await ProcessSection({ section: { ...section, enabled: false } })).toBeNull();
  });

  it("reserves the diagnosis stage for a photograph of the eroded building", async () => {
    locale = "es";
    const html = await render(await ProcessSection({ section }));
    const stage = html.slice(html.indexOf(es.landing.process.steps[0]));
    expect(stage).toContain(es.landing.media.toCompleteLabel);
    expect(html).not.toContain("COCLUSION PATOLOGIAS");
  });
});
