import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection } from "../../content/landing-page";
import { HeroSection } from "./hero-section";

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

const render = async (props: Partial<Parameters<typeof HeroSection>[0]> = {}) =>
  renderToStaticMarkup(await HeroSection({ section: getLandingSection("hero"), nextAnchor: "concept", ...props }));

describe("curtain (hero)", () => {
  it("keeps the complete hero reading in source order inside one scroll scene", async () => {
    locale = "es";
    const html = await render({ hasUnresolvedDecisions: true });
    const { hero, story } = es.landing;
    const order = [
      hero.curtain.presents, hero.title, hero.curtain.playTitle, story.acts.memory.label, story.acts.performance.label,
      hero.eyebrow, hero.subtitle, hero.body, hero.authors, hero.institution, es.landing.status.editorialReviewLabel,
      hero.scrollLabel,
    ];
    const positions = order.map((text) => html.indexOf(text));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(html).toMatch(/<section[^>]*id="top"[^>]*data-scene/);
    expect(html).toMatch(/<h1[^>]*id="hero-title"/);
    expect(html).toContain('href="#concept"');
    // The epilogue and the curtain itself are not announced as acts of the play.
    expect(html).not.toContain(story.acts.epilogue.label);
    expect(html).not.toContain(`<li>${story.acts.curtain.label}</li>`);
  });

  it("loads the borrowed 1885 backdrop eagerly and keeps the drapes and cue decorative", async () => {
    locale = "es";
    const html = await render();
    expect(html).toContain('data-story-media="site-historical"');
    expect(html).toContain('loading="eager"');
    expect(html).toContain('fetchPriority="high"');
    expect(html).toContain(`alt="${es.landing.site.assets.historical.alt}"`);
    expect(html).not.toContain("<figcaption");
    expect(html.match(/class="curtain-drape[^"]*"[^>]*aria-hidden="true"/g)).toHaveLength(2);
    expect(html).toMatch(/<p class="[^"]*curtain-cue[^"]*" aria-hidden="true">/);
    expect(html).not.toContain("hero-primary");
  });

  it("renders reserved English copy and omits the review marker and link when absent", async () => {
    locale = "en";
    const html = await render({ nextAnchor: undefined });
    expect(html).toContain(en.landing.hero.title);
    expect(html).toContain(en.landing.hero.curtain.playTitle);
    expect(html).not.toContain(en.landing.status.editorialReviewLabel);
    expect(html).not.toContain('href="#');
  });

  it("renders nothing while disabled", async () => {
    expect(await HeroSection({ section: { ...getLandingSection("hero"), enabled: false } })).toBeNull();
  });

  it("reveals the title and the play line only as the curtain opens", async () => {
    locale = "es";
    const html = await render();
    expect(html).toMatch(/<h1 class="curtain-late [^"]*" id="hero-title"/);
    expect(html).toMatch(new RegExp(`<p class="curtain-late [^"]*">${es.landing.hero.curtain.playTitle}</p>`));
    expect(html).toMatch(new RegExp(`<p class="curtain-early [^"]*">${es.landing.hero.curtain.presents}</p>`));
  });
});
