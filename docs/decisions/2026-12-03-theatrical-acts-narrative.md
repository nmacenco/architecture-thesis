# Theatrical acts narrative for Tomba

- **Date:** 2026-12-03
- **Status:** accepted on 2026-12-03, when the user authorized Phase 1 after
  reviewing D1–D9 and resolved its open points: `site-current` stays in `site`,
  and the model slots are shown as reservations. Phase 1 is implemented; later
  phases are pending.
- **Supersedes:** [persistent spatial narrative](2026-12-02-persistent-spatial-narrative.md)
- **Extends:** [spatial scroll narrative for Tomba](2026-10-26-spatial-scroll-narrative.md)
- **Plan:** [theatrical acts implementation plan](../plans/landing-page-theatrical-acts.md)
- **Storyboard:** [scene inventory and copy ledger](../plans/landing-page-theatrical-acts-storyboard.md)

## Context

The landing is a well-crafted sequence of editorial sections, but it still
reads as one autonomous chapter after another. The user asked for a format that
tells the thesis as a story and accepted rebuilding the composition.

The thesis lends itself to a play: a winery from 1885 that falls silent and is
brought back as a performing-arts centre. A
[static review prototype](../prototypes/story/index.html) tested this as a
curtain, four acts, interludes and an epilogue ending in a playbill. The page
tone changes per act. The user approved the prototype and the section-to-act
mapping, asked for a defense mode for presenting on a projector, and placed
English localization last.

The current persistent field only joins programme → experience → proposal. The
new order separates those three sections, so the persistent field no longer
fits.

## Decision

Organize the landing as **acts** declared in the static manifest:

| Act | Tone | Sections (in order) |
|---|---|---|
| Curtain | dark | `hero` |
| I · Memory | sepia | `concept`, `site`, `history` |
| *Interlude 1* | dark | — |
| II · Silence | cold grey | `process` |
| *Interlude 2* | dark | — (concept quote) |
| III · Transformation | afternoon | `arc`, `references`, `programme`, `materiality` |
| IV · Performance | dusk → night | `experience`, `proposal`, `physical-model`, `digital-model` |
| Epilogue | night | `reflection`, `credits` |

Sections stay semantic Server Components. Each one owns its media and catalog
keys, as before.

The manifest gains:

- `acts`: id, tone, label key, optional intro key, ordered section IDs;
- `interludes`: id, the section it follows, text key.

Copy stays in `messages/`.

Proposed sub-decisions (detailed with their alternatives below):

- **D1 — Split `process`.** Add `history` (Act I: timeline and the
  same-corner scene) and `arc` (Act III: entrance through the arch and the three
  readings). `process` keeps diagnosis, valuation and intervention criteria in
  Act II, and its `#process` anchor.
- **D2 — Reorder and retire the spatial group.** The new order is in the table
  above. Remove the `spatial-journey` narrative group and `SpatialNarrative`.
  Act IV gets its own scenes.
- **D3 — Reference assets across sections without moving ownership.**
  - The curtain uses `site-historical`.
  - A `proposal-theatre-night` record is added (same original as
    `reflection-final`).
  - `reflection` uses `hero-primary`.
  - Ownership, selection and credit states do not change.
- **D4 — New Spanish working copy.** It is listed in the storyboard ledger and
  marked pending. Historical captions without a source stay unconfirmed until
  the authors confirm them.
- **D5 — New `candidate` asset records** (history crops, a second current
  view, the corner render, the new axonometry, the arc diagrams, the second
  experimental-room render). They need author approval before they can be
  approved media.
- **D6 — Media by kind.**
  - Photographs and renders: prepared AVIF/WebP at 800/1600/2400 px through
    `<picture>`, with blur placeholders.
  - Drawings: keep SVG derivatives.
  - A separate `story` collection with its own provenance and budgets.
  - No runtime transformation.
- **D7 — Fonts and theme.** Self-hosted Fraunces and IBM Plex Mono through
  `next/font/local` (OFL files committed). Act tones become semantic tokens.
  Remove the unused `[data-theme="dark"]` token set.
- **D8 — One native controller.** It sets scene progress as a CSS variable,
  observes the active act and tone, and gates reduced motion and size. Native
  scrolling only. Remove GSAP, Lenis and the motion library once unused.
- **D9 — Defense mode and 3D.**
  - Defense mode is opt-in. When enabled, ←/→, PageUp/PageDown and Home/End
    step between scene stops declared in the storyboard, and Esc exits. Space
    and ordinary scrolling are never taken over.
  - The 3D runtime is chosen once a model exists. It loads only after the
    visitor asks, with a poster and a budget of 8 MiB or less.

### Behavior that holds across all acts

- **Complete reading without enhancements.** With JavaScript off, with reduced
  motion, on small or short windows and when media fails, every section reads
  linearly and in full. No text is hidden behind animation. Amended on
  2026-12-05: a visitor whose system reduces motion may opt in to the scenes
  on this site ([motion opt-in](2026-12-05-motion-opt-in.md)).
- **Scroll scenes use native sticky positioning.** There is no scroll hijack
  and no pin spacer.
- **Wayfinding.** An act indicator, an act index and a skip-curtain link are
  always reachable by keyboard.
- **Interaction equivalents.** Hover-only effects, such as the spotlight on the
  rooms, have a lit default on touch, with reduced motion and for assistive
  technology.

## Alternatives

- **Keep the persistent spatial narrative and only restyle the sections.** This
  keeps tested behavior, but the landing still reads as chapters, which does not
  meet the request.
- **A first-person building walkthrough as the main structure.** It is very
  architectural. But content that is not spatial (references, process) fits
  badly, and the circulation diagram is still pending. The building's route
  survives inside Act IV.
- **The arch-portal or day-to-night device alone.** These are strong devices but
  not a structure. They are kept as scene techniques (the Act III entrance and
  the tone progression).
- **Keep `process` as one section and borrow its media from other acts (instead
  of D1).** A semantic section cannot span three acts with other sections in
  between without breaking source order and accessibility.
- **Use GSAP/Lenis for the new scenes (instead of D8).** This adds a second
  scroll owner and weight, while the scenes need only one progress variable per
  scene.
- **Use `next/image` runtime optimization (instead of D6).** It contradicts the
  prepared-derivative contract and depends on the hosting platform.
- **A full 3D walkthrough.** The 2026-10-26 ADR rejected it, and it is still
  not adopted. D9 only reserves a model viewer that loads on demand.

## Consequences

- The manifest schema, the types and their tests change. New sections need
  catalog keys in both locales: English stays reserved and pending until
  Phase 10.
- Tests and docs for `SpatialNarrative` and `ScrollNarrative` are removed
  deliberately. New pure helpers (scene progress, act resolution, defense-mode
  stops) need branch coverage.
- Existing anchors stay, but their order changes. `#history` and `#arc` are
  added.
- Dependencies and configuration change (fonts, removed libraries), so
  `config-env.md` must be updated.
- A third media collection with its own budgets and `--check`.
- Visual acceptance needs production-browser evidence per act, including a real
  projector. Editorial, rights and translation approval stay separate, as
  before.
