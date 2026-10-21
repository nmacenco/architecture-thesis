# Feature: landing-page section modules

> Status: Plan 2 in progress; first six modules extracted · Last updated: 2026-09-13

## Purpose and source of truth

This registry tracks the twelve known landing-page modules in their editorial
order. `content/landing-page.json` owns identity, order, visibility, navigation,
translation-key references, asset slots, and unresolved decisions. Visible copy
and accessible labels remain in `messages/es.json` and `messages/en.json`.

The route is being migrated from its legacy inline composition in
`src/app/[locale]/page.tsx`. Implemented modules consume the manifest and the new
`landing.*` namespaces through a typed accessor and a known-ID registry; the
remaining inline sections continue to use the legacy catalog namespaces until
their own extraction. Manifest values never select arbitrary imports.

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
  source assets. The project-relative candidate sources render through
  `next/image` as editorial previews under one persistent translated status
  marker, preserving every candidate status and pending credit without placing
  a badge over each image.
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
  declared; all three asset records keep candidate status and render as visibly
  pending editorial previews. Empty or malformed keyword collections render no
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
  meaningful and none receives loading priority. Project-relative candidate
  sources render through `next/image` as editorial previews. Separate translated
  pending markers sit with the context drawings and photograph group, and each
  candidate figure refers to its nearest marker; missing, malformed, or unavailable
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
  declared; all five asset records have candidate sources and render as
  explicitly non-final previews. Missing required slots retain unavailable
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
- **Media:** The three configured photographs render as editorial previews while
  retaining `candidate` status. Their local source ratios are approximately
  `1582:690` (Marconetti), `3:2` (Águeda), and `4:3` (San Martín), at mobile and
  desktop widths. Each image uses its translated manifest alternative, a visible
  translated pending caption associated with the image, and no loading priority.
  Pending assets still use placeholders; missing, unavailable, and malformed
  approved sources use unavailable placeholders. Only project-relative candidate
  previews or approved assets render through `next/image`. Image rights and
  credits remain unresolved; the previews are not publication-ready media.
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
  as declared; all three candidate sources render as labelled previews.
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
  alternative, and no loading priority. Project-relative candidate sources
  render as editorial previews with an individually associated, persistent
  translated pending marker; their manifest status remains `candidate` and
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
  declared; all five candidate sources render as labelled editorial previews.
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

- **Purpose and position:** Describe uses and quantities between `process` and
  `experience`. Implemented in
  `src/components/landing/programme-section.tsx` and selected by the typed
  registry.
- **Contract:** Receives the resolved `programme` manifest section and reads
  every `landing.programme` text key, its navigation-excluded `programme`
  anchor, the required masterplan and axonometry, and the section's unresolved
  decision state. `historical-and-area-claims` remains unresolved, so interior
  and exterior areas retain a visible editorial-review treatment.
- **Media:** The accepted `programme-masterplan` and `programme-axonometry`
  project-relative sources are approved and render through `next/image` as
  meaningful media. Their source view boxes are `16:9`; both retain that ratio
  at all widths with `object-contain`, translated alternatives, no loading
  priority, and pending credits. Missing required slots, unavailable records,
  and malformed approved sources preserve stable non-final placeholders.
- **Composition:** The section turns `process` reasoning into a programme
  register before the future human journey. Semantic source order is heading,
  body, premises, buildings, facts, masterplan, then axonometry. Mobile keeps
  that linear order: four premises form a compact matrix, buildings become a
  numbered ledger, areas occupy a separate terracotta datum, and drawings close
  the module. Tablet and desktop preserve the order while widening the heading,
  pairing the ledger with the quantitative column, and stepping the secondary
  axonometry inward beneath the full-width masterplan. This measured register
  and sheet sequence cannot exchange assets with the preceding staggered process
  diagrams or the following journey without a substantial layout change.
- **Behavior and semantics:** Labelled section with an `h2`, semantic premise
  list, ordered building list, definition list for facts, and meaningful figures.
  It has no controls, hover dependency, module-local animation, or JavaScript
  requirement. Reduced motion leaves the complete reading unchanged.
- **States, dependencies, tests, status:** Enabled and excluded from navigation,
  as declared. Empty or malformed locale collections create no empty landmarks;
  both required drawing identities remain stable when their records are absent.
  Uses the typed manifest accessor, shared media-state resolver and placeholder,
  plus stable programme asset IDs. Implemented with focused collection,
  required-media, manifest, unresolved-decision, and catalog-parity tests.
  Spanish copy and image descriptions remain in editorial review; English
  content is reserved pending translation. Static source-order and containment
  rules have been reviewed, but browser verification at 320 pixels, desktop
  width, and reduced motion remains pending.

### 7. `experience`

- **Purpose and position:** Human-centered “Habitar Tomba” journey between
  `programme` and `proposal`. Implemented in
  `src/components/landing/experience-section.tsx` and selected by the typed
  registry.
- **Contract:** Reads `landing.experience` text keys, the included `experience`
  anchor, and the required `journey-circulation` diagram. The `experience-narrative`
  decision remains unresolved; the visible title, groups, and route are marked
  for editorial review rather than treated as approved copy.
- **Media:** The diagram has no source and remains a meaningful translated
  placeholder, with a provisional `4:5` mobile and `16:9` desktop ratio and
  pending credit. An approved project-relative source can replace the frame.
- **Composition:** The programme's drawing sheets lead into a narrow human
  heading and group register. Mobile reads groups, a numbered city-to-halls
  route, then the diagram frame. Desktop spreads the same route across columns
  without changing its semantic order. The sequence of stops prepares the
  proposal's matching visual journey rather than repeating programme cards.
- **Behavior and semantics:** Labelled `h2` section, semantic group list,
  ordered route, and meaningful diagram state. No controls, hover dependency,
  pinning, or module-local motion; touch, keyboard, no-JavaScript, and reduced
  motion share the complete reading.
- **States, dependencies, tests, status:** Enabled and navigation-included as
  declared. Empty or malformed reserved collections create no empty lists;
  the absent required diagram retains a stable unavailable frame. Uses the typed
  manifest accessor, shared media-state resolver and placeholder. Focused data,
  manifest, locale-parity, and build checks cover the static contract. English
  copy and the diagram remain pending; browser review is outstanding.

### 8. `proposal`

- **Purpose and position:** Present the architectural intervention between
  `experience` and `materiality`. Implemented in
  `src/components/landing/proposal-section.tsx` and selected by the typed
  registry.
- **Contract:** Reads `landing.proposal` text keys, the included `proposal`
  anchor, seven route-aligned candidate scenes, two required pending drawings,
  and one optional pending elevation. `experience-narrative` remains unresolved;
  the provisional route has a visible editorial-review marker.
- **Media:** All seven local candidate SVGs have `16:9` view boxes. They render
  as meaningful editorial previews with translated alternatives and individual
  pending markers. Their candidate status and unconfirmed credits remain intact.
  Plans, sections, and optional elevations retain translated `16:9` placeholder
  frames; missing or unavailable records remain non-final.
- **Composition:** Mobile follows the route as seven numbered image stops,
  then the space descriptions and pending technical drawings. Desktop changes
  scale within that order: the public opening and theatre exterior span the
  width, transitional scenes pair, and the three hall interiors form a tighter
  concluding cluster. This expands the experience section's route into spatial
  evidence before materiality studies its construction.
- **Behavior and semantics:** Labelled `h2` section, ordered image journey,
  semantic space descriptions, and meaningful figures. The old synthetic
  comparison and long pinned scene are absent because the manifest defines no
  comparison pair. No control or motion is needed to access the full reading.
- **States, dependencies, tests, status:** Enabled and navigation-included as
  declared. Empty English route/space collections keep the fixed media IDs and
  avoid empty headings or descriptions. Uses the typed manifest accessor,
  shared media-state resolver and placeholder, plus fixed scene/drawing IDs.
  Focused data, candidate-path, manifest, locale-parity, and build checks cover
  the static contract. Pending drawings, credits, English copy, and browser
  viewport review remain open.

### 9. `materiality`

- **Purpose and position:** Explain construction and environmental systems
  between `proposal` and `physical-model`. Currently inline in
  `src/app/[locale]/page.tsx`; extraction pending.
- **Contract:** `landing.materiality`; all `textKeys`; three required and one
  optional acoustics diagram; no unresolved decision.
- **Media:** Structure, envelope, sustainability, and acoustics diagrams use
  provisional `4:3` ratios at all sizes with translated alternatives.
- **Composition:** Mobile orders systems, acoustics, then diagrams; larger widths
  may compare related details side by side without shrinking technical labels.
- **Behavior and semantics:** Semantic system/acoustic lists and figures; any
  reveal enhancement resolves to the complete static state for reduced motion.
- **States, dependencies, tests, status:** Enabled but excluded from navigation;
  structure and envelope have candidate sources; sustainability and acoustics
  remain pending. Uses editorial/list/media primitives. Planned migration; test
  empty groups, optional acoustics asset, stable keys, and diagram readability.

### 10. `physical-model`

- **Purpose and position:** Optional representation between `materiality` and
  `reflection`. A model block is currently inline in
  `src/app/[locale]/page.tsx`, but it does not honor the manifest's disabled
  state; extraction pending.
- **Contract:** `landing.physicalModel`; all `textKeys`; required `model-general`
  and optional `model-detail`. The `physical-model` decision remains unresolved.
- **Media:** Both photographs use provisional `4:3` frames and translated
  alternatives; publication rights and credits are pending.
- **Composition:** When enabled, mobile orders narrative then photographs;
  tablet/desktop may pair general and detail views. When disabled it contributes
  no visual gap or navigation target.
- **Behavior and semantics:** Static figures; reduced motion changes nothing.
  The skill must never enable this module implicitly.
- **States, dependencies, tests, status:** Disabled; all assets pending. Planned
  registry migration and legacy mismatch. Test disabled output, navigation and
  numbering continuity, optional detail absence, and future enabled behavior.

### 11. `reflection`

- **Purpose and position:** Conclude the editorial narrative between the optional
  model and `credits`. Currently inline in `src/app/[locale]/page.tsx`;
  extraction pending.
- **Contract:** `landing.reflection`; all `textKeys`; required `reflection-final`;
  no unresolved decision.
- **Media:** Final render provisional `4:5` mobile and `16:10` desktop with
  translated alternative and pending credit.
- **Composition:** Mobile orders heading, body, quote, and image; desktop may use
  a large closing image/quote composition without altering source order.
- **Behavior and semantics:** Editorial heading and blockquote; optional reveal
  becomes fully visible with reduced motion.
- **States, dependencies, tests, status:** Enabled but excluded from navigation;
  the required asset has a candidate source and remains a placeholder. Uses
  editorial/media primitives. Planned migration;
  verify missing media, quote semantics, wrapping, and static motion fallback.

### 12. `credits`

- **Purpose and position:** Close the page after `reflection` with attribution
  and approved actions. Currently rendered as the footer in
  `src/app/[locale]/page.tsx`; extraction pending.
- **Contract:** `landing.credits`; all `textKeys`; no media slots. Official title,
  authors, institution/degree, year, tutor, contact, and PDF remain governed by
  unresolved decisions. The copyright and rights notices interpolate the current
  hero author, institution, and year values so attribution remains synchronized.
- **Media:** None. Do not create asset slots outside the manifest.
- **Composition:** Mobile stacks credits and actions with touch-safe spacing;
  tablet/desktop may use columns. A bounded legal notice sits between attribution
  and actions. Long names, translated labels, and legal copy must wrap.
- **Behavior and semantics:** Page footer, translated labels, labelled back-to-top
  link, and readable copyright paragraphs. The notice reserves rights over texts,
  plans, diagrams, and renders while deliberately excluding a blanket claim over
  photographs or other images. PDF/contact remain visibly unavailable until
  destinations are approved; no placeholder destination may be presented as real.
- **States, dependencies, tests, status:** Enabled and navigation-included.
  Planned migration; verify missing destinations, disabled action semantics,
  keyboard focus, anchor behavior, and unresolved-value presentation.

## Maintenance

Use `$build-landing-section <section-id>` for one-module implementation, update,
or explicit audit. Each completed invocation updates its module profile, the
component and UX docs when their contracts change, focused tests, and the dated
changelog. Complex modules receive a dedicated feature document only when this
registry can no longer communicate their maintained contract clearly.
