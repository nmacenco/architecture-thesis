import { describe, expect, it } from "vitest";
import type { LandingSection } from "../../content/landing-page";
import { getLandingSection } from "../../content/landing-page";
import { getDigitalModelSlots } from "./digital-model-section-data";

describe("digital model section data", () => {
  it("keeps the poster and model as pending reservations with loading unavailable", () => {
    const { poster, model, modelReady } = getDigitalModelSlots(getLandingSection("digital-model"));
    expect(poster?.status).toBe("pending");
    expect(model?.status).toBe("pending");
    expect(modelReady).toBe(false);
  });

  it("reports readiness only for an approved project-relative model", () => {
    const section = getLandingSection("digital-model");
    const withModel = (src: string | null, status: "approved" | "candidate") =>
      ({ ...section, assets: section.assets.map((asset) => (asset.id === "model-3d" ? { ...asset, src, status } : asset)) }) as LandingSection;
    expect(getDigitalModelSlots(withModel("/models/nave.glb", "approved")).modelReady).toBe(true);
    expect(getDigitalModelSlots(withModel("/models/nave.glb", "candidate")).modelReady).toBe(false);
    expect(getDigitalModelSlots(withModel("//cdn.example/nave.glb", "approved")).modelReady).toBe(false);
    expect(getDigitalModelSlots({ ...section, assets: [] } as LandingSection)).toEqual({ poster: undefined, model: undefined, modelReady: false });
  });
});
