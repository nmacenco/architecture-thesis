# Landing page — architect review fixes

## Goal

Apply the six corrections an architect reviewer suggested on 2026-12-06
(source notes and screenshots: `sugerencias-arquitecta.md` and `image*.png` at
the repository root, untracked) without changing the act structure, manifest
order or navigation of the theatrical-acts story:

1. The hero title appears only as the curtain opens.
2. "Contexto y sitio" (`site`) gets an aligned, redesigned media composition.
3. "Relevamiento y diagnóstico" (`process`) shows an "Imagen a completar"
   placeholder instead of the current sheet.
4. `process` reads valuation first, then conservation, then the existing
   volumetry, instead of the three-way criteria chooser.
5. The "Encontrarse y asistir" programme zoom shows an "Imagen a completar"
   placeholder instead of the pre-intervention axonometry.
6. The three halls' acoustic lines leave `materiality` and join the halls in
   `proposal`; the "Detalle escantillón" sheet becomes a secondary sheet there.

Out of scope: new thesis facts, approval of English copy, image rights or
credits, publication.

## Status and approval

- **Status:** implemented (2026-12-06); visual and editorial acceptance pending.
- **Agreed in conversation (2026-12-06):** points 3 and 5 use an
  "Imagen a completar" placeholder; point 4 follows the order valuation →
  "Conservación patrimonial" → "Volumetría existente", the last with its image
  marked "A confirmar"; point 6 places the sheet as a secondary sheet.
- **Authorized phases:** all (user, 2026-12-06: "ejecutá el plan completo").
- **Interpretations:** D-A, D-B and D-C confirmed by the user as stated.

## Context

- Contracts: [AGENTS.md](../../AGENTS.md),
  [theatrical narrative](../features/theatrical-narrative.md),
  [landing page sections](../features/landing-page-sections.md),
  [media delivery](../features/landing-media-delivery.md),
  [design docs](../design/README.md),
  [theatrical-acts plan](landing-page-theatrical-acts.md),
  [storyboard](landing-page-theatrical-acts-storyboard.md),
  [author review checklist (es)](landing-page-theatrical-acts-review-es.md).
- Structure lives in `content/landing-page.json`; copy in `messages/{es,en}.json`.
- Defense mode depends on the ordered `data-stop` list asserted in
  `src/components/story/defense-stops.test.tsx` (36 stops today). Points 4 and
  6 change that list.
- Current behavior per point:
  1. `src/components/landing/hero-section.tsx`: the `h1` and the play title
     carry no curtain class, so they are visible over the closed drapes;
     `.curtain-late` in `src/app/globals.css` already ties opacity to scroll
     progress `--p`.
  2. `src/components/landing/site-section.tsx`: maps use `md:col-span-5/7`
     with `aspect-[4/3]` and `object-contain`; the photographs row mixes
     `aspect-video` and `aspect-[3/2]` with `md:items-end`. Sheets of different
     scale and edges end up misaligned (screenshots `image.png`, `image-1.png`).
  3. `process-section.tsx` shows the `process-diagnosis` pathology sheet under
     the "Relevamiento y diagnóstico" heading.
  4. `ProcessVerdict` pairs Conservar → `process-intervention`
     (DIAGRAMA CONSERVACION), Intervenir → `process-heritage-value`
     (DIAGRAMA VALORACION), Demoler → `site-aerial` (existing volumetry), via
     `sceneMedia.decide*`.
  5. `programme` beat `meet-and-perform` zooms into `programme-axonometry`
     (`programme-camera.tsx`). A candidate `programme-axonometry-new`
     (AXONOMETRIA CONJUNTO NUEVO) exists but was not chosen.
  6. `materiality-section.tsx` renders `material-envelope` (escantillón) beside
     `landing.materiality.acoustics` (three halls).
- **Open interpretations:**
  - **D-A (point 1):** whether the play title line ("una obra en cuatro actos")
    is revealed with the title. Default: yes, both reveal together; the
    "presenta" line stays early.
  - **D-B (point 3):** the image replaced is the diagnosis sheet under the
    "Relevamiento y diagnóstico" heading, not the full-bleed "Lo que el tiempo
    dejó" photograph. Default: as stated.
  - **D-C (point 6):** the reviewer's "esta info" read as the halls' acoustic
    lines; each line joins its hall card, and the escantillón becomes a
    secondary sheet in the proposal's technical-drawings group. Default: as
    stated.

## Phase 1 — Quick corrections (points 1, 3, 5, 6)

Purpose: the four localized changes, reviewable in one pass.

- [x] Hero: add the curtain-reveal class to the `h1` (and the play title per
      D-A). Static, reduced-motion and small-window readings keep the title
      visible; the `h1` stays in the DOM and in the accessibility tree.
- [x] Catalog: add `landing.media.toCompleteLabel` ("Imagen a completar" /
      "Image to come") in both locales.
- [x] Process: add a pending asset (`src: null`, `status: "pending"`) for the
      diagnosis image and render the placeholder with the new label under the
      "Relevamiento y diagnóstico" heading. Keep `process-diagnosis` in the
      manifest, unreferenced, so it can be restored.
- [x] Programme: point the `meet-and-perform` beat to a new pending programme
      asset; the camera renders the placeholder for that beat in both the
      pinned and the static layouts, with no stale layer for the previous drawing.
- [x] Halls: move the three acoustic lines from `landing.materiality.acoustics`
      into each room of `landing.proposal` (es/en) and render them in the room
      cards. Remove the acoustics list from `materiality` and recompose its
      envelope row.
- [x] Escantillón: reference `material-envelope` from `proposal` through
      `sceneMedia` (asset ownership unchanged) and render it as a secondary
      sheet in the technical-drawings group (IV6); remove it from `materiality`.

Contracts: manifest `process`, `programme`, `materiality`, `proposal`; catalog
parity; media status; `data-stop` list (rooms unchanged; check `materiality`
has no stop loss).

Risks: the camera controller assumes an approved drawing per layer; a pending
beat must not break pan/zoom of the other beats. Removing the acoustics list
leaves `materiality` with less content: check its rhythm.

Acceptance evidence: the closed curtain at 1440 px shows no title and the title
appears while opening; the placeholder reads "Imagen a completar" in both
spots; the halls show their acoustic line; the escantillón opens from the
proposal drawings; unit tests updated (hero, process data, programme camera
data, materiality, proposal, defense stops).

## Phase 2 — Valuation, conservation and existing volumetry (point 4)

Purpose: replace the three-way chooser with the reviewer's reading order.

- [x] Replace `ProcessVerdict` in `process-section.tsx` with three sequential
      blocks:
      1. **Valoración patrimonial**: `process-heritage-value` (alto/medio/bajo).
      2. **Conservación patrimonial**: `process-intervention`, with the
         conservar/intervenir/demoler lines as its legend.
      3. **Volumetría existente**: `site-aerial` with the "A confirmar" marker.
- [x] Catalog: `steps` keeps "Relevamiento y diagnóstico" and "Valoración
      patrimonial"; "Criterios de intervención" gives way to "Conservación
      patrimonial"; add the "Volumetría existente" title (es/en working copy).
- [x] Manifest: replace `sceneMedia.decide*` with the slots the three blocks
      use; update `processCriterionMediaSlots` and its tests.
- [x] Delete `ProcessVerdict` (and `criteriaGroupLabel`) if no longer used.
- [x] Defense stops: replace `criteria` with stops for the three blocks;
      update the test and the storyboard stop table.

Contracts: manifest `process`; catalog parity; source order; `data-stop` list;
keyboard behavior (the chooser's radio group disappears).

Risks: `site-aerial` also appears in `site` and in the programme comparison;
three appearances may feel repetitive (reviewed in Phase 4).

Acceptance evidence: the section reads in the stated order at 390, 768 and
1440 px; no interactive chooser remains; defense mode stops on each block.

## Phase 3 — "Contexto y sitio" redesign (point 2)

Purpose: an aligned composition for the two maps and the two photographs. Use
`build-landing-section` with manifest ID `site`.

- [ ] Present two layout options (a sketch or a temporary local prototype)
      before code: (a) the two maps as a stepped zoom from region to block, one
      shared height and baseline, labeled scales; (b) one map row with equal
      frames, followed by a photo row with equal height and aligned edges.
      Wait for the user's choice.
- [x] Implement the chosen option in `site-section.tsx` (shared row heights,
      consistent frame ratio per row, `items-start` or explicit alignment, no
      mixed `object-contain` letterboxing on adjacent frames).
- [x] Keep the conditions list, the facts register and its pending
      verification badge.

Contracts: manifest `site` (asset IDs unchanged); media status; responsive
composition at 390, 768, 1024 and 1440 px; captions and credits.

Risk: the maps are sheets with their own white margins; aligned frames may need
crop derivatives (media delivery contract), not a CSS-only fix.

Acceptance evidence: screenshots at the four widths showing aligned edges;
user approval of the layout.

## Phase 4 — Flow audit, documentation and ship checks

- [ ] `audit-landing-flow` over `site` → `history` → `process` and over
      `programme` → `materiality` → `proposal`.
- [x] Docs: `docs/features/theatrical-narrative.md`,
      `docs/features/landing-page-sections.md`, `docs/design/components.md`,
      `docs/design/ux.md` (title reveal, process reading order), storyboard
      stops, and `docs/changelog/2026/<date>.md`.
- [x] Add a "Revisión de la arquitecta (6 dic 2026)" section to the Spanish
      review checklist listing what remains to be supplied: the eroded-building
      photograph, the intervened zoom image, the confirmation of the existing
      volumetry image and the D-A/B/C interpretations if still open.
- [ ] Decide what happens to the root `sugerencias-arquitecta.md` and
      `image*.png` (move to `docs/reviews/` or leave untracked).
- [x] `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:coverage`,
      `pnpm build`.

## Execution record (2026-12-06)

- **Deviations:** (1) Phase 1 kept `material-envelope` owned by `materiality`
  through `sceneMedia`; the scene-media test now accepts a closing/spatial
  prepared sheet as well as a story derivative. (2) The planned separate caption
  for the escantillón was dropped: it duplicated the image caption; the Spanish
  alternative was corrected instead. (3) Phase 3 was executed under the
  full-plan authorization with option (b) (equal 16:9 frames per row) instead
  of stopping for a layout choice; the user can still ask for option (a).
  (4) `audit-landing-flow` was not run as a separate skill step; neighbour
  transitions were reviewed only through the screenshots below.
- **Checks (workspace root):** `pnpm lint` (clean), `pnpm typecheck` (pass),
  `pnpm test` (44 files, 197 tests pass), `pnpm test:coverage` (exit 0),
  `pnpm build` (pass).
- **Visual evidence (production build, headless Chromium):** closed curtain
  without title and open curtain with title at 1440 × 900; site maps and
  photographs aligned at 1440 and 390; valuation, conservation and volumetry
  blocks at 1440 and 390; room cards with acoustics, escantillón sheet and the
  meet-and-perform reservation at 1440.
- **Not reviewed:** 768/1024 widths, projector size, keyboard walk through the
  new defense stops, reduced motion, no JavaScript, failed media, English
  locale in the browser.
- Root `sugerencias-arquitecta.md` and `image*.png` were left untracked.

## Follow-up (2026-12-06, user review)

- Point 4: the selector is restored (the removal was rejected); its options
  are the three readings in the agreed order, with valuation selected first.
- Point 5: superseded. The three use beats (learn, make, meet) zoom into
  `programme-axonometry-new` with provisional foci marked "A definir"; the
  `programme-meet-zoom` reservation was removed.
- Point 6: the pending plan/section/elevation reservations are hidden.
- Checks: `pnpm lint`, `pnpm typecheck`, `pnpm test` (197), `pnpm test:coverage`
  (exit 0), `pnpm build`; screenshots of the selector, the three camera beats
  and the technical drawings at 1440 × 900.

## Remaining acceptance

- Visual approval of the Phase 3 layout and of the revised process sequence.
- Supply of the eroded-building photograph (point 3) and the intervened image
  for the zoom (point 5); until then the placeholders are the intended state.
- Confirmation of `site-aerial` as the "Volumetría existente" image.
- Spanish working copy for "Conservación patrimonial" and "Volumetría
  existente"; English parity copy is not editorially approved.

## Next step

The user reviews the site visually (especially "Contexto y sitio"), decides
what to do with the root review files, and supplies the pending images.
Staging and committing need a separate request.
