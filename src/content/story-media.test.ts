import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import manifest from "../../content/landing-page.json";
import provenance from "../../docs/assets/story-media.json";
import { getOriginalSource, getStoryMedia, getStoryMediaRecords } from "../components/story/story-media";
import type { LandingSectionId } from "./landing-page";

const publicFile = (src: string) => new URL(`../../public${src}`, import.meta.url);
const digest = (value: string | Buffer) => createHash("sha256").update(value).digest("hex");
const structure = (svg: string) => svg.replace(/data:image\/(?:png|webp);base64,[A-Za-z0-9+/=]+/g, "RASTER");
const KiB = 1024;
const MiB = 1024 * KiB;

const newCandidates = [
  "history-era-1", "history-era-2", "history-era-3", "history-era-4", "history-era-5", "history-era-6",
  "history-era-7", "process-current-state", "arc-protection", "arc-memory", "programme-axonometry-new",
  "proposal-corner", "proposal-theatre-night",
];
const records = getStoryMediaRecords();
const manifestAsset = (sectionId: string, assetId: string) =>
  manifest.sections.find(({ id }) => id === sectionId)?.assets.find(({ id }) => id === assetId);

describe("story media collection", () => {
  it("keeps the declared budgets", () => {
    expect(provenance.budgets).toEqual({
      renderAtOrBelow1600Bytes: 350 * KiB,
      renderAbove1600Bytes: 700 * KiB,
      drawingBytes: 2 * MiB,
      combinedBytes: 12 * MiB,
    });
  });

  it("serves every derivative with its recorded bytes and hash, within budget", () => {
    let total = 0;
    for (const record of records) {
      if (record.kind === "drawing") {
        const output = readFileSync(publicFile(record.output));
        expect(output.byteLength).toBeLessThanOrEqual(provenance.budgets.drawingBytes);
        expect(digest(output)).toBe(provenance.assets.find(({ id }) => id === record.id)?.outputSha256);
        expect(record.output).toBe(`/images/${record.section}/optimized/${record.id}.svg`);
        total += output.byteLength;
        continue;
      }
      expect(record.placeholder).toMatch(/^data:image\/webp;base64,/);
      expect(record.placeholder.length).toBeLessThan(1024);
      for (const variant of record.variants) {
        const output = readFileSync(publicFile(variant.output));
        expect(output.byteLength).toBe(variant.bytes);
        expect(digest(output)).toBe(variant.sha256);
        expect(variant.output).toBe(`/images/${record.section}/optimized/${record.id}-${variant.width}.${variant.format}`);
        const budget = variant.width <= 1600
          ? provenance.budgets.renderAtOrBelow1600Bytes
          : provenance.budgets.renderAbove1600Bytes;
        expect(output.byteLength, variant.output).toBeLessThanOrEqual(budget);
        total += output.byteLength;
      }
      // Both formats at every width, never wider than the source detail.
      const raw = provenance.assets.find(({ id }) => id === record.id)!;
      const widths = record.variants.map(({ width }) => width);
      expect(Math.max(...widths)).toBeLessThanOrEqual(raw.detailWidth!);
      expect(record.variants.filter(({ format }) => format === "avif").map(({ width }) => width))
        .toEqual(record.variants.filter(({ format }) => format === "webp").map(({ width }) => width));
      expect(record.width).toBe(Math.max(...widths));
    }
    expect(total).toBeLessThanOrEqual(provenance.budgets.combinedBytes);
  });

  it("leaves every original untouched and keeps drawing annotations", () => {
    for (const asset of provenance.assets) {
      const original = readFileSync(publicFile(asset.source));
      expect(original.byteLength).toBe(asset.sourceBytes);
      expect(digest(original)).toBe(asset.sourceSha256);
      if (asset.kind === "drawing") {
        const output = readFileSync(publicFile(asset.output!), "utf8");
        expect(digest(structure(original.toString("utf8")))).toBe(asset.vectorStructureSha256);
        expect(digest(structure(output))).toBe(asset.vectorStructureSha256);
      }
    }
  });

  it("matches manifest identity, ownership and status without approving candidates", () => {
    for (const record of records) {
      const asset = manifestAsset(record.section, record.id);
      expect(asset, `${record.section}/${record.id}`).toBeDefined();
      expect(getOriginalSource(asset!.src)).toBe(record.source);
      expect(getStoryMedia(record.section, record.id)).toBe(record);
    }
    for (const id of newCandidates) {
      const record = records.find((candidate) => candidate.id === id);
      expect(record, id).toBeDefined();
      const asset = manifestAsset(record!.section, id)!;
      expect(asset.status).toBe("candidate");
      expect(asset.required).toBe(false);
      expect(asset.credit).toBeNull();
    }
    // The approved slots that now also have story derivatives keep their state.
    for (const record of records.filter(({ id }) => !newCandidates.includes(id))) {
      expect(manifestAsset(record.section, record.id)?.status).toBe("approved");
    }
  });

  it("records crops only for the history eras and keeps them inside the sheet", () => {
    for (const asset of provenance.assets) {
      if (asset.id.startsWith("history-era-")) {
        expect(asset.crop).not.toBeNull();
        expect(asset.crop!.left + asset.crop!.width).toBeLessThanOrEqual(1920);
        expect(asset.crop!.top + asset.crop!.height).toBeLessThanOrEqual(1080);
      } else if (asset.kind === "render") {
        expect(asset.crop).toBeNull();
      }
    }
  });

  it("refuses derivatives whose manifest slot is missing, moved or not displayable", () => {
    const record = records.find(({ id }) => id === "history-era-1")!;
    expect(getStoryMedia("site", "history-era-1")).toBeNull();
    expect(getStoryMedia("history", "history-era-unknown")).toBeNull();
    expect(getStoryMedia("history", "history-era-1", [{ ...record, source: "/images/other.svg" }])).toBeNull();
    expect(getStoryMedia("physical-model" as LandingSectionId, "model-general")).toBeNull();
    expect(getOriginalSource(null)).toBeNull();
    expect(getOriginalSource("/images/proposal/optimized/proposal-hall.svg"))
      .toBe("/images/proposal/RENDER HALL PRINCIPAL PLANTA BAJA.svg");
  });

  it("keeps the curtain image and the self-hosted fonts well inside the 1.5 MiB curtain path", () => {
    // Partial bound only: the HTML document and JavaScript are measured in the
    // production browser once the curtain exists (Phase 3).
    const curtain = records.find(({ id }) => id === "site-historical");
    expect(curtain?.kind).toBe("render");
    const largestCurtain = curtain!.kind === "render"
      ? Math.max(...curtain!.variants.map(({ bytes }) => bytes))
      : 0;
    const fonts = [
      "fraunces-latin-opsz-normal.woff2",
      "fraunces-latin-opsz-italic.woff2",
      "ibm-plex-mono-latin-400-normal.woff2",
      "ibm-plex-mono-latin-500-normal.woff2",
    ].reduce((sum, name) => sum + statSync(new URL(`../app/fonts/${name}`, import.meta.url)).size, 0);
    expect(largestCurtain + fonts).toBeLessThanOrEqual(768 * KiB);
  });
});
