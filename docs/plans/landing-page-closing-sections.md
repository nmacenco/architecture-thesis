# Closing sections — materiality, reflection, and credits

> Status: implementation and scoped technical audit complete; human/editorial/publication acceptance pending · Last updated: 2026-12-02

## Approval and execution authority

The subsequent 2026-12-01 `$execute-plan` request authorizes this entire plan's
implementation sequence and intermediate continuation, reaffirmed by the
2026-12-02 continuation request. The preceding
`create-plan` request authorized only the draft revision. No staging, commits,
push, PR, publication, or editorial approval is authorized by execution.

The authorized implementation choices are three sequential enabled-section passes,
reuse of prepared media rather than another export project, conditional native
diagram enlargement only after a reading check, and one closing-flow audit.
The physical model remains outside the enabled batch; reserved editorial
decisions remain pending.

## Objective and relationship to the current work

Continue the landing after the spatial-flow remediation, making the transition
from architectural evidence to construction, reflection, and attribution read as
one closing passage. This document records the stage-7 implementation and
technical review. It does not enable the model, approve content, or authorize
publication.

The preceding [spatial-flow plan](landing-page-spatial-flow-prototype.md) covers
`programme → experience → proposal`. Its technical verification and this next
batch remain separate from reader comprehension and publication approval. The
user deferred reader responses until the end of the technical work on 2026-11-29.

Technical success means the three enabled sections retain their complete catalog
content and manifest identities, serve their prepared media, expose distinct
pending/failure states, and preserve a continuous readable passage from proposal
through credits at the review widths below. Browser inspection must establish
legibility, overflow containment, and usable controls; automated passes alone do
not establish those outcomes. Reader comprehension and publication acceptance
remain separate.

## Context and current evidence

This is Tier 1 work because content, localization, accessibility, UX, and
documented media behavior are affected. Canonical contracts are the
[section profiles](../features/landing-page-sections.md#9-materiality),
[media-delivery feature](../features/landing-media-delivery.md),
[content/localization policy](../architecture/content-and-localization.md),
[testing requirements](../architecture/testing.md), and
[design documents](../design/README.md). Follow
[plan conventions](plan-conventions.md) and the
[agent workflow](../features/agent-workflows.md); checked tasks below are tied
to actual execution evidence.

At revision start this selected plan was an untracked local file; no other local
changes were reported. Preserve it in place and preserve unrelated later edits.
Graph-first discovery used project `tesis-ro`, fast generation
`2026-09-07T16:11:58Z`. Coverage reported untracked/changed source metadata and
excluded docs/tests, so current modules, registry, relevant tests, catalogs,
manifest, and provenance were read directly. Graph results are not evidence of
current completeness.

At execution start, materiality and reflection used `next/image` directly and referenced
original SVGs without `LandingImage` runtime failure handling. Materiality
already had a static entrance; reflection still opted into the shared reveal.
Credits already had pending text destinations and a `#top` link. The completed
passes below distinguish those starting contracts from the resulting behavior.

## Scope and source of truth

The contiguous manifest range is `materiality → credits`. Rendered order is:

1. `materiality` — enabled; excluded from navigation.
2. `physical-model` — disabled; contributes no markup, spacing, or anchor.
3. `reflection` — enabled; excluded from navigation.
4. `credits` — enabled and included in navigation.

Include `proposal` as entry context. Credits is the final enabled section, so
there is no following section to invent. Use one `build-landing-section` manifest
ID per implementation pass. Shared media work must remain a bounded dependency.
No changes to earlier sections are implied by this plan.

The manifest and both catalogs are current truth. Older content-matrix and
release-plan snapshots still describe candidate media or routes that are not
approved; do not use them to override current statuses, navigation, or decisions.
Spanish remains in editorial review; English narrative values remain reserved.

| ID / locale namespace | Preserved source order | Enabled neighbors / boundary |
| --- | --- | --- |
| `materiality` / `landing.materiality` | Eyebrow/title, body, systems, acoustics, manifest-ordered diagrams | `proposal` → `materiality` → `reflection`; proposal exits through its three technical reservations, not its final render |
| `physical-model` / `landing.physicalModel` | No rendered content while disabled | No anchor or gap between materiality and reflection |
| `reflection` / `landing.reflection` | Eyebrow/title, body, complete quote, final figure | `materiality` → `reflection` → `credits` |
| `credits` / `landing.credits` | Eyebrow/title, review marker, attribution, rights notices, pending actions, back-to-top | Final enabled section; `#top` targets the existing hero anchor |

Preserve all manifest `textKeys`, navigation labels, asset `altKey` references,
`landing.media.*`, `landing.status.editorialReviewLabel`, and
`accessibility.backToTop`. The Spanish materiality collections contain four
systems and three acoustic entries; both English collections are empty reserved
arrays. Do not populate them to imitate the Spanish layout. New interface labels
need both locales; narrative translation remains in the
[English-localization plan](landing-page-plan-5-english-localization.md).

## Recorded starting inventory

| ID | Current state and role | Original bytes | Immediate review need |
| --- | --- | ---: | --- |
| `material-structure` | Approved selection; structural SVG | 12,644,733 | Web export, annotations, mobile reading |
| `material-envelope` | Approved selection; envelope-detail SVG | 2,384,068 | Web export and detail legibility |
| `material-sustainability` | Required, pending, no source | — | Keep a meaningful distinct reservation |
| `material-acoustics` | Optional, pending, no source | — | Preserve identity while declared; distinguish from sustainability |
| `model-general`, `model-detail` | Pending; owning section disabled | — | No implementation/enablement until photographs and scope are supplied |
| `reflection-final` | Approved selection; night-render SVG | 3,356,230 | Web export, dark detail, closing rhythm |
| `credits` | No media slots | — | Readability, pending destinations, attribution consistency |

The three selected original files total 18,385,031 bytes (17.53 MiB). Their sizes
are an inventory, not a network benchmark. Credits and usage rights remain
unconfirmed. The reflection source currently lives under `public/images/proposal/`;
do not derive original paths from the section name or substitute another render.

## Browser baseline — 2026-11-29

This is a retained historical record from the supplied plan, consistent with the
media-delivery documentation. Its temporary screenshots were not regenerated or
reinspected during the 2026-12-01 planning revision. Recreate any missing evidence
against the execution working tree before relying on it for a new visual pass.

Captured the existing Spanish closing passage in production Chromium at
320/768/1440×900, JavaScript disabled and reduced motion. The three selected
images decoded; the model produced no section/anchor; no horizontal overflow
occurred. These are baseline states, not a completed closing-flow audit. A first
capture timed out waiting for media; the repeated capture completed at all three
widths. No timed-out state is counted as a pass or a loading-speed benchmark.

| Width | Materiality height | Reflection height | Credits height | Construction drawings |
| --- | ---: | ---: | ---: | --- |
| 320 | 2,432 px | 1,133 px | 1,206 px | Both 280×158 px |
| 768 | 2,085 px | 1,223 px | 932 px | Structure 645×363; envelope 422×237 px |
| 1440 | 2,869 px | 1,694 px | 915 px | Structure 1,210×680; envelope 793×446 px |

Continuous screenshots from proposal's final technical reservations through
credits were inspected. Priorities for the individual implementation passes:

- At 320 and 768, the two pending materiality panels appear as almost identical
  textured rectangles without a legible visible status/description. Desktop
  exposes the generic status at their bottom. Restore distinct persistent
  descriptions and meaningful status in the materiality pass; asset identities
  and pending states must remain intact.
- Both construction sheets retain their annotations, but mobile display makes
  their labels too small for detailed reading. The envelope sheet is especially
  dense. Evaluate optional enlargement against actual 1,280-pixel reading and
  the complete existing systems/acoustics copy before selecting a treatment.
- Materiality and reflection both start with a heading/body split on wider
  screens. Ground their different closing roles in the composition briefs;
  changing the field color alone does not establish continuity.
- The night render provides visible lighting/heritage evidence; check dark
  detail again after export. Credits wraps long names in the recorded baseline
  and keeps PDF/contact visibly pending. Keyboard/touch back-to-top behavior
  remains a planned credits check, not a result of these screenshots.

Baseline evidence: `closing-baseline-{width}-{slice}.png` and measured
`closing-baseline.json` in the local review runtime. Captures are temporary;
this record preserves their scope, observations, and measurements. Full motion,
English, blocked-media, keyboard, physical-device, and assistive-technology
checks remain in the execution sequence below.

## Execution sequence

### Execution evidence — phase 1, 2026-12-01

Workspace: `/home/nicolasmacenco/NICO/tesis-ro`; base commit
`8eaafb4d306ba36a84c4ef9f30c1b1a6026f5e61`. The plan and its draft changelog
were already staged at execution start; their index versions are preserved.
Graph generation remains `2026-09-07T16:11:58Z`, with changed/untracked coverage;
exact current sources and relevant tests were read as fallback.

Both exporter `--check` commands passed (three closing and nine spatial-flow
records); the four media tests passed, including a repeat on Node 24.11.1.
The default standalone pnpm initially ran Node 26 and emitted an engine warning;
subsequent checks use the Node 24 installation's pnpm executable (11.1.2).

A local production server (port 3100) from the unchanged application build
provided fresh Chromium baselines at 320/768/1440×900, JavaScript disabled and
reduced motion. All three original images decoded; no page overflow or model
anchor/markup was present. Heights reproduce the historical baseline within
rounding. Fresh-context transfer bytes, including response overhead, were
9,032,015 (structure), 1,395,785 (envelope), and 2,523,173 (night render), identical
at all three widths. These are local compressed response sizes, not network-speed
measurements. The first continuous screenshot used a viewport-only clip and
failed; the corrected full-page clip succeeded. No failed capture is a pass.

Temporary artifacts: `/tmp/closing-execution.4G5dUQ/baseline.json`,
`baseline-{width}-{section}.png`, and `baseline-{width}-continuous.png`.
Mobile and desktop materiality screenshots were inspected before choosing its
composition. Captures confirm illegible small-screen annotations and clipped
pending status, justifying trial native enlargements at 1,280 pixels.

### Materiality composition brief and storyboard — before implementation

Narrative job: explain the systems behind proposal's spaces. Primary evidence is
the complete structural drawing, followed by its envelope detail. Entry follows
proposal's compact technical reservations with a short measured introduction.
A narrower title and stacked body lead into ruled system rows, then the separate
acoustic register; the drawing pair expands the evidence before two compact,
individually captioned pending reservations release into reflection.

| State | Static storyboard in preserved source order |
| --- | --- |
| 320 | Small eyebrow → two/three-line technical title → complete body → four compact system rows → three acoustic entries → contained structure/caption/native enlargement → contained envelope/caption/native enlargement → two small 16:9 reservations with visible status and distinct description |
| 768 | Same order; labels/descriptions share ruled rows, acoustics gains columns, structure spans the reading width and envelope steps inward; reservations remain caption-led |
| 1440 | Introduction stays narrower than the drawing field; system rows form a measured ledger, structure spans twelve columns and envelope ten, then two low reservations share the closing row |

There is no source-order redistribution or change in copy, ratios, identities,
navigation, status, or credit state. Empty English arrays render no lists.
Meaningful approved images retain translated alternatives and persistent captions;
pending thumbnails and enlarged duplicates are decorative. Enlargements use the
existing bilingual summary/instructions, a focusable contained scroll region,
and native disclosure. No new label or dependency is needed. This ledger/drawing
composition cannot replace proposal's image journey or reflection's quote without
reconsidering hierarchy and evidence; shared media behavior remains reusable.

### 1. Revalidate the prepared baseline and media

**Status: complete; fresh baseline and scoped media checks recorded above.**

Purpose: give the first section pass a trustworthy comparison without restarting
the completed exporter work.

- [x] Read the closing profiles, sources, catalogs, and unresolved decisions
  against the authorized execution tree. Record its reference and local changes.
- [x] Recover the baseline captures or recapture proposal's technical exit through
  credits at 320/768/1440×900 before selecting a new composition. Preserve the
  reduced-motion/no-JavaScript comparison and wait for decoded lazy media.
- [x] Run `pnpm media:optimize --collection closing --check` and the default
  `pnpm media:optimize --check`. Reuse the prepared derivatives listed below;
  change tooling or regenerate outputs only if a concrete discrepancy requires it.
- [x] Record original-source browser transfer separately from on-disk bytes for
  later comparison, with viewport/cache/encoding conditions and per-asset decodes.
  Transfer after derivative integration belongs to phases 2 and 4.

**Files/contracts:** read-only preparation uses
`scripts/optimize-landing-media.mjs`, `docs/assets/closing-media.json`, the
prepared `public/images/{materiality,reflection}/optimized/` files, and the
current manifest. Keep the existing nine-asset spatial-flow collection separate.
Budgets are already established: 2 MiB per construction sheet, 1 MiB for the
night render, 5 MiB combined; this revision does not propose increasing them.

**Risk:** expired screenshots, lazy-loading timeouts, or stale provenance could
be mistaken for current evidence. File size does not establish transfer speed or
diagram legibility.

**Checks/evidence:** both exporter checks and
`pnpm test src/content/closing-media.test.ts src/content/landing-media.test.ts`;
decoded baseline captures, source hashes, and scoped transfer records. Log actual
commands/results here during execution, not as planning results. Do not mark the
whole phase complete solely because the historical pilot exists.

### 2. Update `materiality`

**Status: implemented and technically verified; human acceptance remains open.**

- [x] Use `build-landing-section materiality`. Write its composition brief and
  storyboard first: explain how the built systems account for the spaces just
  seen, then release that technical reading toward reflection. Save the brief,
  mobile/desktop storyboard reference, and any source-order proposal here before
  changing the component.
- [x] Integrate only `material-structure` and `material-envelope` using their
  provenance `output` paths. Tighten `src/content/closing-media.test.ts` to
  require those two manifest sources to equal their prepared outputs, while
  allowing reflection's original until phase 4. Preserve source/vector hashes,
  statuses, alternatives, framing, and null credits.
- [x] Preserve heading/body, four system descriptions, three acoustic descriptions,
  and all declared diagram identities. Retain the two approved drawings and
  distinct required sustainability/optional acoustics states. Do not invent
  structural calculations, energy results, drawings, or verified performance.
- [x] Review the density and distance between descriptions and their evidence.
  Avoid repeating proposal's image journey or producing a second generic card
  grid. Any source-order redistribution must be explicitly documented first.
- [x] Reuse verified failed/delayed-media behavior. Pending media should not become
  indistinguishable large empty panels before reflection. Keep descriptions,
  status, and accessible alternatives associated once; an absent optional asset
  must not leave an unexplained gap.
- [x] Preserve the static entrance established by the current remediation. Add
  enlargement only if measured legibility requires it, with a complete static
  reading, translated labels, and keyboard/touch equivalence. First compare the
  full contained sheets and existing explanation; if enlargement helps, prefer
  the established native disclosure/contained-scroll behavior. A modal would
  introduce focus and JavaScript requirements without current evidence of need.
  A 1,280-pixel view is a trial scale, not proof that annotations are readable.
- Owned files: `src/components/landing/materiality-section.tsx`,
  `materiality-section-data.ts` and its test only when behavior changes,
  `content/landing-page.json` (these two sources only),
  `src/content/closing-media.test.ts`, and both catalogs only for needed interface
  labels. Reuse `src/components/landing/landing-image.tsx` without broadening its
  behavior by default. Update this plan's brief/evidence, materiality's module
  profile, applicable design/media-delivery docs, and changelog. Do not redesign
  proposal or reflection here.
- Exit: intact complete content and readable evidence at the reviewed scales;
  document any unresolved annotation reading as an open visual finding rather
  than accepting the presence of an enlargement control; meaningful
  pending/failure states; no overflow at 320;
  reviewed proposal → materiality → reflection in context and in both locale
  shapes, including no-JavaScript and reduced motion.

**Risk:** a smaller export can still be unreadable; grouping may detach systems
from evidence or hide the two distinct pending identities. Keep optional absent
records gap-free and preserve empty English collections without empty landmarks.

**Checks/evidence:** run materiality data, manifest, catalog, closing-media, and
spatial-flow media tests; add focused rendered-state regression coverage for the
corrected pending/failure behavior, rather than tests of class strings. Record
320/768/1440 context captures, approved-image decodes and integrated transfer
bytes, visible pending descriptions, blocked/delayed media, and accessible names.
If enlargement is introduced, record keyboard/touch opening, panning, focus exit,
no-JavaScript behavior, and overflow contained inside its panel. Apply the ship
checks and documentation synchronization below before calling this phase shipped.

### 3. Preserve the disabled `physical-model` boundary

**Status: verified disabled; enabling remains outside execution scope.**

- [x] Keep `enabled: false`, pending photographs, and the unresolved model decision.
  Do not create a panel, spacing, navigation entry, or substitute imagery.
- [x] Confirm the rendered transition remains materiality → reflection, with no
  model markup, spacing, or anchor. This verifies disabled output, not a future
  enabled composition.

If publishable photographs and an explicit instruction to enable the section
arrive, agree a scope amendment and open a separate
`build-landing-section physical-model` pass before the final integration audit.
Full-plan execution alone does not enable it. That future pass must confirm
crop/ratio, authorship, usage rights, alternatives, and neighboring transitions
against actual photos; it is not a pending task required to finish this check.

**Files/contracts:** read-only `content/landing-page.json`,
`src/components/landing/physical-model-section.tsx`, its data test, and the
section registry. No photograph, catalog, or layout work is scheduled here.

**Risk and evidence:** the principal risk is accidental scope expansion or a
ghost spacer/anchor. Run the existing physical-model data and manifest tests;
check rendered DOM/navigation for no model section, anchor, or gap. Record the
preservation result here; amend the module docs only if a real contract changes.

### 4. Update `reflection`

**Status: implemented and technically verified; human acceptance remains open.**

**Composition brief/storyboard, recorded before implementation:** the complete
quote carries the human conclusion after technical evidence; the single night
view is its visual release. Continue materiality's light field rather than
starting another colored cover. Keep the introduction at a quieter scale, then
give the quote the primary typographic weight and align the final image inward
on larger screens. Credits will follow as a compact attribution register.

| Width | Preserved static reading |
| --- | --- |
| 320 | Short top rule → eyebrow/modest heading → complete body → larger complete quote → contained 16:9 night view and external caption |
| 768 | Same order; quote shifts inward, image follows that reading edge without cropping |
| 1440 | Narrow prose introduction → broad quote pause → inward night image; no paired heading/body cover or independent viewport panel |

No source-order or copy change is proposed. All existing manifest keys, approved
selection/null credit, navigation exclusion, and missing-image fallback remain.
Use the prepared derivative with `LandingImage`; its identical caption stays
visual while the image alternative supplies the accessible description. Remove
the whole-section reveal: it adds no supported explanatory state. No browser
interaction, extra client boundary, label, priority image, or dependency is added.
The quote/image hierarchy cannot replace the preceding ledger/drawing pair or
the following attribution/footer without redesigning their content relationships.

- [x] Use `build-landing-section reflection`. Preserve the existing heading, body,
  complete quotation, and single night-render identity in source order. Record
  its composition brief and mobile/desktop storyboard reference here first.
- [x] Establish a quiet human conclusion after technical evidence, rather than
  another hero or repeated title/body/media cover. Review quote scale, image
  placement, pauses, and the handoff to the compact attribution footer.
- [x] Use the reviewed night-render derivative without changing its framing,
  meaning, or credit status. Check dark architectural detail and text contrast
  at mobile/desktop widths. Set only `reflection-final` to its provenance output
  path and require that exact integration in `src/content/closing-media.test.ts`;
  all three closing slots must now serve derivatives. Do not assign
  above-the-fold priority to this image.
- [x] Reuse `LandingImage` for the persistent caption and runtime failure contract,
  with the owning figure keyed by source. Inspect the current
  generic reveal; retain motion only if it explains the closing evidence and
  leaves an equally complete static reading.
- Owned files: `src/components/landing/reflection-section.tsx`, its one manifest
  source entry, `src/content/closing-media.test.ts`, focused media-state tests
  when behavior changes, and catalogs only for needed interface labels. Update
  this plan's brief/evidence, reflection's module profile, applicable design and
  media-delivery docs, and changelog. Credits stays read-only neighboring context.
- Exit: complete quote and image reading; no clipping or horizontal overflow;
  stable failed/delayed media; reviewed materiality → reflection → credits at
  mobile, tablet, and desktop with reduced motion and without JavaScript.

**Risk:** a color change or another oversized heading/body split can repeat
materiality's entrance; a reveal can conceal the conclusion. Image failure must
not remove the description or imply that selection approval was revoked.

**Checks/evidence:** manifest/catalog and both media-collection tests, plus
focused regression coverage for any changed failure behavior. Record night-render
decodes/transfer, dark-detail comparisons, complete quote and source order,
320/768/1440 context screenshots, and delayed/blocked media with JavaScript on
and off. Exercise normal/reduced motion and live preference changes if reveal
participation changes. Apply the delivery gates below.

### 5. Update `credits`

**Status: implemented and technically verified; editorial decisions remain open.**

**Composition brief/storyboard, recorded before implementation:** close the night
view with a compact text register. The dark footer remains a clear attribution
destination, but its title must not outweigh reflection's quote or start another
cover. Preserve title, review marker, all five attribution values, both rights
paragraphs, pending action labels, and back-to-top in their existing DOM order.

| Width | Static storyboard |
| --- | --- |
| 320 | Modest title → readable wrapping review marker → five attribution values → complete copyright/rights paragraphs → plain pending labels → 44-pixel-minimum back-to-top link |
| 768 | Same order; attribution forms two columns, notices retain one readable measure, final row wraps |
| 1440 | Compact title/review-marker row → three-column attribution register → bounded notices → pending labels and back-to-top across the closing rule |

Keep the existing dark tokens, increase supporting text contrast/readability,
and reduce the large pauses observed in the baseline. This is a footer register,
not an interchangeable media section; it owns no media or animation. The existing
native `#top` link and translated name/focus treatment are retained. Catalog
values, interpolation, decisions, destinations, and section/nav identities do
not change. No new behavior, translation, or dependency is proposed.

- [x] Use `build-landing-section credits`. Keep a readable, text-led closing that
  counterbalances reflection's night render without repeating another cover.
  Record its composition brief and mobile/desktop storyboard reference here.
- [x] Preserve all existing identity, institution, degree, year, tutor, copyright,
  and rights fields from the catalogs. Keep the visible editorial-review marker
  while official names and destinations remain unresolved. Do not infer names,
  approval, contact details, image ownership, or the presentation year from
  filenames, the system date, or previous screenshots.
- [x] Keep PDF/contact as pending text until approved real destinations are supplied.
  Do not create fake links, disabled-looking actions, forms, or new media slots.
  Preserve the distinction between rights reserved over project material and
  unconfirmed third-party photographic rights; no new legal drafting is planned.
- [x] Verify long names/legal text wrapping in both locale shapes. Exercise the
  back-to-top link by keyboard and touch, visible focus, the existing `#top`
  target, and reduced-motion scrolling.
- Owned files: `src/components/landing/credits-section.tsx`, focused regression
  tests if behavior changes, and both catalogs only for necessary evidenced
  corrections/interface labels. Update this plan's brief/evidence, credits'
  module profile, applicable design docs, and changelog. Catalog identity
  corrections require actual evidence and remain reserved editorial work.
- Exit: complete readable attribution; honest pending states; working keyboard
  and touch navigation; no invented destination or approval; reviewed together
  with reflection at narrow and desktop widths.

**Risk:** catalog values that happen to match hero can be mistaken for approved
attribution; pending destinations can acquire misleading link affordances.

**Checks/evidence:** manifest/catalog checks and rendered `/es` and `/en` footer
inspection for intact copyright interpolation, review marker, plain pending
destinations, and long-text wrapping at 320/768/1440. Record keyboard/touch
activation of `#top`, visible focus, and reduced-motion behavior; distinguish
emulated input from a physical device. Add regression tests if behavior is fixed;
apply the delivery gates below.

### 6. Audit the complete closing passage

**Status: scoped technical audit complete; independent readers and full assistive-technology/device acceptance pending.**

- [x] Use `audit-landing-flow materiality → credits` with proposal as entry context.
  Exclude the disabled model from rendered evidence. The audit is read-only;
  save findings in a dated `docs/reviews/closing-flow-YYYY-MM-DD.md` report and
  index it in `docs/README.md`. Route corrections back through one exact
  `build-landing-section` ID at a time, then repeat the affected audit checks.
- [x] Inventory each section's purpose, evidence, width, typography, media geometry,
  density, spacing, background, motion, and both handoffs. Distinguish justified
  comparison from repeated shells. Report successes as well as defects.
- [x] Review Spanish continuous reading at 320/768/1440 and reserved English layouts
  at 320/1440, including a short viewport and relevant breakpoints. Cover normal/
  reduced motion, live preference changes, JavaScript on/off, keyboard anchors,
  delayed/blocked media, and the model-disabled gap.
- [x] Inspect screenshots and accessible structure, not only DOM presence or ratio
  checks. Test actual screen-reader behavior when available; record tool/device
  limitations.
- [ ] Collect independent reader responses after the technical batch, as the user
  requested; no responses have yet been supplied and postponing them is not
  comprehension approval.
- Exit: all technical findings resolved or explicitly deferred with evidence;
  section docs, media provenance, and changelog synchronized; five repository
  quality gates pass. Record working-tree/commit reference and reviewed states.

**Files/contracts:** review report, this plan's phase statuses/evidence,
`docs/README.md`, and changelog. The audit itself changes no application code.

**Risk:** passing isolated sections or DOM checks can conceal a repeated shell,
an excessive pause, or a broken handoff. A technical deferral must carry an
explicit reason and remaining acceptance; it is not a pass.

**Acceptance evidence:** a continuous reading of proposal's actual exit through
credits, contextual screenshots and accessible structure, both locale shapes,
the recorded interaction/media/motion states above, and all five ship results
against the same final tree. Report unresolved visual/editorial/device checks
separately instead of marking the entire plan complete.

## Scoped export preparation — 2026-11-29

This retained preparation record is distinct from phase 1's pending execution
revalidation. No browser comparison was performed during this plan revision.

The reviewed pilot is now reproducible through the repository exporter, with
separate [closing provenance](../assets/closing-media.json). Materiality was
exported first, then reflection; no manifest source was changed for this batch.
The original nine-asset collection, records, and budget regression are intact.

| ID | Original bytes | Prepared bytes | Integration at preparation |
| --- | ---: | ---: | --- |
| `material-structure` | 12,644,733 | 841,439 | Pending materiality pass |
| `material-envelope` | 2,384,068 | 843,281 | Pending materiality pass |
| `reflection-final` | 3,356,230 | 496,279 | Pending reflection pass |
| Total | 18,385,031 | 2,180,999 | 88.1% smaller; 2.08 MiB prepared |

The same Sharp/WebP settings as spatial-flow exports preserve SVG content outside
embedded raster payloads exactly. Three outputs satisfy per-file limits and the
separate 5 MiB combined budget. Browser original/pilot comparisons at 320 and
1440 without JavaScript and with reduced motion decoded all three; annotation
geometry, framing, and night lighting remained recognizable. The first pilot
harness waited before bringing lazy images into view and timed out; the completed
comparison scrolled each image into view before checking decoded state. This
harness correction is not an application fix or a loading-speed result.

The prepared repository bytes match those reviewed pilots. Existing small mobile
legends remain small: export preparation does not close diagram legibility,
failed-media behavior, distinct pending descriptions, or section composition.
Production transfer was still pending at preparation; the completed result
is recorded in the execution outcome below.
`src/content/closing-media.test.ts` protects these three prepared files and their
source/vector hashes; it does not relax the nine served spatial-flow assets.

## Definition of ready and delivery boundaries

Start each module with its exact manifest selector, current files, composition
brief, source order, related decisions, and neighboring context. Assets without
sources are supported pending states, not a reason to invent or enable content.
Shared changes require focused regression tests and the full quality gates;
reversible styling does not need tests that merely repeat class strings.

## Documentation and delivery gates

For each enabled-section phase, synchronize its profile in
`docs/features/landing-page-sections.md`, the affected contracts in
`docs/design/{ui,components,ux}.md`, and the dated changelog. Phases 2 and 4 also
update `docs/features/landing-media-delivery.md` to distinguish prepared assets
from served derivatives and record transfer results. Update the broad landing
feature only if its documented behavior changes. Provenance changes only when
exported bytes change. Index every new storyboard/review document in
`docs/README.md`; no new architecture/dependency/ADR document is implied by
reusing the current static pipeline.

Use the following focused command for phase 2, then retain it for the final
regression check:

```bash
pnpm test src/components/landing/materiality-section-data.test.ts src/components/landing/physical-model-section-data.test.ts src/content/landing-page.test.ts src/i18n/catalogs.test.ts src/content/closing-media.test.ts src/content/landing-media.test.ts
```

Phases 4 and 5 run the relevant manifest/catalog/media subset plus any new
behavioral regression tests. Export checks verify files, not integration;
the strengthened closing-media assertions must prevent a served slot from
returning to its original after its owning phase. No test may weaken the nine
existing spatial-flow delivery assertions to accommodate closing media.

Before marking an application phase shipped, and again against the final audited
tree if it changed, run `pnpm lint`, `pnpm typecheck`, `pnpm test`,
`pnpm test:coverage`, and `pnpm build`. Record commands, results, working-tree
reference, browser/device conditions, screenshots inspected, and limitations in
the owning phase/review. The initial documentation-only revision validated
links, structure, scope and acceptance mapping; application and browser results
are separately recorded below and in the review.

## Remaining acceptance and reserved decisions

| Acceptance | State / resolution evidence |
| --- | --- |
| Revised phase/contract choices | Full execution authorized on 2026-12-01 and continued on 2026-12-02; technical phases delivered |
| Closing composition and diagram reading | Production 320/768/1440 context and enlarged labels inspected; inline mobile legends remain small and use optional enlargement; independent comprehension remains pending |
| Independent comprehension | Technical batch has ended; reader observations requested, none supplied yet. Keep this acceptance open until actual responses are recorded |
| Assistive technology and physical touch | Pending actual checks where available; accessible DOM and emulated input do not establish device/screen-reader sign-off |
| Spanish factual and editorial approval | Pending; existing systems, energy/acoustic claims, reflection copy, and quote are preserved working content, not newly verified thesis facts |
| English editorial translation | Pending in its separate plan; key parity, reserved arrays, and layout checks do not approve narrative translation |
| Official title, authors, institution/degree, year, tutor | Preserve unresolved manifest IDs `official-title`, `author-names`, `institution-degree`, `presentation-year`, and `tutor`; require user-supplied confirmation before correction |
| Image authorship, rights, and credits | Unconfirmed for closing assets; approved selection and optimized bytes do not establish permission or authorship |
| PDF and public contact | Preserve `thesis-pdf` and `public-contact` as unresolved and show pending text; publication of real destinations requires supplied approved values and corresponding scope |
| Physical model | `physical-model` remains unresolved and disabled; photographs plus explicit scope authorization are required for an enabled pass |

The existing English editorial-localization and final-publication plans retain
their separate scope. This closing batch does not approve Spanish facts, English
narrative, image rights, credits, PDF, public contacts, circulation, or the model.
No database, CMS, remote media service, 3D runtime, publication, or deployment is
introduced. Readers and screen-reader sign-off remain explicit evidence gates.

## Execution outcome — completed 2026-12-02

Phases 1–5 and the technical portion of phase 6 are delivered in the working tree.
The [closing-flow review](../reviews/closing-flow-2026-12-01.md) records the
bounded audit, screenshots inspected, input/media/motion states and limitations.
No code correction was needed after the final ship checks.

| Phase | Delivered evidence |
| --- | --- |
| 1 | Fresh production baseline, three original-image decodes/transfers, both exporter checks and four media tests |
| 2 | Two materiality sources integrated; scoped regression requires exact outputs; complete four systems/three acoustics; distinct visible pending captions; native keyboard/no-JavaScript enlargements; 19 focused tests and typecheck |
| 3 | Model remains disabled in manifest and absent from DOM/navigation at every reviewed width; existing data/manifest tests pass |
| 4 | Night derivative integrated and pinned by test; complete quote/source order and persistent caption; static light-field conclusion; 14 focused tests and typecheck |
| 5 | Compact readable attribution and wrapping marker; unchanged interpolation, values and plain pending destinations; keyboard/touch back-to-top; seven focused tests and typecheck |
| 6 | Continuous Spanish 320/768/1440 captures, reserved English 320/1440 layouts, short viewport, accessible structure, live motion changes, delayed/blocked media and emulated touch; independent reader and actual screen-reader/device acceptance remain open |

Final repository gates passed using Node 24.11.1 and pnpm 11.1.2:
`pnpm lint`, `pnpm typecheck`, `pnpm test` (65 tests / 22 files),
`pnpm test:coverage`, and `pnpm build` (both locale routes). Coverage is configured
only for routing and is not component/visual/accessibility coverage. Commands and
browser harness outcomes are recorded in the review. Final documentation changes
also validate relative links/anchors, checklist structure, and `git diff --check`.

Fresh local production media transfer totals 985,506 bytes (0.94 MiB), compared
with 12,950,973 bytes (12.35 MiB) for the corresponding originals: about 92.4%
less. Derivative file bytes remain 2,180,999 (2.08 MiB). All meaningful images
decoded and no reviewed closing state caused page overflow. Final Spanish
section heights (materiality / reflection / credits) are 2,218.61 / 960.08 /
1,039.58 pixels at 320, 1,986.78 / 889.94 / 632.73 at 768, and 2,488.05 /
1,350.13 / 552.69 at 1440. These measurements describe geometry and scoped local
response transfer, not comprehension, overall page speed, or mobile networks.

The manifest diff is exactly the three derivative source paths; source files,
vector hashes, IDs, selection/credit states, order, visibility, navigation,
unresolved decisions and both catalog files are preserved. No new dependency,
exporter output or shared runtime change was introduced. The pre-existing staged
plan/changelog versions remain intact; execution changes have not been staged,
committed, pushed or published.

## Next step

Collect and record independent reader responses and complete actual screen-reader
and physical-device review. Resolve editorial, translation, rights/credits and
publication decisions through their existing scopes. No additional application
implementation is scheduled from the scoped technical audit. The unchecked reader
task and reserved acceptance above prevent treating the whole plan as fully
accepted or publication-ready.
