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

  it("renders nothing without a title or an intro", () => {
    expect(ActCard({ actId: "memory", title: " ", intro: "x" })).toBeNull();
    expect(ActCard({ actId: "memory", title: "x", intro: "" })).toBeNull();
  });
});
