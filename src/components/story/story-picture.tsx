"use client";

import { useEffect, useRef, useState } from "react";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import type { StoryPictureSources } from "@/components/story/story-media";

type StoryPictureProps = StoryPictureSources & {
  width: number;
  height: number;
  alt: string;
  sizes: string;
  unavailableLabel: string;
  fit: "intrinsic" | "cover";
  priority: boolean;
  describedBy?: string;
};

/**
 * Client leaf of StoryImage: tracks load and failure, including events that
 * fired before hydration. Without JavaScript the native picture and the
 * server-rendered caption remain the complete reading.
 */
export function StoryPicture({
  sources,
  src,
  srcSet,
  placeholder,
  width,
  height,
  alt,
  sizes,
  unavailableLabel,
  fit,
  priority,
  describedBy,
}: StoryPictureProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete) setStatus(image.naturalWidth > 0 ? "loaded" : "error");
  }, []);

  return (
    <div
      className={`relative min-w-0 overflow-hidden bg-[var(--bg-surface)] ${fit === "cover" ? "h-full w-full" : ""}`}
      data-media-frame
      data-media-status={status}
    >
      {fit === "intrinsic" ? (
        <svg className="block w-full" viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false" />
      ) : null}
      {placeholder && status !== "error" ? (
        // eslint-disable-next-line @next/next/no-img-element -- inline blur data URI; next/image adds nothing here.
        <img
          className={`absolute inset-0 h-full w-full scale-110 object-cover blur-xl motion-safe:transition-opacity motion-safe:duration-500 ${status === "loaded" ? "opacity-0" : ""}`}
          src={placeholder}
          alt=""
          aria-hidden="true"
        />
      ) : null}
      {status === "error" ? (
        <MediaPlaceholder className="absolute inset-0 h-full w-full" label={unavailableLabel} description={alt} />
      ) : (
        <picture>
          {sources.map((source) => (
            <source key={source.type} type={source.type} srcSet={source.srcSet} sizes={sizes} />
          ))}
          <img
            ref={imageRef}
            className={`absolute inset-0 h-full w-full text-[var(--text-primary)] ${fit === "cover" ? "object-cover" : "object-contain"}`}
            src={src}
            srcSet={srcSet}
            sizes={srcSet ? sizes : undefined}
            width={width}
            height={height}
            alt={alt}
            aria-describedby={describedBy}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
          />
        </picture>
      )}
    </div>
  );
}
