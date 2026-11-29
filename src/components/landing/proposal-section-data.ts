import type { LandingAsset, LandingSection } from "@/content/landing-page";

export const proposalSceneIds = [
  "proposal-public-space",
  "proposal-silos",
  "proposal-theatre-exterior",
  "proposal-hall",
  "proposal-italian-hall",
  "proposal-circular-hall",
  "proposal-experimental-hall",
] as const;

export const proposalDrawingIds = [
  "proposal-plans",
  "proposal-sections",
  "proposal-elevations",
] as const;

export type ProposalSceneId = (typeof proposalSceneIds)[number];

export type ProposalScene = {
  id: ProposalSceneId;
  asset?: LandingAsset;
  label?: string;
};

export type ProposalSpace = {
  name: string;
  description: string;
};

export function getProposalScenes(section: LandingSection, value: unknown): ProposalScene[] {
  const labels = Array.isArray(value) ? value : [];
  return proposalSceneIds.map((id, index) => ({
    id,
    asset: section.assets.find((asset) => asset.id === id),
    label:
      typeof labels[index] === "string" && labels[index].trim().length > 0
        ? labels[index]
        : undefined,
  }));
}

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

export function canPreviewProposalCandidate(asset: LandingAsset | undefined): boolean {
  return Boolean(
    asset?.status === "candidate" &&
      asset.src?.startsWith("/") &&
      !asset.src.startsWith("//"),
  );
}

export function getProposalSpaceGroups(value: unknown): {
  halls: ProposalSpace[];
  silos: ProposalSpace | undefined;
} {
  const items = Array.isArray(value) ? value : [];
  return {
    halls: getProposalSpaces(items.slice(0, 3)),
    silos: getProposalSpaces(items.slice(3, 4))[0],
  };
}
