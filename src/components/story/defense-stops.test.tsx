import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToReadableStream } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import es from "../../../messages/es.json";
import { landingSectionRegistry } from "../landing/section-registry";
import {
  getLandingActs,
  getLandingInterludes,
  landingPageManifest,
  type LandingSection,
} from "../../content/landing-page";
import { ActCard } from "./act-card";
import { Interlude } from "./interlude";
import { getInterludesAfter, resolveStoryActs } from "./story-data";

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

const lookup = (key: string) => {
  let value: unknown = es;
  for (const part of key.split(".")) value = (value as Record<string, unknown>)[part];
  return String(value);
};

/** The story in page order (act cards, sections, interludes), as the route composes it. */
async function renderStory(): Promise<string> {
  const sections = landingPageManifest.sections as unknown as LandingSection[];
  const parts: ReactNode[] = [];
  for (const act of resolveStoryActs(getLandingActs(), sections)) {
    if (act.card) {
      parts.push(createElement(ActCard, {
        key: `card-${act.id}`,
        actId: act.id,
        title: lookup(act.card.titleKey),
        intro: lookup(act.card.introKey),
      }));
    }
    for (const section of act.sections) {
      const Module = landingSectionRegistry[section.id] as unknown as (props: { section: LandingSection }) => Promise<ReactNode>;
      parts.push(await Module({ section }));
      for (const interlude of getInterludesAfter(section.id, getLandingInterludes())) {
        parts.push(createElement(Interlude as ComponentType<Parameters<typeof Interlude>[0]>, {
          key: interlude.id,
          id: interlude.id,
          label: "Entreacto",
          text: lookup(interlude.textKey),
        }));
      }
    }
  }
  // Some sections nest async Server Components, so render with a stream.
  const stream = await renderToReadableStream(createElement("main", null, ...parts));
  await stream.allReady;
  return new Response(stream).text();
}

describe("defense-mode stops", () => {
  it("marks the storyboard stops in story order", async () => {
    const html = await renderStory();
    const stops = [...html.matchAll(/data-stop="([^"]+)"/g)].map(([, id]) => id);
    expect(stops).toEqual([
      "curtain",
      "card-memory", "concept", "site",
      "era-1", "era-2", "era-3", "era-4", "era-5", "era-6", "era-7", "corner",
      "interlude-memory",
      "card-silence", "ruin", "process", "criteria",
      "interlude-silence",
      "arch", "reading-structure", "reading-protection", "reading-memory", "references", "programme",
      "programme-ensemble-overview", "programme-learn-and-remember", "programme-make-and-rehearse", "programme-meet-and-perform",
      "materiality", "material-system-1", "material-system-2", "material-system-3", "material-system-4",
      "card-performance", "experience", "proposal", "lights", "hall", "room-italian", "room-circular", "room-experimental",
      "physical-model",
      "reflection", "credits",
    ]);
    expect(new Set(stops).size).toBe(stops.length);
  });

  it("declares how scroll-linked stops are reached", async () => {
    const html = await renderStory();
    const kinds = Object.fromEntries(
      [...html.matchAll(/data-stop="([^"]+)"(?:[^>]*?data-stop-at="([a-z]+)")?/g)].map(([, id, at]) => [id, at ?? "flow"]),
    );
    expect(kinds).toMatchObject({
      curtain: "end", corner: "end", ruin: "end", arch: "end", lights: "end",
      "era-1": "step", "era-7": "step", "reading-memory": "step",
      "interlude-memory": "reveal", "interlude-silence": "reveal",
      concept: "flow", "room-italian": "flow", credits: "flow",
    });
    expect(html).toMatch(/data-stop="era-7" data-stop-at="step" data-stop-step="6"/);
    expect(html).toMatch(/data-stop="reading-protection" data-stop-at="step" data-stop-step="1"/);
    // The three rooms share one view: they dim around the current one.
    expect(html).toMatch(/<ol[^>]*data-stop-group="true"[^>]*>\s*<li[^>]*data-stop="room-italian"/);
  });
});
