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
  it("reads current state, heading, diagnosis and criteria in order", async () => {
    locale = "es";
    const html = await render(await ProcessSection({ section }));
    const { process } = es.landing;
    const order = [
      process.currentState.title,
      process.title,
      process.steps[0],
      ...process.pathologies.map(({ name }) => name),
      process.steps[2],
      ...process.criteria.map(({ description }) => description),
    ].map((text) => html.indexOf(text));
    expect(order.every((position) => position >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(html).toMatch(/<h2[^>]*id="process-title"/);
    expect(html).toContain('data-story-media="process-current-state"');
    expect(html).toContain('id="process-current-state-status"');
    // The covered area repeats an unverified site fact.
    expect(html).toContain(`${process.currentState.caption}<span`);
    expect(html).toContain(`>${process.confirmLabel}<`);
  });

  it("pairs each criterion with its diagram and selects the first one", async () => {
    locale = "es";
    const html = await render(await ProcessSection({ section }));
    expect(html).toMatch(new RegExp(`aria-label="${es.landing.process.criteriaGroupLabel}"[^>]*role="group"`));
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(2);
    expect(html).toMatch(/aria-controls="process-criterion-conserve" aria-pressed="true"/);
    for (const [criterion, asset] of [["conserve", "process-intervention"], ["intervene", "process-heritage-value"], ["demolish", "site-aerial"]]) {
      const panel = html.slice(html.indexOf(`id="process-criterion-${criterion}"`));
      expect(panel.indexOf(`data-story-media="${asset}"`), criterion).toBeGreaterThan(-1);
      expect(panel.indexOf(`data-story-media="${asset}"`)).toBeLessThan(panel.indexOf("</li>"));
    }
    // Unselected criteria are hidden only where scripting works; every heading stays in the markup.
    expect(html.match(/<li class="min-w-0 js:hidden"/g)).toHaveLength(2);
    expect(html.match(/<h4/g)).toHaveLength(3);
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
});
