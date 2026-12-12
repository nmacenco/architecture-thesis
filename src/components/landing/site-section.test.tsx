import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection } from "../../content/landing-page";
import { SiteSection } from "./site-section";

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

const render = async (hasUnresolvedDecisions = true) =>
  renderToStaticMarkup(await SiteSection({ section: getLandingSection("site"), hasUnresolvedDecisions }));

describe("site section", () => {
  it("reads body, conditions, maps and closes on the facts", async () => {
    locale = "es";
    const html = await render();
    const { site } = es.landing;
    const order = [
      site.title,
      site.body,
      site.conditions[0],
      site.conditions[3],
      site.assets.regionalMap.alt,
      site.assets.locationPlan.alt,
      es.landing.status.editorialReviewLabel,
      site.facts[0].label,
      site.facts[4].value,
    ].map((text) => html.indexOf(text));
    expect(order.every((index) => index >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it("keeps the conditions in the body's column, right after the body", async () => {
    locale = "es";
    const html = await render();
    const { site } = es.landing;
    const between = html.slice(html.indexOf(site.body), html.indexOf(site.conditions[0]));
    expect(between).toMatch(/^[^<]*<\/p><ul /);
  });

  it("shows no photographs: the aerial and the corner photograph are staged elsewhere", async () => {
    locale = "es";
    const html = await render();
    const { site } = es.landing;
    expect(html).not.toContain(site.assets.aerial.alt);
    expect(html).not.toContain(site.assets.historical.alt);
    expect(html).not.toContain("AXONOMETRIA");
    expect(html).not.toContain("VISTA ACTUAL");
    expect(html.match(/<figure/g)).toHaveLength(2);
  });

  it("creates no empty lists for the reserved English collections", async () => {
    locale = "en";
    const html = await render(false);
    expect(html).not.toContain("<ul");
    expect(html).not.toContain("<dl");
    expect(html.match(/<figure/g)).toHaveLength(2);
  });
});
