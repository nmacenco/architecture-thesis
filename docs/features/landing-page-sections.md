# Feature: landing-page section modules

> Status: all twelve modules extracted; spatial-flow and closing technical passes verified; human review pending · Last updated: 2026-12-02

## Purpose and source of truth

This registry tracks the twelve known landing-page modules in their editorial
order. `content/landing-page.json` owns identity, order, visibility, navigation,
translation-key references, asset slots, and unresolved decisions. Visible copy
and accessible labels remain in `messages/es.json` and `messages/en.json`.

The route composes the known section modules through
`src/components/landing/section-registry.ts`. Each implemented module reads its
manifest entry and the `landing.*` namespaces through the typed accessor.
The optional physical model returns no markup while disabled. Manifest values
never select arbitrary imports.

## Shared module contract

Every module uses semantic single-column source order, then enhances the layout
for tablet and desktop. It must remain readable at 320 CSS pixels, reserve stable
space for media, preserve content without hover or animation, and expose keyboard
and touch alternatives for controls. Reduced motion removes smooth scrolling,
pinning, scrub-only disclosure, and continuous transforms while keeping the final
reading state.

Every module created or meaningfully updated through the section workflow defines
a content-derived composition brief: its narrative job, dominant visual evidence,
entry from the previous enabled section, handoff to the next enabled section, and
spatial distinction from both neighbors. Shared tokens and behavior provide
coherence, but complete neighboring layouts are not default templates. Contextual
mobile and desktop review applies an interchangeability check so the accumulated
landing reads as a continuous web narrative rather than as disconnected slides.
Previously extracted modules remain candidates for the cross-section flow audit.

Pending and unavailable assets render identifiable placeholders and retain their
manifest slot, translated alt-key behavior, credit state, and provisional ratio.
Only approved project-relative paths render as final media. The shared baseline
checks are manifest integrity and catalog parity in
`src/content/landing-page.test.ts` and `src/i18n/catalogs.test.ts`; each extracted
module adds focused tests in proportion to its data or interaction behavior.

## Module registry

### 1. `hero`

- **Purpose and position:** Opening identity before `concept`. Implemented in
  `src/components/landing/hero-section.tsx` and selected by the typed registry in
  `src/components/landing/section-registry.ts`; module-local presentation uses
  colocated Tailwind utilities.
- **Contract:** Receives the resolved manifest section and next enabled anchor;
  reads `landing.hero` through every manifest `textKeys` reference, navigation
  metadata, and the required `hero-primary` render. Hero/credits decisions cover
  official title, authors, institution/degree, and year.
- **Media:** Meaningful primary render in a viewport-covering frame. At the
  320-pixel completion gate the provisional frame is at least `320:768`; larger
  mobile and desktop frames follow the viewport with a 48-rem/52-rem minimum,
  and the approved landscape media crops with `object-cover`. The current asset
  uses its translated alt-key description and renders through `next/image` with
  priority; credit remains pending. Pending or unavailable fallback states retain
  a stable full-cover placeholder using the complete `hero` variant instead of
  layering position/background overrides on the shared default.
- **Composition:** Semantic source order is eyebrow, page title, subtitle, body,
  project metadata, media, and next-section cue. The 320-pixel/mobile layout uses
  one protected reading column in a minimum 48-rem cover, with the subtitle and
  body held by a vertical rule and metadata wrapping below a horizontal rule.
  Tablet/desktop preserves that order while expanding into an asymmetric
  12-column field: the title spans the image horizon, metadata anchors the lower
  left, and the narrative occupies a narrower right rail. This single immersive
  cover contracts into the next section's light collage-and-diagram palimpsest;
  the concept assets could not replace the hero render without rebuilding the
  composition. A strong mobile vertical scrim protects the complete reading
  column; desktop combines a vertical scrim with a left-to-right directional
  layer so the title remains legible without flattening the image's focal area.
- **Behavior and semantics:** Labelled section and page `h1`, semantic metadata
  list, meaningful media alternative, and translated link to the next enabled
  manifest anchor. There is no module animation or pointer-only behavior;
  reduced motion changes nothing and the full reading remains available without
  JavaScript. Small supporting text uses high-opacity white over the protected
  image zones, while the title shadow only reinforces the scrim rather than
  serving as the primary contrast mechanism.
- **States, dependencies, tests, status:** Enabled and navigation-excluded as
  declared; the required asset is approved. Disabled returns no module; pending
  and candidate media use a placeholder,
  unavailable/malformed approved media use an unavailable placeholder, and
  approved sourced media renders as an image. Uses
  `src/content/landing-page.ts` and the Tailwind-styled shared media
  placeholder.
  Implemented; accessor/order and media-state branches have focused tests.
  Browser viewport review remains required before publication. Official title,
  authors, institution/degree, and year remain unresolved editorial decisions,
  so the module visibly labels its editorial details as pending confirmation.

### 2. `concept`

- **Purpose and position:** Establish the thesis idea between `hero` and `site`.
  Implemented in `src/components/landing/concept-section.tsx` and selected by
  the typed registry in `src/components/landing/section-registry.ts`.
- **Contract:** Receives the resolved `concept` manifest section and reads
  `landing.concept` through every manifest `textKeys` reference. It preserves
  the navigation-included `concept` anchor, required `concept-collage` and
  `concept-diagram`, optional `concept-existing`, and the absence of a
  section-specific unresolved decision.
- **Media:** All three slots are meaningful; none receives loading priority. The
  collage uses a tightly cropped `5:4` mobile frame and a fluid desktop evidence
  field, the diagram uses `16:10`, and the existing-fabric photograph uses
  `3:2`. These ratios are provisional display crops rather than edits to the
  source assets. The approved project-relative sources render through `next/image`.
  Image credits remain to be confirmed.
  Pending slots without a usable source render the shared placeholder with their
  translated alternatives and stable space. Approved project-relative sources
  render as final media; unavailable, missing required, malformed candidate, and
  malformed approved sources use a non-final fallback. An absent optional
  existing photograph contributes no gap.
- **Composition:** The module turns the hero's project declaration into the
  thesis operation: existing fabric and contemporary intervention coexist. Its
  primary evidence is the wide collage, with the relationship diagram as an
  analytical trace and the optional existing photograph as a memory fragment.
  Semantic source order remains heading, body, quote, keywords, then
  manifest-ordered media. At 320 pixels the text unfolds in that order before a
  full-bleed, tightly cropped collage; the diagram crosses its lower edge and the
  optional photograph steps inward at a smaller scale. Tablet and desktop
  preserve that order while compressing the introduction into an asymmetric
  field and turning the collage into the dominant spatial anchor. The diagram
  and existing photograph occupy its right edge as analytical trace and memory
  fragment. A terracotta datum line inherits energy from the hero, while the
  right-edge overlays progressively narrow the composition toward the site's
  maps and facts. Hero's single cover image and site's measured map/plan/fact set
  cannot replace these three evidence roles without rebuilding the composition,
  so the module is not an interchangeable heading-copy-media shell.
- **Behavior and semantics:** Labelled section with an `h2`, blockquote,
  semantic keyword list, and figures for meaningful media. There are no module
  controls or pointer-only behavior. Reduced motion does not remove content,
  and the complete source-order reading works without JavaScript; the existing
  shared scroll reveal may enhance entry only.
- **States, dependencies, tests, status:** Enabled and navigation-included as
  declared; all three sourced assets have approved selection status. Empty or malformed keyword collections render no
  empty list; missing required slots retain an unavailable placeholder; an
  absent optional photograph is omitted. Uses the
  typed manifest accessor, shared media placeholder, shared media-state
  resolver, candidate-preview guard, and stable asset IDs. Implemented with
  focused data, candidate-source validation, asset-state, manifest, and
  catalog-parity tests. English copy and keywords remain reserved
  pending editorial translation. Server-rendered `hero → concept → site` order,
  content availability, and page-width containment have been verified in both
  locales at 320×800 and 1440×1000. The Spanish route was also reviewed at both
  viewports with browser-emulated reduced motion; the complete static reading
  and media hierarchy remain available.

### 3. `site`

- **Purpose and position:** Explain urban and heritage context between `concept`
  and `references`. Implemented in `src/components/landing/site-section.tsx`,
  selected by the typed registry, and composed with the localized abstract
  `src/components/site-map.tsx` placeholder.
- **Contract:** Receives the resolved `site` manifest section and reads all
  `landing.site` text keys, its navigation-included `site` anchor, the five
  declared asset slots, and the section's unresolved-decision state.
  `historical-and-area-claims` remains unresolved, and the facts are explicitly
  labelled as awaiting editorial confirmation rather than verified.
- **Media:** Regional map and location plan use provisional `4:3` ratios;
  the aerial uses `16:9`, and historical/current views use `3:2`. All are
  meaningful and none receives loading priority. Approved project-relative sources
  render through `next/image`; missing, malformed, or unavailable
  slots retain the local map abstraction or shared placeholder. Maps and plans
  use contained framing while photographs may crop to their evidence frame.
  Credits remain pending.
- **Composition:** Semantic source order is heading, body, conditions, regional
  map, location plan, facts, and photographs. The 320-pixel/mobile layout is a
  single column. Tablet and desktop enhance the same order with a measured
  map/plan pair, a full-width aerial orientation, and an equal historical/current
  comparison without changing source order. The closing space after the photo
  comparison is shorter than the opening space, handing the scroll into the
  precedent register instead of producing a long blank boundary.
- **Behavior and semantics:** Labelled section with an `h2`, semantic condition
  list, figures, and `dl` facts whose `dt` precedes `dd` in source order. There
  are no controls or pointer-only behavior. The SVG lines may use the existing
  scroll reveal, remain fully drawn without JavaScript, and remain static when
  reduced motion bypasses the shared scroll runtime.
- **States, dependencies, tests, status:** Enabled and navigation-included as
  declared; all five sourced assets have approved selection status. Missing required slots retain unavailable
  placeholder space, while an absent optional aerial is omitted without a gap.
  Empty or malformed condition/fact collections create no empty list or
  definition-list landmarks. Uses the typed manifest accessor, media-state
  resolver, media placeholder, SiteMap, and stable asset IDs. Implemented with
  focused collection, candidate-source validation, optional/required-media,
  manifest, unresolved-decision, and catalog-parity tests. Browser review at
  320-pixel
  mobile and desktop widths remains pending because this environment has no
  browser runner; English content collections remain reserved pending editorial
  translation.

### 4. `references`

- **Purpose and position:** Present precedents between `site` and `process`.
  Implemented in `src/components/landing/references-section.tsx` and selected by
  the typed registry.
- **Contract:** Receives the resolved `references` manifest section and reads
  every `landing.references` text key, the navigation-excluded `references`
  anchor, three required reference photographs, and the section's unresolved
  decision state. Catalog items are positionally associated with the fixed
  manifest order, while the manifest asset IDs provide stable card identities.
  `reference-credits` remains unresolved.
- **Media:** The three configured photographs have approved selection status. Their local source ratios are approximately
  `1582:690` (Marconetti), `3:2` (Águeda), and `4:3` (San Martín), at mobile and
  desktop widths. Each image uses its translated manifest alternative and no loading priority.
  Pending assets still use placeholders; missing, unavailable, and malformed
  approved sources use unavailable placeholders. Only project-relative candidate
  previews or approved assets render through `next/image`. Image rights and
  credits remain unresolved despite the selection approval.
- **Composition brief:** The section turns the site's photographic and urban
  evidence into three intervention lessons, then hands those lessons to the
  process section's ordered design stages. A compact top rule continues the
  site's measured cadence at the section boundary; the introduction gives way
  to a numbered precedent register rather than repeating the site's media grid
  or the process's diagram sequence. The three lessons need individual reading
  space, so equal cards
  would make them interchangeable. Semantic source order is heading, body,
  pending-review status, then the ordered list. Each item orders its number,
  image, place, name, and lesson. At 320 pixels each entry is linear; at tablet
  and desktop widths image and lesson share a row without changing DOM order.
  Long localized values wrap within the row. The different photographic ratios
  give each entry its own visual pace without changing the order of lessons.
- **Behavior and semantics:** Labelled section with an `h2`, a semantic ordered
  list, and one labelled article per manifest asset identity. Entries with
  catalog content use their `h3` as the accessible name; reserved empty entries
  fall back to the translated media description. There are no controls, hover
  dependencies, or links because no destinations are approved. Reduced motion
  leaves all content available, and JavaScript is not required.
- **States, dependencies, tests, status:** Enabled but excluded from navigation,
  as declared; all three sourced assets have approved selection status.
  Empty or malformed catalog items do not shift later item-to-asset
  associations, and required media slots remain visible even when English
  editorial items are empty. Uses the typed manifest
  accessor, shared media state and placeholder, and fixed asset IDs. Implemented
  with focused association, candidate-path, empty/malformed-data, media-state,
  manifest,
  unresolved-decision, and catalog-parity tests. The updated register still
  needs in-context browser review at 320-pixel mobile and desktop widths, with
  reduced motion checked separately. This environment has no browser runner;
  English copy, precedent metadata, destinations, source approval, rights, and
  credits remain pending editorial review.

### 5. `process`

> 2026-12-03 (theatrical acts, Phase 1): `process` now sits alone in Act II,
> between `history` and `arc`. It renders three stages (diagnosis, heritage
> valuation, intervention criteria). The timeline stage moved to the new
> `history` section and the arc stage and principles to the new `arc` section,
> both through the shared `StageFigure`. Section order and neighbors are listed
> in the [theatrical narrative feature](theatrical-narrative.md); the contract
> below describes the earlier five-stage version.

- **Purpose and position:** Explain design reasoning between `references` and
  `programme`. Implemented in
  `src/components/landing/process-section.tsx` and selected by the typed
  registry.
- **Contract:** Receives the resolved `process` manifest section and reads every
  `landing.process` text key, the navigation-included `process` anchor, and the
  five required diagrams. Stage labels are positionally associated with the
  fixed manifest order while asset IDs provide stable identities. There is no
  section-specific unresolved decision.
- **Media:** The history, diagnosis, heritage-value, intervention, and arc
  diagrams are meaningful. All five local SVG sources are `1920 × 1080`, so
  each frame uses `16:9` at mobile and desktop widths, its translated manifest
  alternative, and no loading priority. Approved project-relative sources render as selected media;
  credits remain pending. Pending records remain placeholders; missing,
  unavailable, and malformed approved records use unavailable placeholders.
- **Composition:** Semantic source order is heading, body, five ordered stages
  with their diagrams, then the ordered arc-principle list. The 320-pixel/mobile
  layout is one column. Tablet and desktop enhance the same stage order into a
  staggered two-column sequence, while principles become three columns without
  reordering content. The numbered diagram chain converts the preceding
  reference lessons into project-specific decisions; the arc principles close
  the chain before the next section's building-and-area register.
- **Behavior and semantics:** Labelled section with an `h2`, an ordered process
  list, meaningful figures, stage headings when localized labels exist, and an
  ordered principle list. There are no controls, hover dependencies, or
  module-local animation. Reduced motion leaves the complete reading unchanged,
  and JavaScript is not required.
- **States, dependencies, tests, status:** Enabled and navigation-included as
  declared; all five sourced assets have approved selection status.
  Empty or malformed stage collections retain every required diagram without
  empty headings; empty or malformed principles create no empty list. Missing
  required slots retain unavailable
  placeholder space. Uses the typed manifest accessor, shared media-state
  resolver and placeholder, plus stable process asset IDs. Implemented with
  focused stage association, candidate-path, empty/malformed collection, manifest,
  no-unresolved-decision, and shared media-state coverage. Static tests and type
  checking pass; browser review at 320-pixel mobile and desktop widths remains
  pending because this environment has no browser runner, as does independent
  visual confirmation of the reduced-motion rendering. English copy, stages,
  principles, diagram descriptions, sources, and credits remain reserved or
  pending editorial completion.

### 6. `programme`

- **Purpose/position:** Explain the ensemble between process and experience;
  `programme-section.tsx` remains a Server Component under the known-ID registry.
  Enabled, navigation-excluded, existing `programme` anchor preserved.
- **Contract/media:** `landing.programme` and section-local narrative descriptors;
  original masterplan/axonometry IDs, derivative paths, 16:9 geometry, approved
  selection/null credits and alternative-key identities are preserved. Bounded
  English descriptions are working translations. The four
  premises and both unverified area figures remain with their pending marker.
- **Composition:** Introduction/premises → masterplan overview → three use beats
  with the axonometry → area datum. Learning/remembering, making/rehearsing and
  meeting/performance redistribute all six building uses without implying
  adjacency. The shared stage continues the axonometry into experience.
- **Behavior/semantics:** Labelled `h2`, premise list, narrative `h3` paragraphs,
  meaningful canonical figures and `dl` facts. No module reveal. Narrow/short/
  reduced-motion/no-JavaScript reading is linear; qualifying desktop uses the
  [shared persistent-field contract](spatial-narrative.md), with one canonical
  image per identity and decorative projections. Empty legacy English arrays
  create no empty lists; bounded new English steps remain working translation.
- **Evidence/status:** Data/descriptor/manifest/catalog checks and typecheck pass;
  integrated production evidence passed in the
  [spatial review](../reviews/spatial-narrative-2026-12-03.md); human acceptance remains open.
  `historical-and-area-claims`, credits and publication remain unresolved.

### 7. `experience`

- **Purpose/position:** Human bridge between programme and proposal, implemented
  in `experience-section.tsx`. Enabled, navigation-included, existing anchor.
- **Contract/media:** `landing.experience`, stable narrative beats and explicit
  programme/proposal media references. Reused projections retain their owning
  section/asset identity. Required `journey-circulation` remains pending with no
  source; it is never replaced by a supposed circulation map.
- **Composition:** Heading/review marker → shared ground/five groups → seven
  conceptual names and explicit provisional circulation statement → public-space
  handoff → compact, visibly captioned pending circulation figure. Programme's
  axonometry remains the common visual reference before the public-space view.
- **Behavior/semantics:** Labelled `h2`, narrative `h3` paragraphs, no route arrows,
  invented group assignments, hover dependency or reveal. The supported linear
  reading preserves all prose and the pending reservation. A future approved
  circulation source retains a meaningful 16:9 figure and shared failure handling.
- **Evidence/status:** Focused data/story/manifest/catalog tests and typecheck
  pass. Both production handoffs passed in the
  [spatial review](../reviews/spatial-narrative-2026-12-03.md). Bounded English
  narrative is working copy; `experience-narrative`, missing
  circulation evidence, image rights and human/publication acceptance stay open.

### 8. `proposal`

- **Purpose/position:** Architectural evidence between experience and materiality,
  implemented in `proposal-section.tsx`, enabled and navigation-included as before.
- **Contract/media:** Seven approved 16:9 scene derivatives, alternatives and
  credit states preserved; two required pending drawings and optional elevation
  remain distinct. All media references use existing owning IDs and source paths.
- **Composition:** Heading/review marker → public space → sound/immersion/two
  microtheatre silos beats → theatre facade/new-volume relation → hall → three
  room distinctions/comparison → compact pending technical exit. The former intact
  silos paragraph is deliberately restructured under the new editorial authority;
  the source ledger retains all uses/counts/restaurant relation. No walking route
  between rooms or synthetic before/after comparison is implied.
- **Behavior/semantics:** The same silos drawing remains fixed through three
  explanatory beats in the shared desktop stage. Canonical images remain once in
  the linear reading, next to the relevant explanation. A native optional silos
  enlargement retains translated controls/instructions, a focusable contained
  1280-pixel view and 65vh cap; its duplicate is decorative. Prose is complete
  while closed. Pending figures expose status/description once; approved/candidate
  technical sources retain the established media-state contract when supplied.
- **Evidence/status:** The production pilot held the same decoded image at
  160.61 CSS pixels over 797 pixels of forward scroll and back, with no overflow.
  Revised semantic/source correspondence, missing-media, English draft, data,
  manifest/catalog/media tests and typecheck pass. Shared-field integration and the browser matrix passed in the
  [spatial review](../reviews/spatial-narrative-2026-12-03.md); human acceptance is pending.
  Narrative approval, image rights/credits and pending drawings remain open.

### 9. `materiality`

- **Purpose and position:** Explain construction and environmental systems
  between `proposal` and the next enabled `reflection` section. Implemented in
  `src/components/landing/materiality-section.tsx` and selected by the typed
  registry. The disabled `physical-model` adds no intervening visual panel.
- **Contract:** `landing.materiality`; all `textKeys`; three required and one
  optional acoustics diagram; no unresolved decision.
- **Media:** The approved structure and envelope SVGs have `16:9` view boxes
  and now serve the prepared derivatives through `LandingImage`, preserving
  meaningful alternatives and external captions before JavaScript. Sustainability
  remains required/pending and acoustics optional/pending; their provisional
  `16:9` thumbnails are decorative beside visible status and distinct description.
  Credits are unconfirmed, and no media receives loading priority.
- **Composition:** Heading, body, systems, acoustics, and manifest-ordered diagrams
  retain source order. A compact, stacked technical introduction follows proposal's
  small drawing reservations. Four ruled system rows become label/description
  rows above 640 pixels; the separate acoustic register gains three columns at
  768 pixels. The structural sheet spans the evidence field; the envelope steps
  inward across ten of twelve desktop columns. Two caption-led reservations close
  the register before reflection. The composition brief/storyboard is recorded in
  the [closing plan](../plans/landing-page-closing-sections.md).
- **Behavior and semantics:** Labelled `h2`, semantic definition lists and figures,
  static entrance, persistent media captions and runtime unavailable treatment.
  Both approved sheets offer native `details` enlargements with translated names
  and instructions, focusable scrolling, a 1,280-pixel decorative duplicate and
  65vh height cap. Closed controls do not hide the complete explanation. Keyboard,
  emulated touch, no-JavaScript and reduced-motion behavior were reviewed in context;
  enlargement presence alone does not establish annotation legibility.
- **States, dependencies, tests, status:** Enabled but excluded from navigation;
  the two sourced drawings have approved selection status. Empty or malformed
  locale collections create no empty lists; missing required diagrams keep unavailable space, while
  an absent optional record creates no gap. Uses the typed manifest accessor,
  shared media state and placeholder, plus fixed diagram IDs. Focused data,
  candidate-path, manifest, locale-parity, and build checks cover the static
  contract, plus rendered pending-caption, enlargement, missing/optional-media
  and English-empty regression tests. Production visual verification is recorded
  in the closing plan/review; publication and human acceptance remain separate.

### 10. `physical-model`

- **Purpose and position:** Optional representation between `materiality` and
  `reflection`. Implemented in
  `src/components/landing/physical-model-section.tsx` and selected by the
  typed registry. The legacy inline block has been removed.
- **Contract:** `landing.physicalModel`; all `textKeys`; required `model-general`
  and optional `model-detail`. The `physical-model` decision remains unresolved.
- **Media:** Both photographs use provisional `4:3` frames and translated
  alternatives when enabled; publication rights and credits are pending. No
  source exists in the manifest, so no photograph is shown as final media.
- **Composition:** When enabled, mobile orders narrative then photographs;
  tablet/desktop may pair general and detail views. When disabled it contributes
  no visual gap or navigation target.
- **Behavior and semantics:** Static figures; reduced motion changes nothing.
  The skill must never enable this module implicitly.
- **States, dependencies, tests, status:** Disabled and absent from both
  navigation and rendered page; all assets remain pending. The component returns
  before loading translations when disabled. If enabled later, it preserves a
  required general frame and omits a missing optional detail. A focused data
  test covers disabled media selection; manifest and static-page checks cover
  output, navigation, and section continuity. Future enabled visual behavior
  remains unreviewed.

### 11. `reflection`

- **Purpose and position:** Conclude the editorial narrative between the optional
  model and `credits`. Implemented in
  `src/components/landing/reflection-section.tsx` and selected by the typed
  registry. With the model disabled, it follows `materiality` directly.
- **Contract:** `landing.reflection`; all `textKeys`; required `reflection-final`;
  no unresolved decision.
- **Media:** The approved night-render derivative preserves its `16:9` view box,
  complete framing, and translated alternative through `LandingImage`. Its
  descriptive external caption persists during delay/failure and before JavaScript;
  identical captions are excluded from assistive reading. Credit is unconfirmed
  and the image has no loading priority.
- **Composition:** Heading, body, complete quote, then image retain source order.
  A short top rule continues materiality's light field. The smaller introduction
  yields typographic priority to the quote; from 768 pixels the quote and image
  share an inward reading edge. The night view hands the account to a compact
  text-only credits footer. The closing plan records the brief/storyboard; this
  quote/image hierarchy is distinct from the ledger/drawings before it.
- **Behavior and semantics:** Labelled `h2`, semantic blockquote and figure.
  Whole-section reveal participation is removed. No controls, hover, JavaScript,
  or motion are required for the complete reading. A missing required source
  retains a stable decorative frame with visible unavailable status/description;
  runtime errors reuse the shared media contract without changing selection.
- **States, dependencies, tests, status:** Enabled but excluded from navigation;
  the required sourced asset has approved selection status. Missing or malformed
  media retains a stable unavailable frame. Uses the typed manifest accessor,
  shared media state and placeholder. Candidate-path, manifest, locale-parity,
  and build checks cover the static contract, plus rendered quote/source-order,
  persistent-caption,
  unavailable-state and reserved-English regression checks. Production review is
  recorded in the closing plan/report; editorial and publication acceptance remain
  separate.

### 12. `credits`

- **Purpose and position:** Close the page after `reflection` with attribution
  and pending actions. Implemented in
  `src/components/landing/credits-section.tsx` and selected by the typed
  registry.
- **Contract:** `landing.credits`; all `textKeys`; no media slots. Official title,
  authors, institution/degree, year, tutor, contact, and PDF remain governed by
  unresolved decisions. The copyright and rights notices interpolate the current
  credits author, institution, and year values. These currently match the hero
  catalog values; the editorial-review marker remains visible while identities
  and official names await confirmation.
- **Media:** None. Do not create asset slots outside the manifest.
- **Composition:** Mobile stacks a modest title, wrapping review marker, attribution,
  rights
  notices, pending action labels, and back-to-top. Attribution uses two columns
  at 768 pixels and three at 1024 without reordering. Shorter pauses and a
  quieter title close reflection's quote/night image rather than restarting a
  cover. Notices use readable 14-pixel text; supporting text has higher contrast.
  Long names and notices wrap within the page width.
- **Behavior and semantics:** Page footer, translated labels, labelled back-to-top
  link, and readable copyright paragraphs. The notice reserves rights over texts,
  plans, diagrams, and renders while deliberately excluding a blanket claim over
  photographs or other images. PDF/contact labels are plain pending text until
  destinations are approved; no placeholder destination is presented as real.
- **States, dependencies, tests, status:** Enabled and navigation-included.
  Empty asset list is expected. The back-to-top link has a translated name and
  visible keyboard focus. Manifest, locale-parity, static-page, and build checks
  cover the current contract. Keyboard production review passed in both locale
  shapes; Spanish emulated-touch activation passed. Physical devices, full
  screen-reader and editorial acceptance remain open. See the [closing-flow review](../reviews/closing-flow-2026-12-01.md).

## Maintenance

Use `$build-landing-section <section-id>` for one-module implementation, update,
or explicit audit. Each completed invocation updates its module profile, the
component and UX docs when their contracts change, focused tests, and the dated
changelog. Complex modules receive a dedicated feature document only when this
registry can no longer communicate their maintained contract clearly.
