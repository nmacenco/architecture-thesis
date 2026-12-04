import { describe, expect, it } from "vitest";
import type { LandingAsset, LandingSection } from "../../content/landing-page";
import { getLandingSection } from "../../content/landing-page";
import { getProposalDrawings, getProposalRooms, getProposalSpaces, proposalDrawingIds } from "./proposal-section-data";

const asset = (id: string): LandingAsset => ({
  id,
  src: "/images/proposal/scene.svg",
  type: "render",
  altKey: "landing.proposal.assets.publicSpace.alt",
  credit: null,
  status: "approved",
  required: true,
});

const section = (assets: LandingAsset[]) => ({ assets }) as LandingSection;

describe("proposal section data", () => {
  it("keeps drawing identities when assets are missing", () => {
    expect(getProposalDrawings(section([])).map(({ id }) => id)).toEqual(proposalDrawingIds);
    expect(getProposalDrawings(getLandingSection("proposal")).every(({ asset }) => asset?.status === "pending")).toBe(true);
  });

  it("keeps only complete space descriptions", () => {
    expect(getProposalSpaces([{ name: "Hall", description: "Shared entrance" }, { name: " ", description: "Missing" }, null])).toEqual([
      { name: "Hall", description: "Shared entrance" },
    ]);
    expect(getProposalSpaces({})).toEqual([]);
  });

  it("pairs each room with its render, name slot and beat by identity", () => {
    const rooms = getProposalRooms(
      section([asset("proposal-experimental-hall"), asset("proposal-italian-hall")]),
      [{ name: "Italian", description: "a" }, null, { name: "Experimental", description: "c" }, { name: "Silos", description: "d" }],
      { italianRoom: { title: "Facing", body: "Pit." }, experimentalRoom: { title: "Change", body: "Flexible." } },
    );
    expect(rooms.map(({ id }) => id)).toEqual(["italian", "circular", "experimental"]);
    expect(rooms[0]).toMatchObject({ name: "Italian", title: "Facing", body: "Pit." });
    expect(rooms[0].asset?.id).toBe("proposal-italian-hall");
    expect(rooms[1]).toEqual({ id: "circular", asset: undefined, name: undefined, title: undefined, body: undefined });
    expect(rooms[2]).toMatchObject({ name: "Experimental", title: "Change" });
    expect(rooms[2].asset?.id).toBe("proposal-experimental-hall");
  });

  it("keeps the room slots when the locale reserves its lists", () => {
    const rooms = getProposalRooms(getLandingSection("proposal"), [], null);
    expect(rooms.map(({ asset }) => asset?.status)).toEqual(["approved", "approved", "approved"]);
    expect(rooms.every(({ name, title }) => name === undefined && title === undefined)).toBe(true);
  });
});
