# Closing-flow integration review — 2026-12-01

> Review started 2026-12-01; completed 2026-12-02.
> Status: implementation and scoped technical review complete; independent readers,
> full screen-reader use, physical-device and editorial/publication acceptance pending.

## Findings and scope

No blocking technical findings remain in the reviewed states. This is a bounded
review of `materiality → credits`, with `proposal` as entry context. The manifest
range contains `physical-model`, but it stays disabled and is absent from markup,
navigation, spacing, and anchors. Credits is the last enabled section. The audit
itself changed no application code; the three implementation passes preceded it.

The inline construction sheets remain too small for detailed annotations at
320 pixels. This is addressed by the complete catalog explanation and optional
native 1,280-pixel views; opening, panning, focus exit, and representative enlarged
labels were checked. It is not a claim that every legend became readable inline,
that the thesis systems are verified, or that independent readers approved them.
See [materiality's control](../../src/components/landing/materiality-section.tsx#L123).

Editorial acceptance remains open rather than being classified as a code defect:
Spanish working copy, reserved English narrative, authorship/rights/credits,
official identity, tutor, PDF/contact, and model photographs retain their existing
states. No unapproved destination or new thesis claim was introduced.

## Reference and provenance

Workspace: `/home/nicolasmacenco/NICO/tesis-ro`, based on commit
`8eaafb4d306ba36a84c4ef9f30c1b1a6026f5e61`, with this execution's unstaged changes.
The plan and draft changelog were already staged when execution began; their index
versions were preserved. No application changes were staged or committed.

Graph-first discovery confirmed project `tesis-ro`; fast generation
`2026-09-07T16:11:58Z` reported changed/untracked source metadata and excluded
tests/docs. Current components, route/registry, media/motion helpers, relevant
tests, manifest and catalogs were read directly. No current completeness claim
rests on the graph. The manifest diff contains exactly the three derivative
source paths; both locale catalogs remain byte-identical to HEAD.

Production review used local Next.js on `127.0.0.1:3100`, Node 24.11.1,
pnpm 11.1.2, Playwright 1.55.0 and Chromium 140.0.7339.16. Final production
build ID: `vsYg96Zge-0kJA4S87_Xo`. Fresh no-JavaScript,
reduced-motion baselines were captured before implementation at 320/768/1440×900,
with all three original media decoded. The [plan](../plans/landing-page-closing-sections.md)
retains their measurements, composition briefs and implementation sequence.

## Visual grammar and handoffs

| Section | Purpose and evidence | Composition, density and rhythm | Entry / exit and interaction |
| --- | --- | --- | --- |
| `proposal` (context) | Spatial images, complete explanations, three pending technical drawings | Existing dark image sequence closes with compact 16:9 reservations and captions; unchanged | The technical reservations, rather than the last render, introduce materiality's systems |
| `materiality` | Four systems, three acoustic descriptions, structure and envelope sheets | Compact stacked title/body; ruled label/description rows; separate acoustic register; full-width structure, ten-column inward envelope; two low pending reservations | Technical evidence expands after proposal and contracts before reflection. Native disclosures offer contained 1,280-pixel duplicates; no reveal opt-in |
| `reflection` | Complete human conclusion and quote, one night image | Shared light field; small introduction, dominant quote, inward 16:9 image and caption; narrower prose measure than media | Short top rule continues the technical register's reading edge; night view hands off to attribution. Static in all motion states |
| `credits` | Existing attribution, review marker, rights notices and pending destinations | Modest title, wrapping status, one/two/three-column attribution, readable notices, compact final rule on dark field | Text-only closing after the night image; native translated `#top` link with visible focus and minimum 44-pixel height |

Repetition of rules and captions is justified as a register of evidence and
status. Materiality's system rows compare construction categories; acoustic entries
compare the three halls. Neither repeats proposal's complete image journey.
Reflection and materiality share color, tokens and left reading edges, while
changing dominant evidence, type scale and density. Credits' smaller heading
ends the account without another hero. Swapping the neighboring contents would
require reconsidering each hierarchy, not just changing text or media.

At mobile/tablet/desktop, the materiality → reflection boundary has no ghost model
panel or unexplained color reset. The final dark boundary is a purposeful footer
following the night view. All three closing sections preserve DOM source order
and need no hover, pinning, scrub, animation, or JavaScript for their content.

## Browser evidence

| Scope | Exercised states and result |
| --- | --- |
| Spanish continuous reading | 320/768/1440×900, JavaScript off + reduced motion; continuous captures from proposal's technical reservations through credits inspected. Zero horizontal page overflow; all meaningful images decoded |
| Spanish runtime | Same widths with JavaScript and normal motion; 320×568 with reduced motion. Complete content, no empty lists, all closing sections opacity 1 with no transform, no page errors |
| English reserved layouts | 320/1440×900 without JavaScript + reduced motion; 320 with JavaScript + normal motion and 1440 with JavaScript + reduced motion. Figures/controls remain while system/acoustic arrays stay empty; no empty landmarks or invented translation |
| Live motion changes | All JavaScript runtime cases switch reduced → normal → reduced. Lenis classes are removed/restored appropriately; closing content remains static |
| Delayed selected media | All three selected requests held, with JavaScript on/off at 320. External captions remain visible; every image frame stays 157.5 pixels high before and after delivery, and all meaningful images decode after release |
| Blocked selected media | At 320 with JavaScript, unavailable treatments replace failed images; without JavaScript, native broken-image alternatives and external captions remain readable. Frame geometry and page containment are stable; selection approval is unchanged |
| Native enlargement / keyboard | Both sheets open/close via Enter without JavaScript at 320 and 1440; arrow-key horizontal panning stays inside the 65vh panel. A normal-motion/no-JavaScript check verifies Tab enters/exits both regions and ArrowDown pans vertically. Enlarged envelope/structure labels were inspected; the complete explanation remains outside the optional disclosure |
| Responsive changes | With JavaScript off and normal motion, widths 320/639/640/767/768/1023/1024/1279/1280/1440 retain section order, zero page overflow and no model; 320/1440 section captures inspected |
| Footer keyboard | Both locale shapes, visible keyboard focus with a solid outline, 44-pixel link height, native `#top` activation and return to the hero. PDF/contact remain text, with `#top` the footer's only link |
| Emulated touch | 390×844: both disclosures tap open/closed; CDP touch gestures pan them by 252/265 pixels without page overflow; the back-to-top link activates |
| Accessible structure | Chromium/Playwright snapshots inspected for headings, terms/definitions, figures, pending descriptions, quotation and footer text/link. Decorative thumbnails/enlarged duplicates do not create image names; this is not screen-reader sign-off |

The review inspected final continuous captures at all three main widths, mobile
and desktop section captures, English reserved layouts, enlarged drawing details,
focus states, and blocked/delayed examples. The matrix describes exercised cases,
not every combination of locale, input, viewport, motion and media state.

Temporary evidence lives under `/tmp/closing-execution.4G5dUQ/`:
`baseline.json`, `materiality.json`, `reflection.json`, `final.json`, `runtime.json`,
`supplemental.json`,
`*-{width}-continuous.png`, section/enlargement captures, and `ax-*.txt` snapshots.
This document preserves the durable findings; temporary artifacts are not committed.

Capture limitations were handled without changing the app: the first
continuous screenshot used a viewport-only clip, and a delayed no-JavaScript
capture waited on `document.fonts.ready` while selected image requests were held.
The corrected capture used a full-page clip and bypassed that harness wait after
confirming `document.fonts.status === "loaded"` (the site uses system fonts).
Timed-out captures are not counted as passes or performance evidence.

An additional combined viewport-resize/disclosure/focus/anchor diagnostic timed
out and subsequently encountered a detached element. Fresh no-JavaScript normal-
motion contexts verified `#top` with both immediate focus/Enter and a settled,
onscreen link: each reached scroll position 0 with the correct hash. The failed
combined diagnostic is not counted as a pass; its result does not establish an
application navigation defect. Normal/reduced-motion keyboard navigation was
also exercised independently of viewport mutation in the runtime matrix.

## Measured media result

Originals total 18,385,031 bytes on disk; derivatives remain 2,180,999 bytes
(2.08 MiB), with preserved source/vector hashes and separate closing budgets.
Fresh local production contexts at all three widths measured:

| Asset | Original transfer bytes | Derivative transfer bytes |
| --- | ---: | ---: |
| `material-structure` | 9,032,015 | 377,082 |
| `material-envelope` | 1,395,785 | 238,624 |
| `reflection-final` | 2,523,173 | 369,800 |
| Total | 12,950,973 | 985,506 |

The combined compressed response transfer falls by about 92.4%, including response
overhead. These are local scoped media measurements, not whole-page or mobile
network speed claims. Original sources remain intact, including reflection's
original under `/images/proposal/`. Closing-media tests now require all three
manifest sources to equal their derivative outputs. The original nine-asset
spatial-flow budget/provenance regression is unchanged.

## Commands and outcomes

Executed from the workspace above; after the initial standalone pnpm engine
warning, all ship checks used `/home/nicolasmacenco/.nvm/versions/node/v24.11.1/bin/pnpm`:

- `pnpm media:optimize --collection closing --check`: three records verified.
- `pnpm media:optimize --check`: nine spatial-flow records verified. Both
  exporter checks were repeated successfully on Node 24 during final closure.
- Materiality focused suite (section/data, physical-model, manifest, catalogs,
  closing/spatial media): 19 tests passed; typecheck passed.
- Reflection focused suite (section, manifest, catalogs, both media collections):
  14 tests passed; typecheck passed.
- Credits manifest/catalog suite: seven tests passed; typecheck passed.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:coverage`, and `pnpm build`:
  all passed on the final application tree; 65 tests across 22 files. Coverage is
  configured only for routing; its 100% report does not establish component,
  visual, or assistive-technology coverage.
- Temporary browser harnesses `baseline.cjs`, `inspect.cjs materiality`,
  `inspect.cjs reflection`, `inspect.cjs final`, `runtime.cjs`, and the scoped
  `supplemental.cjs`: successful
  scoped runs and inspected captures as described above. Production serving and
  Turbopack required sandbox exceptions for local port binding.

No dependency, exporter output/provenance, global motion runtime, catalog, or
model visibility change was needed. No Python tooling changed.

## Remaining acceptance and handoff

No additional shared-flow correction or section-local implementation is scheduled
from the reviewed evidence. Any new composition defect should return through
`build-landing-section` for the exact owning ID, followed by the affected audit
checks; publication remains separate from this technical result.

Independent reader responses were deferred until this technical batch under the
recorded user decision. They have not been fabricated or counted as received.
Full screen-reader use, physical touch devices and other browser engines remain
unverified. English editorial translation, Spanish factual/quote approval,
authorship/rights/credits, PDF/contact, and official identity/tutor decisions
remain open. The physical model stays disabled until supplied photographs and
explicit scope authorization support a separate pass.
