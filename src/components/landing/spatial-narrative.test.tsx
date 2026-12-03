import Image from "next/image";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SpatialNarrative } from "./spatial-narrative";
import type { NarrativeBeat } from "./spatial-narrative-data";

describe("spatial narrative server fallback", () => {
  it("keeps canonical content and images before JavaScript without a duplicate projection", () => {
    const beat = { id: "proposal:silos-sound", title: "Sound", body: "Complete explanation", media: [{ id: "proposal-silos", owner: "proposal", src: "/images/proposal/optimized/proposal-silos.svg", description: "Silos drawing", approved: true, state: "approved", credit: null }], available: true, anchor: "proposal-silos-sound" } as NarrativeBeat;
    const html = renderToStaticMarkup(
      <SpatialNarrative beats={[beat]} label="Reading" loadingLabel="Loading image">
        <section id="proposal"><p>{beat.body}</p><Image src={beat.media[0].src!} alt={beat.media[0].description} width={100} height={56} /></section>
      </SpatialNarrative>,
    );
    expect(html).toContain('data-enhanced="false"');
    expect(html).toContain(beat.body);
    expect(html).toContain('alt="Silos drawing"');
    expect(html.match(/<img/g)).toHaveLength(1);
    expect(html).not.toContain('data-stage-asset=');
    expect(html).toMatch(/<aside[^>]*aria-hidden="true"/);
  });

  it("keeps an empty or invalid enhancement as ordinary readable content", () => {
    const html = renderToStaticMarkup(
      <SpatialNarrative beats={[]} label="Reading" loadingLabel="Loading image"><p>Static reading</p></SpatialNarrative>,
    );
    expect(html).toContain("Static reading");
    expect(html).toContain('data-enhanced="false"');
    expect(html).not.toContain('data-stage-asset=');
  });
});
