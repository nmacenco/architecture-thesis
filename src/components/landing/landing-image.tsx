"use client";

import Image from "next/image";
import { useState } from "react";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";

type LandingImageProps = {
  src: string;
  alt: string;
  sizes: string;
  unavailableLabel: string;
  caption?: string;
  credit?: string | null;
  tone?: "light" | "dark";
  candidateStatus?: { id: string; label: string };
};

// The owning figure keys this boundary by src to reset errors on source changes.
export function LandingImage({
  src,
  alt,
  sizes,
  unavailableLabel,
  caption = alt,
  credit,
  tone = "light",
  candidateStatus,
}: LandingImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  return (
    <>
      <div
        className="relative grid aspect-video min-w-0 overflow-hidden bg-[var(--bg-surface)] [&>div]:min-h-0"
        data-media-frame
        data-media-status={status}
      >
        {status === "error" ? (
          <MediaPlaceholder
            className="h-full w-full"
            label={unavailableLabel}
            description={alt}
          />
        ) : (
          <Image
            className="object-contain text-[var(--text-primary)]!"
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            aria-describedby={candidateStatus?.id}
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
          />
        )}
        {candidateStatus ? (
          <span
            className="absolute right-3 bottom-3 z-[1] bg-[var(--bg-surface)]/95 px-2 py-1 text-[0.61rem] tracking-[0.09em] text-[var(--text-primary)] uppercase"
            id={candidateStatus.id}
          >
            {candidateStatus.label}
          </span>
        ) : null}
      </div>
      <figcaption
        className={`mt-2 text-xs leading-[1.5] [overflow-wrap:anywhere] ${tone === "dark" ? "text-white/80" : "text-[var(--text-secondary)]"}`}
        aria-hidden={caption === alt && !credit ? true : undefined}
      >
        <span aria-hidden={caption === alt && credit ? true : undefined}>{caption}</span>
        {credit ? <span className="mt-1 block">{credit}</span> : null}
      </figcaption>
    </>
  );
}
