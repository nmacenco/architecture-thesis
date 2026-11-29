import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import manifest from "../../content/landing-page.json";
import provenance from "../../docs/assets/closing-media.json";

const publicFile = (src: string) => new URL(`../../public${src}`, import.meta.url);
const digest = (value: string | Buffer) => createHash("sha256").update(value).digest("hex");
const structure = (svg: string) => svg.replace(/data:image\/(?:png|webp);base64,[A-Za-z0-9+/=]+/g, "RASTER");

describe("prepared closing media", () => {
  it("prepares exactly three selected assets within separate delivery budgets", () => {
    const selected = manifest.sections
      .filter(({ id }) => id === "materiality" || id === "reflection")
      .flatMap(({ id, assets }) => assets.map((asset) => ({ ...asset, owner: id })))
      .filter(({ src }) => src !== null);
    expect(selected).toHaveLength(3);
    expect(new Set(provenance.assets.map(({ id }) => id))).toEqual(new Set(selected.map(({ id }) => id)));
    let totalBytes = 0;
    for (const asset of selected) {
      const record = provenance.assets.find(({ id }) => id === asset.id)!;
      expect(asset.status).toBe("approved");
      expect(record.section).toBe(asset.owner);
      // Preparation precedes integration through each owning section pass.
      expect([record.source, record.output]).toContain(asset.src);
      expect(record.output).toBe(`/images/${asset.owner}/optimized/${asset.id}.svg`);
      const output = readFileSync(publicFile(record.output));
      expect(output.byteLength).toBeLessThanOrEqual((record.kind === "drawing" ? 2 : 1) * 1024 * 1024);
      expect(output.byteLength).toBe(record.outputBytes);
      expect(digest(output)).toBe(record.outputSha256);
      totalBytes += output.byteLength;
    }
    expect(totalBytes).toBeLessThanOrEqual(5 * 1024 * 1024);
  });

  it("preserves originals, annotations, and the reflection source in the proposal directory", () => {
    for (const record of provenance.assets) {
      const original = readFileSync(publicFile(record.source), "utf8");
      const output = readFileSync(publicFile(record.output), "utf8");
      expect(digest(original)).toBe(record.sourceSha256);
      expect(digest(structure(original))).toBe(record.vectorStructureSha256);
      expect(digest(structure(output))).toBe(record.vectorStructureSha256);
      expect(record.source).not.toBe(record.output);
    }
    const reflection = provenance.assets.find(({ id }) => id === "reflection-final")!;
    expect(reflection.source).toBe("/images/proposal/RENDER ENTRADA NAVE TEATRO NOCHE.svg");
  });
});
