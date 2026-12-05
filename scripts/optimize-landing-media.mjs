import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { hash, optimizeSvg, structure, svgEncoderSettings } from "./svg-derivative.mjs";
import { runStoryCollection, storySections } from "./story-media.mjs";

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
const args = process.argv.slice(2);
let check = false;
let section;
let requestedCollection;
for (let index = 0; index < args.length; index += 1) {
  if (args[index] === "--check") check = true;
  else if (args[index] === "--section" && [...new Set(["programme", "proposal", "materiality", "reflection", ...storySections])].includes(args[index + 1])) section = args[++index];
  else if (args[index] === "--collection" && ["spatial-flow", "closing", "story"].includes(args[index + 1])) requestedCollection = args[++index];
  else throw new Error(`Supported arguments: --check, --section <owner>, --collection spatial-flow|closing|story`);
}
const collection = requestedCollection
  ?? (["materiality", "reflection"].includes(section) ? "closing"
    : section && !["programme", "proposal"].includes(section) ? "story" : "spatial-flow");
if (collection === "story") {
  await runStoryCollection({ root, sharp, check, section });
  process.exit(0);
}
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
  const { optimized, embeddedImageCount, rasters } = await optimizeSvg(sharp, original, { id, kind });
  const outputBytes = Buffer.byteLength(optimized);
  const budgetBytes = (kind === "drawing" ? 2 : 1) * 1024 * 1024;
  if (outputBytes > budgetBytes) throw new Error(`Media budget exceeded: ${id}`);
  const record = {
    id, section: owner, kind, source, output,
    sourceBytes: Buffer.byteLength(original), outputBytes, budgetBytes,
    sourceSha256: hash(original), outputSha256: hash(optimized),
    vectorStructureSha256: hash(structure(original)),
    embeddedImageCount, rasters,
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
    encoder: { sharp: sharp.versions.sharp, webp: sharp.versions.webp, ...svgEncoderSettings },
    assets: ordered,
  }, null, 2)}\n`);
}
console.log(`${check ? "Verified" : "Generated"} ${ordered.length} records; ${(totalBytes / 1048576).toFixed(2)} MiB total`);
