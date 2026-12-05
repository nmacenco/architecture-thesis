# Prototype recovery — implementation plan

> Status: **implemented** · 2026-12-05 · Phases 1–6 delivered; visual and
> editorial acceptance pending · extends the
> [theatrical acts plan](landing-page-theatrical-acts.md) (Phases 0–8 delivered)

## Goal

Recover five qualities of the [story prototype](../prototypes/story/index.html)
that the theatrical implementation lost or never reached, as reviewed by the
user on 2026-12-05:

1. **Arch readings.** The pinned diagram changes when a reading crosses the
   middle of the window, and it sits in the prototype's white frame.
2. **Reduced-experience notice.** When the system asks for reduced motion
   (for example, Windows "Show animations" off), a notice explains the reduced
   version and offers "Ver con animaciones", an opt-in that this site remembers.
   A short-window notice suggests a larger window.
3. **Lighting.** The whole page shares one background that fades between tones
   in time, like stage lights. There are no painted gradient bands at act
   boundaries.
4. **Programme, "camera over the plan".** One pinned drawing (about 70vh) while
   the four programme beats step past. The camera pans and zooms to the naves
   of each beat.
5. **Materiality, "sheet beside its text".** The exploded axonometry is pinned
   beside the four systems. The envelope section (escantillón) sits at about
   half width beside the halls' acoustics. "Explorar el diagrama ampliado" is
   replaced by a click-to-enlarge viewer.

The work is done when:

- The five behaviors work in the production build at 1440×900 and 1920×1080.
- With JavaScript off, on mobile and on short windows, every section still
  reads linearly in full, with moderate-size drawings.
- With reduced motion and no opt-in, every section also reads linearly, as
  above.
- Defense mode still reaches every stop.
- Docs, the ADR, the changelog and the ship checks are synchronized.

**Out of scope:**

- New thesis facts, approved English and image rights.
- The proposal's own "Explorar el diagrama ampliado" control, unless R6 is
  agreed.
- Phases 9–11 of the theatrical plan.

## Status and approval

| Item | State | Source |
|---|---|---|
| The five adjustments and their layouts | agreed | Conversation, 2026-12-05: the user chose "camera over the plan" and "sheet beside its text", confirmed the notice with an opt-in button, and asked to compare lighting across all sections |
| Phase order and R1–R8 | agreed | Conversation, 2026-12-05: "De acuerdo con R1–R8" |
| Implementation | Phases 1–6 authorized and delivered | `/execute-plan`, 2026-12-05: "ejecuta todas las fases sin parar" |

## Context

- **Prototype:** [`docs/prototypes/story/index.html`](../prototypes/story/index.html).
  - Tones live on `body[data-tone]`.
  - An observer with `rootMargin: -50% 0px -50% 0px` sets the tone of
    whichever section crosses the middle.
  - `body` transitions `background-color` and `color` over 1.4 s.
  - The readings' steps activate on the same middle line.
- **Feature contract:** [theatrical narrative](../features/theatrical-narrative.md).
  It already states that "background and text change gradually at act
  boundaries". The implementation does not meet this:
  - each `.story-act`/`.story-interlude` paints its own `--bg-main`;
  - boundaries are faked with fixed gradient bands (16vh interlude edges, 22vh
    act-card edge, an 18vh dusk → night band in `proposal`).
- **Tones today:**
  - `src/app/globals.css` declares the token sets per `[data-tone]` wrapper.
  - The act wrappers in `src/app/[locale]/page.tsx` and the interludes carry
    `data-tone`.
  - `StoryChrome` tracks the active act only for its own label and tone.
- **Scene gate:**
  - CSS: the `scene` variant in `globals.css:6` and the matching `@media` block
    are pure media queries (scripting, `prefers-reduced-motion:
    no-preference`, at least 1024×700). The media query avoids hydration
    shift.
  - Script: `canAnimateScenes` in `src/components/story/story-data.ts` mirrors
    the media query.
  - Consequence: no runtime opt-in is possible today.
- **Readings:** `arc-section.tsx` (`.arc-readings`, `data-scene`).
  - The current step comes from `getActiveStep(progress, count)`, which is
    evenly spaced over the scene's progress. The next reading activates while
    it is still low in the window.
  - Defense step targets (`defense-data.ts` `getStopTarget`) use the same
    even spacing.
- **Programme:** `programme-section.tsx` renders `NarrativeBeats`
  (`narrative-beats.tsx`, `spatial-narrative-data.ts`). Each beat stacks its
  drawing at full width:
  - beat 1 uses `programme-masterplan`;
  - beats 2–4 use `programme-axonometry`, shown once, so beats 3–4 have no
    image.
  `NarrativeBeats` has a dead `proposal:silos-microtheatres` enlargement
  branch.
- **Materiality:** `materiality-section.tsx`.
  - `material-structure` (exploded axonometry) and `material-envelope`
    (escantillón) render at 12 and 10 columns, each with a `<details>`
    "Explorar el diagrama ampliado" (an 80rem scroll box).
  - `material-sustainability` and `material-acoustics` are pending
    reservations.
- **Manifest IDs affected:** `arc`, `programme`, `materiality`. Item 3 also
  touches the boundaries of every act. Neighbors: `references` (between `arc`
  and `programme`) and `experience` (after `materiality`, Act IV card).
- **Working tree:** clean on `feat/spatial-narrative-persistence` at planning
  time.

## Decisions (agreed 2026-12-05)

| ID | Decision | Recommendation | Alternatives |
|---|---|---|---|
| R1 | How the motion opt-in applies before paint | A tiny inline `<head>` script reads `localStorage` and sets `html[data-motion="full"]` before first paint (the repository's first inline script; no secrets, no network) | Apply it after hydration: one visible layout switch on every load for opted-in visitors |
| R2 | Scope of the opt-in | It only overrides reduced motion. Size limits (1024×700) still apply, because scenes do not fit smaller windows | Also override the size gate |
| R3 | Short-window notice | Only from 1024 px wide when the height is under 700 px. It suggests enlarging the window or F11; no override. Mobile gets no notice (the linear reading is its design) | Also on narrow windows |
| R4 | Camera focus per programme beat | Beat 1: the whole masterplan. Beat 2: Administración + Museo y Salas. Beat 3: Taller + Restaurante. Beat 4: Silos + Nave Teatro, on `programme-axonometry`. Focus boxes are structural data in the manifest, checked visually by the authors | Highlight overlays drawn over the SVG (needs layer work in the source file) |
| R5 | Escantillón placement | Beside the acoustics, as agreed in the conversation. It is a section of envelope and roof, so the caption keeps its current alternative | Pin it as the last step of the systems scene (Envolvente/Cubierta) |
| R6 | Proposal's own enlargement (`proposal-section.tsx:89`) | Move it to the same viewer for consistency | Leave it unchanged (out of scope) |
| R7 | Tone change under reduced motion | Fade over 0.2 s, or no fade if the visitor prefers that | Same 1.4 s fade as the full experience |
| R8 | Defense stops for the new stepped scenes | Add the four programme beats and the four material systems as step stops (36 → 44 in Spanish) | Keep one stop per section (36) |

## Phases

Each phase leaves the repository coherent and is reviewable in the browser.
Section steps use `build-landing-section` with one manifest ID each.

### Phase 1 — One stage, one light (adjustment 3)

**Purpose:** Replace per-wrapper backgrounds and painted gradient bands with a
page-level tone that fades in time, following the prototype section by
section.

- [x] Add a pure helper in `story-data.ts`: given the `[data-tone]` elements
      crossing the middle of the window, it returns the innermost tone, so
      local wrappers such as the night part of `proposal` win. Cover it with
      unit tests.
- [x] Observe every `[data-tone]` in `StoryChrome`. Set the active tone on
      `<html>` (`data-stage-tone`) and clean it up on unmount and gate
      changes.
- [x] In `globals.css`, register the tone tokens with `@property` (`<color>`)
      so they can transition:
  - when the stage tone is live, the act wrappers and interludes inherit the
    page tokens instead of declaring their own;
  - `html`/`body` paints `--bg-main` and fades background and text over 1.4 s
    (R7 under reduced motion).
- [x] Remove the painted transitions:
  - the interlude `--edge-from`/`--edge-to` gradients;
  - the act-card edge gradient;
  - the 18vh dusk → night band in `proposal-section.tsx`;
  - the arch-wall interlude edge.
  Without JavaScript, the wrappers keep their own tones with hard edges.
- [x] Review the sections that paint their own background against the
      prototype's tone per section:
  - `programme` (`bg-surface` panel);
  - `physical-model`, `digital-model`, `credits` (`bg-main`);
  - the arch wall (it stays: it is scenery, not a tone).
  Remove the paint where it duplicates the page tone. Keep `bg-surface`
  only for figure frames.
- [x] Record the tone sequence in a table in the feature doc: curtain dark →
      memory → interlude dark → silence → interlude dark → afternoon → dusk
      (Act IV card, experience, proposal) → night (lights on onward).
- [x] Run `audit-landing-flow` over the whole landing for tone continuity.

**Contracts:** act/tone mapping (unchanged), tone tokens, the no-JS reading,
controller cleanup, contrast in every tone.

**Risks:**
- Text and background mid-fade could drop contrast. Mitigation: tokens
  transition together, and the contrast check uses the endpoints.
- Painting on `body` could reveal sections that relied on their own
  background.
- `@property` support: without it, the change is instant, which is
  acceptable.

**Evidence:**
- Production screenshots at every boundary (the seven listed above) at
  1440×900, compared with the prototype at the same scroll.
- No-JS and reduced-motion captures.
- The helper tests.

**Docs:** `features/theatrical-narrative.md` (Behavior · Tones),
`design/ui.md` (tones), `design/components.md` (StoryChrome, Interlude,
ActCard), changelog.

### Phase 2 — Arch readings that follow the eye (adjustment 1)

**Purpose:** Activate each reading as it crosses the middle of the window, as
in the prototype, and restore the white sheet frame.

- [x] Add a centered-step mode for stepped scenes:
  - mark it `data-scene-steps="center"`;
  - a pure helper returns the step whose box contains the middle line, or the
    nearest step;
  - `StoryChrome` uses it instead of `getActiveStep` for that scene;
  - the timeline keeps even spacing.
- [x] Defense mode: in a centered scene, a step stop targets the scroll
      position that puts that step's middle at the middle of the window.
      Update `defense-data.ts` and its tests (both directions, the ends).
- [x] Frame: the pinned diagram on white with padding and the prototype's
      shadow, no cream outer frame, sized by the sheet's 16:9 ratio. Fade
      0.8 s and scale 0.97 → 1.
- [x] Static reading (no scene): the paired diagrams use the same white frame,
      with a maximum height of about 45vh.

**Contracts:** `arc` source order and alternatives (decorative pinned copies
stay `aria-hidden`), the defense stop count, controller cleanup.

**Risks:** stops computed by layout can differ when the window resizes.
Mitigation: recompute on resize, as stops already do.

**Evidence:**
- At 1440×900, each diagram changes only when its reading reaches the middle
  of the window.
- Defense stops 3 steps.
- Helper tests.
- Static and reduced-motion captures.

**Docs:** feature (Phase notes), `design/components.md` (stepped scenes),
`design/ux.md` (defense stops), changelog.

### Phase 3 — Programme: camera over the plan (adjustment 4)

**Purpose:** Replace the four full-width beat figures with one pinned drawing
that the camera moves over.

- [x] Manifest (`programme.narrative.beats`): add a structural `focus` per beat
      (`{ x, y, scale }` over the drawing, per R4). Update the schema types,
      validation and tests. Keep the beats' copy keys.
- [x] `build-landing-section programme`:
  - **Scene (two columns):** the beats are steps on the left, in centered
    mode from Phase 2. On the right, a sticky frame of about 70vh holds the
    masterplan for beat 1 and the axonometry for beats 2–4. The drawing is
    transformed by the beat's focus (`translate`/`scale` with a 0.8 s
    transition), and the switch from the masterplan to the axonometry is a
    crossfade.
  - **Static reading:** each beat with its drawing at a moderate size (no
    more than about 45vh, full drawing, no focus). Beats 3–4 reference the
    axonometry with the zoom described in their text, as a static crop with
    the same alternative.
- [x] Remove the dead `proposal:silos-microtheatres` branch and the
      full-width figure path from `NarrativeBeats`, or retire
      `NarrativeBeats` if `programme` is its only user. Update
      `spatial-narrative-data` tests.
- [x] Defense stops per R8.

**Contracts:** the order of the `programme` section and its beats, media
identity/status (`programme-masterplan`, `programme-axonometry` approved;
nothing new), the alternatives (one per drawing, decorative copies hidden),
the compare and facts unchanged.

**Risks:**
- Zooming large SVG drawings can stutter on low-end GPUs. Mitigation: `will-change` only while the scene is active.
- Focus boxes need the authors' visual check.

**Evidence:**
- Captures of the four camera positions at 1440×900 and 1920×1080.
- Static, mobile and no-JS captures.
- Manifest tests.

**Docs:** `features/landing-page-sections.md` (programme),
`architecture/data-model.md` (beat `focus`), `design/components.md`,
changelog.

### Phase 4 — Materiality: the sheet beside its text (adjustment 5)

**Purpose:** Pin the exploded axonometry beside the systems, set the
escantillón beside the acoustics, and replace the enlargement controls with a
viewer.

- [x] `build-landing-section materiality`:
  - **Scene:** the four systems (Estructura, Envolvente, Cubierta, Energía)
    are centered steps on the left. `material-structure` is pinned on the
    right at about 70vh, and the current system is lit.
  - **Then two columns:** `material-envelope` at about half width beside the
    acoustics list (R5).
  - The pending `material-sustainability` and `material-acoustics`
    reservations stay compact.
  - **Static reading:** list, then the sheets at no more than about 50vh.
- [x] New `DiagramViewer` client component, a native `<dialog>`:
  - opened by a button wrapping the sheet (an accessible name from the
    catalog);
  - the full sheet with pan and scroll;
  - Esc and a close button exit, and focus returns to the opener.
  - Without JavaScript it degrades to a link to the SVG.
  - It replaces the `<details>` enlargement in `materiality` (and in
    `proposal` if R6 is agreed).
- [x] Catalog keys in both locales for the viewer's open and close labels.
      English stays pending. Retire `landing.media.enlargeDiagramLabel` if
      nothing else uses it.
- [x] Defense stops per R8.
- [x] Run `audit-landing-flow` over Act III: `arc`, `references`,
      `programme`, `materiality`. Three stepped two-column scenes in one act
      must still read as different compositions: image swap, camera and
      layered sheet.

**Contracts:** materiality media identity/status, alternatives, catalog parity,
dialog focus management and cleanup.

**Risks:**
- Act III repeating one "text left, pinned right" pattern. The audit checks
  this.
- Dialog focus traps.

**Evidence:**
- Scene captures and dialog keyboard capture (open, Esc, focus return).
- No-JS link.
- Mobile capture.
- Tests for the viewer markup and catalog parity.

**Docs:** `features/landing-page-sections.md` (materiality),
`design/components.md` (DiagramViewer), `design/ux.md` (dialog),
`architecture/content-and-localization.md` (keys), changelog.

### Phase 5 — Reduced-experience notice and motion opt-in (adjustment 2)

**Purpose:** Tell visitors why they see the reduced version and let them
choose the full experience on this site, without overriding their system for
anyone else.

- [x] ADR `docs/decisions/<date>-motion-opt-in.md`: a visitor-controlled
      override of `prefers-reduced-motion`, R1–R3, alternatives (no notice;
      notice only; ignoring the preference). Amend the theatrical ADR's
      "Behavior that holds across all acts".
- [x] Restructure the gate:
  - the `scene` custom variant and the scene `@media` block apply when the
    size and scripting gate matches, and either motion is not reduced or
    `html[data-motion="full"]`;
  - `canAnimateScenes` takes the opt-in;
  - the inline pre-paint script per R1.
  Unit tests cover every gate branch.
- [x] A `MotionNotice` client component:
  - shown when reduced motion is on and the opt-in is not set;
  - text, the "Ver con animaciones" button (sets the opt-in and stores it)
    and a dismiss;
  - after opting in, "Volver a la versión reducida" sits in the act index;
  - a short-window variant per R3 (no override);
  - `role="status"`, keyboard reachable, never covers the skip-curtain link.
- [x] Catalog keys (`landing.story.motion.*`): Spanish working copy goes to the
      storyboard ledger as pending; English stays reserved.
- [x] Live preference changes (the system setting toggled, the window resized)
      restore the right mode and clean up.

**Contracts:** the accessibility fallbacks in the feature doc and ADR (changed
deliberately), catalog parity, controller cleanup, no layout shift on load.

**Risks:**
- Inline script and CSP: there is no CSP today; document it in
  `security-permissions.md`.
- Opting in must not lock out a visitor who needs reduced motion. The way
  back stays one click away.

**Evidence:**
- Captures with emulated reduced motion: notice, opt-in, scenes running,
  reload remembering the choice, way back.
- A short-window capture.
- Gate tests.

**Docs:** ADR, `features/theatrical-narrative.md` (Fallbacks),
`design/ux.md`, `design/components.md`,
`architecture/security-permissions.md`, `architecture/testing.md`, changelog.

### Phase 6 — Full-flow review and closure

- [x] Run `audit-landing-flow` over the whole landing after Phases 1–5.
- [x] Defense mode rehearsal at 1920×1080: all stops, the new count, Esc.
- [x] Add the pending visual items to the
      [author review checklist](landing-page-theatrical-acts-review-es.md)
      (in Spanish).
- [x] Update the status and the next step of this plan and of the theatrical
      plan.

## Execution evidence (2026-12-05)

Workspace: `feat/spatial-narrative-persistence`, working tree (nothing staged
or committed). Browser evidence came from a scratch Playwright script outside
the repository against `pnpm dev` (port 3100) and the production build
(`pnpm start`, port 3200), headless Chromium.

- **Phase 1:** stage tone at every boundary at 1440×900: interlude 1 dark,
  Act II silence, Act III afternoon, Act IV card dusk, lights night, epilogue
  night; a time series into interlude 1 shows the whole-page fade with no
  gradient band. Without JavaScript: no `data-stage-tone`, the interlude keeps
  its own dark background. At 390 px the stage tone also works.
- **Phase 2:** while scrolling the readings, the current reading is always
  the one crossing the middle of the window and only its diagram is shown;
  white sheet frame matches the prototype capture.
- **Phase 3:** the four camera positions at 1440×900 (whole masterplan, then
  axonometry crops); two focus boxes refined so labels are not cut (beat 2
  `y` 0.6 → 0.56, beat 4 `x` 0.58 → 0.62, `y` 0.66 → 0.64). Reduced-motion
  static crops at 45vh; 320 px reading.
- **Phase 4:** systems scene and envelope/acoustics pair at 1440×900; viewer
  opened with Enter (focus on "Cerrar"), closed with Esc, focus back on the
  link; no-JavaScript links point at the SVGs (materiality ×2, proposal silos).
- **Phase 5:** with emulated reduced motion: notice shown, scenes static;
  "Ver con animaciones" → `data-motion="full"`, scenes running; reload keeps
  it (boot script); act index shows "Volver a la versión reducida" and
  restores the reduced version. 1440×650: short-window notice. 390 px with
  reduced motion: no notice. No console errors or hydration warnings.
- **Phase 6:** `audit-landing-flow` over the whole landing (`hero` →
  `credits`, 15 enabled sections) with desktop contact sheets of Act II → III
  and Act III, and a 320 px sheet of programme → materiality. Finding: the
  three Act III stepped scenes repeated one template (text left, 16:9 card
  right, same size and position). Fixed with content-derived differences:
  the programme plan larger and running off the right edge without a card;
  the materiality sheet on the left, off the edge, with the systems as its
  numbered legend. Remaining minor finding (not changed, matches the
  prototype): entering Act III, the page turns to afternoon paper a moment
  before the brick wall fills the window.
  Defense mode in production at 1920×1080: 44 stops; every centred stop
  makes its own step current.
- **Checks:** `pnpm lint` (pass), `pnpm typecheck` (pass), `pnpm test` (44
  files, 192 tests, pass), `pnpm test:coverage` (pass), `pnpm build` (pass).

**Not reviewed:** a real projector and presentation remote, physical phones
and tablets, a screen reader, Firefox/Safari (`@property` fallback is an
instant tone change), live toggling of the Windows setting while the page is
open (handled by the `change` listener; not exercised in a browser).

## Required checks (every code phase)

`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:coverage`, `pnpm build`.
Every phase also needs production-browser evidence for the states it affects:
1440×900, 1920×1080, 1024×700, mobile, reduced motion, no JavaScript, and
keyboard. Passing automation does not close visual acceptance.

## Remaining acceptance (not implementation tasks)

- **Visual:**
  - the authors compare each tone boundary with the prototype;
  - the programme focus boxes (R4);
  - the escantillón placement (R5);
  - review on the real projector.
- **Editorial:** the notice's Spanish working copy, and English for every new
  key.
- **Accessibility:** a screen-reader pass of the notice and the viewer.

## Next step

The authors review the new items in the
[author review checklist](landing-page-theatrical-acts-review-es.md)
(section 10, "Ajustes recuperados del prototipo"), ideally on the defense
projector with the real remote. Staging and committing remain the user's
decision.
