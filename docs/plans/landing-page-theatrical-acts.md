# Theatrical acts narrative — implementation plan

> Status: **in progress** · 2026-12-05 · Phases 0–8 delivered; D1–D9 accepted; Phases 9–11 not authorized

## Goal

Turn the localized landing (`/es`, `/en`) into one continuous story about the Ex
Bodega Tomba, told as a play. It follows the
[story prototype](../prototypes/story/index.html): a curtain, then four acts —
Memory, Silence, Transformation and Performance — joined by interludes, and an
epilogue that ends in a playbill (a theatre programme) for the credits. The tone
of the whole page changes per act: sepia paper, cold grey, warm afternoon, dusk
and night.

The work is done when:

- Every enabled manifest section belongs to exactly one act, in the approved
  order.
- Each act has its composition and scroll scenes on desktop, and a complete
  linear reading on mobile, short windows, reduced motion and without
  JavaScript.
- A persistent act indicator and act index, a skip-curtain control and an
  opt-in **defense mode** (step scene by scene from the keyboard or a
  presentation remote) work in the production build.
- Story media is prepared derivatives within explicit budgets: under 1.5 MiB
  transferred before the first scroll.
- The maqueta and 3D slots exist as supported placeholders.
- The documentation, the ADR and the ship checks are synchronized.

**Out of scope:**

- Approving thesis facts, new working copy, English for publication, image
  rights or credits.
- Producing the physical-model photographs or the 3D model.
- Deployment.

## Status and approval

| Item | State | Source |
|---|---|---|
| Section → act mapping (below) | agreed | user, 2026-12-03 ("1 si") |
| Defense mode | agreed | user, 2026-12-03 ("2 si") |
| English localization as the last content phase | agreed | user, 2026-12-03 ("3 al final") |
| Prior spatial-narrative work committed as baseline | done by user | `25bd30b` |
| Agreed adjustments: act index, skip curtain, shorter curtain, mobile fallbacks, self-hosted fonts, act tones as tokens, single scroll controller, media pipeline, lazy 3D, maqueta sequence | agreed in principle | conversation, 2026-12-03 |
| Decisions D1–D9 | agreed | user authorized Phase 1 after review, 2026-12-03 |
| Phase 0 execution | authorized and delivered | user, 2026-12-03 (`/execute-plan fase 0`) |
| Phase 1 execution | authorized and delivered | user, 2026-12-03 (`/execute-plan fase 1`; photo stays in Sitio; reservations visible) |
| Phase 2 execution | authorized and delivered | user, 2026-12-04 (`/execute-plan fase 2`) |
| Phase 3 execution | authorized and delivered (visual acceptance pending) | user, 2026-12-04 (`/execute-plan fase 3`) |
| Phase 4 execution | authorized and delivered (visual acceptance pending) | user, 2026-12-04 (`/execute-plan fase 4`) |
| Phase 5 execution | authorized and delivered (visual acceptance pending) | user, 2026-12-04 (`/execute-plan fase 5`) |
| Phase 6 execution | authorized and delivered (visual acceptance pending) | user, 2026-12-04 (`/execute-plan fase 6`; `digital-model` visible; "20:30 h" dropped) |
| Phase 7 execution | authorized and delivered (visual acceptance pending) | user, 2026-12-04 (`/execute-plan fase 7`) |
| Phase 8 execution | authorized and delivered (projector and remote acceptance pending) | user, 2026-12-05 (`/execute-plan fase 8`) |
| Phases 9–11 | **not authorized** | — |

## Context

- **Contracts:**
  - [AGENTS.md](../../AGENTS.md)
  - [overview](../architecture/overview.md)
  - [content and localization](../architecture/content-and-localization.md)
  - [data model](../architecture/data-model.md)
  - [configuration](../architecture/config-env.md)
  - [testing](../architecture/testing.md)
  - [visual system](../design/ui.md), [components](../design/components.md), [UX](../design/ux.md)
- **Current composition:** `src/app/[locale]/page.tsx` renders the manifest
  sections in this order: hero, concept, site, references, process, programme,
  experience, proposal, materiality, physical-model (disabled), reflection,
  credits.
  - The narrative group `spatial-journey` (programme → experience → proposal)
    is enhanced by `SpatialNarrative`, per the
    [2026-12-02 ADR](../decisions/2026-12-02-persistent-spatial-narrative.md)
    and the [feature doc](../features/spatial-narrative.md).
- **Motion libraries today:**
  - `ScrollNarrative` uses GSAP ScrollTrigger and Lenis (generic reveals and
    plan-path drawing).
  - `image-comparison.tsx` imports a motion library.
  - Typography is Georgia/Arial; `globals.css` defines `[data-theme="dark"]`
    tokens, but there is no theme toggle.
- **Media today:**
  - `pnpm media:optimize` prepares SVG derivatives: it recompresses the embedded
    rasters and keeps the vector annotations
    ([media delivery](../features/landing-media-delivery.md)).
  - Originals are Canva-style 1920×1080 sheets, up to 72 MiB each.
  - There is no runtime image transformation.
- **The prototype:**
  - It ships 24 WebP rasters (2.4 MiB) made from those sheets, plus six crops
    from the history sheets.
  - It is a review artifact, not a source of approved assets or copy.
- **Open manifest decisions this work touches:**
  - `historical-and-area-claims`, `experience-narrative`, `physical-model`,
    `reference-credits`, `tutor`, `thesis-pdf`, `public-contact`
  - title/authors/institution/year

### Agreed section → act mapping

| Act (tone) | Content |
|---|---|
| Curtain (dark) | `hero` |
| I · Memory (sepia) | `concept` (body/keywords), `site`, history timeline, same-corner scene |
| Interlude 1 (dark) | one sentence (working copy, D4) |
| II · Silence (cold grey) | diagnosis, heritage valuation, conserve/intervene/demolish |
| Interlude 2 (dark) | `concept` quote |
| III · Transformation (afternoon) | arc entry and three readings, `references` as "rehearsals", `programme` as container/content, `materiality` |
| IV · Performance (dusk → night) | `experience`, `proposal` (public space, silos, theatre at night, hall, room billing), `physical-model` and 3D slots |
| Epilogue (night) | `reflection`, then `credits` as a playbill |

## Decisions awaiting agreement

| ID | Decision | Recommendation |
|---|---|---|
| D1 | `process` spans three acts (history, diagnosis, arc) and cannot stay one semantic section. | Add two manifest IDs: `history` (Act I, owns `process-history` and the timeline) and `arc` (Act III, owns `process-arc` and the readings). `process` stays in Act II with its current anchor `#process`. New anchors: `#history`, `#arc`. |
| D2 | New order: hero, concept, site, history, process, arc, references, programme, materiality, experience, proposal, physical-model, reflection, credits. | Programme and materiality now sit between arc and experience, so the `spatial-journey` group is no longer contiguous. Retire that group and `SpatialNarrative`. Act IV gets its own scenes on the new controller. This supersedes the 2026-12-02 ADR. |
| D3 | Asset reassignment for the curtain, the night scene and the epilogue. | `hero` borrows `site-historical` as the curtain backdrop (the owner does not change). Add a `proposal-theatre-night` record (same original as `reflection-final`). `reflection` borrows `hero-primary` (general exterior render). Ownership and credit states are preserved by reference. |
| D4 | New working copy (Spanish only, not approved). | Covers: act titles and intros, two interludes, curtain lines ("presenta", "una obra en cuatro actos"), the night-scene lines (the "20:30 h" time is invented: drop or confirm), playbill labels (Elenco/Dirección/Producción/Escenografía/Libreto), timeline captions. Captions for **1889, demolition and 1996 need author confirmation**; 1885 and 2009 are already in the catalogs. Everything is marked pending in a copy ledger. |
| D5 | New asset records. | Status `candidate` until the authors approve: six crops from `HISTORIA 1–6` (derivatives of approved sheets), `VISTA ACTUAL 2`, `RENDER VISTA ESQUINA…`, `AXONOMETRIA CONJUNTO NUEVO`, the arc protection/memory diagrams, `RENDER INT SALA EXP 2`. The `RENDER HALL SUBSUELO` sheets exceed the renderer's XML limit; leave them out or re-export them from the source. |
| D6 | Media format per kind. | Photographs and renders (full-bleed scenes): prepared AVIF + WebP at 800/1600/2400 px, served with `<picture>`, with a tiny inline blur placeholder. Diagrams and drawings: keep the existing SVG-derivative approach so annotations stay crisp. No runtime transformation. Separate collection `story` with its own provenance file and budget. |
| D7 | Fonts and theme. | Self-host Fraunces and IBM Plex Mono with `next/font/local`, committing the OFL font files, so builds do not need the network. Act tones become semantic tokens. The unused `[data-theme="dark"]` token set is removed rather than kept alongside the tones. |
| D8 | Motion stack. | One small native controller (scene progress 0–1 as a CSS variable, act/tone observer, reduced-motion gate). Remove GSAP, Lenis and the motion library once nothing imports them (native scrolling, no smooth-scroll hijack). Plan-path drawing is re-expressed with the controller or dropped where the new composition no longer uses it. |
| D9 | Defense mode and 3D runtime. | Defense mode is opt-in through a visible toggle. When it is on, ←/→, PageUp/PageDown (most presentation remotes) and Home/End move between the scene stops declared in the manifest, Esc exits, and fullscreen is optional. Space and ordinary scrolling are never taken over. 3D: choose the runtime once a model exists (`<model-viewer>` web component, or a dynamically imported three.js + GLTFLoader + Meshopt). The budget is set now: ≤ 8 MiB glTF, loaded only after the visitor clicks, with a poster image. |

## Phases

The acts are built in story order so each one can be reviewed early in a browser.
Phases 3–7 use `build-landing-section` with one manifest ID per step, followed
by `audit-landing-flow` over the act and its boundaries.

### Phase 0 — Contracts, storyboard and copy ledger (documentation only)

Purpose: fix the structure, the scene inventory and the pending copy before any
code changes.

- [x] Write an ADR: [2026-12-03 theatrical acts narrative](../decisions/2026-12-03-theatrical-acts-narrative.md), status proposed. It
      supersedes the 2026-12-02 persistent spatial narrative ADR, extends the
      2026-10-26 one, and records D1–D9 with their alternatives.
- [x] Write [`docs/features/theatrical-narrative.md`](../features/theatrical-narrative.md) (status: planned): acts,
      tones, chrome, scenes, defense mode, fallbacks, media and budgets.
- [x] Write the [storyboard and copy ledger](landing-page-theatrical-acts-storyboard.md). Per
      scene: owning section ID, media references `{sectionId, assetId}`, catalog
      keys, scroll length, desktop/mobile/reduced-motion states, defense-mode
      stop. It also holds the Spanish working-copy ledger with pending markers.
- [x] List the new unresolved decisions in the storyboard; they are added to
      the manifest in Phase 1: timeline captions, act/interlude copy, playbill vocabulary, new
      candidate assets.
- [x] Link the documents from `docs/README.md`, including the story prototype,
      and add a changelog entry.

Acceptance: links resolve (verified 2026-12-03), and the user agrees on the
storyboard and D1–D9 (**pending**). Checks: link and structure validation only;
the application is unchanged.

### Phase 1 — Structure, tones, chrome and the controller

Purpose: the new order and the act frame working across the existing modules,
for early observable feedback. Section compositions stay as they are.

- [x] `content/landing-page.json`:
  - [x] add the `history` and `arc` sections (D1), reorder (D2) and remove the
        `spatial-journey` group;
  - [x] add top-level `acts`: `id`, `toneId`, `labelKey`, `introKey?`,
        ordered `sectionIds`;
  - [x] add `interludes`: `id`, `afterSectionId`, `textKey`;
  - [x] add the new unresolved decisions.
- [x] Update the `src/content/landing-page.ts` types and tests. Each enabled
      section belongs to exactly one act; act order matches section order;
      every key resolves in both catalogs; interludes point to enabled sections.
- [x] Move `steps`/`history` and `arcPrinciples` catalog keys under the new
      sections. Keep `es`/`en` parity, with English reserved as pending.
- [x] Add `src/components/story/`:
  - [x] the pure progress/act helpers (tested);
  - [x] `StoryController` and `ActChrome`, merged into one client component,
        `StoryChrome`: one rAF loop, IntersectionObserver for the active act,
        `--p` for `[data-scene]`, reduced-motion and size gates, full cleanup,
        act label, 1885→2026 journey line, act index as a native `<details>`
        disclosure, skip-curtain link;
  - [x] `Interlude`.
- [x] Add tone tokens and self-hosted fonts in `src/app/globals.css` and the
      layout (D7).
- [x] Remove `ScrollNarrative`, `SpatialNarrative` and their data/controller
      along with their tests. `NarrativeBeats` and `getNarrativeBeats` are kept,
      because programme, experience and proposal render their beats with them;
      the spatial-only helpers were removed. The unused `ImageComparison`,
      `scroll-motion-preference` and the `[data-theme="dark"]` tokens were also
      removed.
- [x] Remove GSAP, Lenis and the motion library if nothing imports them (D8).

Affected contracts:

- manifest order, visibility and navigation anchors;
- catalog parity;
- media identity (no status changes);
- component boundaries (Server Components by default, a narrow client
  controller);
- dependencies (`config-env.md`).

Risks: broken anchors (`#programme` and others still resolve, but in a new
order) and deleting the spatial-narrative regressions. Both are intentional and
recorded in the ADR.

Acceptance:

- The production build shows all sections in the new order.
- The act label and the tone change at each act boundary.
- The index jumps to each act.
- Reduced motion and JavaScript-off show a complete static reading.

Docs: data model, content and localization, overview, config-env, components,
UX, feature, changelog.

Additional delivered items (user decisions of 2026-12-03):

- [x] `physical-model` is enabled with its two pending reservations, and its
      body no longer says the section stays disabled (working copy).
- [x] `site-current` stays in `site`.
- [x] The hero and credits keep the light token set until their rebuilds,
      because their current compositions invert the tokens.

Evidence (2026-12-03, Node 24.11.1, pnpm 11.1.2, production build on :3123,
Chromium headless shell 1234):

- `pnpm lint`, `pnpm typecheck` and `pnpm test` (78 tests, 22 files) pass.
  `pnpm test:coverage` passes; the configured coverage scope is routing only.
  `pnpm build` passes. `pnpm media:optimize --check` (9 records, 5.79 MiB) and
  `--collection closing --check` (3 records, 2.08 MiB) pass unchanged.
- At 1440×900, the six acts render in order with tones dark, memory, silence,
  afternoon, dusk and night. The label follows the act after a jump; the bar
  stays at `top: 0`. The history sheet loads. The index opens, lists the acts
  and navigable sections, and closes after a link.
- Keyboard: the first Tab focuses "Saltar el telón", and Enter lands
  `#act-memory` at 72 px under the bar. The index is reachable and operable with
  the keyboard.
- Without JavaScript: all six act wrappers and both interludes render; the
  native index opens.
- 390×844 (es) and 320×640 (en) with reduced motion: no horizontal overflow; the
  journey line is hidden; the act label truncates with an ellipsis at 320 px.
- Direct hash loads (`#experience`, `#credits`) settle under the bar or at the
  page end, with the right act label.

Not reviewed: real devices, a projector, screen readers, contrast measurement
per tone, and reader acceptance of the hard tone boundaries.

### Phase 2 — Story media collection

Purpose: lightweight, traceable derivatives for every scene before the acts use
them.

- [x] Extend `scripts/optimize-landing-media.mjs` with `--collection story`
      (implemented in `scripts/story-media.mjs`; the shared SVG code moved to
      `scripts/svg-derivative.mjs`):
  - [x] raster kinds produce AVIF + WebP at 800/1600/2400 plus a blur data URI
        (widths capped at the source detail, never enlarged);
  - [x] drawing kinds reuse the SVG-derivative path;
  - [x] history crops use declared crop boxes;
  - [x] `--check` is deterministic.
- [x] Add a provenance record `docs/assets/story-media.json` (hashes, sizes,
      crops, settings) and the budgets:
  - render ≤ 350 KiB at 1600 px;
  - drawing ≤ 2 MiB;
  - curtain path (the HTML document, fonts, JS and the curtain image) ≤ 1.5 MiB
    transferred (only the image + fonts part, ≤ 768 KiB, is tested now; the
    transfer is measured with the curtain in Phase 3);
  - added: render ≤ 700 KiB above 1600 px; collection ≤ 12 MiB on disk.
- [x] Add the new asset records as `candidate` (D5). The approved ones keep
      their status. No originals are modified.
- [x] Add a `StoryImage` server component (`<picture>`, intrinsic ratio,
      persistent caption, failure state). It reuses `LandingImage` semantics
      where they apply.

Acceptance: `pnpm media:optimize --collection story --check` passes; the budget
and provenance tests pass; the existing spatial and closing collections are
unchanged. Docs: media delivery, config-env, testing.

Delivered (2026-12-04):

- 23 story records (17 rasters with 74 AVIF/WebP files, 6 SVG drawings),
  9.15 MiB from 105.74 MiB of originals. Records: `hero-primary`,
  `site-historical`, `site-aerial`, `history-era-1…7`,
  `process-current-state`, `process-heritage-value`, `process-intervention`,
  `arc-protection`, `arc-memory`, `programme-axonometry-new`,
  `proposal-corner`, `proposal-theatre-exterior`, `proposal-theatre-night`,
  `proposal-hall` and the three hall renders.
- 13 new `candidate` manifest records with Spanish working-copy alternatives
  and pending English, plus the `story-candidate-assets` decision.
- D5 resolution: the approved `RENDER INT SALA EXP.svg` rasterizes, so
  `RENDER INT SALA EXP 2` was not added. The `RENDER HALL SUBSUELO` sheets were
  left out.
- `StoryImage` and `StoryPicture` are built and tested in server markup only;
  no section renders them yet.

Evidence (2026-12-04, Node 24.11.1, pnpm 11.1.2, Sharp 0.34.5 / libvips
8.17.3 / librsvg 2.61.2 / aom 3.13.1):

- `pnpm media:optimize --collection story --check`: "Verified 23 story
  records; 9.15 MiB total" (a full in-memory regeneration that matched byte for
  byte).
- `pnpm media:optimize --check` (9 records, 5.79 MiB) and
  `--collection closing --check` (3 records, 2.08 MiB) pass after the
  refactor.
- All 74 raster files decode with Sharp at their recorded dimensions; the seven
  crops were inspected visually (no sheet margins).
- `pnpm lint` (no warnings), `pnpm typecheck`, `pnpm test` (91 tests, 24
  files), `pnpm test:coverage` (routing-only scope) and `pnpm build` pass.

Not reviewed: browser decoding and rendering of the derivatives and of
`StoryImage` (first use in Phase 3), transfer sizes, and the visual quality of
AVIF q50 / WebP q78 on a projector.

### Phase 3 — Curtain and Act I · Memory

Purpose: the scenes with the most impact, validated first on the real
projector or screen.

- [x] `build-landing-section hero`: the curtain. Shorter than the prototype
      (about 1.5 viewports). Title scrims for contrast, a skip link, a
      static fallback showing the open curtain and the title.
- [x] `build-landing-section concept`: the Act I intro (title, body, keywords).
      The quote moves to Interlude 2. Delivered as the Act I card (numeral,
      title, intro; act card keys in the manifest) followed by `concept`.
- [x] `build-landing-section site`: map, conditions, facts (verification
      markers preserved), current-state photographs.
- [x] `build-landing-section history`:
  - [x] a horizontal timeline pinned by sticky positioning on desktop, vertical
        on mobile and with reduced motion;
  - [x] the large year follows the active step;
  - [x] captions stay marked as pending until D4 is resolved;
  - [x] the same-corner scene ends the section: `site-historical` revealed into
        the corner render, scroll-linked with a static side-by-side fallback.
- [x] `audit-landing-flow` over hero → concept → site → history → Interlude 1.

Acceptance: production-browser evidence at 1440×900, a projector-like
1920×1080, 1024×700, 390×844 and with reduced motion. The keyboard reaches
every control, and there is no horizontal overflow on mobile.

Delivered (2026-12-04):

- Shared: a `scene` Tailwind variant (media query matching the controller's
  gate, including `scripting: enabled`) so tall sticky layouts are decided
  before hydration; `--p` defaults to the final state outside it. Stepped
  scenes (`data-scene-step` / `data-current`, `getActiveStep`). Manifest
  `sceneMedia` references (`resolveSceneMedia`) and act card keys. `StoryImage`
  gains `caption={null}` and `describedBy`.
- `hero`: the curtain (150 vh, drapes over the borrowed 1885 corner, the only
  eager image); static open curtain elsewhere. `hero-primary` is not shown
  until the epilogue borrows it (Phase 7). The ledger's `curtain.lede` was not
  added (the hero body keeps that role).
- Act I card before `concept`; `concept` composition kept, title tracking made
  Fraunces-safe.
- `site`: current-state pair (prepared aerial derivative + `site-current`);
  `site-historical` moved to a `scene` slot group (owned by `site`, staged by
  the curtain and the corner).
- `history`: 600 vh horizontal timeline with a large year and a rail; seven
  eras with working-copy captions, a shared provisional-captions marker, a
  shared candidate-media marker and "A confirmar" on 1889, the demolition and
  1996; the approved sheet in a native disclosure; the 250 vh same-corner wipe
  with a labelled static pair.

Evidence (2026-12-04, Node 24.11.1, pnpm 11.1.2, production build on :3123,
Chromium headless shell 1234 driven by a scratch `playwright-core`, not a
repository dependency):

- `pnpm lint`, `pnpm typecheck`, `pnpm test` (113 tests, 28 files),
  `pnpm test:coverage` (routing-only scope) and `pnpm build` exit 0.
  `pnpm media:optimize --collection story --check` (23 records, 9.15 MiB),
  `--check` (9 records, 5.79 MiB) and `--collection closing --check` (3
  records, 2.08 MiB) pass unchanged.
- Scene mode active at 1440×900, 1920×1080 and 1024×700; static at 390×844
  (reduced motion), 320×640 (`/en`), 1440×900 without JavaScript and 1440×900
  with reduced motion. No horizontal overflow and no console errors in any run.
- Curtain reviewed at progress 0, 0.35, 0.7 and 1 (closed with title → drapes
  parting → open with act list and lower band); 1024×700 fits the open state.
  Timeline at 0, 17, 50, 83 and 100 %: the track slides, the year follows
  (1885 → 1889 → Demolición → … → Actualidad) and the last era ends at the
  right margin. Corner at 0, 50 and 100 %: the wipe, seam and both labels at
  full contrast (a stacking-context bug that dimmed "Contenido · 2026" was
  found and fixed by clipping the figure instead of its wrapper).
- Keyboard from the top: "Saltar el telón" (→ `#act-memory`), "Programa", ES,
  EN, "Descubrí el proyecto", then "Investigación histórica".
- Blocked images (all AVIF/WebP/SVG aborted): curtain, timeline and corner keep
  text, geometry and the unavailable label.
- Static desktop timeline height went from 5,207 px to 2,551 px after the
  two-column list (reduced motion, 1440×900).

Flow audit (`audit-landing-flow`, hero → concept → site → history →
Interlude 1, read-only findings; fixes applied only inside this phase):

- Grammar: curtain (dark, full bleed, centered title, ruled lower band) → Act I
  card (sepia, centered typographic pause) → concept (asymmetric title/body,
  palimpsest collage) → site (surface field, ruled conditions, contained
  drawings, facts, bottom-aligned current pair) → history (sticky horizontal
  track and large year, disclosure, full-bleed wipe) → Interlude 1 (dark
  centered sentence). The three centered moments are the frame devices
  (curtain, act card, interlude) and read as cadence, not as a template. The
  1885 photograph opens and closes the act on purpose.
- Fixed in this phase: Fraunces word collisions in the `concept` and `site`
  titles; the dimmed corner label; the very tall static timeline.
- Open, medium: tone boundaries are still hard edges (curtain → Act I card,
  corner → Interlude 1); gradual tone changes and interlude lighting belong to
  Phase 4 and the Phase 11 review.
- Open, medium (performance): `concept` and `site` still lazy-load multi-MiB
  SVG originals (collage 2.6, existing photo 2.8, regional map 4.9, location
  plan 12.6, current view 7.1 MiB). Adding them to the story collection is a
  media-pipeline follow-up; the curtain path itself is unaffected.
- Open, low: `site`'s small context drawings leave wide margins (pre-existing);
  the tight `-0.065em`/`-0.075em` headings in process, arc, references,
  programme, experience, proposal and physical-model are revised in their own
  phases; the `StoryImage` candidate badge stays over a failed image, and the
  curtain's unavailable label is faint under the scrim.

Not reviewed: real devices and the defense projector, a screen reader,
contrast measurement per tone, touch input, the transferred curtain path
against 1.5 MiB (Phase 11), and reader acceptance of the curtain, the timeline
pacing (600 vh) and the corner wipe.

### Phase 4 — Interludes and Act II · Silence

- [x] Interlude 1 (D4 copy) and Interlude 2 (concept quote): words light up
      with scroll; the whole text is visible with reduced motion and to screen
      readers (no per-word announcements).
- [x] `build-landing-section process`: a full-bleed current-state image, the
      four pathology families, and a conserve/intervene/demolish selector
      (native buttons with `aria-pressed`, each paired with its diagram).
- [x] `audit-landing-flow` over history → Interlude 1 → process → Interlude 2 →
      arc.

Delivered (2026-12-04):

- Interludes: the sentence is split into decorative word spans inside a
  `reveal` scene (progress from 90 % to 40 % of the window, no pinning); the
  controller marks reached words, and only then are the others dimmed. A
  visually hidden copy is the single announcement. Each interlude fades in from
  the act it leaves and out into the act it opens (`data-from`/`data-to`, tone
  background tokens), closing the Phase 3 "hard edge" finding at both
  interludes.
- Act II card (numeral, title, intro: working copy from the ledger) through the
  act card keys.
- `process`: II1 is a 170 vh pinned scene (the ledger said 100; a 100 vh scene
  has no scrub span) in which the candidate `process-current-state` photograph
  loses its colour and the survey caption rises, with the covered area marked
  "A confirmar"; the static reading keeps the photograph in colour (storyboard
  fallback). Then the section heading and body, the diagnosis (approved sheet
  on the dark surface, because it is lettered in white, beside the four
  pathology families as a numbered list) and the criteria selector
  (`ProcessVerdict`, the only new client component). Criteria pair with
  `process-intervention`, `process-heritage-value` and `site-aerial` through
  three `sceneMedia` slots. Existing `steps` labels title the diagnosis, the
  valuation eyebrow and the criteria.
- Manifest: new `process` text keys and `sceneMedia`; `process` added to
  `historical-and-area-claims` and `story-working-copy`. English is reserved as
  pending for every new key.
- Shared: a `js` Tailwind variant (`scripting: enabled`), `getRevealProgress`,
  `getInterludeTones`, `data-reached` on stepped scenes, tone background tokens.

Evidence (2026-12-04, Node 24.11.1, pnpm 11.1.2, production build on :3123,
Chromium headless shell 1234 driven by a scratch `playwright-core` 1.55.1, not
a repository dependency):

- `pnpm lint`, `pnpm typecheck`, `pnpm test` (124 tests, 30 files),
  `pnpm test:coverage` (routing-only scope) and `pnpm build` exit 0.
  `pnpm media:optimize --collection story --check` (23 records, 9.15 MiB),
  `--check` (9 records, 5.79 MiB) and `--collection closing --check` (3
  records, 2.08 MiB) pass unchanged.
- Scene mode at 1440×900, 1920×1080 and 1024×700: Interlude 1 lights 2/15,
  8/15 and 15/15 words with its top at 85 %, 65 % and 40 % of the window; the
  chrome reads "Acto II · El silencio" at the card; the ruin scene measures
  `--p` 0 / 0.5 / 1 with `grayscale(0 / 0.42 / 0.85)` and the caption at
  opacity 0 / 1 / 1; selecting each criterion leaves exactly one pressed button
  and one visible panel with its image loaded. No horizontal overflow and no
  console errors.
- Keyboard: Tab moves between the three buttons with a visible solid outline;
  Enter and Space toggle `aria-pressed`.
- Static: 390×844 with reduced motion, 320×640 (`/en`) and 1440×900 with
  reduced motion show every word lit, the photograph in colour, the caption
  visible and the working selector; 1440×900 without JavaScript hides the
  buttons and lists all three criteria with their headings and diagrams. No
  overflow.
- Blocked images (AVIF/WebP/SVG aborted) at 1440×900 and 390×844: the ruin and
  the diagrams keep their frames and alternatives; only the aborted requests
  are logged.
- Fixed during review: the section's `overflow-hidden` broke the sticky ruin
  (now `overflow-x-clip`); the global `button { font: inherit }` rule reset the
  verb size (typography moved to the inner span); the approved diagnosis sheet
  was invisible on the light surface (now on the dark tone); the `process`
  title tracking loosened for Fraunces.

Flow audit (`audit-landing-flow`, history → Interlude 1 → process →
Interlude 2 → arc; read-only findings, fixes only inside this phase):

- Grammar: corner wipe (full bleed, memory) → Interlude 1 (dark, centered,
  words lit by scroll, fading edges) → Act II card (grey, centered numeral) →
  ruin (full bleed, losing colour) → heading (left-aligned large title, body on
  a rule to the right) → diagnosis (dark sheet beside a ruled numbered list) →
  criteria (three large verbs against one diagram) → Interlude 2 (dark,
  centered) → arc (afternoon, title and diagram). The full-bleed corner and the
  full-bleed ruin bracket the interlude and card as one transition between two
  photographs of the same building.
- Successful: both interlude edges now fade between tones; the ruin answers the
  act card's "Escucharlo"; the criteria hand off to the "No restauramos
  únicamente un edificio" quote; the `process` body already names the arc.
- Open, medium: Interlude 1 and the Act II card are two consecutive centered
  typographic pauses (about 1.75 viewports before the ruin). It reads as
  cadence in the reviewed screenshots but needs reader acceptance (author
  checklist).
- Open, low: the cover placeholder for a failed ruin image shows its label
  under the chrome bar (the Phase 3 `StoryImage` finding); the left column of
  the criteria leaves empty space under the verbs at desktop widths; the arc
  title's tight tracking is revised in Phase 5; without JavaScript the chrome
  label stays on the curtain (Phase 1 behaviour).

Not reviewed: real devices and the defense projector, a screen reader (the
single announcement of the interlude and the `aria-pressed` announcements were
checked in markup only), touch input on a physical device, contrast
measurement per tone, and reader acceptance of the word lighting, the
desaturation and the criteria pairing.

### Phase 5 — Act III · Transformation

- [x] `build-landing-section arc`: the arch-shaped mask grows into the theatre
      entrance (CSS mask, with a static framed image as fallback), then the
      three readings (structure, protection, memory) with a sticky diagram.
- [x] `build-landing-section references`: three "rehearsals" in theatrical
      language. The `reference-credits` decision stays visible.
- [x] `build-landing-section programme`: container/content before/after (an
      accessible native range input) comparing `site-aerial` with the new
      axonometry, plus the premises and uses already in the catalog.
- [x] `build-landing-section materiality`: structure/envelope/roof/energy and
      acoustic systems, with the pending reservations kept.
- [x] `audit-landing-flow` over arc → references → programme → materiality →
      experience.

Delivered (2026-12-04):

- `arc`: the 250 vh arch scene (brick wall, arch mask over the borrowed
  `proposal-theatre-exterior` through `sceneMedia.throughArch`, the opening
  grows over 75 % of the scene; title out by 42 %, threshold line from 70 %);
  static: the render in a 3:4 arch frame. Then a stepped scene of the three
  readings paired by ID (`arc-section-data.ts`): in the scene a pinned stack of
  decorative `StoryPicture` copies follows the current reading through `:has()`;
  each reading's own figure keeps the alternative. The structure diagram is the
  approved original SVG; protection and memory are prepared candidates with one
  shared status line. New key `readingLabel`; `principles` gained IDs.
- `references`: the rehearsals ("Ensayos | Referencias"); three stills in one
  strip whose widths follow the photographs' ratios, lessons in light italic.
  Lessons, media states and `reference-credits` unchanged.
- `programme`: `ProgrammeCompare` (the only new client component): a native
  range input cuts `site/site-aerial` over the candidate
  `programme-axonometry-new` (`sceneMedia.compareBefore/After`), side by side
  without JavaScript; premises as ruled columns; beats and facts kept.
- `materiality`: Act III typography only; reservations kept.
- Shared: `--arch-wall`, Interlude 2 fades into the wall in the scene; the
  `fill` media-placeholder variant fixes the failed story picture frame in
  every act (the default variant's `relative min-h-60` beat `absolute inset-0`,
  so the placeholder fell below the ratio spacer); regression test added.
- Manifest: `references` and `programme` join `story-working-copy`; no asset
  status, owner or credit changed. English reserved as pending.

Evidence (2026-12-04, Node 24.11.1, pnpm 11.1.2, production build on :3123,
Chromium headless shell 1234 driven by a scratch `playwright-core` 1.55.1, not a
repository dependency):

- `pnpm lint`, `pnpm typecheck`, `pnpm test` (140 tests, 34 files),
  `pnpm test:coverage` (routing-only scope) and `pnpm build` exit 0.
  `pnpm media:optimize --collection story --check` (23 records, 9.15 MiB),
  `--check` (9 records, 5.79 MiB) and `--collection closing --check` (3
  records, 2.08 MiB) pass unchanged.
- Scene mode at 1440×900, 1920×1080 and 1024×700: the chrome reads "Acto III ·
  La transformación" through the act; the arch measures `--p` 0 / 0.5 / 1 with
  the words at opacity 1 / 0 / 0 and the line at 0 / 0 / 1; the mask height
  grows from 288 px to 2,736 px (1440×900) and to 3,610 px (1920×1080), and the
  entrance covers the window at the end. The readings at 0 / 50 / 100 % mark
  exactly one current reading (1, 2, 3) with the matching diagram at opacity 1
  and the others at 0; all three diagrams load. The range moves with the
  keyboard (30 × ← → value 20, `--x` 20 %, `clip-path: inset(0 80% 0 0)`)
  with a solid focus outline. No horizontal overflow and no console errors.
- Keyboard from the arc heading: the range input, then the two materiality
  enlargements (`arc` and `references` have no controls).
- Static: 390×844 with reduced motion, 320×640 (`/en`) and 1440×900 with
  reduced motion show the arch frame (no mask), three visible text and diagram
  pairs, no dimming and no pinned stack; the comparison overlay works with
  scripting. Without JavaScript (1440×900 and 390×844) the pinned stack, the
  range input and the "deslizá" instruction are hidden, and the two drawings
  stand side by side (stacked on mobile) with visible labels. No overflow.
- Blocked images (AVIF/WebP/SVG/JPG and `/_next/image` aborted) at 1440×900 and
  390×844: the arch, the readings (paired and pinned) and the comparison keep
  16:9 frames with the unavailable label (676×380 for the Act II criterion,
  1210×680 for both drawings, 624×351 for the pinned diagram); only the
  aborted requests are logged.
- Fixed during review: the arch opened fully by 40 % of the scene (now 75 %,
  sized from the window width as well); the failed story picture frame (shared
  bug, see above); the hard cut from Interlude 2's afternoon edge to the brick
  wall.

Flow audit (`audit-landing-flow`, arc → references → programme → materiality
→ experience, with Interlude 2 as the entry context; read-only findings, fixes
only inside this phase):

- Grammar: Interlude 2 (dark, centered, fading into brick) → arch (full-bleed
  wall, centered title, a growing opening, the full-bleed entrance and a
  bottom-left line) → readings (afternoon; stepping words left, pinned diagram
  right) → references (title left, body right; a strip of three stills of one
  height) → programme (surface band; title; a full-width comparison; four ruled
  premise columns; beats; facts) → materiality (narrow stacked intro; ruled
  register; acoustic columns; sheets; caption-led reservations) → experience
  (dusk).
- Successful: the dark → brick → entrance sequence makes the act boundary a
  threshold instead of a card; the readings answer "atravesar" with three ways
  of reading the same arch; Marconetti's "container and content" lesson is
  staged next as the comparison; the acoustics of the three halls hand off to
  Act IV. Repeated text/diagram pairs are a deliberate comparison.
- Open, medium: materiality → experience is still a hard cut from afternoon to
  dusk, and `experience` keeps its pre-theatrical composition (Phase 6: Act IV
  card and rebuild).
- Open, medium: the entrance render now opens Act III and is also a
  `proposal` beat (`theatre-exterior`); Phase 6 decides whether Act IV still
  shows it.
- Open, low: `references`, `programme` and `materiality` all open with a mono
  eyebrow and a large light title (Act III cadence; each section's own gesture
  follows: strip, comparison, register); the programme beats keep the old
  `-0.035em` tracking and numerals; on a failed comparison image the candidate
  badge overlaps the unavailable label (the Phase 3 `StoryImage` finding);
  with English reserved the rehearsal entries show only their numbers.

Not reviewed: real devices and the defense projector, a screen reader (the
range label, the readings and the hidden stack were checked in markup only),
touch input (neither a physical device nor emulated touch was run on the
range), contrast measurement per tone, and reader acceptance of the arch
pacing, the readings, the strip and the comparison pairing.

### Phase 6 — Act IV · Performance

- [x] `build-landing-section experience`: users and the meeting of routes. The
      circulation diagram stays reserved (`experience-narrative` stays open).
- [x] `build-landing-section proposal`:
  - [x] public space and silos;
  - [x] "lights on": the night render brightens with scroll (static lit state
        with reduced motion);
  - [x] the hall;
  - [x] room billing with the spotlight on fine pointers only, already lit on
        touch, with reduced motion and for assistive technology;
  - [x] pending technical drawings as captioned reservations.
- [x] `build-landing-section physical-model`: enabled with supported
      placeholders (user decision of 2026-12-03, kept); now in the night tone.
- [x] Add a 3D slot (new section, `digital-model`): poster, budget text, a
      disabled load control until a model exists (D9). Visible by user decision
      (2026-12-04), resolving the plan's "disabled section" against the
      feature doc's "visible reservation".
- [x] `audit-landing-flow` over materiality → experience → proposal →
      physical-model → digital-model → reflection.

Delivered (2026-12-04):

- Act IV card from `acts.performance.{numeral,title,intro}`. New shared rule:
  an act card that no interlude precedes fades in from the previous act's tone
  (`getActEntryTone`, `.act-card[data-from]`): afternoon → dusk here, and
  dark → sepia for Act I (the open Phase 3 "curtain → Act I card" edge).
- `experience`: heading, then the meeting of routes (five groups whose
  decorative SVG lines converge where the seven-stop route line begins, from
  1024 px; wrapped names above a vertical route below), the `sharedGround`
  and `manyWaysToInhabit` beats with the compact circulation reservation, and
  the `publicSpaceHandoff` beat as the exit. `NarrativeBeats` is no longer used
  here (it stays for `programme`).
- `proposal`: heading; public space beside its beat; one silos drawing, its
  native enlargement and the three uses; a local `night` tone from an 18 vh
  dusk → night gradient; the 220 vh lights-on scene over the candidate
  `proposal-theatre-night` (eyebrow "Nave Teatro", the invented time dropped);
  the facade beat; the full-bleed hall (`StoryImage`); the billing (marquee,
  three posters, names from `spaces[0–2]`, readings from the room beats,
  `RoomSpotlight`); "Documentación técnica" over the three pending drawings.
  The daytime `proposal-theatre-exterior` is not repeated (decided here; it
  opens Act III), closing the Phase 5 open item.
- `physical-model`: night tone, Act III/IV typography, smaller reservations
  (3:2 general, 4:3 detail).
- `digital-model`: new enabled section, pending poster and model, budget
  line, disabled load button described by its status; new decision
  `digital-model`. Registry, section ID list and act mapping updated.
- Removed dead proposal helpers; added `getBeatCopy`, `getProposalRooms`,
  `getExperienceBeats` and `getDigitalModelSlots`.

Evidence (2026-12-04, Node 24.11.1, pnpm 11.1.2, production build on :3123,
Chromium headless shell 1234 driven by a scratch `playwright-core` 1.55.1, not a
repository dependency):

- `pnpm lint`, `pnpm typecheck`, `pnpm test` (156 tests, 38 files),
  `pnpm test:coverage` (routing-only scope) and `pnpm build` exit 0.
  `pnpm media:optimize --collection story --check` (23 records, 9.15 MiB),
  `--check` (9 records, 5.79 MiB) and `--collection closing --check` (3
  records, 2.08 MiB) pass unchanged.
- Scene mode at 1440×900, 1920×1080 and 1024×700: the chrome reads "Acto IV ·
  La función" at the card, whose background starts at the afternoon paper
  (`linear-gradient(rgb(245 230 216) 0, rgb(58 28 20) 22vh)`); the route
  drawing and the group list are both 280 px tall and the convergence point,
  the route line and all seven dots share one y coordinate; the lights scene
  measures `--p` 0 / 0.5 / 1 with `brightness(.16 / .58 / 1)` and the lines at
  opacity 1 / 0.30 / 0 ("before") and 0 / 0 / 1 ("after"); a mouse over the
  Circular room sets `data-spot` with the beam at opacity 1 and the other rooms
  at 0, and leaving restores 0; the hint is shown. All three room renders,
  the hall and the night render load. No horizontal overflow and no console
  errors.
- Static: 390×844 (reduced motion, touch), 320×640 (`/en`, touch), 1440×900
  (reduced motion), 1440×900 and 390×844 without JavaScript: no active scene,
  the night render unfiltered with both lines at opacity 1 (scene height 470 /
  446 / 1,018 px), no spotlight hint, a tap on a room does not darken it, the
  route drawing hidden below 1024 px and absent in English. No overflow, no
  console errors.
- Keyboard from the `experience` title: the silos enlargement summary, then
  the credits link; Act IV has no other tab stops (the disabled 3D button is
  skipped), each focus with a solid outline.
- Blocked images (AVIF/WebP/SVG/PNG/JPG and `/_next/image` aborted) at
  1440×900 and 390×844: every Act IV picture reports `error` and keeps its
  frame and text; only the aborted requests are logged.
- Fixed during review: the stale server from the previous build served 500 for
  the new CSS (restarted; not a code defect); the "Nave Teatro" `h3` lost the
  mono face to the global heading rule (`font-mono!`); the disabled button lost
  its typography to `button { font: inherit }` (label moved to a span); the
  physical-model reservations were oversized blocks in the night tone.

Flow audit (`audit-landing-flow`, materiality → experience → proposal →
physical-model → digital-model → reflection; read-only findings, fixes only
inside this phase):

- Grammar: materiality (afternoon; ruled register, caption-led reservations) →
  Act IV card (fading from afternoon into dusk, centred numeral) → experience
  (large italic title; the converging-routes drawing; two beat columns; an
  offset handoff line) → proposal heading (title left, body right) → public
  space (wide render, reading at its right edge) → silos (centred drawing, three
  ruled uses) → dusk → night gradient → lights on (full-bleed scene, centred
  lines) → facade beat (two columns) → hall (full bleed, offset reading) →
  billing (double-ruled marquee, three posters) → drawings (three compact
  reservations) → physical model (title/body, two reservations) → 3D slot
  (text beside poster) → reflection (night, unchanged).
- Successful: the afternoon → dusk edge no longer cuts; "Cae la tarde…" is
  answered by the tone turning to night right before "Se encienden las luces";
  the routes drawing hands off to the public-space render it names; the night
  entrance answers the daytime one seen through the arch; the hall introduces
  the three rooms the billing then shows.
- Open, low: the silos uses and the billing both use numbered three-column
  groups (comparison of three of a kind; the billing differs by the marquee and
  the posters); the experience and proposal headings both use the
  title-left/body-right grid within one act; the "unavailable" label of a
  failed night render is faint under the vignette (the Phase 3 `StoryImage`
  finding); the room spotlight is subtle on the dark renders.
- Open, medium (Phase 7): reflection keeps its pre-theatrical composition, so
  the night tone continues into an unrebuilt section.

Not reviewed: real devices and the defense projector, a screen reader (the
disabled button's description and the decorative routes/beam were checked in
markup only), touch on a physical device (touch was emulated), contrast
measurement in the dusk and night tones, and reader acceptance of the routes
drawing, the lights scene pacing (220 vh), the billing spotlight and the
backstage reservations.

### Phase 7 — Epilogue and playbill

- [x] `build-landing-section reflection`: the quote over the general render
      (D3).
- [x] `build-landing-section credits`: the playbill. A semantic `dl` with the
      cast, production and scenography labels; the facts with their
      verification markers; the copyright and rights notices; the pending
      tutor/PDF/contact items stay visible. Ends with "Fin." (D4).
- [x] `audit-landing-flow` over the complete landing.

Delivered (2026-12-04):

- `reflection` (E1): the curtain's gesture returned. A centred eyebrow and
  upright title, then the general render borrowed from `hero`
  (`sceneMedia.epilogue` → `hero-primary`, prepared AVIF/WebP, lazy) full
  bleed (4:3 → 16:9, capped at the window height from 768 px), fading from the
  night at its top and into it under the quote, which overlaps the render from
  768 px and follows it below that (or when the render is unresolved). The
  body closes as a narrow coda. `reflection-final` stays listed and approved
  but is not rendered, because the Act IV lights-on scene shows the same
  original. No scene (storyboard: flow).
- `credits` (E2): one paper sheet (`.paper-sheet` local tokens) on the night
  tone: the season line (`{year}`), the title and the degree, the review
  marker; a role `dl` (Elenco, Dirección, Producción, Escenografía, Escenario,
  Libreto) with decorative dotted leaders; the five `site` facts with one
  "A confirmar" each; the notices and the pending contact as fine print;
  "Fin.". Back-to-top sits under the sheet. Tutor, PDF and contact stay plain
  pending text (dotted underline, no destination). Reference names and facts
  are read from their owners (`getBorrowedTextKey`); with English reserved
  both lists are empty, so the scenography row and the facts are omitted.
- Manifest: `credits` playbill keys (new `stage` and `confirmLabel` beyond the
  ledger), `credits` added to `story-working-copy` and
  `historical-and-area-claims`. The `#credits` light-token override is removed.
  No asset status, owner or credit changed.

Evidence (2026-12-04, Node 24.11.1, pnpm 11.1.2, production build on :3123,
Chromium headless shell 1234 driven by a scratch `playwright-core` 1.55.1, not a
repository dependency):

- `pnpm lint`, `pnpm typecheck`, `pnpm test` (166 tests, 40 files),
  `pnpm test:coverage` (routing-only scope) and `pnpm build` exit 0.
  `pnpm media:optimize --collection story --check` (23 records, 9.15 MiB),
  `--check` (9 records, 5.79 MiB) and `--collection closing --check` (3
  records, 2.08 MiB) pass unchanged.
- 1440×900, 1920×1080 and 1024×700: the chrome reads "Epílogo"; the render
  loads (frames 1440×810, 1920×1080, 1024×576) and the quote lies inside its
  frame; the sheet is 768 px wide on `rgb(244 236 223)` with
  `rgb(44 19 11)` text; six roles in order; the sheet ends with "Fin.". No
  horizontal overflow, no console errors.
- 390×844 (reduced motion) and 320×640 (`/en`, reduced motion): the quote
  follows the render (4:3); the roles stack; at 320 px English shows five
  roles (no scenography) and no facts; no overflow.
- Without JavaScript (1440×900 and 390×844): the native picture shows, the
  quote overlaps on desktop and the playbill is complete (the chrome label
  stays on the curtain, Phase 1 behaviour).
- Blocked images (AVIF/WebP/SVG/PNG/JPG and `/_next/image` aborted) at
  1440×900 and 390×844: the render reports `error` and keeps its 16:9 / 4:3
  frame with the placeholder; the quote and the playbill are unaffected.
- Keyboard: the full tab order at 1440×900 (reduced motion) has 15 stops and
  ends with "Volver al inicio" (solid outline); Enter returns to the top.
- Fixed during review: the reflection title and the quote were both italic
  (the title is now upright).

Flow audit (`audit-landing-flow`, the complete landing hero → credits with
both interludes and the three act cards; full-page strips at 1440×900 with
reduced motion and at 320×640; read-only findings, fixes only inside this
phase):

- Sequence: curtain (dark) → Act I card → concept → site → history and the
  corner → Interlude 1 → Act II card → process → Interlude 2 → arch → readings
  → references → programme → materiality → Act IV card → experience →
  proposal (dusk → night, lights, hall, billing, drawings) → physical-model →
  digital-model → reflection → playbill. 36,503 px at 1440×900 (reduced
  motion), 35,856 px at 320×640; heading order h1 → act and section `h2`s →
  scene `h3`s with no skipped level.
- Successful: the page now closes on the gesture it opened with (a centred
  line over a photograph: 1885 at the curtain, 2026 at the epilogue); the
  playbill is the only light paper object after Act I's sepia paper and reads
  as the programme kept after the show; "Fin." answers "una obra en cuatro
  actos". The epilogue's three centred moments (title, quote, sheet) are the
  closing symmetry, not a template; the sections before them are left/right
  compositions.
- Open, medium: the epilogue render is a daylight (sunset) image after the
  night scenes; the night fades soften it, but whether it reads as "the next
  day" or as a jump needs reader acceptance (author checklist).
- Open, low: the backstage before the epilogue shows three pending
  placeholders in a row (two physical-model frames and the 3D poster), so the
  render arrives after a run of placeholder colour (pre-existing, Phase 6;
  resolved by the Phase 9 material); on desktop a failed epilogue render keeps
  its "unavailable" label under the night gradient (the Phase 3 `StoryImage`
  finding); the playbill repeats the `site` facts (plan requirement; whether to
  keep them is an author question); without JavaScript the chrome label stays
  on the curtain (Phase 1).

Not reviewed: real devices and the defense projector, a screen reader (the
role and fact `dl`s and the `display: contents` groups were checked in markup
only), touch on a physical device, contrast measurement of the paper sheet and
of the quote over the render, and reader acceptance of the epilogue image, the
playbill vocabulary and the repeated facts.

### Phase 8 — Defense mode

- [x] Each scene stop comes from the storyboard as a `data-stop` marker. A pure
      helper resolves the next and previous stop from the current scroll
      position, and is tested in both directions and at the ends.
- [x] A toggle in the chrome turns defense mode on. When on: key handlers (D9),
      a stop counter, optional fullscreen, and focus moves to each stop's
      heading for screen readers. When off: no key is taken over.
- [x] Live changes to reduced motion and resizing are handled, and listeners
      are cleaned up.

Acceptance: a recorded run-through with a presentation remote or emulated
PageDown events at 1920×1080. Esc restores normal reading.

Delivered (2026-12-05):

- `DefenseMode` (client, in the chrome bar): a toggle with `aria-pressed`
  ("Modo defensa"), shown from 1024 px with scripting; while it is on, the
  counter ("Escena n de N") in the journey line's place, a fullscreen toggle
  (from 1280 px, when `document.fullscreenEnabled`) and the exit hint (from
  1440 px). Keys: → / PageDown, ← / PageUp, Home, End, Esc; Space, the
  vertical arrows, the wheel and touch are never taken over, modified keys are
  ignored and keys in fields or the range input stay there. The last stop
  reached is authoritative until the reader scrolls by other means (wheel,
  touch, pointer, any other key); then the next key resolves from the
  position. Targets are measured on every key press, so resizing and a live
  reduced-motion change need no extra state; the counter follows the scroll.
  Turning it off (toggle or Esc) removes the listeners, `data-defense`,
  `data-stop-current` and the temporary `tabindex`, and leaves fullscreen.
- Stops: 36 `data-stop` markers named from stable IDs (see the storyboard's
  stop table). Deviation from the storyboard's 30: the timeline (S05) is split
  into its seven eras, stepped like the readings, so a presenter can walk the
  history with a remote (author checklist item). The 3D slot has no stop of
  its own (S28 covers the backstage). Kinds: `end` (curtain, corner, ruin,
  arch, lights: the scene's final state), `step` (eras and readings: each
  step's progress), `reveal` (interludes: the sentence fully lit), `flow`
  (the rest: the element's top under the bar). Focus goes to the stop's first
  heading, or the stop itself (eras, ruin, interludes); headings show no ring
  in defense mode. The rooms share one view, so `data-stop-group` dims the
  other two.
- D9 said "declared in the manifest"; as this phase and the storyboard
  specify, the stops live in the markup of the sections that own the scenes
  (data model note). Chrome keys `defenseToggle`, `defenseExit`,
  `defenseCounter`, `defenseFullscreen` in both locales (English values like
  the other chrome labels; not an editorial approval).

Evidence (2026-12-05, Node 24.11.1, pnpm 11.1.2, production build on :3123,
Chromium headless shell 1234 driven by a scratch `playwright-core` 1.55.1, not a
repository dependency; PageDown, ArrowLeft, Home, End, Space and Escape sent
as emulated key presses):

- `pnpm lint`, `pnpm typecheck`, `pnpm test` (182 tests, 42 files),
  `pnpm test:coverage` (routing-only scope) and `pnpm build` exit 0;
  `pnpm media:optimize --collection story --check` (23 records, 9.15 MiB)
  passes unchanged.
- 1920×1080, motion allowed: the toggle reports `aria-pressed="true"`; 36
  PageDown presses visit the 36 stops in order ("Escena 1 de 36" … "36 de
  36") and a 37th stays on the last. Every stop focuses its heading (H1 for
  the curtain, the act and section `h2`s, the scene `h3`s, the room `h4`s) or
  the stop itself; none leaves focus on the body. Scene ends measure `--p`
  1.0000 (curtain, corner, ruin, arch, lights); the eras measure 0 / 0.167 /
  … / 1 with the large year following (1885 → … → Actualidad); the readings
  0 / 0.50 / 1.00 with the current reading marked. The three rooms share one
  scroll position, the counter advances and the other rooms dim. ArrowLeft
  ×3 returns (reflection, physical model, Sala Experimental); Home and End
  reach the curtain and the playbill. After a wheel scroll, the next key
  resolves from the position. With the range input focused, ArrowLeft moves
  the range (50 → 49) instead of the story. Space scrolls the page natively.
  Esc turns the mode off with no leftover attribute, and a later ArrowRight
  no longer moves the page. No overflow, no console errors.
- 1440×900 with reduced motion: every stop is the element's top (eras two by
  two in the static list); 36 stops reached with focus; same exits.
  1440×900 `/en` and 1024×700 (`es` and `/en`): 36 stops, same checks.
- Chrome bar, defense mode on, at the longest act label ("Acto III · La
  transformación"): the language selector ends 32 px from the right edge at
  1024, 1280, 1439, 1440 and 1920 px in both locales. First attempts showed
  the toggle at 768 px (counter cut, fullscreen and ES/EN off screen) and the
  fullscreen button and hint at 1024–1280 px (EN cut off); fixed by the
  1024 / 1280 / 1440 px breakpoints. The toggle is hidden at 1023×800,
  768×1024 and 390×844 and without JavaScript (1440×900).
- One back-step in the harness read 47,062 instead of 46,392 for a room; a
  150 ms trace showed the smooth scroll settling on 46,392 (the harness had
  sampled before the scroll ended), not a defect.

Not reviewed: a physical presentation remote (only emulated key events; some
remotes send other keys), the defense projector, real fullscreen (headless),
a screen reader (focus targets checked in the DOM only), touch devices with a
hardware keyboard, and reader acceptance of the smooth travel through long
scenes (the timeline's 600 vh between eras).

### Phase 9 — Physical model and 3D (blocked on material)

- [ ] When the photos arrive: approve the assets, prepare the derivatives,
      build a scroll-scrubbed approach sequence with a linear gallery fallback,
      and enable `physical-model`.
- [ ] When the 3D model arrives: choose the runtime (D9), compress it with
      `gltf-transform` (Meshopt/Draco, textures in WebP or KTX2), load it with a
      dynamic import only after the click, provide a poster and a keyboard
      orbit, and measure memory on a mid-range laptop.

### Phase 10 — English localization

- [ ] Translate every new and moved key, plus the alternatives. Parity and
      correspondence tests pass. Localization status stays `pending` until the
      English is approved for publication.

### Phase 11 — Hardening and review

- [ ] Performance:
  - [ ] measure the curtain-path transfer against the 1.5 MiB budget;
  - [ ] Lighthouse on `/es` and `/en`;
  - [ ] scroll smoothness on a mid-range laptop.
- [ ] Accessibility:
  - [ ] landmarks, headings and keyboard reach;
  - [ ] a screen-reader pass;
  - [ ] contrast in every tone;
  - [ ] reduced motion.
- [ ] Physical devices: phone, tablet and projector.
- [ ] Optional: screenshot smoke checks with a pinned `playwright-core` as a
      dev dependency. This needs the user's agreement and goes in config-env
      and testing.
- [ ] Write the review `docs/reviews/theatrical-narrative-<date>.md`.

## Required checks (every code phase)

`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:coverage`, `pnpm build`,
plus `pnpm media:optimize --collection story --check` from Phase 2 onward.
Every phase also needs production-browser evidence for the visual states it
affects. Passing automation does not close visual or editorial acceptance.

## Remaining acceptance (not implementation tasks)

Every item below is also tracked, in Spanish, in the
[author review checklist](landing-page-theatrical-acts-review-es.md), which the
team reviews with one of the authors when the plan is complete. Each phase adds
its new pending items there.

- **Editorial:**
  - D4 working copy, including the 1889, demolition and 1996 captions;
  - whether the theatrical vocabulary suits a thesis jury;
  - the official title, authors, institution and year.
- **Assets:**
  - approval of the D5 candidates;
  - the physical-model photographs;
  - the 3D model;
  - the circulation diagram;
  - the pending technical drawings.
- **Rights and credits:** precedent images (`reference-credits`), the source
  and credit of the watermarked HISTORIA 3 photograph, tutor, contact, thesis
  PDF.
- **Visual:** reader review of each act, and review on a real projector.
- **Translation:** English approved for publication.

## Next step

The [prototype recovery plan](landing-page-prototype-recovery.md)
(implemented 2026-12-05) recovered five qualities of the prototype: lighting,
arch readings, programme, materiality and a reduced-motion notice with an
opt-in. Defense mode now has 44 stops.

A rehearsal with the real presentation remote on the defense projector:
defense mode at 1920×1080, all 36 stops, fullscreen and Esc. Phase 9 stays
blocked until the physical-model photographs or the 3D model exist; Phase 10
(English) or Phase 11 (hardening and review) can be authorized next. The
authors can review the Phase 7 and Phase 8 items in the
[review checklist](landing-page-theatrical-acts-review-es.md), including the
seven timeline stops.
