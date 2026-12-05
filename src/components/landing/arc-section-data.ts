import { getStoryMedia, getStoryPictureSources, type StoryPictureSources } from "@/components/story/story-media";
import type { LandingAsset, LandingSection } from "@/content/landing-page";

/** The three readings of the arch (Act III), in their fixed order. */
export const arcReadingIds = ["structure", "protection", "memory"] as const;
export type ArcReadingId = (typeof arcReadingIds)[number];

/** The diagram each reading is paired with. Asset IDs are unchanged from D1. */
export const arcReadingAssetIds = {
  structure: "process-arc",
  protection: "arc-protection",
  memory: "arc-memory",
} as const satisfies Record<ArcReadingId, string>;

export type ArcReading = {
  id: ArcReadingId;
  asset?: LandingAsset;
  name?: string;
  description?: string;
};

const isText = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;

/**
 * Pairs the catalog principles `{id, name, description}` with their diagrams
 * by ID, never by position, so a missing or reordered entry cannot put one
 * reading's words beside another reading's diagram. A reading keeps its
 * diagram when its text is reserved (empty English), and is omitted only when
 * it has neither text nor a manifest asset.
 */
export function getArcReadings(section: Pick<LandingSection, "assets">, value: unknown): ArcReading[] {
  const entries = Array.isArray(value) ? value : [];
  const texts = new Map<ArcReadingId, { name: string; description: string }>();

  for (const entry of entries) {
    if (typeof entry !== "object" || entry === null) continue;
    const { id, name, description } = entry as Record<string, unknown>;
    if (!arcReadingIds.includes(id as ArcReadingId) || texts.has(id as ArcReadingId)) continue;
    if (!isText(name) || !isText(description)) continue;
    texts.set(id as ArcReadingId, { name, description });
  }

  return arcReadingIds.flatMap((id): ArcReading[] => {
    const asset = section.assets.find((candidate) => candidate.id === arcReadingAssetIds[id]);
    const text = texts.get(id);
    if (!asset && !text) return [];
    return [{ id, asset, ...text }];
  });
}

/** The arch diagrams are 16:9 sheets; an original without a prepared record keeps that ratio. */
const sheetSize = { width: 1440, height: 810 } as const;

export type ArcDiagramPicture = StoryPictureSources & { width: number; height: number };

/**
 * The picture a decorative copy of a reading's diagram uses: the prepared
 * story drawing when one exists, otherwise the manifest source of an approved
 * or candidate local file. Returns null for pending, unavailable or remote media.
 */
export function getArcDiagramPicture(
  sectionId: LandingSection["id"],
  asset: LandingAsset | undefined,
): ArcDiagramPicture | null {
  if (!asset) return null;
  const media = getStoryMedia(sectionId, asset.id);
  if (media) return { ...getStoryPictureSources(media), width: media.width, height: media.height };
  if (asset.status !== "approved" && asset.status !== "candidate") return null;
  if (!asset.src?.startsWith("/") || asset.src.startsWith("//")) return null;
  return { sources: [], src: encodeURI(asset.src), ...sheetSize };
}
