import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getStoryPictureSources, type StoryMedia } from "./story-media";
import { StoryImage } from "./story-image";

const base = { alt: "Corner photograph", unavailableLabel: "Image unavailable", sizes: "100vw" };
const render = (props: Partial<Parameters<typeof StoryImage>[0]> & Pick<Parameters<typeof StoryImage>[0], "sectionId" | "assetId">) =>
  renderToStaticMarkup(createElement(StoryImage, { ...base, ...props }));

describe("StoryImage", () => {
  it("renders AVIF and WebP sources with intrinsic size, lazy loading and a blur placeholder", () => {
    const html = render({ sectionId: "site", assetId: "site-historical" });
    expect(html).toContain('<picture><source type="image/avif"');
    expect(html).toContain("/images/site/optimized/site-historical-800.avif 800w");
    expect(html).toContain("/images/site/optimized/site-historical-1600.webp 1600w");
    expect(html).toMatch(/<img[^>]*src="\/images\/site\/optimized\/site-historical-1600\.webp"/);
    expect(html).toContain('width="1600"');
    expect(html).toContain('height="900"');
    expect(html).toContain('viewBox="0 0 1600 900"');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('src="data:image/webp;base64,');
    expect(html).toContain('alt="Corner photograph"');
    // The caption repeats the alternative, so it is hidden from assistive reading.
    expect(html).toMatch(/<\/div><figcaption[^>]*aria-hidden="true"/);
  });

  it("loads the curtain eagerly with high priority and covers its frame", () => {
    const html = render({ sectionId: "site", assetId: "site-historical", priority: true, fit: "cover" });
    expect(html).toContain('loading="eager"');
    expect(html).toContain('fetchPriority="high"');
    expect(html).toContain("object-cover");
    expect(html).not.toContain("viewBox");
  });

  it("encodes spaces in drawing sources and serves the prepared SVG without sources", () => {
    const html = render({ sectionId: "arc", assetId: "arc-memory" });
    expect(html).toContain('src="/images/arc/optimized/arc-memory.svg"');
    expect(html).not.toContain("<source");
    expect(html).not.toContain("data:image/webp");
  });

  it("keeps candidate status, distinct captions and credits accessible", () => {
    const html = render({
      sectionId: "history",
      assetId: "history-era-3",
      caption: "Railway activity inside the winery",
      credit: "Source pending",
      candidateStatus: { id: "era-3-status", label: "Selection pending" },
    });
    expect(html).toContain('aria-describedby="era-3-status"');
    expect(html).toContain('id="era-3-status"');
    expect(html).toContain("Railway activity inside the winery");
    expect(html).toContain("Source pending");
    expect(html).not.toMatch(/<figcaption[^>]*aria-hidden="true"/);
  });

  it("omits its caption when the scene labels the image, and can point to a shared status", () => {
    const html = render({ sectionId: "history", assetId: "history-era-1", caption: null, describedBy: "history-media-status" });
    expect(html).not.toContain("<figcaption");
    expect(html).toContain('alt="Corner photograph"');
    expect(html).toContain('aria-describedby="history-media-status"');
    expect(html).not.toContain('id="history-media-status"');
  });

  it("falls back to the unavailable placeholder when no derivative resolves", () => {
    const html = render({ sectionId: "physical-model", assetId: "model-general" });
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Corner photograph"');
    expect(html).toContain("Image unavailable");
    expect(html).not.toContain("<picture");
  });
});

describe("getStoryPictureSources", () => {
  it("uses the only WebP as fallback when a render has a single width", () => {
    const media: StoryMedia = {
      id: "x", section: "history", source: "/a.svg", width: 800, height: 450, kind: "render", placeholder: "data:",
      variants: [
        { format: "avif", width: 800, height: 450, output: "/a b-800.avif", bytes: 1, sha256: "" },
        { format: "webp", width: 800, height: 450, output: "/a b-800.webp", bytes: 1, sha256: "" },
      ],
    };
    expect(getStoryPictureSources(media)).toEqual({
      sources: [{ type: "image/avif", srcSet: "/a%20b-800.avif 800w" }],
      src: "/a%20b-800.webp",
      srcSet: "/a%20b-800.webp 800w",
      placeholder: "data:",
    });
  });
});
