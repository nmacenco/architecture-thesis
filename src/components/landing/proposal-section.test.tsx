import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import en from "../../../messages/en.json";
import { getLandingSection } from "../../content/landing-page";
import { ProposalSection } from "./proposal-section";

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

const render = async () => renderToStaticMarkup(await ProposalSection({
  section: getLandingSection("proposal"), hasUnresolvedDecisions: true,
}));

describe("proposal reading regression", () => {
  it("keeps three distinct silos steps with one meaningful canonical drawing", async () => {
    locale = "es";
    const html = await render();
    for (const key of ["silosSound", "silosImmersion", "silosMicrotheatres"] as const) {
      expect(html).toContain(es.landing.proposal.narrative[key].body);
    }
    expect(html.match(/data-asset="proposal-silos"/g)).toHaveLength(1);
    expect(html.indexOf('data-narrative-step="proposal:silos-sound"')).toBeLessThan(html.indexOf('data-narrative-step="proposal:silos-microtheatres"'));
    for (const id of ["proposal-italian-hall", "proposal-circular-hall", "proposal-experimental-hall"]) {
      expect(html.split(`data-asset="${id}"`)).toHaveLength(2);
    }
    expect(html).toContain("<details");
    expect(html).toContain(es.landing.media.enlargeDiagramLabel);
    expect(html).toContain('role="region"');
    expect(html).toContain('tabindex="0"');
    expect(html).toContain('alt=""');
  });

  it("provides bounded English working steps while legacy collections stay reserved", async () => {
    locale = "en";
    const html = await render();
    expect(en.landing.proposal.spaces).toEqual([]);
    expect(html).toContain(en.landing.proposal.narrative.silosSound.body);
    expect(html).toContain(en.landing.media.enlargeDiagramLabel);
    expect(html).not.toContain(es.landing.proposal.narrative.silosSound.body);
    expect(html).toContain('data-asset="proposal-silos"');
  });

  it("does not expose an enlargement for a missing diagram or duplicate technical alternatives", async () => {
    locale = "es";
    const section = getLandingSection("proposal");
    const html = renderToStaticMarkup(await ProposalSection({
      section: { ...section, assets: section.assets.filter(({ id }) => id !== "proposal-silos") },
    }));
    expect(html).not.toContain("<details");
    for (const name of ["plans", "sections", "elevations"] as const) {
      const alternative = es.landing.proposal.assets[name].alt;
      expect(html.split(alternative)).toHaveLength(2);
      expect(html).not.toContain(`aria-label="${alternative}"`);
    }
  });
});
