import type { ReactElement } from "react";
import { renderToReadableStream } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection } from "../../content/landing-page";
import { HistorySection } from "./history-section";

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

const section = getLandingSection("history");

// The research sheet is a nested async Server Component, so render with a stream.
async function renderToStaticMarkup(element: ReactElement | null): Promise<string> {
  if (!element) return "";
  const stream = await renderToReadableStream(element);
  await stream.allReady;
  return new Response(stream).text();
}

describe("history timeline and same-corner scene", () => {
  it("lists every era in order with its crop, caption and confirmation marker", async () => {
    locale = "es";
    const html = await renderToStaticMarkup(await HistorySection({ section }));
    const { history } = es.landing;
    const positions = history.eras.map(({ caption }) => html.indexOf(caption));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    for (let index = 1; index <= 7; index += 1) expect(html).toContain(`data-story-media="history-era-${index}"`);
    expect(html.split(`>${history.confirmLabel}<`)).toHaveLength(4);
    expect(html).toContain(history.captionsStatus);
    expect(html.match(/aria-describedby="history-media-status"/g)).toHaveLength(7);
    expect(html).toContain('id="history-media-status"');
  });

  it("keeps the large year decorative and marks one step per era", async () => {
    locale = "es";
    const html = await renderToStaticMarkup(await HistorySection({ section }));
    expect(html).toMatch(/<div class="[^"]*scene:grid[^"]*" aria-hidden="true">/);
    expect(html.match(/data-scene-step="/g)).toHaveLength(7);
    // Two scroll scenes: the timeline and the same corner.
    expect(html.match(/data-scene="true"/g)).toHaveLength(2);
  });

  it("keeps the approved research sheet behind a native disclosure", async () => {
    locale = "es";
    const html = await renderToStaticMarkup(await HistorySection({ section }));
    expect(html).toMatch(/<details[^>]*><summary[^>]*>Investigación histórica/);
    expect(html).toContain(`alt="${es.landing.history.assets.timeline.alt}"`);
    expect(html).toContain("HISTORIA");
  });

  it("stages the same corner as a labelled before/after pair with the candidate status", async () => {
    locale = "es";
    const html = await renderToStaticMarkup(await HistorySection({ section }));
    const { corner } = es.landing.history;
    expect(html).toMatch(new RegExp(`<h3[^>]*>${corner.line}</h3>`));
    expect(html.indexOf(corner.beforeLabel)).toBeLessThan(html.indexOf('data-story-media="site-historical"'));
    expect(html.indexOf(corner.afterLabel)).toBeLessThan(html.indexOf('data-story-media="proposal-corner"'));
    expect(html).toContain('id="history-corner-status"');
    expect(html).toContain('aria-describedby="history-corner-status"');
  });

  it("omits the timeline for an empty collection and the corner without its references", async () => {
    locale = "en";
    const html = await renderToStaticMarkup(await HistorySection({
      section: { ...section, textKeys: { ...section.textKeys, eras: "landing.concept.keywords" }, sceneMedia: {} },
    }));
    expect(html).not.toContain("<ol");
    expect(html).not.toContain("data-scene-step");
    expect(html).not.toContain("<h3");
    expect(html).toContain(en.landing.history.title);
  });
});
