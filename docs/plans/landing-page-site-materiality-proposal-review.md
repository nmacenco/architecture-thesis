# Landing page — site, materiality and proposal review

## Goal

Apply three author requests from 2026-12-12 without changing manifest order,
act structure or navigation:

1. **`site` ("Contexto y sitio")**: remove the closing photograph pair
   (`site-aerial` axonometry and `site-current` photograph) and close the gap
   between the body and the four conditions, which today start on a new grid
   row below the four-line title. Restructure the section around what remains.
2. **`materiality` ("Materialidad y sustentabilidad")**: remove the two
   "Material visual pendiente" reservations (`material-sustainability`,
   `material-acoustics`). The authors will not be asked for these diagrams.
3. **`proposal` ("Propuesta arquitectónica")**: analyse the section and
   restructure it (analysis below).

Out of scope: new thesis facts, approving English copy, image rights or
credits, deleting source files under `public/`, publication.

## Status and approval

- **Status:** implemented (2026-12-12); visual and editorial acceptance pending.
- **Requested by the user (2026-12-12):** points 1 and 2 as stated. Point 1
  explicitly allows restructuring the whole `site` section. Point 3 asks for an
  analysis and a restructure proposal.
- **Agreed (user, 2026-12-12):** D1 to D6 as proposed ("confirmo las decisiones
  propuestas").
- **Authorized phases:** all (user, 2026-12-12: "Ejecuta todas las fases del
  plan sin parar").
- **Changed during execution:** D3. The flow audit found that `experience`,
  immediately before `proposal`, already draws a seven-step route (Ciudad →
  Espacio público → Acceso patrimonial → Silos → Nave Teatro → Hall → Salas).
  Showing the proposal `route` in the header would repeat it. The plan's
  alternative was applied instead: the unused `route` key was removed from the
  manifest and both catalogs. Reverting means restoring the key and the header
  list (one small block).
- **D5 detail:** the label is a new key `detailLabel`, shown while no drawing
  set exists; `drawingsLabel` returns automatically once one does.

## Context

- Contracts: [AGENTS.md](../../AGENTS.md),
  [landing page sections](../features/landing-page-sections.md) (`site`,
  `materiality`, `proposal`),
  [theatrical narrative](../features/theatrical-narrative.md),
  [data model](../architecture/data-model.md),
  [media delivery](../features/landing-media-delivery.md),
  [design docs](../design/README.md),
  [architect review fixes](landing-page-architect-review-fixes.md),
  [author review checklist (es)](landing-page-theatrical-acts-review-es.md).
- Manifest order (unchanged): … `concept` → **`site`** → `history` → … →
  `programme` → **`materiality`** → `experience` → **`proposal`** →
  `physical-model` …
- Existing local changes: both Spanish review checklists are staged or modified
  (`docs/plans/landing-page-theatrical-acts-review-es*.md`). Preserve them. Phase 4
  adds lines to the checklist and does not rewrite the user's edits.
- Defense-mode stops (`src/components/story/defense-stops.test.tsx`): `site`
  exposes only `data-stop="site"`; `materiality` exposes `materiality` and
  `material-system-1…4`; `proposal` exposes `proposal`, `lights`, `hall`,
  `room-*`. This plan keeps every stop. If an implementation changes the list,
  update the test and the storyboard together.

### Current behavior

**`site`** (`src/components/landing/site-section.tsx`,
`site-section-data.ts`):

- Source order: heading | body; conditions; maps row (`site-regional-map`,
  `site-location-plan`); facts with the review marker; photographs row
  (`site-aerial` through `StoryImage`, `site-current`).
- The conditions `<ul>` is a separate grid item (`md:col-span-7 md:col-start-6
  md:mt-6`). The browser places it on the row after the title, so the space
  between the body and the conditions equals the height of the title
  (screenshot 3 of the request).
- `site-aerial` is also staged by reference: `process.sceneMedia.existingVolume`
  and `programme.sceneMedia.compareBefore`. It must stay listed in `site`.
- `site-current` has no consumer outside `site`.

**`materiality`** (`materiality-section.tsx`, `materiality-section-data.ts`):
the header, the systems stepping beside the pinned structure sheet, and then
two compact pending reservations: sustainability (required, pending) and
acoustics (optional, pending). Since 2026-12-06, every hall card in `proposal`
shows its acoustic line, so the acoustics reservation repeats it.

**`proposal`** (`proposal-section.tsx`, `proposal-section-data.ts`), in
order: header (title, three-sentence body, review marker) → public-space
render (9 columns) with its beat (3 columns) → silos drawing with its viewer
and three numbered uses → night tone: 220 vh lights-on scene over
`proposal-theatre-night` → facade beat (text only) → full-bleed hall with its
beat → billing (three room posters with spotlight and acoustics) →
"Documentación técnica" with the escantillón sheet only (plans, sections and
elevations are hidden until they exist).

### Proposal analysis

1. **The introduction tells the section three times.** Every sentence of the
   header body comes back later:
   - "conserva las fachadas… separa… vacío" returns almost word for word in the
     facade beat (`narrative.theatreExterior`).
   - "Nave Teatro, con una Sala Italiana, una Sala Circular y una Sala
     Experimental" returns in the hall beat and in the billing.
   - "Los espacios públicos, el paseo cultural… más allá de los espectáculos"
     returns word for word as the first sentence of the public-space beat.
2. **The facade beat is an orphan.** After the arch borrowed
   `proposal-theatre-exterior`, the facade beat became a text-only block
   between the lights-on scene and the hall. It describes no visible image and
   breaks the transition from the entrance to the interior.
3. **Several beats describe the drawing instead of the architecture.** Examples:
   "El render presenta…", "La lámina identifica…", "La lámina muestra…",
   "El esquema propone…". They read as working captions, not as narrative.
4. **An internal note leaks into public copy.** The Sala Experimental body ends
   with "Son tres configuraciones para comparar, no etapas de un recorrido
   entre salas." This was an editorial instruction, not text for visitors.
5. **The room cards repeat themselves.** Each card shows the name (from
   `spaces`), a title and a body (from the room beat), and the acoustics. The
   bodies restate the `spaces` descriptions, which are no longer rendered.
6. **The public-space scene is cramped at tablet width.** The beat uses 3 of 12
   columns from 768 px, about 150 px of text under a title of up to 2.8 rem.
7. **"Documentación técnica" frames a single sheet.** Until plans, sections
   and elevations exist, the label announces a set but shows only one sheet.
   That sheet, the escantillón, describes how the Nave Teatro is built.
8. **Unused content.** `landing.proposal.route` (the seven-step sequence:
   public space → silos → Nave Teatro → hall → three rooms) is declared in the
   manifest but never rendered. The `spaces` descriptions and the fourth
   `spaces` entry (silos) are also not rendered.

What works and stays: the dusk-to-night tone change, the lights-on scene, the
full-bleed hall, the billing with the spotlight and the acoustics per room,
the silos drawing with its viewer, and all defense stops.

### Proposed proposal structure

The idea: the header states the thesis once and shows the route of the evening.
Each scene then carries its own content, with no repetition.

1. **Header:** eyebrow, title, body reduced to the thesis (conserve the
   facades, separate the new volumes, the void between both stages). Below the
   body, the existing `route` list as a compact "programa de la noche": an
   ordered list of seven names that anticipates the act (D3).
2. **Public space:** render and beat. The beat takes the intro's third
   sentence (spaces and promenade beyond performances), without the "El render
   presenta…" sentence. Side by side from `lg` (8/4 columns); stacked below.
3. **Silos:** unchanged layout. The three bodies drop the references to the
   drawing (D4).
4. **Lights on:** unchanged. The text-only facade block is removed because its
   content now lives in the header (D2). The scene leads straight into the hall.
5. **Hall:** unchanged. The hall beat keeps the bridge to the three rooms.
6. **Billing:** unchanged composition. The Sala Experimental body loses its
   internal note (D4).
7. **Construction detail:** the escantillón stays as the closing sheet. The
   label changes from "Documentación técnica" to a label that fits a single
   sheet while drawings are missing (D5).

## Decisions awaiting agreement

- **D1 (site, `site-current`):** remove the asset record from the manifest and
  its `alt` keys from both catalogs. The file in `public/images/site/` stays.
  *Alternative:* keep it listed in a non-rendered group. **Default:** remove;
  no section would show it.
- **D2 (proposal, facade beat):** remove the text-only facade block and the
  `narrative.theatreExterior` keys; its idea stays in the header body.
  *Alternative:* keep the beat as the caption that closes the lights-on scene.
  **Default:** remove.
- **D3 (proposal, route list):** *(changed during execution; see Status)* show
  the existing `route` list in the header as the programme of the evening. *Alternative:* remove the unused `route` key
  and its manifest text key. **Default:** show it. The copy already exists and
  needs no new facts. English stays reserved (empty list renders nothing).
- **D4 (proposal, working copy):** proposed Spanish working copy for the
  authors to approve. It reorders and removes existing sentences and adds no
  facts.
  - Header body: «La intervención conserva las fachadas históricas de la
    bodega y separa deliberadamente los nuevos volúmenes de los muros
    existentes, generando un vacío que distingue ambas etapas constructivas.»
  - `publicSpace.body`: «Los espacios públicos y el paseo cultural amplían el
    uso del conjunto más allá de los espectáculos.»
  - `silosSound.body`: «El mirador sonoro incorpora la experimentación sonora
    a los silos recuperados: una de las formas de habitar la preexistencia.»
  - `silosImmersion.body`: «Una superficie adaptada para proyecciones permite
    actividades rotativas.»
  - `silosMicrotheatres.body`: «Dos microteatros vinculados al restaurante
    incorporan las artes escénicas a los silos recuperados.»
  - `experimentalRoom.body`: «La Sala Experimental es un espacio flexible para
    teatro de pequeño formato y conferencias.»
  English equivalents stay working copy, as today.
- **D5 (proposal, closing label):** replace «Documentación técnica» with
  «Detalle constructivo» while only the escantillón is shown. When drawings
  arrive, the original label returns. *Alternative:* keep the current label.
  **Default:** change it (catalog value change only; same key).
- **D6 (site, closing):** with the photographs removed, `site` ends on the facts
  register and hands over to `history`'s same-corner scene. The `history` entry
  note in the section docs ("entry from site's measured current-state pair")
  changes to "entry from site's facts". **Default:** as stated; no extra
  image is added.

## Phase 1 — `site`: compact header and no closing photographs

Purpose: the section reads heading → body with its conditions → region/block
maps → facts, with no empty band and no photograph pair.

- [x] Run `build-landing-section` with the `site` ID.
- [x] Move the conditions into the same column as the body (one wrapper,
      `md:col-span-7`), so they follow the body directly at every width.
- [x] `site-section-data.ts`: set `site-aerial` to the `scene` group (still
      owned and listed, staged by `process` and `programme`); remove the
      `photographs` group and, per D1, the `site-current` slot.
- [x] `site-section.tsx`: remove the photographs row, its candidate-status
      line, the `StoryImage` branch and the unused media classes. Keep the map
      pair and the `SiteMap` fallback.
- [x] D1: remove `site-current` from `content/landing-page.json`,
      `landing.site.assets.current` from `messages/es.json` and `en.json`, and
      update `src/content/landing-page.test.ts`.
- [x] Rebalance the spacing between the maps and the facts and at the section's
      end (the facts now close the section).
- [x] Tests: update `site-section-data.test.ts` (groups, slots); add a
      rendered `site-section.test.tsx` that checks source order (body →
      conditions → maps → facts) and that neither `site-aerial` nor
      `site-current` is rendered. Confirm the `process` and `programme` tests
      that resolve `site-aerial` still pass.

Affected contracts: manifest assets (D1), catalog parity, media identity
(`site-aerial` ownership unchanged), source order, responsive composition.
Risks: removing the aerial from the slots list must not break `sceneMedia`
resolution (it resolves from `section.assets`, not from the slots).
Acceptance evidence: focused tests pass; the static markup shows no gap
wrapper between the body and the conditions; reviewed at 320 px, 768 px and
desktop (pending without a browser runner).

## Phase 2 — `materiality`: remove the pending reservations

Purpose: materiality ends on the structure sheet and its systems, with no
"Material visual pendiente" boxes.

- [x] Run `build-landing-section` with the `materiality` ID.
- [x] Remove `material-sustainability` and `material-acoustics` from
      `content/landing-page.json`, from `materialMediaIds`, and their `alt` keys
      (`landing.materiality.assets.sustainability|acoustics`) from both
      catalogs.
- [x] `materiality-section.tsx`: remove the reservations block, the compact
      pending variant and the acoustics special case. Update the doc comment.
- [x] Rebalance the bottom padding now that the sheet closes the section, and
      check the handover to `experience`.
- [x] Tests: `src/content/landing-page.test.ts` (asset list),
      `materiality-section.test.tsx` (no pending figures; English shows one
      figure; the optional-slot test becomes a missing-required-sheet test).

Affected contracts: manifest assets, catalog parity, media placeholders.
Risks: the body copy still names solar panels and VRV. This is factual text,
not a missing image, so it stays. Acceptance evidence: focused tests pass;
`materiality` markup contains no `pendingLabel`.

## Phase 3 — `proposal`: restructure (after D2 to D5)

Purpose: one statement of the thesis, scenes without repetition, no orphan text
block, and a closing that matches its content.

- [x] Run `build-landing-section` with the `proposal` ID.
- [x] Header: apply the D4 body. The `route` list was implemented and then
      removed after the flow audit (see Status); the unused key is gone.
- [x] Public space: change the layout to stacked below `lg` and 8/4 columns
      from `lg`; apply the D4 beat body.
- [x] Remove the facade block and its catalog keys (D2). Update the
      `proposal-section.tsx` doc comment (IV2–IV6).
- [x] Apply the D4 silos and Sala Experimental bodies in `messages/es.json`.
      Mirror the structure in `en.json` (working copy, as today).
- [x] Closing label (D5): new key `detailLabel`; `drawingsLabel` once a
      drawing set exists.
- [x] Tests: `proposal-section.test.tsx` story order (thesis, public space,
      silos, lights, hall, billing, detail), the thesis and "más allá de los
      espectáculos" appear once, no drawing-describing phrases, escantillón
      under the new label, the drawings label returns with a drawing;
      `defense-stops.test.tsx` unchanged.

Affected contracts: catalog keys (`narrative.theatreExterior` removed, `route`
rendered), source order, responsive composition, defense stops (unchanged).
Risks: the copy in D4 is working copy until the authors approve it. The
`route` list must not read as a walking route between rooms; it shows the
order of the evening, as the storyboard requires.
Acceptance evidence: focused tests pass; the stop list in
`defense-stops.test.tsx` is unchanged; visual review of dusk → night → billing
at 320 px, 768 px and desktop.

## Phase 4 — Continuity, documentation and ship checks

- [x] Run `audit-landing-flow` on `concept → site → history` and on
      `programme → materiality → experience → proposal → physical-model`.
- [x] Docs: `docs/features/landing-page-sections.md` (`site`, `history` entry,
      `materiality`, `proposal` notes), `docs/features/theatrical-narrative.md`
      (site pair, proposal scenes), `docs/architecture/data-model.md` if a
      slot group changes, `docs/design/components.md` and `ux.md` where the
      compositions are described.
- [x] Spanish review checklists (both `landing-page-theatrical-acts-review-es.md`
      and its Google Docs variant, kept in their own formats): close point 9 (sustainability and acoustics no
      longer requested), add the D4 copy and D5 label for approval, and log
      the decisions with today's date.
- [x] Changelog: `docs/changelog/2026/<implementation date>.md`.
- [x] Ship checks: `pnpm lint`, `pnpm typecheck`, `pnpm test`,
      `pnpm test:coverage`, `pnpm build`.

## Evidence (2026-12-12)

- Focused: `pnpm vitest run src/components/landing src/components/story
  src/content/landing-page.test.ts`: 40 files, 189 tests passed.
- Ship checks: `pnpm lint` clean; `pnpm test` 45 files / 202 tests passed;
  `pnpm test:coverage` exit 0; `pnpm build` exit 0 (static `/es`, `/en`).
- `pnpm typecheck` exits 2 only because of the generated, truncated
  `.next/dev/types/validator.ts` and `routes.d.ts` (left by an interrupted dev
  server; unrelated to this change). `tsc --noEmit` with the same config
  excluding `.next/dev` reports no errors. Restarting `pnpm dev` or deleting
  `.next/dev` regenerates those files.
- Two media-hash tests (`landing-media.test.ts`, `story-media.test.ts`) timed
  out once under a heavy parallel focused run and passed alone and in the full
  suite.
- Flow audit (`concept → site → history`, `programme → materiality →
  experience → proposal → physical-model`) at source level only: no browser
  runner is available. Findings: the route repetition (fixed, see Status);
  `site` now closes on the facts ledger before the full-height history stage;
  materiality closes on its pinned sheet before `experience`; the lights-on
  scene now leads directly into the hall. Mobile, tablet, desktop,
  reduced-motion and no-JavaScript states were not reviewed in a browser.

## Remaining acceptance

- Authors approve the D4 Spanish working copy and the D5 label.
- Visual review in a browser at 320 px, 768 px and desktop for the three
  sections (not available in this environment).
- English copy, image rights and credits remain open as before.

## Next step

Browser review of the three sections in context (320 px, 768 px, desktop,
reduced motion), and the authors' answers to point 10 ter of the Spanish
checklist. Staging and committing await the user's request.
