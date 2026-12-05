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

describe("reflection (epilogue E1)", () => {
  it("sets the quote over the borrowed general render, after the heading and before the body", async () => {
    locale = "es";
    const html = renderToStaticMarkup(await ReflectionSection({ section: getLandingSection("reflection") }));
    const { title, body, quote } = es.landing.reflection;
    expect(html).toContain(`id="reflection-title">${title}</h2>`);
    expect(html).toContain('data-story-media="hero-primary"');
    expect(html).toContain(`alt="${es.landing.hero.assets.primary.alt}"`);
    expect(html).toContain("/images/hero/optimized/hero-primary-");
    expect(html.split(quote)).toHaveLength(2);
    expect(html).toMatch(/<blockquote[^>]*md:absolute[^>]*data-over-render=""/);
    expect(html.indexOf(title)).toBeLessThan(html.indexOf("hero-primary"));
    expect(html.indexOf("hero-primary")).toBeLessThan(html.indexOf(quote));
    expect(html.indexOf(quote)).toBeLessThan(html.indexOf(body));
    // The section's own record is staged by the Act IV night scene, not repeated here.
    expect(html).not.toContain("reflection-final");
    expect(html).not.toContain("data-scene");
  });

  it("keeps the quote in the reading flow when the borrowed render is not available", async () => {
    locale = "es";
    const section = getLandingSection("reflection");
    const html = renderToStaticMarkup(await ReflectionSection({ section: { ...section, sceneMedia: {} } }));
    expect(html).not.toContain("<img");
    expect(html).not.toContain("md:absolute");
    expect(html).toContain(es.landing.reflection.quote);
    expect(html).toContain(es.landing.reflection.body);
  });

  it("renders reserved English copy with the same image identity", async () => {
    locale = "en";
    const html = renderToStaticMarkup(await ReflectionSection({ section: getLandingSection("reflection") }));
    expect(html).toContain(`<blockquote`);
    expect(html).toContain(en.landing.reflection.quote);
    expect(html).toContain('data-story-media="hero-primary"');
    expect(html).not.toContain(es.landing.reflection.quote);
  });

  it("renders nothing while the section is disabled", async () => {
    expect(await ReflectionSection({ section: { ...getLandingSection("reflection"), enabled: false } })).toBeNull();
  });
});
