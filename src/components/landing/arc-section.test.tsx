import type { ReactElement } from "react";
import { renderToReadableStream } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection } from "../../content/landing-page";
import { ArcSection } from "./arc-section";

let locale: "es" | "en" = "es";
vi.mock("next-intl/server", () => ({
  getTranslations: async () => {
    const lookup = (key: string) => {
      let value: unknown = { es, en }[locale];
      for (const part of key.split(".")) value = (value as Record<string, unknown>)[part];
      return value;
    };
    const t = (key: string, values: Record<string, string> = {}) =>
      String(lookup(key)).replace(/\{(\w+)\}/g, (_, name: string) => values[name] ?? `{${name}}`);
    return Object.assign(t, { raw: lookup });
  },
}));

const section = getLandingSection("arc");

// The structure diagram is a nested async Server Component, so render with a stream.
async function render(element: ReactElement | null): Promise<string> {
  if (!element) return "";
  const stream = await renderToReadableStream(element);
  await stream.allReady;
  return new Response(stream).text();
}

describe("Act III · arc", () => {
  it("goes through the arch before the three readings, in order", async () => {
    locale = "es";
    const html = await render(await ArcSection({ section }));
    const { arc } = es.landing;
    const order = [
      arc.eyebrow,
      arc.title,
      'data-story-media="proposal-theatre-exterior"',
      arc.caption,
      arc.stage,
      ...arc.principles.flatMap(({ name, description }) => [name, description]),
    ].map((text) => html.indexOf(text));
    expect(order.every((position) => position >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(html).toMatch(/<h2[^>]*id="arc-title"/);
    expect(html.match(/<h3/g)).toHaveLength(3);
    expect(html).toContain(">Lectura 01<");
    expect(html).toContain(">Lectura 03<");
    // The borrowed entrance keeps its owner's alternative.
    expect(html).toContain(`alt="${es.landing.proposal.assets.theatreExterior.alt}"`);
  });

  it("pairs each reading with its diagram and keeps the decorative copies silent", async () => {
    locale = "es";
    const html = await render(await ArcSection({ section }));
    const steps = html.split("data-scene-step=").slice(1);
    expect(steps).toHaveLength(3);
    expect(steps[0]).toContain(`alt="${es.landing.arc.assets.arc.alt}"`);
    expect(steps[1]).toContain('data-story-media="arc-protection"');
    expect(steps[2]).toContain('data-story-media="arc-memory"');
    // Both candidates are described by the one visible status line.
    expect(html.match(/aria-describedby="arc-candidate-status"/g)).toHaveLength(2);
    expect(html).toContain(`id="arc-candidate-status">${es.landing.media.pendingLabel}<`);
    const stack = html.slice(html.lastIndexOf('aria-hidden="true"><div class="sticky'));
    expect(stack.match(/class="arc-stack-figure/g)).toHaveLength(3);
    expect(stack.match(/alt=""/g)).toHaveLength(3);
  });

  it("keeps the three diagrams while the English readings are reserved", async () => {
    locale = "en";
    const html = await render(await ArcSection({ section }));
    expect(html.split("data-scene-step=")).toHaveLength(4);
    expect(html).not.toContain("<h3");
  });

  it("omits the entrance when its borrowed render is not listed", async () => {
    locale = "es";
    const html = await render(await ArcSection({ section: { ...section, sceneMedia: {} } }));
    expect(html).not.toContain("arch-through");
    expect(html).toContain(es.landing.arc.caption);
  });

  it("renders nothing for a disabled section", async () => {
    expect(await ArcSection({ section: { ...section, enabled: false } })).toBeNull();
  });
});
