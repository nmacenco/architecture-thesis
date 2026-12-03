import type { LandingSection, LandingSectionId } from "@/content/landing-page";
import { getLandingMediaState, type LandingMediaState } from "./media-state";

export type NarrativeMedia = {
  id: string;
  owner: LandingSectionId;
  src: string | null;
  description: string;
  credit: string | null;
  approved: boolean;
  state: LandingMediaState;
};
export type NarrativeBeat = {
  id: string;
  anchor: string;
  title: string;
  body: string;
  media: NarrativeMedia[];
  focusAssetId?: string;
  available: boolean;
};

const readable = (value: unknown): string => typeof value === "string" ? value.trim() : "";

export function getNarrativeBeats(
  section: LandingSection,
  sections: readonly LandingSection[],
  read: (key: string) => unknown,
): NarrativeBeat[] {
  if (!section.enabled) return [];
  return (section.narrative?.beats ?? []).map(beat => {
    const copy = read(beat.textKey);
    const record = typeof copy === "object" && copy !== null ? copy as Record<string, unknown> : {};
    const media = beat.media.map(ref => {
      const owner = ref.sectionId === section.id ? section : sections.find(candidate => candidate.id === ref.sectionId && candidate.enabled);
      const asset = owner?.assets.find(candidate => candidate.id === ref.assetId);
      const state = getLandingMediaState(asset);
      return {
        id: ref.assetId,
        owner: ref.sectionId,
        src: asset?.src ?? null,
        description: readable(read(asset?.altKey ?? "landing.media.missingDescription")),
        credit: asset?.credit ?? null,
        state,
        approved: state === "approved",
      };
    });
    const title = readable(record.title), body = readable(record.body);
    return {
      id: `${section.id}:${beat.id}`,
      anchor: `${section.id}-${beat.id}`,
      title, body, media,
      focusAssetId: beat.focusAssetId,
      available: Boolean(title && body && media.length && media.every(asset => asset.approved && asset.src && asset.description)),
    };
  });
}

export function getNarrativeGroupSections(
  ids: readonly string[], sections: readonly LandingSection[],
): LandingSection[] {
  if (!ids.length || new Set(ids).size !== ids.length) return [];
  const selected = sections.filter(section => ids.includes(section.id));
  if (selected.length !== ids.length || selected.some((section, index) => !section.enabled || section.id !== ids[index])) return [];
  const start = sections.indexOf(selected[0]);
  if (selected.some((section, index) => sections[start + index] !== section)) return [];
  return selected;
}

export function getNarrativeMediaKey(beat: Pick<NarrativeBeat, "media">): string {
  return beat.media.map(asset => `${asset.owner}:${asset.id}:${asset.src}`).join("|");
}

export function selectNarrativeBeat(
  bounds: readonly { id: string; top: number; bottom: number }[],
  reference: number, viewportHeight: number, exitTop = Infinity,
): string | undefined {
  if (!bounds.length || bounds[0].top > viewportHeight || bounds.at(-1)!.bottom < 0 || exitTop <= reference) return undefined;
  let selected = bounds[0].id;
  for (const bound of bounds) {
    if (bound.top > reference) break;
    selected = bound.id;
  }
  return selected;
}
