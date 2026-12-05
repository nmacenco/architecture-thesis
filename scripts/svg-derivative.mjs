import { createHash } from "node:crypto";

export const rasterPattern = /data:image\/(?:png|webp);base64,[A-Za-z0-9+/=]+/g;
export const hash = (value) => createHash("sha256").update(value).digest("hex");
export const structure = (svg) => svg.replace(rasterPattern, "RASTER");

/**
 * Recompresses the embedded PNG rasters of an SVG sheet as WebP while keeping
 * every vector annotation byte-identical. Throws if the structure changes.
 */
export async function optimizeSvg(sharp, original, { id, kind }) {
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
  return { optimized, embeddedImageCount: replacements.length, rasters };
}

export const svgEncoderSettings = {
  quality: 88, alphaQuality: 100, effort: 5, drawingMaxSide: 2560, renderMaxSide: 1920, preservePngBelowBytes: 32768,
};
