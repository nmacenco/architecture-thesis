"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";

export type DiagramViewerLabels = { open: string; close: string; zoomIn: string; zoomOut: string };

type DiagramViewerProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  labels: DiagramViewerLabels;
};

/**
 * Click-to-enlarge for a technical sheet. It covers the sheet's frame (the
 * figure keeps its own image and caption) with a link to the drawing, so
 * without JavaScript the sheet opens on its own. With JavaScript the link
 * opens a native modal dialog: the sheet fits the window, "Acercar" doubles it
 * for panning by scroll, and Esc or "Cerrar" closes it, returning focus to the
 * link.
 */
export function DiagramViewer({ src, alt, width, height, labels }: DiagramViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);

  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || typeof dialog.showModal !== "function") return;
    event.preventDefault();
    setZoomed(false);
    dialog.showModal();
  };

  return (
    <>
      <a
        aria-label={`${labels.open}: ${alt}`}
        className="diagram-viewer-open absolute inset-x-0 top-0 z-[2] block aspect-video cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
        href={src}
        onClick={open}
      >
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 bg-[var(--bg-main)]/90 px-2 py-1 font-mono text-[0.6rem] tracking-[0.12em] text-[var(--text-primary)] uppercase"
        >
          {labels.open}
        </span>
      </a>
      <dialog
        aria-label={alt}
        className="diagram-viewer m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-[#0d0a09] p-0 text-[#f3e6da] backdrop:bg-black/80"
        onClose={() => setZoomed(false)}
        ref={dialogRef}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-end gap-3 px-4 py-3 font-mono text-[0.68rem] tracking-[0.12em] uppercase">
            <button
              aria-pressed={zoomed}
              className="min-h-11 border border-current/40 px-4 uppercase hover:border-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              onClick={() => setZoomed((value) => !value)}
              type="button"
            >
              {zoomed ? labels.zoomOut : labels.zoomIn}
            </button>
            <button
              autoFocus
              className="min-h-11 border border-current/40 px-4 uppercase hover:border-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              {labels.close}
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto overscroll-contain px-4 pb-4" tabIndex={0}>
            <Image
              alt={alt}
              className={zoomed ? "block h-auto w-[200%] max-w-none bg-white" : "mx-auto block h-full w-full object-contain"}
              height={height}
              sizes={zoomed ? "200vw" : "100vw"}
              src={src}
              width={width}
            />
          </div>
        </div>
      </dialog>
    </>
  );
}
