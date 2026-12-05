import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection, type LandingSection } from "../../content/landing-page";
import { MaterialitySection } from "./materiality-section";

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

const render = async (section: LandingSection = getLandingSection("materiality")) =>
  renderToStaticMarkup(await MaterialitySection({ section }));

describe("materiality progressive reading", () => {
  it("keeps distinct pending descriptions visible outside decorative frames", async () => {
    locale = "es";
    const html = await render();
    for (const key of ["sustainability", "acoustics"] as const) {
      const description = es.landing.materiality.assets[key].alt;
      expect(html.split(description)).toHaveLength(2);
      expect(html).toMatch(new RegExp(`<figcaption[^>]*><span[^>]*>${es.landing.media.pendingLabel}</span>${description}`));
      expect(html).not.toContain(`aria-label="${description}"`);
    }
    for (const { description } of [...es.landing.materiality.systems, ...es.landing.materiality.acoustics]) {
      expect(html.split(description)).toHaveLength(2);
    }
    // The systems lead to the structure sheet; the envelope section sits beside the acoustics.
    expect(html.indexOf(es.landing.materiality.systems[3].description))
      .toBeLessThan(html.indexOf('data-asset="material-structure"'));
    expect(html.indexOf('data-asset="material-envelope"'))
      .toBeLessThan(html.indexOf(es.landing.materiality.acoustics[0].description));
  });

  it("steps the systems past the pinned structure sheet as defense stops", async () => {
    locale = "es";
    const html = await render();
    expect(html).toMatch(/class="materiality-systems [^"]*" data-scene="true" data-scene-steps="center"/);
    const stops = [...html.matchAll(/data-stop="(material-system-\d)"/g)].map(([, id]) => id);
    expect(stops).toEqual(["material-system-1", "material-system-2", "material-system-3", "material-system-4"]);
  });

  it("opens each sheet in a viewer, a plain link to the drawing before JavaScript", async () => {
    locale = "es";
    const html = await render();
    expect(html).not.toContain("<details");
    expect(html.match(/<dialog /g)).toHaveLength(2);
    for (const key of ["structure", "envelope"] as const) {
      const description = es.landing.materiality.assets[key].alt;
      expect(html).toContain(`alt="${description}"`);
      expect(html).toContain(`aria-label="${es.landing.media.viewer.open}: ${description}"`);
      expect(html).toMatch(new RegExp(`</div><figcaption[^>]*aria-hidden="true"[^>]*><span>${description}</span>`));
    }
    expect(html).toContain('href="/images/materiality/optimized/material-structure.svg"');
  });

  it("retains required fallback evidence and omits an absent optional slot", async () => {
    locale = "es";
    const section = getLandingSection("materiality");
    const html = await render({
      ...section,
      assets: section.assets.filter(({ id }) => id !== "material-structure" && id !== "material-acoustics"),
    });
    expect(html).toContain('data-asset="material-structure"');
    expect(html).not.toContain('data-asset="material-acoustics"');
    expect(html).toContain(es.landing.media.unavailableLabel);
    expect(html).toContain(es.landing.media.missingDescription);
    expect(html.match(/<dialog /g)).toHaveLength(1);
  });

  it("keeps reserved English collections empty without losing figures or controls", async () => {
    locale = "en";
    const html = await render();
    expect(html).not.toContain("<dl");
    expect(html).not.toContain(es.landing.materiality.systems[0].description);
    expect(html.match(/<figure/g)).toHaveLength(4);
    expect(html.match(/<dialog /g)).toHaveLength(2);
    expect(html).not.toContain("data-scene");
    expect(html).toContain(en.landing.media.pendingLabel);
  });
});
