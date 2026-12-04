import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import { getLandingSection } from "../../content/landing-page";
import { DigitalModelSection } from "./digital-model-section";

vi.mock("next-intl/server", () => ({
  getTranslations: async () => {
    const lookup = (key: string) => {
      let value: unknown = es;
      for (const part of key.split(".")) value = (value as Record<string, unknown>)[part];
      return value;
    };
    return Object.assign((key: string) => lookup(key), { raw: lookup });
  },
}));

describe("digital model (3D slot)", () => {
  it("shows the pending poster, the budget and a disabled load control described by its status", async () => {
    const html = renderToStaticMarkup(await DigitalModelSection({ section: getLandingSection("digital-model") }));
    const copy = es.landing.digitalModel;
    expect(html).toMatch(/<section[^>]*data-tone="night"[^>]*id="digital-model"/);
    expect(html).toContain(`id="digital-model-title">${copy.title}</h2>`);
    expect(html).toContain(copy.budget);
    expect(html).toMatch(new RegExp(`<button aria-describedby="digital-model-status"[^>]*disabled=""[^>]*type="button"><span[^>]*>${copy.loadLabel}</span></button>`));
    expect(html).toContain(`id="digital-model-status">${copy.status}</p>`);
    expect(html).toContain(`aria-label="${copy.assets.poster.alt}"`);
    expect(html).toContain(es.landing.media.pendingLabel);
    expect(html).not.toContain("<img");
  });

  it("renders nothing while the section is disabled", async () => {
    expect(await DigitalModelSection({ section: { ...getLandingSection("digital-model"), enabled: false } })).toBeNull();
  });
});
