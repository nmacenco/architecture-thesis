import type { LandingAsset, LandingSection } from "@/content/landing-page";
import { getBeatCopy } from "./narrative-copy";

export const proposalDrawingIds = [
  "proposal-plans",
  "proposal-sections",
  "proposal-elevations",
] as const;

/**
 * The billing (IV5): each room pairs its render, its catalog beat and its
 * position in `spaces` (the first three entries are the rooms; the fourth is
 * the silos). Identity comes from these IDs, never from the render order.
 */
export const proposalRooms = [
  { id: "italian", assetId: "proposal-italian-hall", beatKey: "italianRoom", spaceIndex: 0 },
  { id: "circular", assetId: "proposal-circular-hall", beatKey: "circularRoom", spaceIndex: 1 },
  { id: "experimental", assetId: "proposal-experimental-hall", beatKey: "experimentalRoom", spaceIndex: 2 },
] as const;

export type ProposalRoomId = (typeof proposalRooms)[number]["id"];

export type ProposalRoom = {
  id: ProposalRoomId;
  asset?: LandingAsset;
  name?: string;
  title?: string;
  body?: string;
  /** The room's acoustic solution (moved from materiality after the architect review). */
  acoustics?: string;
};

export type ProposalSpace = {
  name: string;
  description: string;
};

export function getProposalDrawings(section: LandingSection) {
  return proposalDrawingIds.map((id) => ({
    id,
    asset: section.assets.find((asset) => asset.id === id),
  }));
}

export function getProposalSpaces(value: unknown): ProposalSpace[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (typeof item !== "object" || item === null) return [];
    const candidate = item as Record<string, unknown>;
    if (
      typeof candidate.name !== "string" ||
      candidate.name.trim().length === 0 ||
      typeof candidate.description !== "string" ||
      candidate.description.trim().length === 0
    ) return [];
    return [{ name: candidate.name, description: candidate.description }];
  });
}

/**
 * Resolves the three rooms in billing order. A room keeps its slot when its
 * render, name or beat is missing (English reserves `spaces` as empty), so a
 * name is never paired with another room's render. Acoustic lines are keyed by
 * room ID, never by position.
 */
export function getProposalRooms(
  section: LandingSection,
  spaces: unknown,
  narrative: unknown,
  acoustics: unknown = undefined,
): ProposalRoom[] {
  const entries = Array.isArray(spaces) ? spaces : [];
  const acousticLines = typeof acoustics === "object" && acoustics !== null ? (acoustics as Record<string, unknown>) : {};
  return proposalRooms.map(({ id, assetId, beatKey, spaceIndex }) => {
    const space = getProposalSpaces([entries[spaceIndex]])[0];
    const beat = getBeatCopy(narrative, beatKey);
    const acoustic = acousticLines[id];
    return {
      id,
      asset: section.assets.find((asset) => asset.id === assetId),
      name: space?.name,
      title: beat?.title,
      body: beat?.body,
      acoustics: typeof acoustic === "string" && acoustic.trim().length > 0 ? acoustic : undefined,
    };
  });
}
