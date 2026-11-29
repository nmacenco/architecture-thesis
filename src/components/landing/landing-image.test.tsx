import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LandingImage } from "./landing-image";

const props = {
  src: "/images/programme/optimized/programme-masterplan.svg",
  alt: "Programme drawing description",
  sizes: "100vw",
  unavailableLabel: "Image unavailable",
};

const render = (extra = {}) => renderToStaticMarkup(
  createElement("figure", {}, createElement(LandingImage, { ...props, ...extra })),
);

describe("landing image progressive reading", () => {
  it("keeps a full visible alternative outside the image frame before JavaScript", () => {
    const html = render();
    expect(html).toContain(`alt="${props.alt}"`);
    expect(html).toMatch(new RegExp(`</div><figcaption[^>]*>[\\s\\S]*${props.alt}`));
    // Identical visual captions must not add a second accessible description.
    expect(html).toMatch(/<figcaption[^>]*aria-hidden="true"/);
    expect(html).not.toContain("display:none");
  });

  it("keeps a distinct explanation, credits, and candidate status accessible", () => {
    const html = render({
      caption: "Existing explanation of the silos",
      credit: "Project attribution",
      candidateStatus: { id: "scene-status", label: "Selection pending" },
    });
    expect(html).toContain('aria-describedby="scene-status"');
    expect(html).toContain('id="scene-status"');
    expect(html).toContain("Selection pending");
    expect(html).toContain("Existing explanation of the silos");
    expect(html).toContain("Project attribution");
    expect(html).not.toMatch(/<figcaption[^>]*aria-hidden="true"/);
  });
});
