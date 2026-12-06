import type { CameraFocus, LandingSection, LandingSectionId } from "@/content/landing-page";
import { canPreviewLandingCandidate, getLandingMediaState, getPlaceholderLabelKey, type LandingMediaState } from "./media-state";

export type NarrativeMedia = {
  id: string;
  owner: LandingSectionId;
  src: string | null;
  description: string;
  credit: string | null;
  approved: boolean;
  /** Approved, or a project-relative candidate the camera may preview. */
  shown: boolean;
  state: LandingMediaState;
  /** The reservation's label key while the media is not shown. */
  placeholderKey: string;
};
export type NarrativeBeat = {
  id: string;
  anchor: string;
  title: string;
  body: string;
  media: NarrativeMedia[];
  focusAssetId?: string;
  focus?: CameraFocus;
  focusPending: boolean;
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
        shown: state === "approved" || canPreviewLandingCandidate(asset),
        placeholderKey: getPlaceholderLabelKey(asset, state),
      };
    });
    const title = readable(record.title), body = readable(record.body);
    return {
      id: `${section.id}:${beat.id}`,
      anchor: `${section.id}-${beat.id}`,
      title, body, media,
      focusAssetId: beat.focusAssetId,
      focus: beat.focus,
      focusPending: beat.focusPending === true,
      available: Boolean(title && body && media.length && media.every(asset => asset.approved && asset.src && asset.description)),
    };
  });
}
