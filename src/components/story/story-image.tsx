import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import { getStoryMedia, getStoryPictureSources } from "@/components/story/story-media";
import { StoryPicture } from "@/components/story/story-picture";
import type { LandingSectionId } from "@/content/landing-page";

type StoryImageProps = {
  /** Owning manifest section; a referenced asset keeps its owner. */
  sectionId: LandingSectionId;
  assetId: string;
  alt: string;
  unavailableLabel: string;
  sizes: string;
  /** Visible caption; defaults to the alternative. `null` when the owner renders its own label. */
  caption?: string | null;
  credit?: string | null;
  /** Renders a status badge on the frame and describes the image with it. */
  candidateStatus?: { id: string; label: string };
  /** Describes the image with a status marker the owner renders once for a group. */
  describedBy?: string;
  fit?: "intrinsic" | "cover";
  priority?: boolean;
  tone?: "light" | "dark";
  className?: string;
  frameClassName?: string;
};

/**
 * A prepared story derivative (`<picture>` with AVIF/WebP, or a drawing SVG)
 * with its persistent caption. The caption follows LandingImage: it stays
 * visible outside the frame and is hidden from assistive technology only when
 * it repeats the image alternative. A scene that labels the image itself
 * passes `caption={null}`; the alternative stays on the image.
 */
export function StoryImage({
  sectionId,
  assetId,
  alt,
  unavailableLabel,
  sizes,
  caption = alt,
  credit,
  candidateStatus,
  describedBy,
  fit = "intrinsic",
  priority = false,
  tone = "light",
  className = "",
  frameClassName = "",
}: StoryImageProps) {
  const media = getStoryMedia(sectionId, assetId);

  return (
    <figure className={`m-0 min-w-0 ${className}`} data-story-media={assetId}>
      <div className={`relative ${frameClassName}`}>
        {media ? (
          <StoryPicture
            {...getStoryPictureSources(media)}
            width={media.width}
            height={media.height}
            alt={alt}
            sizes={sizes}
            unavailableLabel={unavailableLabel}
            fit={fit}
            priority={priority}
            describedBy={candidateStatus?.id ?? describedBy}
          />
        ) : (
          <MediaPlaceholder
            className={fit === "cover" ? "h-full w-full" : "aspect-video w-full"}
            label={unavailableLabel}
            description={alt}
          />
        )}
        {media && candidateStatus ? (
          <span
            className="absolute right-3 bottom-3 z-[1] bg-[var(--bg-surface)]/95 px-2 py-1 text-[0.61rem] tracking-[0.09em] text-[var(--text-primary)] uppercase"
            id={candidateStatus.id}
          >
            {candidateStatus.label}
          </span>
        ) : null}
      </div>
      {caption === null ? null : (
        <figcaption
          className={`mt-2 text-xs leading-[1.5] [overflow-wrap:anywhere] ${tone === "dark" ? "text-white/80" : "text-[var(--text-secondary)]"}`}
          aria-hidden={caption === alt && !credit ? true : undefined}
        >
          <span aria-hidden={caption === alt && credit ? true : undefined}>{caption}</span>
          {credit ? <span className="mt-1 block">{credit}</span> : null}
        </figcaption>
      )}
    </figure>
  );
}
