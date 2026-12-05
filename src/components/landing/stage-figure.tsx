import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MediaPlaceholder } from "@/components/landing/media-placeholder";
import { getLandingMediaState } from "@/components/landing/media-state";
import { canPreviewProcessCandidate, type ProcessStage } from "@/components/landing/process-section-data";

type StageFigureProps = {
  stage: ProcessStage;
  sizes: string;
  className?: string;
};

/**
 * A research-sequence diagram (history, process or arc) with its approved,
 * candidate-preview, pending or unavailable state and optional credit.
 */
export async function StageFigure({ stage, sizes, className = "" }: StageFigureProps) {
  const t = await getTranslations();
  const { id, asset } = stage;
  const mediaState = getLandingMediaState(asset);
  const isCandidatePreview = canPreviewProcessCandidate(asset);
  const description = asset ? t(asset.altKey) : t("landing.media.missingDescription");

  return (
    <figure className={`relative m-0 grid aspect-video overflow-hidden bg-[var(--bg-surface)] ${className}`}>
      {(mediaState === "approved" || isCandidatePreview) && asset?.src ? (
        <Image
          className="object-contain"
          src={asset.src}
          alt={description}
          aria-describedby={isCandidatePreview ? `${id}-status` : undefined}
          fill
          sizes={sizes}
        />
      ) : (
        <MediaPlaceholder
          className="h-full w-full"
          description={description}
          label={t(mediaState === "unavailable" ? "landing.media.unavailableLabel" : "landing.media.pendingLabel")}
        />
      )}
      {isCandidatePreview ? (
        <figcaption
          className="absolute right-3 bottom-3 z-[1] bg-[var(--bg-surface)]/95 px-2 py-1 text-[0.61rem] tracking-[0.09em] text-[var(--text-primary)] uppercase"
          id={`${id}-status`}
        >
          {t("landing.media.pendingLabel")}
        </figcaption>
      ) : null}
      {mediaState === "approved" && asset?.credit ? (
        <figcaption className="absolute right-3 bottom-3 z-[1] bg-[var(--bg-surface)]/90 px-2 py-1 text-[0.61rem] tracking-[0.09em] uppercase">
          {asset.credit}
        </figcaption>
      ) : null}
    </figure>
  );
}
