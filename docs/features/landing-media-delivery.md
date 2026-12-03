# Feature: spatial-flow media delivery

> Status: optimized SVG derivatives and failure/disclosure contracts technically verified; human review pending · 2026-11-29

## Scope and provenance

The two `programme` drawings and seven `proposal` scenes have separate web
exports under their owning `public/images/<section>/optimized/` directories.
The original files remain untouched. Manifest IDs, approved selection states,
credit states, alternatives, crop, view boxes, vector paths, masks, and annotation
geometry are preserved. This does not approve image rights or circulation.

[The generated provenance record](../assets/spatial-flow-media.json) identifies
each original and derivative, their SHA-256 hashes and byte sizes, the unchanged
vector-structure hash, embedded image dimensions, and encoder settings.

Run `pnpm media:optimize --section programme` or `--section proposal` to export
one section. Run `pnpm media:optimize --check` to regenerate in memory and verify
both the files and provenance without modifying them. The script does not edit
the manifest; integrate and verify one owning section at a time.

The exporter uses Sharp already installed with Next.js. It recompresses embedded
PNG rasters larger than 32 KiB as WebP at quality 88 and alpha quality 100,
without enlarging them. Maximum raster sides are 2,560 pixels for drawings and
1,920 for renders. Smaller PNGs remain byte-identical. SVG structure outside the
embedded image payloads is compared exactly, including duplicate raster uses.
No independent image service, new native toolchain, environment variable, or
runtime image transformation is introduced.

## Delivery contract

All nine files remain SVG so their existing vector annotations scale with the
browser. They contain smaller embedded images; `next/image` serves these local
SVG paths directly. The `sizes` attribute does not make an SVG response smaller:
performance comes from the prepared derivative, not assumed responsive encoding.

Budgets are at most 1 MiB per render, 2 MiB per drawing, and 10 MiB combined.
Originals total 128.18 MiB; the prepared derivatives total approximately 5.79 MiB.
Actual compressed transfer and browser fidelity must be recorded separately
from file size. Existing tiny mobile drawing legends remain a separate reading
problem; compression is not a claim that they became legible.

The initial pilot compared a masterplan and public-space render in Chromium.
Vector content remained available, unlike a blanket conversion to a flattened
bitmap. The local librsvg rasterizer does not decode these embedded WebPs in
this environment, so its blank raster previews are not browser-fidelity evidence.
Browser checks must wait for decoded media rather than treating reserved geometry
or a completed HTTP request as proof of a rendered image.

## Verification

`src/content/landing-media.test.ts` prevents restoring oversized originals to the
nine manifest slots, enforces delivery budgets, checks generated output hashes
and vector structure, and verifies that original sources remain intact.
Exporter `--check` checks deterministic regeneration. The usual manifest and
catalog tests continue to enforce identities and localization.

Review the owning sections with their enabled neighbors at mobile, tablet, and
desktop widths, both locale shapes, JavaScript on/off, and normal/reduced motion.
Runtime failure behavior and larger-scale diagram reading are verified under
separate work packages in the [spatial-flow plan](../plans/landing-page-spatial-flow-prototype.md#post-audit-remediation-sequence-2026-11-28).


## Failed and delayed media contract

The scoped `LandingImage` client boundary keeps an image's descriptive caption
visible outside the reserved 16:9 frame from server render onward. Identical
visual captions are excluded from assistive reading so the image alternative is
announced once; distinct editorial explanations and confirmed credits remain
accessible. Native image alternatives use the normal foreground color rather
than inheriting light proposal text on a white frame.

With JavaScript, load failure replaces the image with the existing translated
unavailable treatment, retaining the frame geometry. Without JavaScript, native
broken-image presentation and the complete external caption remain readable;
there is no claim that a client error handler runs in that state. Slow media
retains the same visible caption. Runtime failure never changes manifest
selection approval to editorial pending. Candidate previews keep their pending
marker and credits are not invented. Owning figures key the boundary by source.

Both `programme` and `proposal` now use this contract, integrated in separate
module passes. Technical proposal placeholders use one accessible caption and
a decorative thumbnail; they no longer repeat the caption as an image name.


## Measured export result

All nine derivatives loaded in production Chromium at 320 and 1440×900 with
JavaScript disabled and reduced motion, with zero horizontal overflow. Each
fresh context transferred 3,804,751 bytes combined (3.63 MiB). The masterplan's
423,239 transfer bytes replace the earlier 31,216,758-byte local request, about
98.6% less. On-disk originals total 134,407,006 bytes; derivatives total 6,070,185,
about 95.5% less. These are scoped media measurements, not whole-page or
mobile-network performance claims. Other sections' exports remain outside scope.

Final runtime, no-JavaScript, delayed/blocked, keyboard, emulated-touch, and
responsive evidence is recorded in the [integration review](../reviews/spatial-flow-2026-11-29.md).


## Closing media — prepared 2026-11-29, integrated 2026-12-01

The separate [closing provenance](../assets/closing-media.json) records two
materiality drawings and the reflection night render. Export each owning section
with `pnpm media:optimize --section materiality` and `--section reflection`;
verify all three with `pnpm media:optimize --collection closing --check`. An
explicit mismatched section/collection is rejected. Default exports/checks still
cover only the original nine spatial-flow files and their 10 MiB budget.
Closing media uses the same per-file limits and a separate 5 MiB combined budget.

Prepared closing derivatives total 2,180,999 bytes (2.08 MiB), versus 18,385,031
bytes (17.53 MiB) of originals: about 88.1% smaller. Their bytes match the
reviewed temporary pilots. Original/pilot comparisons at 320 and 1440 in
Chromium decoded all three images and retained the drawings' annotation geometry
and the night render's framing/lighting. This is a file-size and visual-pilot
result; no production transfer or mobile-network speed claim is made.

All three closing slots now serve their prepared derivatives through
`LandingImage`; materiality additionally offers optional native sheet enlargement.
Closing-media tests require every served source to equal its provenance output,
preventing oversized originals returning to the manifest. Source/vector hashes,
selection status, framing, and credit states remain intact.
Each integration belongs to its own section pass in the
[closing plan](../plans/landing-page-closing-sections.md). Reflection's original
remains under `/images/proposal/`; its derivative belongs to
`/images/reflection/optimized/`. No identity, status, credit, source file, crop,
or model visibility changes. Closing-media tests check all three files,
budgets, provenance, vector structure, and the cross-directory reflection source
without relaxing the existing nine-asset spatial-flow regression.

## Measured closing delivery — 2026-12-01

Fresh production Chromium contexts at 320/768/1440×900, JavaScript disabled and
reduced motion, decoded all three closing derivatives. Per-asset transfer bytes
(including response overhead) were 377,082 for structure, 238,624 for envelope,
and 369,800 for the night render: 985,506 combined (0.94 MiB), versus 12,950,973
bytes (12.35 MiB) for the corresponding originals in the same local setup, about
92.4% less. On-disk prepared bytes remain 2,180,999 (2.08 MiB); compression and
response overhead explain why transfer differs. These are scoped local media
measurements, not whole-page speed or mobile-network benchmarks.

The [closing-flow review](../reviews/closing-flow-2026-12-01.md) records the
reviewed runtime/static states and remaining human acceptance.

## Spatial narrative projections — 2026-12-02

The same nine served programme/proposal derivatives also feed the decorative
shared stage through explicit owner/asset references. No new file or inventory
entry is created and neither budget collection changes. Canonical figures remain
server-rendered; the stage prepares only selected evidence and waits for decode.
Loading/failure never pairs previous evidence with a new explanation or changes
approval. Native alternatives and captions remain in the linear reading; media
load failure tears down the group enhancement. Duplicate projection URLs use the
same cacheable derivative. The
[spatial review](../reviews/spatial-narrative-2026-12-03.md) recorded nine unique
existing URLs and 3,804,751 transferred bytes in one fresh local traversal;
compression/headers differ from on-disk bytes. This is not a full-page benchmark.
