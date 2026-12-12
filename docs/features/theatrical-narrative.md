# Feature: theatrical acts narrative

> Status: **in progress**: Phase 1 implemented (structure, tones, chrome,
> interludes, fonts, single controller); Phase 2 story media collection
> prepared (2026-12-04); Phase 3 curtain and Act I implemented (2026-12-04);
> Phase 4 interludes and Act II implemented (2026-12-04); Phase 5 Act III
> implemented (2026-12-04); Phase 6 Act IV implemented (2026-12-04); Phase 7
> epilogue and playbill implemented (2026-12-04); Phase 8 defense mode
> implemented (2026-12-05); English pending · 2026-12-03 · decision:
> [theatrical acts ADR](../decisions/2026-12-03-theatrical-acts-narrative.md) (accepted) ·
> plan: [implementation plan](../plans/landing-page-theatrical-acts.md) ·
> scenes: [storyboard and copy ledger](../plans/landing-page-theatrical-acts-storyboard.md)

This document describes the target behavior and records what each phase has
delivered. Section compositions not yet rebuilt are still described by
[landing sections](landing-page-sections.md).

### Delivered in Phase 1 (2026-12-03)

- The manifest has `acts` and `interludes`, the split into `history`, `process`
  and `arc`, the new order, and `physical-model` visible with pending
  reservations.
- Act wrappers (`#act-<id>`, `data-tone`) set tones server-side, so tones work
  without JavaScript; boundaries are hard edges for now.
- Interludes: Interlude 1 (working copy) after `history`; Interlude 2 (concept
  quote) after `process`. The text is static; the word lighting arrives in
  Phase 4.
- Story chrome: act label, journey line, native-disclosure act index, language
  selector, skip-curtain link, and the scene-progress loop (no scenes use it
  yet).
- Self-hosted Fraunces and IBM Plex Mono; GSAP, Lenis and Framer Motion removed.
- Story media collection (Phase 2, 2026-12-04): 23 prepared records (17
  rasters, 6 drawings) and the `StoryImage` component; no section uses them
  yet. See [media delivery](landing-media-delivery.md#story-collection--prepared-2026-12-04).
- Not yet: Acts II–IV and epilogue scenes, interlude word lighting, defense
  mode, 3D slot, English copy.

### Delivered in Phase 3 (2026-12-04)

- **Curtain** (`hero`): drapes part over the borrowed 1885 corner (1.5
  viewports); static open curtain elsewhere. The backdrop is the only eager
  image.
- **Act I card**: numeral, title and introduction from the act's card keys.
- **History timeline**: seven eras on a horizontal sticky track with a large
  year that follows the active era; a vertical (two-column from 768 px) list
  elsewhere. The approved research sheet is in a native disclosure.
- **The same corner**: the 1885 photograph is wiped into the 2026 corner
  render; a labelled pair elsewhere.
- `site` shows the current-state pair (prepared aerial derivative and
  `site-current`); `concept` and `site` titles use Fraunces-safe tracking.
- Infrastructure: the `scene` Tailwind variant (layout decided by a media query
  that matches the controller gate, so nothing shifts on hydration),
  `sceneMedia` references in the manifest, act card keys, stepped scenes in the
  controller, `StoryImage` `caption={null}` and `describedBy`.
- Not measured yet: the transferred curtain path against 1.5 MiB (Phase 11).

### Delivered in Phase 4 (2026-12-04)

- **Interludes:** words light up as the sentence rises through the window
  (a `reveal` scene, no pinning); the sentence is announced once. Both
  interludes fade from the act they leave into the act they open.
- **Act II card**: numeral, "El silencio" and its introduction.
- **The current state** (`process`): the candidate aerial photograph loses its
  colour across 1.7 viewports while the survey caption rises; the covered area
  is marked "A confirmar".
- **Diagnosis**: the approved sheet beside the four pathology families.
- **Decide**: conserve / intervene / demolish as native toggle buttons, each
  with its diagram (`process-intervention`, `process-heritage-value`,
  `site-aerial` by reference); all three listed without JavaScript.
- Infrastructure: `js` Tailwind variant, `reveal` scenes and `data-reached`
  steps in the controller, tone background tokens, process `sceneMedia`.

### Delivered in Phase 5 (2026-12-04)

- **Through the arch** (`arc`): Act III opens without a card. Interlude 2
  fades into a brick wall; an arch-shaped opening grows over 2.5 viewports until
  the theatre entrance (borrowed `proposal-theatre-exterior`) fills the window,
  and "El arco deja de ser muro y se vuelve umbral." lands over it. Static: the
  entrance framed in a fixed arch.
- **Three readings**: structure, protection and memory, paired with their
  diagrams by ID; in the scene the diagram stays pinned while the readings
  step past; static: three pairs.
- **Rehearsals** (`references`): three stills in one strip sized by their
  photographs' ratios, each with its lesson; `reference-credits` stays visible.
- **Container and content** (`programme`): a native range input cuts the
  current aerial view over the new axonometry (candidate); without JavaScript
  both stand side by side. Premises, uses and the area facts follow.
- **Materiality**: closes the act with Act III typography; reservations kept.
- Infrastructure: arc and programme `sceneMedia`, the `fill` placeholder
  variant (fixes the failure frame of every story picture), `--arch-wall`.

### Delivered in Phase 6 (2026-12-04)

- **Act IV card**: "IV · La función" and its introduction, fading in from the
  afternoon tone (the Act I card now fades in from the curtain the same way).
- **Living Tomba** (`experience`): the five user groups drawn converging into
  the route from the city to the rooms; the beats, and the circulation diagram
  as a visible reservation.
- **Public space and silos** (`proposal`): the render with its reading; one
  silos drawing and its three uses.
- **Lights on**: the tone turns to night; the night entrance (candidate)
  brightens over 2.2 viewports while "Silencio en la sala…" gives way to
  "Comienza la función."; static: lit with both lines. The daytime entrance is
  not repeated (it opens Act III).
- **Hall and billing**: the hall full bleed; three room posters with a follow
  spot for fine pointers, lit for everyone else.
- **Backstage**: the technical drawings, the physical model and the new
  `digital-model` slot as visible reservations; the 3D load control is
  disabled until a model exists.

### Delivered in Phase 7 (2026-12-04)

- **Epilogue** (`reflection`): the closing quote over the general render
  borrowed from `hero` (D3), the answer to the curtain's title over the 1885
  corner. The render fades out of the night above and back into it under the
  quote (overlapping from 768 px, following the image below that). The
  section's own `reflection-final` is not repeated (the lights-on scene shows
  the same original). No scene or motion.
- **Playbill** (`credits`): one paper sheet on the night tone (`paper-sheet`
  tokens): season, title and degree; the roles (cast, direction, production,
  scenography, stage, script) as a definition list with dotted leaders; the
  site facts with "A confirmar"; the notices and the pending contact; "Fin.".
  Reference names and facts are read from `references` and `site`. The old
  light-token override for `#credits` is removed.

### Delivered in Phase 8 (2026-12-05)

- **Defense mode**: a "Modo defensa" toggle in the chrome (from 1024 px,
  with JavaScript), the counter, an optional fullscreen toggle (from
  1280 px) and the exit hint (from 1440 px). 36 stops are marked in the page
  (`data-stop`): the storyboard's 30, with the timeline split into its seven
  eras (S05 → 7 sub-stops) like the readings and the rooms. Behaviour and
  keys: see the Behavior section and [UX](../design/ux.md).

### Prototype recovery (2026-12-05)

[Plan](../plans/landing-page-prototype-recovery.md). Five qualities of the
prototype recovered after the user's review:

- **Lighting:** one page-level stage tone that fades in time; the interlude,
  act-card and dusk → night painted bands are gone.
- **Arch readings:** the diagram changes when a reading crosses the middle of
  the window, on the prototype's white sheet.
- **Programme:** a camera over the plan; each beat's `focus` (manifest) pans
  and zooms the pinned drawing to the naves it names; static crops elsewhere.
- **Materiality:** the structure sheet pinned beside the systems, the envelope
  section beside the acoustics (both moved to Act IV on 2026-12-06), and a diagram viewer instead of the
  `<details>` enlargements (also for the proposal's silos drawing).
- **Reduced motion:** a notice and a remembered opt-in ("Ver con
  animaciones"); a short-window notice on desktop widths.

## Purpose

The landing tells the thesis — the reuse of the Ex Bodega Tomba as the Centro
de Artes Escénicas Tomba — as a play. Its form matches its argument: it moves
from memory (sepia, daylight) to performance (terracotta, night), and the
existing container receives new content.

## Structure

The manifest declares `acts` and `interludes`. Each enabled section belongs to
exactly one act, and act order follows section order.

| Act | Tone token | Sections |
|---|---|---|
| Curtain | `dark` | `hero` |
| I · Memory | `memory` | `concept`, `site`, `history` |
| Interlude 1 | `dark` | — |
| II · Silence | `silence` | `process` |
| Interlude 2 | `dark` | — |
| III · Transformation | `afternoon` | `arc`, `references`, `programme`, `materiality` |
| IV · Performance | `dusk`, `night` | `experience`, `proposal`, `physical-model`, `digital-model` |
| Epilogue | `night` | `reflection`, `credits` |

By user decision (2026-12-03), `physical-model` is shown with its pending
reservations. `digital-model` was added as a visible reservation in Phase 6
(user decision, 2026-12-04). Act IV runs in `dusk` until the lights-on scene and
in `night` from there (a local tone wrapper inside `proposal`, and the
`physical-model` and `digital-model` sections).

## Behavior

- **Tones.** One stage, one light (2026-12-05): with JavaScript, the tone of
  the innermost tone wrapper crossing the middle of the window is set on the
  page, and background, text, borders and accents fade into it over 1.4 s
  (0.2 s with reduced motion). There are no painted gradient bands. Without
  JavaScript each act wrapper keeps its own tone, with hard edges. Contrast
  holds in every tone.
- **Chrome.** A persistent act label and a 1885 → 2026 progress line (decorative
  and hidden from assistive technology). There is also an index of acts (a
  native dialog or disclosure, operable by keyboard) and a skip-curtain link
  that is the first focusable element.
- **Scenes.** Elements marked `data-scene` receive a 0–1 progress value from one
  native controller. CSS turns that value into each scene's motion (curtain
  opening, timeline translation, the same-corner reveal, the arch mask, lights
  on).
- **Interludes.** A single sentence between acts. Its words light up with
  scroll, but the whole sentence is always in the DOM and announced once.
- **Defense mode.** Off by default and turned on by a visible toggle (from
  1024 px, with JavaScript). While it is on:
  - ←/→ and PageUp/PageDown (presentation remotes) and Home/End move between
    the scene stops marked in the page (`data-stop`, 44 in Spanish since
    2026-12-05: the programme beats and the material systems were added);
  - a stop on a running scroll-linked scene shows its final state, a stepped
    scene stops at each step, and every stop is the element's top in the
    static reading;
  - focus moves to each stop's heading;
  - a stop counter is shown and fullscreen is optional (from 1280 px);
  - Esc exits.
  Space, the vertical arrows and ordinary scrolling are never taken over;
  keys in a field, the programme range or an open dialog stay there. In a
  centred stepped scene a stop puts its step in the middle of the window.
- **Media.**
  - Photographs and renders come from the prepared `story` collection
    (AVIF/WebP at three widths, with a blur placeholder).
  - Drawings stay SVG derivatives.
  - Only the curtain image loads eagerly, and the curtain path has a budget of
    1.5 MiB or less.
  - The 3D model, when one exists, loads only on request.

## Fallbacks

The following give the complete linear reading, with the final visual state of
every scene and no scroll-linked motion:

- JavaScript disabled;
- reduced motion, unless the visitor opted in to the full experience on
  this site ([motion opt-in ADR](../decisions/2026-12-05-motion-opt-in.md));
  a notice explains the reduced version and offers the opt-in;
- viewports narrower than 1024 px or shorter than 700 px;
- unsupported APIs;
- failed media.

On mobile the horizontal timeline becomes vertical. Hover-only effects have lit
defaults. Live changes to preferences or viewport size clean up and restore the
correct mode.

### Architect review (2026-12-06)

[Plan](../plans/landing-page-architect-review-fixes.md). Six corrections from
an architect's review:

- **Curtain:** the title and the play line carry `curtain-late`: on the closed
  curtain only "presenta" and the cue show; the title appears as the drapes
  open. Static readings show it from the start; the `h1` never leaves the DOM.
- **Act II selector:** `ProcessVerdict` keeps its three toggle buttons, now
  with the reviewer's readings in order: *Valoración patrimonial*
  (`process-heritage-value`, selected first), *Conservación patrimonial*
  (`process-intervention`, the conserve / intervene / demolish criteria as its
  legend) and *Volumetría existente* (`site-aerial`, marked "A confirmar"). A
  lead sentence precedes it; the defense stop stays `criteria`.
- **"Imagen a completar":** the diagnosis stage reserves
  `process-diagnosis-photo` (a photograph of the eroded building). A pending
  asset may name its label through `placeholderKey`; a reservation's pinned
  camera layer fades in without panning or zooming.
- **Programme camera:** *Aprender y recordar*, *Producir y ensayar* and
  *Encontrarse y asistir* zoom into the intervened axonometry
  (`programme-axonometry-new`, the comparison's "after" drawing, still a
  candidate the camera previews), each on the naves it names, with an
  "A definir" marker (`focusPending`). The experience bridge keeps
  `programme-axonometry`.
- **Halls:** each room card in the billing carries its acoustic line
  (`landing.proposal.billing.acoustics.<room>`), moved from materiality.
- **Escantillón:** `material-envelope` stays owned by `materiality` but is
  shown in Act IV as a secondary sheet at the head of the technical drawings
  (`proposal.sceneMedia.detailSheet`), with its viewer. The pending plans,
  sections and elevations are no longer shown as reservations. Materiality
  ends on the systems, the structure sheet and its two reservations.
- **Site:** the two maps and the two photographs sit in equal 16:9 frames per
  row, aligned on both edges (all four sheets are 1440 × 810).

### Author review (2026-12-12)

- **Site:** no photographs; the conditions follow the body in its column and
  the facts close the section before the same-corner scene. `site-aerial` is
  only staged by reference (`process`, `programme`); `site-current` is gone.
- **Materiality:** the sustainability and acoustics reservations were removed;
  the act closes on the structure sheet.
- **Proposal:** the thesis is stated once in the header; the text-only facade
  beat after the lights-on scene was removed, so the lit entrance leads into
  the hall; beats read as architecture, not as captions of a sheet; the
  closing label is "Detalle constructivo" until a drawing set exists.

## Content and asset ownership

Sections keep ownership of their catalog keys and asset records. Cross-act use
of an asset is a reference that leaves its status and credit unchanged. New
working copy and candidate assets are tracked in the storyboard ledger and in
the manifest's unresolved decisions. They are not approved by implementation.
English follows in a final localization phase.

## Checks and acceptance

The planned automated checks cover:

- the act/section mapping;
- interlude references;
- catalog parity and correspondence;
- scene-progress and defense-stop helpers (both directions and the ends);
- controller cleanup;
- story media budgets and provenance (`pnpm media:optimize --collection story --check`).

Visual acceptance needs production-browser evidence for each act and boundary:
desktop, projector (1920×1080), short desktop, mobile, reduced motion, no
JavaScript, keyboard and failed media. Editorial, rights and translation
approval remain separate.
