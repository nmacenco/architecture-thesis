import closingProvenance from "../../../docs/assets/closing-media.json";
import spatialProvenance from "../../../docs/assets/spatial-flow-media.json";
import provenance from "../../../docs/assets/story-media.json";
import { getLandingSection, type LandingSectionId } from "@/content/landing-page";

export type StoryMediaVariant = {
  format: "avif" | "webp";
  width: number;
  height: number;
  output: string;
  bytes: number;
  sha256: string;
};

type StoryMediaBase = {
  id: string;
  section: LandingSectionId;
  source: string;
  width: number;
  height: number;
};

export type StoryRasterMedia = StoryMediaBase & {
  kind: "render";
  placeholder: string;
  variants: StoryMediaVariant[];
};

export type StoryDrawingMedia = StoryMediaBase & {
  kind: "drawing";
  output: string;
};

export type StoryMedia = StoryRasterMedia | StoryDrawingMedia;

export type StoryPictureSources = {
  sources: { type: string; srcSet: string }[];
  src: string;
  srcSet?: string;
  placeholder?: string;
};

const records = provenance.assets as unknown as StoryMedia[];
const preparedOriginals = new Map(
  [...spatialProvenance.assets, ...closingProvenance.assets].map(({ output, source }) => [output, source]),
);

/** The original behind a manifest source, following earlier prepared SVG derivatives. */
export function getOriginalSource(src: string | null): string | null {
  return src === null ? null : (preparedOriginals.get(src) ?? src);
}

export function getStoryMediaRecords(): StoryMedia[] {
  return records;
}

/**
 * Resolves the prepared story derivative for a manifest asset. Returns null
 * unless the owning section still lists the asset with the same original
 * source (directly or through its spatial/closing derivative) and a
 * displayable status, so identity and approval stay in the
 * manifest and a stale derivative is never served.
 */
export function getStoryMedia(
  sectionId: LandingSectionId,
  assetId: string,
  mediaRecords: StoryMedia[] = records,
): StoryMedia | null {
  const record = mediaRecords.find((candidate) => candidate.id === assetId && candidate.section === sectionId);
  const asset = getLandingSection(sectionId).assets.find((candidate) => candidate.id === assetId);

  if (!record || !asset || getOriginalSource(asset.src) !== record.source) return null;
  if (asset.status !== "approved" && asset.status !== "candidate") return null;

  return record;
}

const srcSet = (variants: StoryMediaVariant[]) =>
  variants.map(({ output, width }) => `${encodeURI(output)} ${width}w`).join(", ");

/** Builds `<picture>` sources: AVIF first, WebP as the `<img>` fallback. */
export function getStoryPictureSources(media: StoryMedia): StoryPictureSources {
  if (media.kind === "drawing") return { sources: [], src: encodeURI(media.output) };

  const avif = media.variants.filter(({ format }) => format === "avif");
  const webp = media.variants.filter(({ format }) => format === "webp");
  // The middle WebP is the fallback for browsers that ignore srcset.
  const fallback = webp[Math.min(1, webp.length - 1)];

  return {
    sources: avif.length > 0 ? [{ type: "image/avif", srcSet: srcSet(avif) }] : [],
    src: encodeURI(fallback.output),
    srcSet: srcSet(webp),
    placeholder: media.placeholder,
  };
}
