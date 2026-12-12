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

const render = async (section = getLandingSection("proposal")) =>
  renderToStaticMarkup(await ProposalSection({ section, hasUnresolvedDecisions: true }));

describe("proposal (Act IV) reading", () => {
  it("keeps the scenes in story order: thesis, public space, silos, lights, hall, billing, detail", async () => {
    locale = "es";
    const html = await render();
    const order = [
      'id="proposal-title"',
      es.landing.proposal.body,
      'data-asset="proposal-public-space"',
      'data-asset="proposal-silos"',
      'data-story-media="proposal-theatre-night"',
      'data-story-media="proposal-hall"',
      es.landing.proposal.billing.title,
      'data-asset="material-envelope"',
    ].map((marker) => html.indexOf(marker));
    expect(order.every((index) => index >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(html).toContain('data-tone="night"');
  });

  it("keeps three distinct silos steps with one canonical drawing and its viewer", async () => {
    locale = "es";
    const html = await render();
    for (const key of ["silosSound", "silosImmersion", "silosMicrotheatres"] as const) {
      expect(html).toContain(es.landing.proposal.narrative[key].body);
    }
    expect(html.match(/data-asset="proposal-silos"/g)).toHaveLength(1);
    expect(html.indexOf('data-narrative-step="proposal:silosSound"')).toBeLessThan(html.indexOf('data-narrative-step="proposal:silosMicrotheatres"'));
    expect(html).not.toContain("<details");
    // A link to the drawing that the viewer turns into a dialog.
    expect(html).toContain(`aria-label="${es.landing.media.viewer.open}: ${es.landing.proposal.assets.silos.alt}"`);
    expect(html).toMatch(/<dialog aria-label="[^"]+"/);
  });

  it("lights the night scene with both lines in source order and marks the candidate render", async () => {
    locale = "es";
    const html = await render();
    expect(html).toMatch(/<div class="relative scene:h-\[220vh\]" data-scene="true" data-stop="lights" data-stop-at="end">/);
    expect(html.indexOf(es.landing.proposal.lights.before)).toBeLessThan(html.indexOf(es.landing.proposal.lights.after));
    expect(html).toContain(">Nave Teatro</h3>");
    expect(html).not.toContain("20:30");
    expect(html).toContain('id="proposal-theatre-night-status"');
    expect(html).toContain('aria-describedby="proposal-theatre-night-status"');
  });

  it("bills the three rooms with their names, renders and readings, the spotlight decorative", async () => {
    locale = "es";
    const html = await render();
    const rooms = ["italian", "circular", "experimental"];
    expect(rooms.map((id) => html.indexOf(`data-room="${id}"`))).toEqual(
      [...rooms.map((id) => html.indexOf(`data-room="${id}"`))].sort((a, b) => a - b),
    );
    for (const [index, key] of (["italianRoom", "circularRoom", "experimentalRoom"] as const).entries()) {
      expect(html).toContain(`>${es.landing.proposal.spaces[index].name}</h4>`);
      expect(html).toContain(es.landing.proposal.narrative[key].body);
    }
    expect(html.match(/class="room-spotlight-beam"/g)).toHaveLength(3);
    expect(html.match(/<span aria-hidden="true" class="room-spotlight-beam">/g)).toHaveLength(3);
    for (const name of ["italianHall", "circularHall", "experimentalHall"] as const) {
      expect(html).toContain(`alt="${es.landing.proposal.assets[name].alt}"`);
    }
    expect(html).toContain(es.landing.proposal.billing.spotlightHint);
  });

  it("does not repeat the daytime entrance the arch already shows", async () => {
    locale = "es";
    const html = await render();
    expect(html).not.toContain("proposal-theatre-exterior");
  });

  it("states the thesis once and leaves the route to the experience section", async () => {
    locale = "es";
    const html = await render();
    // The header thesis is not repeated by a scene (author review, 2026-12-12).
    expect(html.split("separa deliberadamente los nuevos volúmenes").length - 1).toBe(1);
    expect(html.split("más allá de los espectáculos").length - 1).toBe(1);
    expect(html).not.toContain("La lámina");
    expect(html).not.toContain("El render presenta");
    expect(html).not.toContain("Son tres configuraciones");
    // The seven-step route is drawn by `experience`, just before; it is not repeated here.
    expect(html).not.toContain("Sala Italiana</li>");
  });

  it("shows no reservation for the technical drawings that do not exist yet", async () => {
    locale = "es";
    const html = await render();
    // Only the escantillón is shown, so the closing reads as a construction detail.
    expect(html).toContain(es.landing.proposal.detailLabel);
    expect(html).not.toContain(es.landing.proposal.drawingsLabel);
    for (const name of ["plans", "sections", "elevations"] as const) {
      expect(html).not.toContain(es.landing.proposal.assets[name].alt);
      expect(html).not.toContain(`data-asset="proposal-${name}"`);
    }
  });

  it("keeps the room slots with English reserved and no enlargement for a missing drawing", async () => {
    locale = "en";
    const section = getLandingSection("proposal");
    const html = await render({ ...section, assets: section.assets.filter(({ id }) => id !== "proposal-silos") });
    expect(en.landing.proposal.spaces).toEqual([]);
    expect(html).not.toContain("<details");
    expect(html).not.toContain("<h4");
    expect(html.match(/data-room="/g)).toHaveLength(3);
    expect(html).toContain(en.landing.proposal.narrative.italianRoom.body);
    expect(html).not.toContain(es.landing.proposal.narrative.italianRoom.body);
  });

  it("gives each room its acoustic line and stages the escantillón as a secondary sheet", async () => {
    locale = "es";
    const html = await render();
    const { acoustics, acousticsLabel } = es.landing.proposal.billing;
    for (const room of ["italian", "circular", "experimental"] as const) {
      const card = html.slice(html.indexOf(`data-room="${room}"`));
      const end = card.indexOf("</li>");
      expect(card.indexOf(acoustics[room])).toBeGreaterThan(0);
      expect(card.indexOf(acoustics[room])).toBeLessThan(end);
    }
    expect(html.split(acousticsLabel).length - 1).toBe(3);
    const sheet = html.indexOf('data-asset="material-envelope"');
    expect(sheet).toBeGreaterThan(html.indexOf(es.landing.proposal.detailLabel));
    expect(html).toContain(`aria-label="${es.landing.media.viewer.open}: ${es.landing.materiality.assets.envelope.alt}"`);
  });

  it("returns to the technical documentation label once a drawing exists", async () => {
    locale = "es";
    const section = getLandingSection("proposal");
    const html = await render({
      ...section,
      assets: section.assets.map((asset) =>
        asset.id === "proposal-plans" ? { ...asset, src: "/images/proposal/plans.svg", status: "approved" as const } : asset,
      ),
    });
    expect(html).toContain(es.landing.proposal.drawingsLabel);
    expect(html).not.toContain(es.landing.proposal.detailLabel);
    expect(html).toContain('data-asset="proposal-plans"');
  });
});
