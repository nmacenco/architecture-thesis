import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { hash, optimizeSvg, structure, svgEncoderSettings } from "./svg-derivative.mjs";

// Story collection (theatrical acts, D5/D6). Each entry keeps its manifest
// asset identity and owner; `source` is the untouched original under public/.
// Crop boxes use the sheet's 1920×1080 rendering at 72 dpi. `detailWidth` is
// the widest output that does not enlarge the embedded photograph or render.
const history = (n, crop, detailWidth) => ({
  id: `history-era-${n}`, section: "history", kind: "render",
  source: `/images/process/HISTORIA ${n}.svg`, crop, detailWidth,
});
export const storyEntries = [
  { id: "hero-primary", section: "hero", kind: "render", source: "/images/hero/RENDER GENERAL EXTERIOR.svg", detailWidth: 1600 },
  { id: "site-historical", section: "site", kind: "render", source: "/images/site/FOTO ANTIGUA 1Vista fachada de esquina Rivadavia y San Martín.svg", detailWidth: 1600 },
  { id: "site-aerial", section: "site", kind: "drawing", source: "/images/site/AXONOMETRIA- FOTOGRAFIA AEREA DEL ESTADO ACTUAL DE LA BODEGA.svg" },
  history(1, { left: 238, top: 368, width: 1452, height: 542 }, 1600),
  history(2, { left: 240, top: 368, width: 1448, height: 540 }, 1438),
  history(3, { left: 240, top: 368, width: 1442, height: 540 }, 1438),
  history(4, { left: 240, top: 368, width: 1442, height: 540 }, 1540),
  history(5, { left: 234, top: 368, width: 1416, height: 536 }, 1600),
  history(6, { left: 234, top: 368, width: 1416, height: 540 }, 933),
  history(7, { left: 234, top: 350, width: 1418, height: 556 }, 1600),
  { id: "process-current-state", section: "process", kind: "render", source: "/images/site/VISTA ACTUAL 2.svg", detailWidth: 2400 },
  { id: "process-heritage-value", section: "process", kind: "drawing", source: "/images/process/DIAGRAMA VALORACION.svg" },
  { id: "process-intervention", section: "process", kind: "drawing", source: "/images/process/DIAGRAMA CONSERVACION.svg" },
  { id: "arc-protection", section: "arc", kind: "drawing", source: "/images/proposal/arc-reinterpretation/GRAFICO COMO PROTECCION REINT.svg" },
  { id: "arc-memory", section: "arc", kind: "drawing", source: "/images/proposal/arc-reinterpretation/GRAFICO COMO MEMORIA.svg" },
  { id: "programme-axonometry-new", section: "programme", kind: "drawing", source: "/images/proposal/AXONOMETRIA CONJUNTO NUEVO.svg" },
  { id: "proposal-corner", section: "proposal", kind: "render", source: "/images/proposal/RENDER VISTA ESQUINA SAN MARTIN Y RIVADAVIA- ENTRADA.svg", detailWidth: 1600 },
  { id: "proposal-theatre-exterior", section: "proposal", kind: "render", source: "/images/proposal/RENDER ENTRADA NAVE TEATRO.svg", detailWidth: 1393 },
  { id: "proposal-theatre-night", section: "proposal", kind: "render", source: "/images/proposal/RENDER ENTRADA NAVE TEATRO NOCHE.svg", detailWidth: 1392 },
  { id: "proposal-hall", section: "proposal", kind: "render", source: "/images/proposal/RENDER HALL PRINCIPAL PLANTA BAJA.svg", detailWidth: 2400 },
  { id: "proposal-italian-hall", section: "proposal", kind: "render", source: "/images/proposal/halls/italian-hall/RENDER SALA IT INT.svg", detailWidth: 1600 },
  { id: "proposal-circular-hall", section: "proposal", kind: "render", source: "/images/proposal/halls/circular-hall/RENDER SALA CIRC.svg", detailWidth: 1600 },
  { id: "proposal-experimental-hall", section: "proposal", kind: "render", source: "/images/proposal/halls/experimental-hall/RENDER INT SALA EXP.svg", detailWidth: 2400 },
];
export const storySections = [...new Set(storyEntries.map(({ section }) => section))];

const KiB = 1024;
const MiB = 1024 * KiB;
export const storyBudgets = {
  renderAtOrBelow1600Bytes: 350 * KiB,
  renderAbove1600Bytes: 700 * KiB,
  drawingBytes: 2 * MiB,
  combinedBytes: 12 * MiB,
};
const rasterWidths = [800, 1600, 2400];
const avifSettings = { quality: 50, effort: 4, chromaSubsampling: "4:2:0" };
const webpSettings = { quality: 78, effort: 5 };
const placeholderSettings = { width: 24, quality: 40 };
const baseDensity = 72;

const variantBudget = (width) => (width <= 1600 ? storyBudgets.renderAtOrBelow1600Bytes : storyBudgets.renderAbove1600Bytes);

async function renderRaster(sharp, input, entry) {
  const base = await sharp(input, { density: baseDensity, unlimited: true }).metadata();
  const region = entry.crop ?? { left: 0, top: 0, width: base.width, height: base.height };
  if (region.left + region.width > base.width || region.top + region.height > base.height) {
    throw new Error(`Crop outside the sheet: ${entry.id}`);
  }
  const widths = [...new Set(rasterWidths.map((width) => Math.min(width, entry.detailWidth)))];
  const largest = Math.max(...widths);
  const scale = largest / region.width;
  const rendered = sharp(input, { density: baseDensity * scale, unlimited: true });
  const renderedMeta = await rendered.metadata();
  const left = Math.round(region.left * scale);
  const top = Math.round(region.top * scale);
  const extract = {
    left, top,
    width: Math.min(largest, renderedMeta.width - left),
    height: Math.min(Math.round(region.height * scale), renderedMeta.height - top),
  };
  const master = await sharp(input, { density: baseDensity * scale, unlimited: true })
    .extract(extract).removeAlpha().png().toBuffer();
  const files = [];
  const variants = [];
  for (const width of widths) {
    const height = Math.round((width * extract.height) / extract.width);
    const resized = await sharp(master).resize(width, height, { fit: "fill" }).toBuffer();
    for (const format of ["avif", "webp"]) {
      const encoded = format === "avif"
        ? await sharp(resized).avif(avifSettings).toBuffer()
        : await sharp(resized).webp(webpSettings).toBuffer();
      const output = `/images/${entry.section}/optimized/${entry.id}-${width}.${format}`;
      if (encoded.length > variantBudget(width)) throw new Error(`Story media budget exceeded: ${output}`);
      files.push({ output, data: encoded });
      variants.push({ format, width, height, output, bytes: encoded.length, sha256: hash(encoded) });
    }
  }
  const tiny = await sharp(master).resize({ width: placeholderSettings.width })
    .webp({ quality: placeholderSettings.quality }).toBuffer();
  const intrinsic = variants.find((variant) => variant.width === largest);
  return {
    files,
    record: {
      id: entry.id, section: entry.section, kind: entry.kind, source: entry.source,
      crop: entry.crop ?? null, detailWidth: entry.detailWidth,
      width: intrinsic.width, height: intrinsic.height,
      placeholder: `data:image/webp;base64,${tiny.toString("base64")}`,
      variants,
    },
  };
}

async function renderDrawing(sharp, original, entry) {
  const { optimized, embeddedImageCount, rasters } = await optimizeSvg(sharp, original, entry);
  const output = `/images/${entry.section}/optimized/${entry.id}.svg`;
  const outputBytes = Buffer.byteLength(optimized);
  if (outputBytes > storyBudgets.drawingBytes) throw new Error(`Story media budget exceeded: ${output}`);
  const viewBox = /viewBox="([\d.\s-]+)"/.exec(original.slice(0, 2000))?.[1].trim().split(/\s+/).map(Number);
  if (!viewBox || viewBox.length !== 4) throw new Error(`Missing viewBox: ${entry.id}`);
  return {
    files: [{ output, data: optimized }],
    record: {
      id: entry.id, section: entry.section, kind: entry.kind, source: entry.source,
      width: Math.round(viewBox[2]), height: Math.round(viewBox[3]),
      output, outputBytes, outputSha256: hash(optimized),
      vectorStructureSha256: hash(structure(original)), embeddedImageCount, rasters,
    },
  };
}

export async function runStoryCollection({ root, sharp, check, section }) {
  if (section && !storySections.includes(section)) {
    throw new Error(`Section ${section} does not belong to collection story`);
  }
  const reportPath = resolve(root, "docs/assets/story-media.json");
  let previous = { assets: [] };
  try {
    previous = JSON.parse(await readFile(reportPath, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const records = new Map(previous.assets.map((asset) => [asset.id, asset]));
  for (const entry of storyEntries) {
    if (section && entry.section !== section) continue;
    const input = await readFile(resolve(root, `public${entry.source}`));
    const { files, record: partial } = entry.kind === "drawing"
      ? await renderDrawing(sharp, input.toString("utf8"), entry)
      : await renderRaster(sharp, input, entry);
    const record = {
      ...partial,
      sourceBytes: input.length,
      sourceSha256: hash(input),
      outputBytes: partial.outputBytes ?? partial.variants.reduce((sum, variant) => sum + variant.bytes, 0),
    };
    if (check) {
      for (const file of files) {
        const existing = await readFile(resolve(root, `public${file.output}`));
        if (hash(existing) !== hash(file.data)) throw new Error(`Generated story media is stale: ${file.output}`);
      }
      if (JSON.stringify(records.get(entry.id)) !== JSON.stringify(record)) {
        throw new Error(`Story provenance is stale: ${entry.id}`);
      }
    } else {
      for (const file of files) {
        await mkdir(dirname(resolve(root, `public${file.output}`)), { recursive: true });
        await writeFile(resolve(root, `public${file.output}`), file.data);
      }
    }
    records.set(entry.id, record);
    console.log(`${entry.id}: ${(input.length / MiB).toFixed(2)} -> ${(record.outputBytes / MiB).toFixed(2)} MiB`);
  }
  const ordered = storyEntries.map(({ id }) => records.get(id)).filter(Boolean);
  const totalBytes = ordered.reduce((sum, asset) => sum + asset.outputBytes, 0);
  if (totalBytes > storyBudgets.combinedBytes) throw new Error("Combined story media budget exceeded");
  const report = {
    version: 1,
    encoder: {
      sharp: sharp.versions.sharp, vips: sharp.versions.vips, libwebp: sharp.versions.webp,
      aom: sharp.versions.aom ?? null, rsvg: sharp.versions.rsvg ?? null,
      baseDensity, rasterWidths, avif: avifSettings, webp: webpSettings,
      placeholder: placeholderSettings, svg: svgEncoderSettings,
    },
    budgets: storyBudgets,
    assets: ordered,
  };
  if (check) {
    if (JSON.stringify({ ...previous, assets: [] }) !== JSON.stringify({ ...report, assets: [] })) {
      throw new Error("Story provenance settings are stale");
    }
  } else {
    await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`);
  }
  console.log(`${check ? "Verified" : "Generated"} ${ordered.length} story records; ${(totalBytes / MiB).toFixed(2)} MiB total`);
}
