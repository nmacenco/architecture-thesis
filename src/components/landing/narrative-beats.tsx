import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { LandingImage } from "./landing-image";
import { MediaPlaceholder } from "./media-placeholder";
import { getNarrativeBeats } from "./spatial-narrative-data";
import { landingPageManifest, type LandingSection } from "@/content/landing-page";

export async function NarrativeBeats({ section }: { section: LandingSection }) {
  const t = await getTranslations();
  const beats = getNarrativeBeats(section, landingPageManifest.sections as unknown as LandingSection[], key => t.raw(key));
  const displayed = new Set<string>();
  return (
    <div className="min-w-0">
      {beats.map((beat, index) => {
        const owned = beat.media.filter(asset => asset.owner === section.id && !displayed.has(asset.id) && (!beat.focusAssetId || asset.id === beat.focusAssetId));
        owned.forEach(asset => displayed.add(asset.id));
        return (
          <article
            className="min-w-0 scroll-mt-24 border-l-2 border-transparent py-8 pl-4 data-[spatial-active=true]:border-[var(--color-primary-base)] group-data-[enhanced=true]/spatial:py-[12vh]"
            id={beat.anchor}
            data-narrative-step={beat.id}
            key={beat.id}
          >
            <p className="mt-0 mb-4 font-sans text-xs tracking-[0.12em] text-[var(--color-primary-base)]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</p>
            {beat.title ? <h3 className="m-0 max-w-[24ch] text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.08] font-normal tracking-[-0.035em] [overflow-wrap:anywhere]">{beat.title}</h3> : null}
            {beat.body ? <p className="mt-5 mb-0 max-w-[42rem] text-base leading-[1.75] text-[var(--text-secondary)] [overflow-wrap:anywhere]">{beat.body}</p> : null}
            {owned.length ? (
              <div className="mt-7 grid min-w-0 gap-6 group-data-[enhanced=true]/spatial:sr-only" data-narrative-figures>
                {owned.map(asset => (
                  <figure className="m-0 min-w-0" data-asset={asset.id} key={asset.id}>
                    {asset.approved && asset.src ? (
                      <LandingImage key={asset.src} src={asset.src} alt={asset.description} sizes="(max-width: 767px) 100vw, 84vw" credit={asset.credit} unavailableLabel={t("landing.media.unavailableLabel")} />
                    ) : (
                      <>
                        <div className="relative grid aspect-video min-w-0 overflow-hidden [&>div]:min-h-0" aria-hidden="true"><MediaPlaceholder label="" className="h-full w-full" /></div>
                        <figcaption className="mt-2 text-sm leading-[1.6] text-[var(--text-secondary)]"><span className="mb-1 block text-xs uppercase">{t(asset.state === "pending" ? "landing.media.pendingLabel" : "landing.media.unavailableLabel")}</span>{asset.description}</figcaption>
                      </>
                    )}
                  </figure>
                ))}
              </div>
            ) : null}
            {beat.id === "proposal:silos-microtheatres" && beat.media[0]?.approved && beat.media[0].src ? (
              <details className="mt-5 min-w-0" data-diagram-enlargement>
                <summary className="min-h-11 cursor-pointer py-3 text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">{t("landing.media.enlargeDiagramLabel")}</summary>
                <div className="mt-2 max-h-[65vh] min-w-0 overflow-auto overscroll-contain border border-[var(--border-color)] bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current" role="region" aria-label={t("landing.media.enlargedDiagramInstructions")} tabIndex={0}>
                  <div className="relative aspect-video w-[80rem]"><Image src={beat.media[0].src} alt="" aria-hidden="true" fill sizes="80rem" className="object-contain" /></div>
                </div>
              </details>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
