import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import manifest from "../../content/landing-page.json";
import provenance from "../../docs/assets/spatial-flow-media.json";
import storyProvenance from "../../docs/assets/story-media.json";

const publicFile = (src: string) => new URL(`../../public${src}`, import.meta.url);
const digest = (value: string | Buffer) => createHash("sha256").update(value).digest("hex");

describe("spatial flow media delivery regression", () => {
  it("serves all nine selected assets within per-file and combined budgets", () => {
    let selected = manifest.sections
      .filter(({ id }) => id === "programme" || id === "proposal")
      .flatMap(({ assets }) => assets)
      .filter(({ src }) => src !== null);
    // Story candidates in these sections are served only through the story
    // collection's prepared derivatives (src/content/story-media.test.ts).
    const storyCandidates = selected.filter(({ status }) => status === "candidate");
    expect(storyCandidates.map(({ id }) => id).every((id) => storyProvenance.assets.some((record) => record.id === id))).toBe(true);
    selected = selected.filter(({ status }) => status !== "candidate");
    expect(selected).toHaveLength(9);
    expect(new Set(provenance.assets.map(({ id }) => id))).toEqual(new Set(selected.map(({ id }) => id)));
    let totalBytes = 0;
    for (const asset of selected) {
      const record = provenance.assets.find(({ id }) => id === asset.id)!;
      expect(asset.src).toBe(record.output);
      expect(asset.status).toBe("approved");
      const output = readFileSync(publicFile(asset.src!));
      expect(output.byteLength).toBeLessThanOrEqual((record.kind === "drawing" ? 2 : 1) * 1024 * 1024);
      expect(output.byteLength).toBe(record.outputBytes);
      expect(digest(output)).toBe(record.outputSha256);
      totalBytes += output.byteLength;
    }
    expect(totalBytes).toBeLessThanOrEqual(10 * 1024 * 1024);
  });

  it("preserves vector geometry, annotations, and source provenance", () => {
    for (const record of provenance.assets) {
      const svg = readFileSync(publicFile(record.output), "utf8");
      const structure = svg.replace(/data:image\/(?:png|webp);base64,[A-Za-z0-9+/=]+/g, "RASTER");
      expect(digest(structure)).toBe(record.vectorStructureSha256);
      expect(svg).toContain('viewBox="0 0 1440 809.999993"');
      expect(record.source).not.toBe(record.output);
      expect(digest(readFileSync(publicFile(record.source)))).toBe(record.sourceSha256);
    }
  });
});
