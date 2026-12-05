import type { CameraFocus } from "@/content/landing-page";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** The whole drawing: the view of a beat without a focus. */
export const wholeDrawing: CameraFocus = { x: 0.5, y: 0.5, scale: 1 };

/**
 * The camera move for a focus, as the translation (fractions of the frame)
 * and scale applied to a drawing that fills its frame from the top-left
 * corner. The focus is brought to the centre of the frame, but never so far
 * that an edge of the drawing shows inside it.
 */
export function getCameraMove(focus: CameraFocus = wholeDrawing): { x: number; y: number; scale: number } {
  const scale = Math.max(1, focus.scale);
  const move = (centre: number) => clamp(0.5 - scale * clamp(centre, 0, 1), 1 - scale, 0);
  return { x: round(move(focus.x)), y: round(move(focus.y)), scale: round(scale) };
}

/**
 * The same view as an SVG viewBox over a `width`×`height` drawing, for the
 * static reading, where no script moves the camera.
 */
export function getCameraViewBox(width: number, height: number, focus: CameraFocus = wholeDrawing): string {
  const scale = Math.max(1, focus.scale);
  const w = width / scale;
  const h = height / scale;
  const x = clamp(clamp(focus.x, 0, 1) * width - w / 2, 0, width - w);
  const y = clamp(clamp(focus.y, 0, 1) * height - h / 2, 0, height - h);
  return [x, y, w, h].map(round).join(" ");
}

const round = (value: number) => Math.round(value * 10000) / 10000;
