import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection } from "../../content/landing-page";
import { ReferencesSection } from "./references-section";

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

const section = getLandingSection("references");
const render = async (hasUnresolvedDecisions = true) =>
  renderToStaticMarkup(await ReferencesSection({ section, hasUnresolvedDecisions }));

describe("Act III · references as rehearsals", () => {
  it("reads the rehearsals framing, heading, body, status and the three lessons in order", async () => {
    locale = "es";
    const html = await render();
    const { references } = es.landing;
    const order = [
      references.rehearsalsEyebrow,
      references.eyebrow,
      references.title,
      references.body,
      es.landing.status.editorialReviewLabel,
      // Names also appear inside the image alternatives; match the visible heading text.
      ...references.items.flatMap(({ place, name, lesson }) => [place, `>${name}<`, lesson]),
    ].map((text) => html.indexOf(text));
    expect(order.every((position) => position >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(html.match(/<h3/g)).toHaveLength(3);
    expect(html.match(/<article/g)).toHaveLength(3);
  });

  it("sizes each still by its photograph's ratio", async () => {
    locale = "es";
    const html = await render();
    for (const [ratio, grow] of [
      ["aspect-[1582/690]", "md:flex-[2.29_1_0%]"],
      ["aspect-[3/2]", "md:flex-[1.5_1_0%]"],
      ["aspect-[1351/1000]", "md:flex-[1.35_1_0%]"],
    ]) {
      expect(html).toContain(ratio);
      expect(html).toContain(grow);
    }
  });

  it("keeps the three stills labelled by their alternatives while English is reserved", async () => {
    locale = "en";
    const html = await render(false);
    expect(html.match(/<article[^>]*aria-label=/g)).toHaveLength(3);
    expect(html).not.toContain("<h3");
    expect(html).not.toContain(en.landing.status.editorialReviewLabel);
  });
});
