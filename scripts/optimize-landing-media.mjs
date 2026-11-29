import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
// Use the same installed image processor as Next; no separate native toolchain.
const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve("next/package.json"))("sharp");
sharp.cache(false);
sharp.concurrency(1);
const spatialEntries = [
  ["programme-masterplan", "programme", "MASTER PLAN - PLANIMETRIA GENERAL.svg", "drawing"],
  ["programme-axonometry", "programme", "AXONOMETRIA PROGRAMICA.svg", "drawing"],
  ["proposal-public-space", "proposal", "render estacion patrimonial.svg", "render"],
  ["proposal-silos", "proposal", "DIAGRAMA PLANTA SILOS DETALLRE.svg", "drawing"],
  ["proposal-theatre-exterior", "proposal", "RENDER ENTRADA NAVE TEATRO.svg", "render"],
  ["proposal-hall", "proposal", "RENDER HALL PRINCIPAL PLANTA BAJA.svg", "render"],
  ["proposal-italian-hall", "proposal", "halls/italian-hall/RENDER SALA IT INT.svg", "render"],
  ["proposal-circular-hall", "proposal", "halls/circular-hall/RENDER SALA CIRC.svg", "render"],
  ["proposal-experimental-hall", "proposal", "halls/experimental-hall/RENDER INT SALA EXP.svg", "render"],
];
const closingEntries = [
  ["material-structure", "materiality", "AXONOMETRIA ESTRUCTURAL.svg", "drawing"],
  ["material-envelope", "materiality", "DETALLE ESCANTILLON.svg", "drawing"],
  // Original storage location differs from the owning manifest section.
  ["reflection-final", "reflection", "RENDER ENTRADA NAVE TEATRO NOCHE.svg", "render", "proposal"],
];
const rasterPattern = /data:image\/(?:png|webp);base64,[A-Za-z0-9+/=]+/g;
const hash = (value) => createHash("sha256").update(value).digest("hex");
const structure = (svg) => svg.replace(rasterPattern, "RASTER");
const args = process.argv.slice(2);
let check = false;
let section;
let requestedCollection;
for (let index = 0; index < args.length; index += 1) {
  if (args[index] === "--check") check = true;
  else if (args[index] === "--section" && ["programme", "proposal", "materiality", "reflection"].includes(args[index + 1])) section = args[++index];
  else if (args[index] === "--collection" && ["spatial-flow", "closing"].includes(args[index + 1])) requestedCollection = args[++index];
  else throw new Error("Supported arguments: --check, --section programme|proposal|materiality|reflection, --collection spatial-flow|closing");
}
const collection = requestedCollection ?? (["materiality", "reflection"].includes(section) ? "closing" : "spatial-flow");
const entries = collection === "closing" ? closingEntries : spatialEntries;
if (section && !entries.some(([, owner]) => owner === section)) {
  throw new Error(`Section ${section} does not belong to collection ${collection}`);
}
const combinedBudgetMiB = collection === "closing" ? 5 : 10;
const reportPath = resolve(root, `docs/assets/${collection}-media.json`);
let previous = { assets: [] };
try {
  previous = JSON.parse(await readFile(reportPath, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
const records = new Map(previous.assets.map((asset) => [asset.id, asset]));

for (const [id, owner, sourceName, kind, sourceOwner = owner] of entries) {
  if (section && owner !== section) continue;
  const source = `/images/${sourceOwner}/${sourceName}`;
  const output = `/images/${owner}/optimized/${id}.svg`;
  const original = await readFile(resolve(root, `public${source}`), "utf8");
  const cache = new Map();
  const replacements = [];
  const rasters = [];
  for (const match of original.matchAll(rasterPattern)) {
    const payload = match[0];
    if (!payload.startsWith("data:image/png;")) throw new Error(`Unexpected original raster: ${id}`);
    const input = Buffer.from(payload.slice(payload.indexOf(",") + 1), "base64");
    const digest = hash(input);
    if (!cache.has(digest)) {
      const metadata = await sharp(input).metadata();
      const maxSide = kind === "drawing" ? 2560 : 1920;
      const encoded = input.length < 32768 ? input : await sharp(input)
        .resize({ width: maxSide, height: maxSide, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 88, alphaQuality: 100, effort: 5 })
        .toBuffer();
      const mime = encoded === input ? "png" : "webp";
      cache.set(digest, `data:image/${mime};base64,${encoded.toString("base64")}`);
      rasters.push({ width: metadata.width, height: metadata.height, sourceBytes: input.length, outputBytes: encoded.length });
    }
    replacements.push({ start: match.index, end: match.index + payload.length, value: cache.get(digest) });
  }
  // Build from original offsets so duplicate payloads and later matches stay exact.
  let optimized = "";
  let cursor = 0;
  for (const replacement of replacements) {
    optimized += original.slice(cursor, replacement.start) + replacement.value;
    cursor = replacement.end;
  }
  optimized += original.slice(cursor);
  if (structure(original) !== structure(optimized)) throw new Error(`Vector structure changed: ${id}`);
  const outputBytes = Buffer.byteLength(optimized);
  const budgetBytes = (kind === "drawing" ? 2 : 1) * 1024 * 1024;
  if (outputBytes > budgetBytes) throw new Error(`Media budget exceeded: ${id}`);
  const record = {
    id, section: owner, kind, source, output,
    sourceBytes: Buffer.byteLength(original), outputBytes, budgetBytes,
    sourceSha256: hash(original), outputSha256: hash(optimized),
    vectorStructureSha256: hash(structure(original)),
    embeddedImageCount: replacements.length, rasters,
  };
  if (check) {
    const existing = await readFile(resolve(root, `public${output}`));
    if (hash(existing) !== record.outputSha256 || JSON.stringify(records.get(id)) !== JSON.stringify(record)) {
      throw new Error(`Generated media or provenance is stale: ${id}`);
    }
  } else {
    await mkdir(dirname(resolve(root, `public${output}`)), { recursive: true });
    await writeFile(resolve(root, `public${output}`), optimized);
  }
  records.set(id, record);
  console.log(`${id}: ${(record.sourceBytes / 1048576).toFixed(2)} -> ${(outputBytes / 1048576).toFixed(2)} MiB`);
}
const ordered = entries.map(([id]) => records.get(id)).filter(Boolean);
const totalBytes = ordered.reduce((sum, entry) => sum + entry.outputBytes, 0);
if (totalBytes > combinedBudgetMiB * 1024 * 1024) throw new Error(`Combined ${combinedBudgetMiB} MiB media budget exceeded`);
if (!check) {
  await mkdir(dirname(reportPath), { recursive: true });
  await writeFile(reportPath, `${JSON.stringify({
    version: 1,
    encoder: { sharp: sharp.versions.sharp, webp: sharp.versions.webp, quality: 88, alphaQuality: 100, effort: 5, drawingMaxSide: 2560, renderMaxSide: 1920, preservePngBelowBytes: 32768 },
    assets: ordered,
  }, null, 2)}\n`);
}
console.log(`${check ? "Verified" : "Generated"} ${ordered.length} records; ${(totalBytes / 1048576).toFixed(2)} MiB total`);
