import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection } from "../../content/landing-page";
import { ExperienceSection } from "./experience-section";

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

const render = async () =>
  renderToStaticMarkup(await ExperienceSection({ section: getLandingSection("experience"), hasUnresolvedDecisions: true }));

describe("experience (Act IV) meeting of routes", () => {
  it("draws one decorative line per user group into the ordered route", async () => {
    locale = "es";
    const html = await render();
    const { userGroups, route } = es.landing.experience;
    expect(html.match(/<path /g)).toHaveLength(userGroups.length);
    expect(html).toMatch(/<svg aria-hidden="true"/);
    for (const group of userGroups) expect(html).toContain(`>${group}</li>`);
    const positions = route.map((stop) => html.indexOf(`>${stop}</span>`));
    expect(positions.every((index) => index >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(html.indexOf("<ul")).toBeLessThan(html.indexOf("<ol"));
  });

  it("keeps the beats, the review marker and the circulation reservation", async () => {
    locale = "es";
    const html = await render();
    const { narrative } = es.landing.experience;
    for (const beat of [narrative.sharedGround, narrative.manyWaysToInhabit, narrative.publicSpaceHandoff]) {
      expect(html).toContain(beat.title);
      expect(html).toContain(beat.body);
    }
    expect(html).toContain(es.landing.status.editorialReviewLabel);
    expect(html).toContain('data-asset="journey-circulation"');
    expect(html).toContain(es.landing.experience.assets.circulation.alt);
    expect(html).toContain(es.landing.media.pendingLabel);
    expect(html.indexOf(narrative.manyWaysToInhabit.body)).toBeLessThan(html.indexOf('data-asset="journey-circulation"'));
  });

  it("omits the route drawing while English reserves its lists", async () => {
    locale = "en";
    const html = await render();
    expect(en.landing.experience.userGroups).toEqual([]);
    expect(html).not.toContain("<svg");
    expect(html).not.toContain("<ol");
    expect(html).toContain(en.landing.experience.narrative.sharedGround.body);
  });
});
