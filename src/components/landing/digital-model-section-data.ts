import type { LandingSection } from "@/content/landing-page";

/**
 * The 3D slot (D9): a poster and the model itself. Loading stays unavailable
 * until the model is an approved, project-relative file; the runtime and the
 * loader arrive with the model (plan Phase 9), so this only reports readiness.
 */
export function getDigitalModelSlots(section: LandingSection) {
  const poster = section.assets.find((asset) => asset.id === "model-3d-poster");
  const model = section.assets.find((asset) => asset.id === "model-3d");
  const modelReady = Boolean(model?.status === "approved" && model.src?.startsWith("/") && !model.src.startsWith("//"));
  return { poster, model, modelReady };
}
