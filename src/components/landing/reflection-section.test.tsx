import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection } from "../../content/landing-page";
import { ReflectionSection } from "./reflection-section";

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

describe("reflection progressive reading", () => {
  it("keeps the complete conclusion and image caption in source order without a reveal", async () => {
    locale = "es";
    const html = renderToStaticMarkup(await ReflectionSection({ section: getLandingSection("reflection") }));
    const { body, quote, assets } = es.landing.reflection;
    expect(html.split(quote)).toHaveLength(2);
    expect(html.indexOf(body)).toBeLessThan(html.indexOf(quote));
    expect(html.indexOf(quote)).toBeLessThan(html.indexOf('data-asset="reflection-final"'));
    expect(html).toContain(`alt="${assets.final.alt}"`);
    expect(html).toMatch(new RegExp(`</div><figcaption[^>]*aria-hidden="true"[^>]*><span>${assets.final.alt}</span>`));
    expect(html).not.toContain("data-scroll-scene");
  });

  it("retains a visible unavailable description when the required source is missing", async () => {
    locale = "es";
    const section = getLandingSection("reflection");
    const html = renderToStaticMarkup(await ReflectionSection({ section: {
      ...section, assets: section.assets.map(asset => ({ ...asset, src: null, status: "unavailable" })),
    } }));
    expect(html).not.toContain("<img");
    expect(html).toContain(es.landing.media.unavailableLabel);
    expect(html.split(es.landing.reflection.assets.final.alt)).toHaveLength(2);
    expect(html).toContain(es.landing.reflection.quote);
  });

  it("preserves reserved English copy and image identity", async () => {
    locale = "en";
    const html = renderToStaticMarkup(await ReflectionSection({ section: getLandingSection("reflection") }));
    expect(html).toContain(`<blockquote`);
    expect(html).toContain(en.landing.reflection.quote);
    expect(html).toContain("/images/reflection/optimized/reflection-final.svg");
    expect(html).not.toContain(es.landing.reflection.quote);
  });
});
