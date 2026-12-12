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

> Rebuilt as the curtain on 2026-12-04 (theatrical acts, Phase 3). The previous
> cover composition is superseded.

- **Purpose and position:** The curtain, the only section of the `curtain` act
  (tone `dark`), before Act I. Implemented in
  `src/components/landing/hero-section.tsx` (Server Component) and selected by
  the typed registry.
- **Contract:** Reads every `landing.hero` text key, including the curtain keys
  `curtainPresents`, `curtainPlayTitle` and `curtainCue` (working copy under
  `story-working-copy` and `theatrical-vocabulary`). The backdrop comes from
  `sceneMedia.backdrop` → `{site, site-historical}` (D3): the photograph stays
  owned by `site`, with its status and credit. The hero's own `hero-primary`
  render is kept in the manifest but not shown here; the epilogue borrows it in
  Phase 7. The act list comes from the resolved acts without the curtain and
  the epilogue (`getPlayActs`).
- **Media:** The prepared 1600-px AVIF/WebP derivative of the 1885 corner,
  `fit="cover"`, the only eagerly loaded image (`fetchPriority="high"`), with a
  sepia/brightness treatment and radial + vertical scrims. No visible caption:
  the alternative stays on the image. Failure shows the unavailable placeholder
  behind the complete text.
- **Composition brief:** The narrative job is to open the play: who presents,
  the title, "una obra en cuatro actos", the four acts, then the thesis
  descriptor and the authors. Evidence: the 1885 corner, the same photograph
  that Act I closes on (the same-corner scene), so the story starts and turns
  on one place. Gesture: a theatre curtain parts over that photograph. Centered
  title over a lower ruled band (eyebrow, subtitle, body; metadata on the
  right). It hands off to the Act I card, a centered typographic pause on sepia
  paper.
- **Scene:** Under the `scene` variant (JavaScript, motion allowed, ≥ 1024×700)
  the section is 150 vh with a sticky 100 svh stage; `--p` opens the drapes over
  the first 70 %, scales and brightens the photograph, fades the "presents" line
  and the scroll cue out and the act list and lower band in from `--p` 0.55.
  Everywhere else (mobile, short windows, reduced motion, no JavaScript) the
  drapes are not rendered and the curtain is open, with every text visible.
- **Behavior and semantics:** Labelled section, page `h1`, ordered act list
  labelled "Los actos", metadata list, review marker and the translated link to
  the next enabled section. Drapes, valance and scroll cue are `aria-hidden`.
  The skip-curtain link in the chrome remains the first focus stop.
- **States, tests, status:** Disabled returns nothing; no backdrop reference
  leaves the scrims and text. Tests: source order of the complete reading,
  eager backdrop, decorative drapes and cue, reserved English, review-marker
  and link omission, disabled. Reviewed in a production browser 2026-12-04 at
  1440×900, 1920×1080, 1024×700 (scene), 390×844 and 320×640 (static), with
  reduced motion and without JavaScript, and with blocked images.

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

Phase 3 update (2026-12-04): `concept` now follows the Act I card on the
`memory` tone; the quote lives in Interlude 2. Its title tracking was relaxed to
`-0.035em` (light weight) because the self-hosted Fraunces ran words together
at the Georgia-era `-0.075em`. Composition and media are otherwise unchanged;
the three approved sheets still load their multi-MiB originals (measured in
Phase 11).

### 3. `site`

> 2026-12-12 (author review): the photographs row is gone. `site-aerial` moved
> to the `scene` group (still owned and listed here; `process` and `programme`
> stage it by reference) and `site-current` was removed from the manifest and
> catalogs (its file stays in `public/`). The conditions now sit in the body's
> column, directly under the body, instead of on a grid row after the tall
> title. Source order: heading → body → conditions → regional map / location
> plan (equal 16:9 pair) → facts with the review marker, which close the
> section. Rendered test: `site-section.test.tsx`. The media, composition and
> status notes below are superseded where they mention photographs.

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

Phase 3 update (2026-12-04): `site` closes its photographs with the
current-state pair only: the aerial (now the prepared 391 KB SVG derivative
through `StoryImage`, `md:col-span-7`) and `site-current` (`md:col-span-5`),
aligned to the bottom. `site-historical` moved to the `scene` slot group: still
owned and listed by `site`, it is staged by reference as the curtain backdrop
and the first half of the same-corner scene, so the module does not show the
1885 photograph a third time. Title tracking relaxed as in `concept`. Facts and
their review marker are unchanged. Reviewed with its neighbors on 2026-12-04
(see the theatrical acts plan, Phase 3 evidence).

### `history` (Act I, added 2026-12-03, rebuilt 2026-12-04)

- **Purpose and position:** Closes Act I after `site`, before Interlude 1.
  `src/components/landing/history-section.tsx` (Server Component), data in
  `history-section-data.ts`. Anchor `#history`, not in the index.
- **Contract:** `landing.history` keys `eyebrow`, `title`, `stage` (the sheet
  disclosure label), `eras` (seven `{id, mark, caption, verification?}`
  entries, working copy), `captionsStatus`, `confirmLabel` and the `corner.*`
  lines. Each era `era-N` pairs with the candidate crop `history-era-N`;
  malformed or duplicated entries are dropped without shifting the others.
  `sceneMedia.cornerBefore` → `{site, site-historical}` and `cornerAfter` →
  `{proposal, proposal-corner}` (candidate). Decisions: `history-captions`,
  `story-candidate-assets`, `story-working-copy`.
- **Composition brief:** Narrative job: 140 years at one corner, from the
  founding to the silent naves, ending where the project begins. Evidence: the
  seven era photographs, then the 1885 photograph and the 2026 corner render.
  Gesture: time moves sideways while the reader scrolls down, and a large year
  holds the current era; then one image is wiped into the other at the same
  framing. Entry from `site`'s facts ledger (since 2026-12-12; earlier, its
  current-state pair); exit into the dark
  Interlude 1 sentence.
- **Scene (≥ 1024×700, motion, JavaScript):** a 600 vh timeline whose sticky
  stage (`@container`) translates the era track by `--p × (100cqw − 100%)`, a
  progress rail, and a large decorative year: the controller marks the nearest
  `[data-scene-step]` with `data-current` (`getActiveStep`). Then a 250 vh corner
  scene: the render's figure is clipped from the right over the middle 70 % of
  `--p`, with a seam, scrims and the two labels "Contenedor · 1885" /
  "Contenido · 2026".
- **Static reading:** the eras are a list (one column on mobile, two from
  768 px) with mark, caption and photograph; the corner is a labelled
  side-by-side pair (stacked on mobile). Nothing is hidden behind motion.
- **States and markers:** one shared "Leyendas provisorias · fechas a
  confirmar" marker; one shared "Material visual pendiente" marker that every
  candidate crop references through `aria-describedby`; "A confirmar" on the
  three events awaiting the authors (1889, demolition, 1996); the corner render
  carries its own pending badge. The approved `process-history` sheet stays in a
  native `<details>` ("Investigación histórica") between the two scenes. An
  empty era collection renders no list; missing references omit the corner.
- **Tests:** era pairing and validation; source order, markers, decorative
  steps, the two scenes, the disclosure, the corner pair and empty states.
  Reviewed in a production browser on 2026-12-04 (see the plan's evidence).

### 4. `references`

> 2026-12-04 (theatrical acts, Phase 5): `references` is Act III's
> rehearsals; this note is the current contract, the entry below is history.
>
> - **Position:** after `arc`, before `programme`.
> - **Composition brief:** after the pinned arc readings, three precedents read
>   as rehearsal stills in one strip: from 768 px each still is as wide as its
>   photograph's ratio (Marconetti 1582:690, Águeda 3:2, San Martín
>   1351:1000) at one shared height; below each, number, place, `h3` name and
>   the lesson in light italic, as the line the project learns. Marconetti's
>   "container and content" lesson hands off to the `programme` comparison.
>   The header puts a mono "Ensayos | Referencias" line over a large title and
>   the body with the editorial-review marker at the right.
> - **Keys:** new `rehearsalsEyebrow` (working copy); items, media states,
>   credits and `reference-credits` unchanged. With English reserved the three
>   stills stay labelled by their alternatives.
> - **Tests:** `references-section.test.tsx` (order, ratios, reserved English).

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

> 2026-12-04 (theatrical acts, Phase 4): `process` is Act II · Silence. This
> block is the current contract; the 2026-12-03 note and the earlier contract
> below are history.
>
> - **Position:** after Interlude 1 and the Act II card, before Interlude 2 and
>   `arc`. Anchor `#process`, navigation-included.
> - **Narrative job and evidence:** listen to the building before changing it:
>   the current-state photograph, the approved diagnosis sheet, the valuation
>   and conservation diagrams.
> - **Source order:** the current-state figure (caption: eyebrow, "Lo que el
>   tiempo dejó", the covered area with "A confirmar"), the eyebrow, `h2` and
>   body, the working-copy marker, the diagnosis `h3` (`steps[0]`) with the
>   approved sheet and the ordered pathology list, then the valuation eyebrow
>   (`steps[1]`), the criteria `h3` (`steps[2]`) and the criteria selector.
> - **Composition brief:** the act card's "Escucharlo" is answered by a
>   full-bleed photograph that falls silent (desaturates) under the reader's
>   scroll; the section's own gesture is the decision, three large verbs that
>   the reader presses. It differs from `history` (horizontal track) and `arc`
>   (title beside one diagram, three principle cells). The heading puts the
>   body on a rule to the right instead of the concept/site two-column shell.
> - **Media:** `process-current-state` (candidate, prepared render, cover, 4:3
>   mobile, 16:9 tablet, full window in the scene; pending marker),
>   `process-diagnosis` (approved original SVG through `StageFigure`, 16:9 on
>   the dark tone because it is lettered in white), and the three criteria
>   diagrams as prepared drawings resolved through `sceneMedia`
>   (`process-intervention`, `process-heritage-value`, `site/site-aerial`),
>   intrinsic ratio with their alternatives as captions.
> - **Responsive and motion:** the scene (`scene` variant) pins the
>   photograph for 1.7 viewports, desaturating it up to 85 % while the caption
>   rises. Static (mobile, short windows, reduced motion, no JavaScript): the
>   photograph in colour with the caption below. Pathologies are one column,
>   two from 640 px, one beside the sheet from 768 px.
> - **Changed 2026-12-06** (architect review): the chooser below now offers
>   valuation → conservation → existing volumetry; see
>   [theatrical narrative](theatrical-narrative.md#architect-review-2026-12-06).
> - **Interaction:** `ProcessVerdict`: native buttons with `aria-pressed` in a
>   labelled group, keyboard and touch; one panel visible. Without JavaScript
>   the buttons are hidden and the three criteria and diagrams are listed.
> - **States:** missing derivative → the current-state scene is omitted;
>   failed image → unavailable placeholder with the alternative; malformed
>   pathologies or criteria → dropped entries (no empty list or selector);
>   missing step labels → headings omitted.
> - **Decisions:** `historical-and-area-claims` (6.545 m²),
>   `story-candidate-assets` (current state), `story-working-copy` (current
>   state lines, pathology transcription, criteria and their pairing).
> - **Tests:** `process-section-data.test.ts`, `process-section.test.tsx`,
>   manifest scene media and locale ID correspondence. Browser evidence is in
>   the [plan](../plans/landing-page-theatrical-acts.md#phase-4--interludes-and-act-ii--silence).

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

### `arc` (Act III, added 2026-12-03, rebuilt 2026-12-04)

> 2026-12-05 (prototype recovery): the reading crossing the middle of the
> window is current (`data-scene-steps="center"`), so the pinned diagram
> changes where the eye reads; the diagrams sit on the prototype's white sheet
> (margin, soft shadow); static pairs are at most 45vh high.


> 2026-12-04 (theatrical acts, Phase 5): current contract.

- **Position:** after Interlude 2, first section of Act III (no act card: the
  arch scene is the threshold), before `references`. Anchor `#arc`, excluded
  from navigation. Component `src/components/landing/arc-section.tsx`, data
  `arc-section-data.ts`.
- **Narrative job and evidence:** the reader goes through the arch: the wall
  that the silence act diagnosed becomes a threshold, then the arch is read
  three ways. Evidence: the borrowed theatre entrance render
  (`sceneMedia.throughArch` → `proposal/proposal-theatre-exterior`, approved)
  and the three arch diagrams (`process-arc` approved original SVG,
  `arc-protection` and `arc-memory` candidates, prepared drawings).
- **Source order:** eyebrow, `h2` "Atravesar el arco", the entrance figure,
  the threshold line (`caption`), the readings label (`stage`) with the shared
  candidate marker, then an ordered list of three readings, each with
  "Lectura 0n", its `h3`, description and diagram.
- **Composition brief:** Interlude 2 fades into a brick wall; a small arch at
  the bottom grows until the entrance fills the window and the line "El arco
  deja de ser muro y se vuelve umbral." lands over it. The readings then pin
  the diagram on the right while the three words step past on the left. It
  differs from `process` (a photograph that loses colour, a decision between
  verbs) and from `references` (a horizontal strip of stills). Repeating the
  text/diagram pair three times is a deliberate comparison.
- **Responsive and motion:** the arch scene is 250vh in the `scene` variant
  (mask growth over 75 %, words fade out by 42 %, line from 70 %); the readings
  are a stepped scene (≈ 80vh per reading, the current one lit, the others at
  25 %, the pinned diagram cross-fades). Static: title, the entrance in a 3:4
  arch frame (max 26 rem) and the line; the readings as pairs, side by side
  from 768 px.
- **Semantics and states:** the pinned diagram stack is `aria-hidden` with
  empty alternatives; each reading's figure keeps the manifest alternative (and
  is visually hidden only in the scene). Both candidates are described by one
  visible "Material visual pendiente" line. Readings pair by ID; with the
  English principles reserved, the three diagrams remain without text. If the
  borrowed render is not resolvable the arch frame is omitted and the line
  stays. Failed images show the unavailable state with the ratio kept.
- **Tests and status:** `arc-section-data.test.ts`, `arc-section.test.tsx`.
  Implemented; visual acceptance and copy (`story-working-copy`), candidate
  approval (`story-candidate-assets`) pending.

### 6. `programme`

> 2026-12-05 (prototype recovery): current contract for the uses. The four
> beats are a camera over the plan (`ProgrammeCamera`): centred steps on the
> left, one pinned drawing (76vh, off the right edge, no card) on the right;
> beat 1 shows the whole masterplan, beats 2–4 pan and zoom the axonometry to
> the naves they name (manifest `focus`). Static: each beat with its view as an
> SVG crop, at most 45vh high. The section no longer paints a surface panel.
> Beats are defense stops (`programme-<beat>`). `NarrativeBeats` was retired.


> 2026-12-04 (theatrical acts, Phase 5): current contract; the entry below is
> history (the spatial-narrative enhancement it mentions was removed in Phase 1).
>
> - **Position:** after `references`, before `materiality`.
> - **Source order:** eyebrow, `h2`, the comparison (instruction with
>   scripting only, `h3` title, the two drawings, the range input and legend),
>   the four premises (ruled columns from 1024 px), the narrative beats and
>   the area facts with the editorial-review marker.
> - **Composition brief:** the rehearsals' first lesson staged as one drawing:
>   the current ensemble (`sceneMedia.compareBefore` → `site/site-aerial`)
>   laid over the proposal (`sceneMedia.compareAfter` →
>   `programme/programme-axonometry-new`, candidate badge) and cut by the
>   reader. Full content width, unlike the strip before it and the narrow
>   technical register after it.
> - **Interaction:** `ProgrammeCompare` (client). Native range input 0–100,
>   labelled "Comparar el estado actual y la propuesta"; keyboard, touch and
>   pointer; reduced motion unchanged (user-driven). Without JavaScript both
>   drawings stand side by side with visible labels and no slider.
> - **Keys:** `compare{Title,Instruction,BeforeLabel,AfterLabel,RangeLabel}`
>   (working copy). `programme` joins `story-working-copy`.
> - **Tests:** `programme-section.test.tsx`.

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

> 2026-12-04 (theatrical acts, Phase 6): `experience` opens Act IV after the
> "IV · La función" card. It no longer renders `NarrativeBeats`: the heading
> (eyebrow, a large italic title, body and review marker) is followed by the
> meeting of routes (five group names whose decorative lines converge into the
> seven-stop route line from 1024 px; wrapped names above a vertical route
> below), then the `sharedGround` beat beside the `manyWaysToInhabit` beat and
> the compact circulation reservation, and the `publicSpaceHandoff` beat as the
> handoff into `proposal`. No programme or proposal media is shown here
> anymore. English (empty lists) omits the drawing. `experience-narrative`
> stays open; the composition below is superseded.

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

> 2026-12-12 (author review): heading with a one-sentence thesis (facades kept,
> new volumes separated by a void) → public space (stacked below 1024 px, 8/4
> columns above) → silos → lights-on scene → hall → billing → construction
> detail. The text-only facade block and its `theatreExterior` beat (catalog
> and manifest) were removed; its idea is the header thesis. Beats no longer
> describe the drawing ("La lámina…", "El render…"), and the Sala Experimental
> body lost its internal note. The unused `route` key was removed: the route
> is drawn by `experience` just before. The closing label reads
> `detailLabel` ("Detalle constructivo") while only the escantillón is shown
> and `drawingsLabel` once a plan, section or elevation exists. Defense stops
> are unchanged. New Spanish wording is working copy pending author approval.

> 2026-12-04 (theatrical acts, Phase 6): rebuilt as Act IV's evening. Heading
> → public space (render beside its beat) → one silos drawing, its enlargement
> and the three uses → the night tone: the 220 vh lights-on scene over the
> candidate `proposal-theatre-night` (static: lit, both lines) → the facade
> beat → the full-bleed hall → the billing (three room posters, names from
> `spaces`, readings from the room beats, a fine-pointer spotlight) →
> "Documentación técnica" over the three pending drawings. The daytime
> `proposal-theatre-exterior` is no longer rendered here (the arch borrows it);
> ownership and status are unchanged. Story images (`StoryImage`) serve the
> night render, the hall and the rooms; public space and silos keep their SVG
> derivatives. The composition below is superseded.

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

> 2026-12-12 (author review): `material-sustainability` and
> `material-acoustics` were removed from the manifest, the catalogs and
> `materialMediaIds`; the authors will not supply them. The section ends on
> the systems and the structure sheet. Statements below about the two
> reservations are historical.

> 2026-12-06 (architect review): the envelope sheet and the halls' acoustics
> moved to `proposal`; materiality keeps the header, systems, structure sheet
> and reservations.
>
> 2026-12-05 (prototype recovery): previous contract. Header; the four systems
> as centred steps beside the pinned `material-structure` sheet (sheet on the
> left, off the edge; systems as its numbered legend; defense stops
> `material-system-1…4`); `material-envelope` beside the acoustics of the three
> halls; the two pending reservations. Both sheets open in `DiagramViewer` (a
> link to the drawing without JavaScript); the `<details>` enlargements were
> removed. Static: the register, then the sheet at most 50vh high. English
> (empty lists) shows the sheet without the scene.


> 2026-12-04 (theatrical acts, Phase 5): `materiality` closes Act III, before
> Act IV's `experience`. Composition, media, enlargements and the two pending
> reservations are unchanged; the heading moved to light Fraunces
> (`-0.015em`), the eyebrow to the mono face, and the vertical padding grew to
> the Act III rhythm. The entry below remains the contract otherwise.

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

> 2026-12-04 (theatrical acts, Phases 1 and 6): enabled with both pending
> reservations by user decision (2026-12-03), outside navigation. Phase 6 sets
> it in the night tone as the first half of the backstage: mono eyebrow, light
> Fraunces title beside the body, then the general (3:2, seven columns) and
> detail (4:3, four columns, bottom-aligned) reservations. The "disabled"
> statements below are historical.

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


### 10b. `digital-model`

- **Purpose/position:** The 3D slot (D9), second half of Act IV's backstage,
  between `physical-model` and `reflection`. Added in Phase 6
  (`digital-model-section.tsx`); enabled by user decision (2026-12-04),
  outside navigation, anchor `#digital-model`.
- **Contract/media:** `landing.digitalModel`; required `model-3d-poster` and
  optional `model-3d`, both pending without a source. Decisions:
  `digital-model`, `story-working-copy`.
- **Composition:** night tone; the poster frame (16:9, seven columns, right)
  beside the eyebrow, title, the "loaded only on request" line, the 8 MiB budget,
  the disabled load button and its status line; stacked on mobile with the
  poster first.
- **Behavior/semantics:** labelled `h2`; the button is disabled and described by
  the status line; no request is made. The poster placeholder exposes its
  alternative once. Phase 9 chooses the runtime and adds the click-to-load
  loader when an approved model exists.
- **Evidence/status:** markup, data and manifest tests; production screenshots
  at 1440×900, 390×844 and 320×640 (see the plan's Phase 6 evidence).

### 11. `reflection`

- **Purpose and position:** Epilogue scene E1 (theatrical acts, Phase 7): the
  conclusion, staged as the answer to the curtain. Between `digital-model` and
  `credits`, in the epilogue act (tone `night`), outside navigation, anchor
  `#reflection`. Implemented in `src/components/landing/reflection-section.tsx`.
- **Contract:** `landing.reflection` (eyebrow, title, body, quote); no new copy.
  `sceneMedia.epilogue` borrows the approved `hero/hero-primary` general render
  (D3); owner, status and credit stay with `hero`. The section's own approved
  `reflection-final` record keeps its identity but is not rendered: the Act IV
  lights-on scene (`proposal-theatre-night`) already stages the same original.
- **Media:** the prepared story derivative of `hero-primary` (AVIF/WebP,
  `StoryImage`, `fit="cover"`, lazy, `sizes="100vw"`); 4:3 below 640 px, 16:9
  from 640 px, capped at the window height from 768 px. The alternative stays
  on the image; no visible caption (`caption={null}`), as in the Act IV hall.
- **Composition brief:** the curtain set a centred title over the 1885 corner;
  the epilogue sets a centred quote over the 2026 render, so the page closes on
  the same gesture it opened with (container 1885 → content 2026). A centred
  eyebrow and upright light title, then the full-bleed render fading out of the
  night at its top and back into it under the quote; the body follows as a
  narrow coda. Distinct from the split text/poster of `digital-model` before it
  and from the paper sheet of `credits` after it.
- **Behavior and semantics:** labelled `h2`, a figure with the alternative, a
  `blockquote`. From 768 px the quote overlaps the lower edge of the render
  over a night gradient (`data-over-render`); below that, and whenever the
  borrowed render cannot be resolved, it follows the image in the flow. No
  scene, motion, control or JavaScript dependency (storyboard: flow).
- **States, tests, status:** a failed image keeps the frame with the shared
  unavailable placeholder; a missing reference drops the image and keeps the
  quote in the flow. `reflection-section.test.tsx` covers order, borrowed
  identity, the in-flow fallback, reserved English and the disabled state.
  Production evidence is in the plan's Phase 7. Visual acceptance (a daylight
  render after the night scenes) and editorial acceptance remain open.

### 12. `credits`

- **Purpose and position:** Epilogue scene E2: the credits as a hand programme
  (playbill). Last section, in the epilogue act, navigation-included, anchor
  `#credits`. Implemented in `src/components/landing/credits-section.tsx` with
  `credits-section-data.ts`.
- **Contract:** `landing.credits` plus the working-copy keys under
  `landing.credits.playbill.*` (season with `{year}`, the role labels, the
  stage line, the confirmation marker and "Fin."), English reserved as
  pending. Borrowed by key from their owners (enabled owners only): the
  reference names (`references.items`) and the facts (`site.facts`), with their
  verification state. Decisions: `official-title`, `author-names`,
  `institution-degree`, `presentation-year`, `tutor`, `public-contact`,
  `thesis-pdf`, `story-working-copy`, `theatrical-vocabulary`,
  `historical-and-area-claims`.
- **Media:** none.
- **Composition brief:** the only paper object of the epilogue: one centred
  sheet (max 48 rem, `paper-sheet` token set, inner rule, deep shadow) on the
  night tone, echoing the programme a spectator keeps after the show and the
  sepia paper of Act I. Header (season, title, degree, editorial-review
  marker), a role list with dotted leaders, five facts in a ruled row, the
  notices and the pending contact as fine print, then "Fin."; back-to-top sits
  under the sheet. Distinct from every preceding section.
- **Behavior and semantics:** a `footer` labelled by its `h2`; roles are one
  `dl` (`div` groups, `display: contents` from 640 px for the two-column grid;
  the leaders are decorative); facts are a second `dl` labelled "Datos del
  proyecto", each pending fact with a visible "A confirmar" `dd`. Tutor, thesis
  PDF and contact stay plain pending text with a dotted underline; no
  placeholder destination is linked. The scenography row carries one marker
  while any reference awaits verification. With English reserved (empty
  reference and fact lists) the scenography row and the facts are omitted.
- **States, tests, status:** `credits-section.test.tsx` and
  `credits-section-data.test.ts` cover role order and values, the markers, the
  end order (notices → "Fin." → back-to-top), English omission and the
  disabled state; the manifest test covers the playbill keys and decisions.
  Production evidence is in the plan's Phase 7. Editorial acceptance of the
  playbill vocabulary and of every pending identity remains open.

## Maintenance

Use `$build-landing-section <section-id>` for one-module implementation, update,
or explicit audit. Each completed invocation updates its module profile, the
component and UX docs when their contracts change, focused tests, and the dated
changelog. Complex modules receive a dedicated feature document only when this
registry can no longer communicate their maintained contract clearly.
