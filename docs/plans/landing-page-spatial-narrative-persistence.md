# Spatial narrative — persistent evidence and advancing explanations

> Status: technical implementation and integration review complete; human/editorial acceptance pending · 2026-12-03

## Goal and authority

Implement the accepted [spatial narrative direction](../decisions/2026-10-26-spatial-scroll-narrative.md)
in `programme → experience → proposal`: a reader scrolls through explanations
while the relevant architectural evidence stays in a stable visual field. At
least one drawing must remain fixed through multiple distinct explanatory steps.
A polished static sequence or an image carousel alone does not satisfy this goal.

The 2026-12-02 request explicitly delegates design, text restructuring and
narrative decisions to the implementer and requests a separate branch. This
removes the previous prohibition on splitting/relocating existing paragraphs as
an implementation prerequisite. Do not ask again for permission to perform those
scoped editorial operations. Preserve factual meaning and provisional status;
the delegation does not verify thesis facts, circulation, rights or publication.

The subsequent `$execute-plan` request authorizes all six phases and intermediate
continuation on this branch. Design and scoped narrative/source-order changes
remain delegated. Human/editorial/publication acceptance is recorded separately;
execution does not authorize staging, commits, pushing or deployment.

## Branch, baseline and relationship to earlier work

- Branch created and selected: `feat/spatial-narrative-persistence`.
- Base: `251cf8a` (`feat: Add closing-flow integration review and enhance landing sections`),
  from `feat/proposal-spatial-flow`. The working tree and index were clean before
  branch creation; the completed closing work is already in that base.
- Preserve the original branch. Do not reset, rebase, stage, commit, push or deploy
  as part of this planning request. Recheck local/index changes before execution.
- The [earlier spatial-flow plan](landing-page-spatial-flow-prototype.md),
  [storyboard disposition](landing-page-spatial-flow-storyboard.md#persistence-experiment-disposition),
  and [technical review](../reviews/spatial-flow-2026-11-29.md) record the static
  baseline and the prior persistence deferral. They are historical evidence,
  not instructions to defer this newly requested implementation again.
- The [closing plan](landing-page-closing-sections.md) remains delivered technical
  work with separate human acceptance. It is not reopened by this plan.

This is Tier 1 functional/content/i18n/accessibility/UX work. Requirements come
from [AGENTS.md](../../AGENTS.md), [plan conventions](plan-conventions.md), the
[architecture overview](../architecture/overview.md),
[localization](../architecture/content-and-localization.md),
[data model](../architecture/data-model.md),
[configuration](../architecture/config-env.md),
[security](../architecture/security-permissions.md),
[testing](../architecture/testing.md), [section profiles](../features/landing-page-sections.md),
[landing feature](../features/architecture-thesis-landing.md),
[media delivery](../features/landing-media-delivery.md), and
[design contracts](../design/README.md).

Graph discovery used project `tesis-ro`, fast generation
`2026-09-07T16:11:58Z`, Verify tier with direct-source fallback. Symbol results
were incomplete for current modules; coverage reported changed/untracked source
metadata and excluded tests. The graph links `ScrollNarrative` to `Home`, but its
current behavior and composition were checked in exact source. Target modules,
data helpers/tests, current route/registry, media/motion helpers, manifest and
catalogs were read directly. No architecture claim depends on graph completeness.
No app, browser or dependency installation was started for planning.

## Current contracts and bounded scope

| ID | Current contract | Planned responsibility |
| --- | --- | --- |
| `programme` | Enabled, nav excluded, anchor `programme`, namespace `landing.programme`; four premises, six buildings, two unverified areas, approved masterplan and axonometry | Explain the ensemble through drawings and grouped uses; pass the axonometry into experience |
| `experience` | Enabled, nav included, anchor `experience`, namespace `landing.experience`; five groups, seven conceptual names, required pending `journey-circulation` | Explain shared occupation while retaining the ensemble reference; keep differentiated circulation explicitly unresolved |
| `proposal` | Enabled, nav included, anchor `proposal`, namespace `landing.proposal`; seven approved scenes, four space explanations, three pending technical drawings | Turn overview into architectural evidence; first deliver the fixed silos drawing with several explanatory beats |
| `process` / `materiality` | Immediate enabled boundary neighbors; already implemented | Read-only entry/exit context; do not redesign them |

Section order, IDs, anchors, visibility and navigation inclusion stay intact.
Keep all nine served programme/proposal derivatives, their original ownership,
credits, alt-key references, approval states and provenance budgets. The required
circulation, plans and sections and optional elevations stay pending with no
source. Keep the physical model disabled. Do not create a route diagram from
render order or reinterpret a programme drawing as verified circulation.

Meaningful internal source order may change deliberately. Trace every existing
premise, use, room distinction and pending area to its new location; concise
rewriting and removal of redundant phrasing are allowed. The invariant is
preserved meaning and evidence, not verbatim retention of an old paragraph or
its array position. No earlier/later landing redesign, new media selection,
backend, CMS, 3D runtime, PDF/contact destination or dependency is required.

## Chosen composition and editorial treatment

### One visual field with a real explanatory sequence

Use a common light reading field across these three sections. On sufficiently
wide/tall screens, the narrative occupies the left column and a larger visual
field stays sticky on the right. Use approximately 40/60 column proportions,
subject to real typography/media review. The visual holds while its explanation
changes, then changes only when the evidence changes. Small labels and a quiet
active-step treatment provide orientation; avoid decorative paths, continuous
zoom, full-section reveals and repeated viewport-sized cards.

The target enhancement gate starts at 1,024 CSS pixels wide and 700 high, with
JavaScript and normal motion. Verify and adjust these thresholds against actual
content; do not force a cramped tablet or short window into the enhanced layout.
At smaller/shorter sizes, without JavaScript, or with reduced motion, render the
complete new narrative inline with every meaningful image and caption available.
The linear version is an intentional reading, not only the final stage image.

The proposal pilot comes first so the requested interaction becomes observable
early. The final field then spans programme → experience → proposal without
resetting into three unrelated sticky templates. Scope the shared integration
explicitly; each section's composition is still implemented under its own ID.

### Editorial storyboard and evidence ledger

These are montage instructions and stable step IDs, not approved publication
copy. Exact Spanish wording is written during execution from the cited catalog
material. Grouping by cultural role does not assign routes to user groups.

| Owner / proposed beats | Evidence that remains visible | Existing content to restructure / intended understanding |
| --- | --- | --- |
| `programme`: overview | `programme-masterplan` | `landing.programme.body` and four premises: introduce reuse, public space and the coexistence of uses without deriving a measured route |
| `programme`: `learn-and-remember`, `make-and-rehearse`, `meet-and-perform` | Same `programme-axonometry` across all three beats | Six `buildings` entries: administration/museum, workshop/restaurant, silos/theatre. Keep all original uses represented; groups are editorial lenses, not claims about adjacency. Areas stay in a compact visibly unverified datum outside the active diagram explanation |
| `experience`: `shared-ground`, `many-ways-to-inhabit` | Continue the same `programme-axonometry` across the section boundary | `landing.experience.body`, five `userGroups`, and seven `route` names, supported by programme's public-space account. Rewrite as provisional ways to occupy the ensemble; remove any wording that presents differentiated circulation as demonstrated |
| `experience`: handoff to spaces | `proposal-public-space`, held into proposal's opening explanation | Existing city/public-space/heritage-access names and `landing.proposal.body`; make the change from ensemble to inhabited view legible. This borrowed projection retains proposal ownership and its original alt/credit metadata |
| `proposal`: `silos-sound`, `silos-immersion`, `silos-microtheatres` | Same `proposal-silos` drawing through three beats | Split the current `spaces[3].description`: sound lookout, immersive experience, two microtheatres linked to the restaurant. These supported relationships supply the steps missing from the prior experiment; preserve the restaurant link and count, without inventing vertical positions or a walking itinerary |
| `proposal`: theatre exterior / hall | `proposal-theatre-exterior`, then `proposal-hall` | Use `landing.proposal.body` to explain existing facades/new volumes and the central hall. Change evidence when the subject changes; no fabricated before/after comparison |
| `proposal`: three rooms | Stable comparison of the three existing room renders | Three existing room explanations: stage/orchestra separation, central stage/360-degree audience, flexible small-format use. A fixed comparison may emphasize the discussed room without implying a route between them |
| `proposal`: technical exit | Release the enhanced field; retain compact pending drawing figures | Plans, sections and elevations remain individually identified. The actual exit leads into materiality's systems, not directly from the final room render |

The same-evidence sequences are required: axonometry through multiple uses and
into experience; silos through three uses. A highlight can be a restrained active
caption/legend. Place an overlay only after inspecting a visible source feature;
never invent coordinates, structural geometry or circulation to make it animate.
Default to complete contained 16:9 media, with the existing optional enlargement
for dense silos evidence. No animation may replace the written explanation.

Write new narrative strings in the relevant locale namespaces. Add bounded
working English translations for the new steps so the enhanced story can be
reviewed in both languages; retain `localization.en: pending` and Spanish editorial
review. This does not complete the separate English-localization plan. Legacy
reserved arrays may stay empty until their owning content migrates. Validate
stable step IDs explicitly: the current catalog parity check treats arrays as
leaves and cannot by itself prove beat correspondence.

## Proposed implementation boundaries

Server Components still own each semantic section, headings, prose and canonical
meaningful figures. Introduce a narrow `spatial-narrative.tsx` client boundary and
pure `spatial-narrative-data.ts` helper under `src/components/landing/` for the
shared stage and step selection. Names are proposed paths, not existing files.

Keep structural beat descriptors in the static manifest: a section-local optional
`narrative` with stable beat IDs, catalog references and explicit media references
`{ sectionId, assetId }`. Add `textKeys` references for new narrative copy as needed.
The final group descriptor lists only the known IDs in manifest order. Extend
`src/content/landing-page.ts` and focused validation tests; localized prose never
moves into JSON structure or TSX, and JSON never chooses arbitrary imports.
Experience may reference programme/proposal media for a projection without
creating another asset slot or changing ownership. Missing/disabled references
resolve to a complete linear reading rather than an invented asset.

For the pilot, scope the stage to proposal. Programme and experience then supply
their section-local narrative contract in separate passes. Final route composition
wraps the three prepared Server Component children in one group, selected through
the existing known-ID registry. Remove pilot-only/nested stage wrappers during
integration; the final implementation has one active stage for this passage.
Keep the three semantic section boundaries and navigation targets.

The enhanced stage is a decorative projection of canonical figures, excluded
from assistive reading and tab order. Original figures/captions remain available
to assistive technology; visually substitute them only after enhancement is ready.
Mobile/static/error modes restore the relevant inline figures. Keep the stage
outside clipped section ancestors: current modules have `overflow-hidden`, which
would otherwise defeat or constrain sticky behavior. Do not apply transforms to
the sticky ancestor. Adjust module-local utilities during the owning pass.

Use native CSS sticky for positioning and a scoped observer for step selection;
reuse the current scroll owner. Do not add a second Lenis instance, scroll hijack,
GSAP pin spacer or synthetic long timeline. Initial selection must be computed
from current geometry after reload/direct anchors; resolve overlaps deterministically
and handle reverse scroll, resize, locale changes and missing/empty steps.

Activate only after supported geometry, media decode, mounted step references
and motion preferences are known. With delayed/failed media, retain inline
captions/figures or a source-matched unavailable state; never leave the previous
image attached to new text. Failure must not alter manifest selection approval.
Use existing derivative URLs, no loading priority for this below-fold passage,
and bounded current/next visual preparation. Measure requests/transfer and avoid
fetching every duplicate image eagerly.

A live switch to reduced motion or a smaller/shorter viewport must tear down
observers/listeners, cancel pending frame/load callbacks, clear active-state
classes and restore complete inline reading without blank spacers. Re-entry
must recompute the current beat, not reuse stale state. Unmount cleans up fully.
Preserve the existing Lenis stop/reset-before-destroy regression. New helper and
behavior tests remain meaningful in Vitest's Node environment; browser geometry
and focus are verified in the production browser, not inferred from mocks.

## Phases

### 1. Lock the narrative contract and responsive storyboard

**Purpose:** resolve the old editorial deferral using the delegated authority.

- [x] Capture the base passage with process/materiality context before changes;
  inspect the actual masterplan, axonometry and silos labels in the browser.
- [x] Write `docs/plans/landing-page-spatial-narrative-storyboard.md`: complete
  320/768/1440 compositions, before/active/exit states, source-to-step ledger,
  exact proposed Spanish copy and bounded English drafts. Include all pending
  frames and the static source order; identify deliberate deduplication.
- [x] Record the concrete structural extension and cross-section stage decision
  in `docs/decisions/2026-12-02-persistent-spatial-narrative.md`, linked to the
  accepted ADR. Scope the new decision to this passage and delegated restructuring;
  preserve previous plans/reviews as history.
- [x] Define stable descriptors and expected fallback/cleanup states before code.
  No further design/granularity approval is needed within the delegated scope.

**Files/contracts:** storyboard, new ADR, this plan, docs index/changelog; proposed
manifest/catalog contract and source order. No runtime or catalog migration yet.
**Risk:** a label-only sequence could repeat the old deferral or imply a route.
**Acceptance/checks:** each required fixed drawing has at least two distinct
supported explanatory relations (three planned); every existing meaning has a
new location; both responsive readings and pending states are represented.
Validate links and traceability. This is preparation, not implemented persistence.

### 2. Implement `proposal` and the working persistence pilot

**Primary skill:** `build-landing-section proposal`, exactly that manifest ID.

- [x] Implement the shared stage/helper with its first real use in proposal;
  migrate proposal narrative copy/descriptors and the internal source-order contract.
- [x] Keep the silos image fixed through sound, immersion and microtheatre steps.
  Preserve all seven source identities, room distinctions, complete alternatives,
  optional enlargement, technical reservations and provisional status.
- [x] Support a complete linear reading and source-matched failures. Do not
  leave English empty collections, keyboard anchors or reduced motion broken.
- [x] Update the proposal profile and media/UX contracts; replace old tests that
  require one intact positional silos paragraph with semantic coverage, explicit
  beat correspondence and ordering tests. Preserve the protections against
  explanation reassignment, missing media and duplicated pending alternatives.

**Files/contracts:** `proposal-section.tsx`, its helper/tests, new shared stage/
helper and tests, its manifest/copy entries, relevant accessor/manifest/catalog
checks, route pilot wrapper only as necessary, profile/design/storyboard/changelog.
**Risk:** sticky may be defeated by overflow, a stale visual may explain the wrong
step, or the pilot may only swap images without explaining the same evidence.
**Acceptance/checks:** in production desktop, record three active silos steps
while the same decoded drawing remains at a constant screen position (about
±2 CSS pixels) over at least half a viewport of actual scroll. The paragraphs
must visibly advance and reverse correctly. Record a clip or sequential captures,
not only a screenshot of a fixed-looking frame. Review 320/static/no-JavaScript/
reduced motion, failures, direct anchor entry and an empty/malformed locale case.
Run focused story/section/manifest/catalog/media tests and typecheck. Do not mark
this phase complete or substitute a static result if the required interaction
fails; resolve the implementation/storyboard issue within scope.

### 3. Recompose `programme` around its evidence

**Primary skill:** `build-landing-section programme`, exactly that ID.

- [x] Introduce the overview and three axonometry beats from the evidence ledger.
  Move figures/explanations into the approved new internal source order, preserving
  all six uses, four premises and both visibly unverified area figures.
- [x] Add programme descriptors and localized working copy, with canonical figures
  and a complete linear reading; prepare the grouped-stage interface without
  redesigning experience/proposal in this invocation.
- [x] Update its data/semantic regressions, module profile, storyboard and design
  contract. Validate reference identity independently of array filtering/order.

**Files/contracts:** `programme-section.tsx`, its helper/tests, its manifest and
catalog entries; shared types only if required by the established interface;
profile/design/storyboard/changelog.
**Risk:** grouping may lose a use or present unverified quantitative/geometric
claims as established. **Acceptance/checks:** six uses and four premises accounted
for once in the new ledger; both drawings retain ownership/status/alternatives;
area uncertainty stays visible. Review process → programme → experience at mobile,
tablet and desktop. Run programme/story/manifest/catalog/media checks and typecheck.
The cross-section hold is accepted only after phase 5, not by this static preparation.

### 4. Recompose `experience` as the human bridge

**Primary skill:** `build-landing-section experience`, exactly that ID.

- [x] Rewrite/split the provisional human account into shared-ground and multiple-
  occupation beats, retaining the five groups and seven conceptual names without
  asserting measured paths, differentiated access geometry or group assignments.
- [x] Reference the existing programme axonometry for continuity and proposal's
  public-space view for the handoff, using explicit owner/asset references.
  Keep `journey-circulation` as a distinct required pending figure and decision.
- [x] Add the locale/source-order and descriptor regressions, update its profile,
  composition brief, storyboard, design contracts and changelog.

**Files/contracts:** `experience-section.tsx`, its helper/tests, its manifest/
localized entries; established shared interface only as needed.
**Risk:** a borrowed overview could be mistaken for the missing circulation map.
**Acceptance/checks:** the text/marker clearly distinguishes provisional experience
from verified geometry; the circulation slot remains visible, sourced as null and
pending. No arrows/path or extra asset identity is invented. Review both handoffs
and complete static/no-JavaScript/English shapes; run experience/story/manifest/
catalog tests and typecheck. Cross-section persistence is verified in phase 5.

### 5. Integrate the continuous field across the three prepared modules

**Purpose:** make the selected chapters read as one persistent spatial account.

- [x] Add the manifest group in known enabled order and integrate its wrapper in
  `src/app/[locale]/page.tsx`, using the existing registry and Server Components.
  Replace the proposal-only wrapper with one group; keep all section anchors.
- [x] Hold the axonometry across programme's last use beat and experience's first
  beats; hold the public-space view across the experience/proposal handoff.
  Preserve the silos sequence and room comparison; release the stage at the
  technical exit without stale imagery or an empty pinned tail.
- [x] Tune reading widths, step spacing and the light field in continuous context.
  Use enough natural reading/scroll distance to make persistence observable;
  avoid a full-viewport minimum for every step and mechanical card repetition.
- [x] Verify native scroll ownership, direct anchors/reload mid-story, reverse
  scroll, re-entry, decode/failure states, locale switches, viewport changes and
  reduced-motion changes. Keep imagery and active text synchronized.

**Files/contracts:** shared stage/helper/tests, route/registry props as needed,
manifest group and focused integration tests, architecture overview/data-model/
testing docs and feature/design profiles. Module-local corrections are separate
`build-landing-section <exact-id>` steps within this authorized range.
**Risk:** duplicated stage instances, reordered landmarks, excess image requests,
background resets, focus/scroll jumps, or stale state after preference changes.
**Acceptance/checks:** recorded continuous desktop scrolling shows one field,
the same axonometry across the semantic boundary and the silos drawing across
three explanations. Mobile/static retain all evidence in meaningful order.
No stage/tab-stop duplicates, overflow, scroll trap or stranded spacer appears.
Native anchors remain visible/reachable and selection is correct on reload.
Run focused lifecycle/selection/group/SSR tests, manifest/catalog/media regressions,
and typecheck. Do not expand the effect into process or the closing sections.

### 6. Audit, verify and record the actual result

**Primary skill:** `audit-landing-flow programme → proposal`, with `process` and
`materiality` as enabled boundary context. The audit is read-only; route any
in-scope fixes back through one exact section ID or the bounded shared dependency.

- [x] Save `docs/reviews/spatial-narrative-YYYY-MM-DD.md`, covering visual grammar,
  justified repetition, source order, both transitions and the actual sticky
  behavior. Index all new docs and synchronize canonical contracts/changelog.
- [x] Inspect continuous Spanish 320/768/1440 reading, a short viewport, and widths
  around the enhancement gate; review bounded English drafts and empty-data
  failure behavior. Exercise JavaScript on/off × normal/reduced motion, live
  preference/size changes, keyboard/touch, anchors, delayed/blocked media and
  group entry/exit. Record decoded media and source-matched alternatives.
- [ ] Compare the linear and enhanced story using the same reorganized text.
  Ask independent readers what the selected drawing explains, what the next
  paragraph adds and what remains provisional; record actual answers and order
  effects when available. Do not fabricate responses or turn their absence into
  a claim of comprehension approval.
- [x] Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:coverage`, and
  `pnpm build` on Node 24, plus `pnpm media:optimize --check` and the closing
  collection `--check`. Keep both media regressions unchanged in scope/budgets.
  Record exact commands, tree reference, captures inspected and limitations.

**Files/contracts:** dated review, plan statuses, section/feature/design/architecture
contracts and dated changelog/index. No Python tooling or dependency change is planned.
**Risk:** passing static tests could again be reported as implementing the core
interaction. **Acceptance:** distinguish implemented persistence, completed
technical checks, reader comprehension, actual assistive-technology/device review
and publication. Full-plan technical delivery requires working persistent evidence;
if it cannot be delivered, report the unmet requirement rather than quietly
closing this plan with the static baseline.

## Documentation synchronization and remaining acceptance

The owning passes maintain `docs/features/landing-page-sections.md`,
`docs/features/architecture-thesis-landing.md`, `docs/design/{ui,components,ux}.md`,
and media delivery where behavior changes. The structural descriptor/client
boundary requires the overview, data-model and testing docs to describe the actual
local contract. Configuration docs change only if configuration/dependencies really
change. New ADR/storyboard/review documents are indexed and every shippable change
updates the dated changelog. Earlier static reviews remain valid only for their
recorded versions and states.

| Decision / acceptance | State |
| --- | --- |
| Separate branch and editorial/design discretion | Authorized by the 2026-12-02 request; branch created; delegated decisions implemented |
| Application execution | All six phases authorized by `$execute-plan`; technical delivery complete, separate human acceptance pending |
| Narrative montage and internal source-order changes | Delegated within this passage; no additional paragraph-splitting approval required |
| Geometry used for visual emphasis | Actual sources/legends inspected; fixed-evidence sequences implemented without invented overlays |
| Spanish factual/quote/area approval and differentiated circulation | Still editorial/unresolved; rewriting must not strengthen provisional claims |
| English narrative | Bounded working drafts allowed for this implementation; publication translation/sign-off remains pending |
| Independent comprehension and actual screen-reader/physical-device review | Evidence collected separately from automation and browser emulation; pending until actually performed |
| Rights/credits, PDF/contact and physical model | Existing decisions and disabled/pending states retained; outside implementation scope |

## Next step

Review the delivered branch and the [integration evidence](../reviews/spatial-narrative-2026-12-03.md).
Collect independent reader responses in both reading modes and actual assistive-
technology/device feedback; resolve editorial/translation/media/rights decisions
before publication. The remaining unchecked reader task is human acceptance,
not unimplemented persistence. No staging, commit or deployment was requested.

## Execution log

- Started 2026-12-02 on `feat/spatial-narrative-persistence`, base `251cf8a`; existing
  plan/index/changelog edits preserved, index initially empty. Graph generation
  remains 2026-09-07 with unknown/changed coverage; exact sources/tests read.
- Phase 1: baseline captured at 320/768/1440×900 in production Chromium with
  JavaScript off/reduced motion; all scoped images decoded, no page overflow.
  Silos legend and programme drawings inspected; exact copy/source-order ledger
  and ADR saved before application changes. Temporary artifacts:
  `/tmp/spatial-execution.F0XIl7/`.
- Phase 2 preparation: 18 focused proposal/story/manifest/catalog/media tests and
  typecheck passed. A first SSR test exposed an unresolved nested async helper;
  the server resolves that helper before returning its JSX. The scoped lint rule
  also moved geometry-dependent state updates into frame/load callbacks. These were intermediate checks; the subsequent actual browser evidence below
  establishes persistence.

- Phases 2–4: delivered proposal pilot, then programme and experience under their
  individual section IDs. All six uses/four premises/two pending areas, five
  groups/seven conceptual names, seven proposal images/room distinctions and all
  pending technical/circulation identities remain accounted for. New ES/EN steps
  and bounded English alternatives are working copy; editorial states unchanged.
- Phase 5: integrated one group across the three Server Component modules. The
  same axonometry held at 160.61px over 2014px of scroll across programme into
  experience; the same silos drawing held there over 797px and three explanations,
  including reverse navigation. Public space and room comparison also verified.
  A shared native-hash layout correction and regression resolved anchor drift.
- Phase 6 technical review: 17 viewport/locale/motion cases, live resize/preference,
  keyboard/emulated touch, delayed/failed media, no-JavaScript, unsupported API,
  actual language switch, direct/mid-story hash reload, accessible canonical
  figures and technical exit/re-entry passed in production Chromium. Report and
  temporary evidence locations are in the dated integration review. Independent
  reader responses, full screen-reader/physical-device review remain pending;
  the unchecked acceptance task is deliberately retained.
- Final application gates on Node 24.11.1/pnpm 11.1.2: lint, typecheck, 80 tests in
  25 files, configured coverage and production build passed. Both media exporter
  checks passed (nine spatial assets / three closing assets); metadata/base
  comparison preserves all non-narrative manifest fields. No staging, commit,
  push or deployment. Documentation synchronized and review closed 2026-12-03.
- Documentation close: 117 local links/anchors, changed/new document whitespace,
  six new-document index entries and `git diff --check` passed; index empty.
