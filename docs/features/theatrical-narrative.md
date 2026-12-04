# Feature: theatrical acts narrative

> Status: **in progress**: Phase 1 implemented (structure, tones, chrome,
> interludes, fonts, single controller); Phase 2 story media collection
> prepared (2026-12-04); scenes, defense mode and English pending · 2026-12-03 · decision:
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
- Not yet: curtain and act cards, per-act scenes, defense mode, 3D slot,
  English copy.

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
reservations. `digital-model` is added as a visible reservation in Phase 6.

## Behavior

- **Tones.** The active act sets semantic color tokens on the page, so
  background and text change gradually at act boundaries. Contrast holds in
  every tone.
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
- **Defense mode.** Off by default and turned on by a visible toggle. While it
  is on:
  - ←/→ and PageUp/PageDown (presentation remotes) and Home/End move between
    declared scene stops;
  - focus moves to each stop's heading;
  - a stop counter is shown and fullscreen is optional;
  - Esc exits.
  Space and ordinary scrolling are never taken over.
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
- reduced motion;
- viewports narrower than 1024 px or shorter than 700 px;
- unsupported APIs;
- failed media.

On mobile the horizontal timeline becomes vertical. Hover-only effects have lit
defaults. Live changes to preferences or viewport size clean up and restore the
correct mode.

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
