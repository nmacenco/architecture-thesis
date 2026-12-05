import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection } from "../../content/landing-page";
import { CreditsSection } from "./credits-section";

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

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

describe("credits (epilogue E2, the playbill)", () => {
  it("lists the roles as a definition list in playbill order with the pending items visible", async () => {
    locale = "es";
    const html = renderToStaticMarkup(await CreditsSection({ section: getLandingSection("credits"), hasUnresolvedDecisions: true }));
    const copy = es.landing.credits;
    const { playbill } = copy;
    expect(html).toMatch(/<footer[^>]*id="credits"[^>]*aria-labelledby="credits-title"/);
    expect(html).toContain(`id="credits-title">${copy.title}</h2>`);
    expect(html).toContain(copy.degree);
    expect(html).toContain(es.landing.status.editorialReviewLabel);

    const roles = [...html.matchAll(/data-role="([a-z]+)"/g)].map(([, id]) => id);
    expect(roles).toEqual(["cast", "direction", "production", "scenography", "stage", "script"]);
    for (const [label, value] of [
      [playbill.castLabel, copy.authors],
      [playbill.directionLabel, copy.tutor],
      [playbill.productionLabel, copy.institution],
      [playbill.stageLabel, playbill.stage],
      [playbill.scriptLabel, copy.downloadLabel],
    ]) {
      expect(html).toMatch(new RegExp(`<dt[^>]*><span[^>]*>${escape(label)}</span>.*?</dt><dd[^>]*><span[^>]*>${escape(value)}</span>`));
    }
    expect(html).toContain(es.landing.references.items.map(({ name }) => name).join(" · "));
    expect(html).toContain(copy.contactLabel);
    expect(html).toContain(copy.rightsNotice);
  });

  it("repeats the site facts with one confirmation marker per pending fact", async () => {
    locale = "es";
    const html = renderToStaticMarkup(await CreditsSection({ section: getLandingSection("credits") }));
    const facts = es.landing.site.facts;
    for (const fact of facts) {
      expect(html).toContain(`>${fact.label}</dt>`);
      expect(html).toContain(`>${fact.value}</dd>`);
    }
    const pendingFacts = facts.filter(({ verification }) => verification === "pending").length;
    const pendingReferences = es.landing.references.items.some(({ verification }) => verification === "pending") ? 1 : 0;
    expect(html.split(`>${es.landing.credits.playbill.confirmLabel}</span>`)).toHaveLength(pendingFacts + pendingReferences + 1);
    expect(html).not.toContain(es.landing.status.editorialReviewLabel);
  });

  it("ends the sheet with the notices and then the end line", async () => {
    locale = "es";
    const html = renderToStaticMarkup(await CreditsSection({ section: getLandingSection("credits") }));
    const end = `>${es.landing.credits.playbill.end}</p>`;
    expect(html.indexOf(es.landing.credits.rightsNotice)).toBeLessThan(html.indexOf(end));
    expect(html.indexOf(es.landing.credits.contactLabel)).toBeLessThan(html.indexOf(end));
    expect(html.indexOf(end)).toBeLessThan(html.indexOf('href="#top"'));
  });

  it("omits the scenography row and the facts while English is reserved", async () => {
    locale = "en";
    const html = renderToStaticMarkup(await CreditsSection({ section: getLandingSection("credits") }));
    expect(html).not.toContain('data-role="scenography"');
    expect(html).not.toContain(`aria-label="${en.landing.media.projectDetailsLabel}"`);
    expect(html).toContain(en.landing.credits.authors);
    expect(html).toContain(en.landing.credits.rightsNotice);
  });

  it("renders nothing while the section is disabled", async () => {
    expect(await CreditsSection({ section: { ...getLandingSection("credits"), enabled: false } })).toBeNull();
  });
});
