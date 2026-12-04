import { describe, expect, it } from "vitest";
import type { LandingAsset } from "../../content/landing-page";
import { getHistoryEras } from "./history-section-data";

const asset = (id: string): LandingAsset => ({
  id, src: `/images/${id}.svg`, type: "photograph", altKey: `landing.history.assets.${id}.alt`,
  credit: null, status: "candidate", required: false,
});
const section = { assets: [asset("history-era-1"), asset("history-era-2")] };

describe("history eras", () => {
  it("pairs each era with its asset and keeps the confirmation marker", () => {
    const eras = getHistoryEras([
      { id: "era-1", mark: "1885", caption: "Founded" },
      { id: "era-2", mark: "1889", caption: "Grows", verification: "pending" },
      { id: "era-3", mark: "Today", caption: "Silent" },
    ], section);
    expect(eras.map(({ id, needsConfirmation, asset: paired }) => [id, needsConfirmation, paired?.id])).toEqual([
      ["era-1", false, "history-era-1"],
      ["era-2", true, "history-era-2"],
      ["era-3", false, undefined],
    ]);
  });

  it("drops malformed and duplicated entries without shifting the others", () => {
    const eras = getHistoryEras([
      null,
      "1885",
      { id: "era-1", mark: "", caption: "No mark" },
      { id: "first", mark: "1885", caption: "Bad id" },
      { id: "era-2", mark: "1889", caption: "Kept" },
      { id: "era-2", mark: "1890", caption: "Duplicate" },
    ], section);
    expect(eras.map(({ id, mark, asset: paired }) => [id, mark, paired?.id])).toEqual([["era-2", "1889", "history-era-2"]]);
  });

  it("returns no eras for a reserved or missing collection", () => {
    expect(getHistoryEras([], section)).toEqual([]);
    expect(getHistoryEras(undefined, section)).toEqual([]);
  });
});
