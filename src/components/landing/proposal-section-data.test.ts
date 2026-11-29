import { describe, expect, it } from "vitest";
import type { LandingAsset, LandingSection } from "../../content/landing-page";
import {
  canPreviewProposalCandidate,
  getProposalDrawings,
  getProposalScenes,
  getProposalSpaces,
  getProposalSpaceGroups,
  proposalDrawingIds,
  proposalSceneIds,
} from "./proposal-section-data";

const asset = (id: string, status: LandingAsset["status"] = "candidate"): LandingAsset => ({
  id,
  src: "/images/proposal/scene.svg",
  type: "render",
  altKey: "landing.proposal.assets.publicSpace.alt",
  credit: null,
  status,
  required: true,
});

const section = (assets: LandingAsset[]) => ({ assets }) as LandingSection;

describe("proposal section data", () => {
  it("keeps scene and drawing identities when locale lists are empty", () => {
    expect(getProposalScenes(section([]), []).map(({ id }) => id)).toEqual(proposalSceneIds);
    expect(getProposalScenes(section([]), null).every(({ label }) => !label)).toBe(true);
    expect(getProposalDrawings(section([])).map(({ id }) => id)).toEqual(proposalDrawingIds);
  });

  it("associates route labels and assets in manifest order", () => {
    const scenes = getProposalScenes(
      section([asset("proposal-silos"), asset("proposal-public-space")]),
      ["Public space", "Silos"],
    );
    expect(scenes[0]).toMatchObject({ id: "proposal-public-space", label: "Public space" });
    expect(scenes[1]).toMatchObject({ id: "proposal-silos", label: "Silos" });
    expect(scenes[1].asset?.id).toBe("proposal-silos");
  });

  it("keeps only complete space descriptions", () => {
    expect(getProposalSpaces([{ name: "Hall", description: "Shared entrance" }, { name: " ", description: "Missing" }, null])).toEqual([
      { name: "Hall", description: "Shared entrance" },
    ]);
    expect(getProposalSpaces({})).toEqual([]);
  });

  it("keeps the silos explanation in its source slot before filtering malformed halls", () => {
    const silos = { name: "Silos", description: "Existing complete explanation" };
    expect(getProposalSpaceGroups([null, { name: "Circular", description: "Central stage" }, null, silos])).toEqual({
      halls: [{ name: "Circular", description: "Central stage" }], silos,
    });
    expect(getProposalSpaceGroups([silos])).toEqual({ halls: [silos], silos: undefined });
    expect(getProposalSpaceGroups([])).toEqual({ halls: [], silos: undefined });
    expect(getProposalSpaceGroups(null)).toEqual({ halls: [], silos: undefined });
  });

  it("previews only project-relative candidates", () => {
    const candidate = asset("proposal-public-space");
    expect(canPreviewProposalCandidate(candidate)).toBe(true);
    expect(canPreviewProposalCandidate({ ...candidate, src: "//example.com/a.svg" })).toBe(false);
    expect(canPreviewProposalCandidate({ ...candidate, status: "approved" })).toBe(false);
    expect(canPreviewProposalCandidate({ ...candidate, src: null })).toBe(false);
  });
});
