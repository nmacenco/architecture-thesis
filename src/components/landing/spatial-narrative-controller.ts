import { selectNarrativeBeat, type NarrativeBeat, type NarrativeMedia } from "./spatial-narrative-data";

export function captureNarrativeAnchor(element: HTMLElement): () => void {
  let id: string;
  try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return () => {}; }
  const anchor = document.getElementById(id);
  if (!anchor || !element.contains(anchor)) return () => {};
  const top = anchor.getBoundingClientRect().top;
  if (Math.abs(top) > 150) return () => {};
  return () => {
    window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: "instant" });
  };
}

export function observeNarrativeSteps(
  element: HTMLElement,
  beats: readonly NarrativeBeat[],
  onSelect: (id: string | undefined) => void,
  onUnavailable: () => void,
): () => void {
  const known = new Set(beats.map(beat => beat.id));
  const steps = [...element.querySelectorAll<HTMLElement>("[data-narrative-step]")]
    .filter(node => known.has(node.dataset.narrativeStep!));
  if (steps.length !== beats.length || !steps.length) return () => {};
  let frame = 0;
  let disposed = false;
  const measure = () => {
    frame = 0;
    if (disposed) return;
    const bounds = steps.map(node => {
      const { top, bottom } = node.getBoundingClientRect();
      return { id: node.dataset.narrativeStep!, top, bottom };
    });
    const exit = element.querySelector<HTMLElement>("[data-narrative-end]")?.getBoundingClientRect().top;
    const id = selectNarrativeBeat(bounds, window.innerHeight * 0.38, window.innerHeight, exit);
    const current = beats.find(beat => beat.id === id);
    if (current && !current.available) { onUnavailable(); return; }
    onSelect(id);
    steps.forEach(node => {
      if (node.dataset.narrativeStep === id) node.dataset.spatialActive = "true";
      else delete node.dataset.spatialActive;
    });
  };
  const schedule = () => { if (!disposed && !frame) frame = requestAnimationFrame(measure); };
  const observer = new IntersectionObserver(schedule, { rootMargin: "-38% 0px -61% 0px" });
  steps.forEach(node => observer.observe(node));
  const resize = new ResizeObserver(schedule);
  resize.observe(element);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);
  window.addEventListener("pageshow", schedule);
  schedule();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("hashchange", schedule);
    window.removeEventListener("pageshow", schedule);
    steps.forEach(node => { delete node.dataset.spatialActive; });
  };
}

export function prepareNarrativeMedia(
  media: readonly NarrativeMedia[],
  onReady: () => void,
  onError: () => void,
): () => void {
  let cancelled = false;
  const images: HTMLImageElement[] = [];
  Promise.all(media.map(asset => new Promise<void>((resolve, reject) => {
    const image = new window.Image();
    images.push(image);
    image.onload = () => { image.decode().then(resolve, reject); };
    image.onerror = reject;
    image.src = asset.src!;
  }))).then(() => { if (!cancelled) onReady(); }).catch(() => { if (!cancelled) onError(); });
  return () => {
    cancelled = true;
    images.forEach(image => { image.onload = null; image.onerror = null; });
  };
}
