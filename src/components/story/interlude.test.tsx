import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Interlude } from "./interlude";

describe("Interlude", () => {
  it("announces the whole sentence once and keeps the lit words decorative", () => {
    const html = renderToStaticMarkup(
      createElement(Interlude, { id: "memory", label: "Interlude", text: " We do not only restore a building. ", tones: { from: "memory", to: "silence" } }),
    );
    expect(html).toMatch(/<aside aria-label="Interlude"[^>]*data-from="memory" data-to="silence" data-stop="interlude-memory" data-stop-at="reveal" data-tone="dark" id="interlude-memory"/);
    expect(html).toContain('<span class="sr-only">We do not only restore a building.</span>');
    expect(html).toMatch(/<span aria-hidden="true" class="story-interlude-words" data-scene="reveal">/);
    expect(html.match(/data-scene-step="/g)).toHaveLength(7);
    expect(html).toContain('<span data-scene-step="6">building.</span>');
    expect(html).toContain('<span data-scene-step="0">We </span>');
  });

  it("renders nothing for an empty sentence and omits edges without tones", () => {
    expect(Interlude({ id: "x", label: "Interlude", text: "  " })).toBeNull();
    const html = renderToStaticMarkup(createElement(Interlude, { id: "x", label: "Interlude", text: "One." }));
    expect(html).not.toContain("data-from");
  });
});
