import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ActCard } from "./act-card";

describe("ActCard", () => {
  it("labels the card with its title and keeps the numeral decorative", () => {
    const html = renderToStaticMarkup(createElement(ActCard, { actId: "memory", numeral: "I", title: "Memory", intro: "It begins." }));
    expect(html).toMatch(/<header[^>]*aria-labelledby="act-memory-title"/);
    expect(html).toMatch(/<p[^>]*aria-hidden="true">I<\/p>/);
    expect(html).toMatch(/<h2[^>]*id="act-memory-title"[^>]*>Memory<\/h2>/);
    expect(html.indexOf("Memory")).toBeLessThan(html.indexOf("It begins."));
  });

  it("marks the tone it fades in from only when one is given", () => {
    const faded = renderToStaticMarkup(createElement(ActCard, { actId: "performance", fromTone: "afternoon", title: "Show", intro: "Lights." }));
    expect(faded).toMatch(/<header[^>]*class="act-card [^"]*"[^>]*data-from="afternoon"/);
    const plain = renderToStaticMarkup(createElement(ActCard, { actId: "silence", title: "Silence", intro: "Listen." }));
    expect(plain).not.toContain("data-from");
  });

  it("renders nothing without a title or an intro", () => {
    expect(ActCard({ actId: "memory", title: " ", intro: "x" })).toBeNull();
    expect(ActCard({ actId: "memory", title: "x", intro: "" })).toBeNull();
  });
});
