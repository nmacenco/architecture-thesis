# Components

- **Story chrome** (`src/components/story/story-chrome.tsx`, client): fixed bar
  that replaced the site header on 2026-12-03. It shows the active act label
  (decorative), a 1885 → 2026 journey line (decorative), the act index and the
  language selector. The index is a native `<details>` disclosure listing every
  act and its sections with `navigation.included`, so it works without
  JavaScript. A skip-curtain link is the first focusable element. The component
  also owns the single scroll loop: journey progress and a 0–1 `--p` for every
  `[data-scene]`, which is 1 with reduced motion or below 1024×700. Observers,
  frames and listeners are cleaned up. It does not render a logo until a project
  identity is approved. Since Phase 3 it also marks the nearest
  `[data-scene-step]` of a stepped scene with `data-current`
  (`getActiveStep`), used by the timeline's large year. Since Phase 4 it also
  marks every step up to the current one with `data-reached`, and a scene
  declared `data-scene="reveal"` takes its progress from its position in
  ordinary flow (`getRevealProgress`: 0 at 90 % of the window, 1 at 40 %)
  instead of a pinned span.
- **Defense mode** (`src/components/story/defense-mode.tsx`, client, Phase 8):
  rendered inside the story chrome bar. A toggle (`aria-pressed`, "Modo
  defensa") shown from 1024 px with scripting; while it is on, a counter
  ("Escena n de N", in the journey line's place), a fullscreen toggle (from
  1280 px, when the document allows it) and the exit hint (from 1440 px). It
  reads the stops marked in the page, `data-stop="<name>"` with optional
  `data-stop-at="end|step|reveal"` and `data-stop-step`, and moves between
  them with the keys of D9. Pure helpers live in `defense-data.ts`
  (`getStopTarget`, `getAdjacentStop`, `getStopAt`, `getDefenseKeyAction`,
  `formatStopCounter`). Focus moves to each stop's first heading (or the stop
  itself, with a temporary `tabindex="-1"`); the current stop gets
  `data-stop-current`, and a `data-stop-group` (the three rooms) dims its
  other stops. Turning it off removes every listener and attribute and leaves
  fullscreen.
- **Scene variant** (`globals.css`): `@custom-variant scene` matches the
  controller's gate as a media query (`scripting: enabled`, no reduced motion,
  ≥ 1024×700). Scene layout (tall sections, sticky stages, drapes) uses
  `scene:` utilities, so it never shifts on hydration and never applies
  without JavaScript. `[data-scene]` defaults `--p` to 1 (final state) and to 0
  only inside that query. The progress formulas of the curtain, timeline and
  corner live in `globals.css` (shared motion rules); module layout stays in
  Tailwind.
- **Act card** (`src/components/story/act-card.tsx`, server): the opening of an
  act, rendered by the page when the act declares title and intro keys: a
  decorative numeral, the act `h2` and the introduction, centered in a tall
  static field. No motion.
- **JS variant** (`globals.css`, Phase 4): `@custom-variant js` matches
  `scripting: enabled`. Controls that only work with JavaScript are laid out
  with `js:` utilities, so the interactive and the static readings are decided
  before hydration.
- **Interlude** (`src/components/story/interlude.tsx`): server-rendered aside
  holding one complete sentence between acts, in the dark tone. Since Phase 4
  the sentence is read once from a visually hidden copy, and its words are
  decorative `data-scene-step` spans in a `reveal` scene; unreached words dim
  only while the controller runs (`data-scene-active`). Since the prototype
  recovery (2026-12-05) it paints no edges: the change of light is the page's
  stage tone (see StoryChrome below).
- **Process verdict** (`src/components/landing/process-verdict.tsx`, client,
  Phase 4; options changed 2026-12-06): valuation / conservation / existing
  volumetry. A panel's `description` may be a node (the criteria legend, the
  "A confirmar" marker); panel headings are `h3`; option titles run from 1.5
  to 2.6rem. Interludes place their sentence at the top of their band. A `role="group"` of three native
  buttons with `aria-pressed` and `aria-controls`; one criterion panel
  (description and server-rendered diagram) shows at a time. Without scripting
  the buttons stay hidden and every criterion is listed with its `h4` and
  diagram. The verb typography sits on an inner span because the global
  `button { font: inherit }` rule resets the button's own font.
- **Story image** (`src/components/story/story-image.tsx`, server, with the
  client leaf `story-picture.tsx`): one prepared story derivative resolved by
  `{sectionId, assetId}` through `story-media.ts`. Renders use `<picture>` with
  an AVIF source and a WebP `<img>` (`srcset`/`sizes`, intrinsic `width`/
  `height`); drawings use their SVG derivative. `fit="intrinsic"` sizes the
  frame with an `aria-hidden` SVG spacer (no inline style); `fit="cover"` fills
  a frame the scene sizes. A tiny blurred WebP sits behind the image until it
  loads (its fade is motion-safe). Images load lazily unless `priority` (the
  curtain only), which sets `loading="eager"` and `fetchPriority="high"`. The
  caption stays outside the frame with the `LandingImage` rules; an optional
  candidate marker is announced through `aria-describedby`. With JavaScript, a
  load failure (including one before hydration) shows the unavailable
  placeholder with the alternative; without JavaScript the native picture and
  caption remain. When no derivative resolves (unknown or moved asset, changed
  source, pending status) it renders the placeholder. `caption={null}` lets a
  scene render its own label (the alternative stays on the image), and
  `describedBy` points the image at a status marker the owner renders once for
  a group. Used since Phase 3 by the curtain, the history eras and corner, and
  the site aerial.
- **Stage figure** (`src/components/landing/stage-figure.tsx`): research diagram
  with approved, candidate-preview, pending or unavailable state, shared by
  `history`, `process` and `arc`.
- **Process section** (`process-section.tsx`, Phase 4): Act II · Silence. The
  pinned current-state photograph that loses its colour, the heading, the
  diagnosis sheet (on the dark tone's surface) beside the pathology list, and
  the process verdict. See [landing sections](../features/landing-page-sections.md).
- **History / Arc sections** (`history-section.tsx`, `arc-section.tsx`): split out
  of `process` (D1). Since Phase 3 `history` holds the era timeline, the research
  sheet disclosure and the same-corner scene (see
  [landing sections](../features/landing-page-sections.md)). Since Phase 5 `arc`
  opens Act III: the arch scene (a growing arch-shaped mask over the borrowed
  theatre entrance, a static arch frame elsewhere) and the three readings
  (structure, protection, memory), paired with their diagrams by ID through
  `arc-section-data.ts`; in the scene a pinned stack of decorative
  `StoryPicture` copies follows the current reading (`:has()` on the stepped
  scene), while each reading's own figure keeps the alternative.
- **References section** (`references-section.tsx`, Phase 5): the rehearsals.
  Three stills in one flex strip whose `flex-grow` equals each photograph's
  ratio, so they share a height; the lesson is set as the line each rehearsal
  teaches. Media states and credits are unchanged.
- **Programme compare** (`programme-compare.tsx`, client, Phase 5): container
  and content. Receives two server-rendered drawings; with scripting (`js:`
  variant) the first is laid over the second and cut by a native range input
  that writes `--x` on the frame (CSS `clip-path` and handle position in
  `globals.css`), so moving it never re-renders. A restored form value is
  synced on mount. Labels stay as `js:sr-only` text over the overlay and repeat
  in a decorative legend. Without scripting both drawings stand side by side
  with their visible labels and no slider.
- **Act card** (`act-card.tsx`): no entry edge since the prototype recovery
  (2026-12-05); the stage tone fades the page in time instead.
- **Experience section** (`experience-section.tsx`, Phase 6): Act IV opens on
  the users. The groups' decorative SVG lines converge where the ordered route
  line begins (from 1024 px); elsewhere a wrapped group list above a vertical
  route. Beats are read with `getBeatCopy` (`narrative-copy.ts`), which the
  proposal also uses. `NarrativeBeats` was retired on 2026-12-05 (the programme
  uses `ProgrammeCamera`).
- **Proposal section** (`proposal-section.tsx`, Phase 6): public space, silos
  (one drawing, its `DiagramViewer` and three uses), the lights-on scene
  (`lights-photo`, `lights-before`, `lights-after` in `globals.css`), the
  full-bleed hall, the billing and the construction detail (2026-12-12: the
  facade beat was removed; the closing label switches to the technical
  documentation once a drawing set exists). From the
  lights on, a local `data-tone="night"` wrapper changes the tokens.
- **Room spotlight** (`room-spotlight.tsx`, client, Phase 6): wraps one room
  render; on `pointermove` from a fine, non-touch pointer it writes `--sx`/`--sy`
  and `data-spot`, and removes the attribute on leave. The beam is a decorative
  sibling (`.room-spotlight-beam`) visible only under `(hover: hover) and
  (pointer: fine) and (prefers-reduced-motion: no-preference)`. No re-render.
- **Physical model / Digital model** (`physical-model-section.tsx`,
  `digital-model-section.tsx`, Phase 6): the backstage pair in the night tone.
  The 3D slot shows the pending poster, the budget and a disabled load button
  (label in an inner span, because the global `button { font: inherit }` rule
  resets utilities on the button) described by a status line;
  `getDigitalModelSlots` reports readiness only for an approved project-relative
  model, and no loader exists until Phase 9.
- **Curtain** (`hero-section.tsx`): the hero rebuilt as a theatre curtain over
  the borrowed 1885 photograph; static and open outside the `scene` variant.
- **Editorial section**: narrative block with label, headline, and concise copy.
- **Media placeholder** (`src/components/landing/media-placeholder.tsx`):
  identifiable visual reservation shared by extracted and legacy sections. It
  accepts an optional translated description so meaningful pending media exposes
  its manifest alt-key behavior without presenting the placeholder as final
  work. Its reusable presentation uses complete, statically detectable Tailwind
  variants so position and background utilities cannot conflict through cascade
  order. The `fill` variant (2026-12-04) fills a positioned frame that already
  reserves the media ratio, without a minimum height; `StoryPicture` uses it for
  its failure state (before, the default variant's `relative min-h-60` won over
  the passed `absolute inset-0` and the placeholder fell below the ratio spacer).
- **Landing image** (`src/components/landing/landing-image.tsx`): narrow client
  boundary used by programme/proposal and integrated closing sections. It owns a stable 16:9 image frame and a
  persistent translated caption. Runtime failure uses the unavailable placeholder;
  native alternatives and captions remain visible without JavaScript. Identical
  visual captions avoid duplicate accessible announcements. Distinct explanations,
  confirmed credits, and candidate markers retain their semantics. It does not
  alter manifest approval or own section composition.
- **Hero section** (`src/components/landing/hero-section.tsx`): Server Component
  for the manifest `hero` ID. It renders the full localized opening identity,
  pending/unavailable/approved primary-media states, and the next enabled anchor.
  Its mobile reading column expands into an asymmetric 12-column desktop cover,
  separating narrative and project metadata without changing semantic order.
  Responsive composition, typography, focus, and media presentation use Tailwind
  utilities rather than section-specific global selectors.
- **Concept section** (`src/components/landing/concept-section.tsx`): static
  Server Component for the manifest `concept` ID. It renders the complete
  localized narrative, semantic quote and keyword list, plus required and
  optional meaningful-media states. Its approved project-relative sources render as meaningful media; malformed or absent sources retain non-final fallback states.
  Its mobile-first palimpsest tightly crops the configured collage into the
  dominant evidence field, crosses its edge with the diagram, and retains the
  optional existing photograph as a smaller memory fragment. Desktop positions
  those supporting figures over the collage's right edge without changing DOM
  order; this is a module-specific composition, not a reusable section shell.
- **Site section** (`src/components/landing/site-section.tsx`): since
  2026-12-12 it renders only the `context` maps (no photographs) and keeps the
  conditions in the body's column; the description that follows is earlier.
  Manifest-driven
  Server Component for urban context, conditions, pending facts, map/plan slots,
  and optional/required photography. It uses semantic lists and definition data
  in a mobile-first grid while preserving unverified claims visibly as pending.
  Approved project-relative drawings and photographs render in context;
  their credits remain unresolved.
- **References section**
  (`src/components/landing/references-section.tsx`): manifest-driven Server
  Component for the precedent introduction and ordered register. Entries retain
  stable manifest asset identities, meaningful media states, optional reserved
  catalog content, and no link affordance until destinations are approved. The
  three approved local photographs render as meaningful media, with frames matching their source proportions.
- **Process section** (`src/components/landing/process-section.tsx`):
  manifest-driven Server Component for the five design stages and the arc
  principles. It associates each ordered stage with a stable required diagram
  identity, preserves empty reserved locale collections, and presents the five
  approved diagrams as meaningful media in a
  mobile-first sequence.
- **Programme section** (`src/components/landing/programme-section.tsx`):
  Server Component with four premises, a masterplan overview, three grouped-use
  explanations sharing the axonometry, and two visibly unverified area figures.
  Canonical contained figures accompany their owning narrative beats.
- **Experience section** (`src/components/landing/experience-section.tsx`):
  Server Component with three provisional human-account beats. It references
  programme's axonometry and proposal's public-space view for the shared
  projection without duplicating inventory. Its required circulation figure
  remains a distinct pending caption, not an inferred route.
- **Proposal section** (`src/components/landing/proposal-section.tsx`):
  Server Component with nine narrative beats and seven canonical approved images.
  Three supported silos uses share one drawing; three room explanations each
  accompany their own image in linear reading and share a comparison in the
  projection. The silos drawing opens in `DiagramViewer` (2026-12-05). Three compact technical
  reservations release the shared stage before materiality. `LandingImage` owns
  meaningful media failure behavior. None of these modules opts into global reveals.
- **Materiality section** (`src/components/landing/materiality-section.tsx`):
  Server Component. Since 2026-12-05 the four systems are a centred stepped
  scene beside the pinned structure sheet (sheet on the left, running off the
  edge; the systems as its numbered legend); since 2026-12-06 the envelope
  (escantillón) sheet and the acoustics are staged with the rooms in
  `proposal`; the structure sheet opens in `DiagramViewer`; the two pending
  reservations that followed were removed on 2026-12-12. Without the scene the systems are a ruled register
  followed by the sheet (at most 50vh high). Its explanation precedes the
  drawings in source order.
- **Physical-model section**
  (`src/components/landing/physical-model-section.tsx`): disabled by the
  manifest and therefore absent from the rendered page. If enabled after image
  review, it reserves meaningful general and optional detail photograph frames.
- **Reflection section** (`src/components/landing/reflection-section.tsx`):
  epilogue E1 (Phase 7). Static Server Component: centred eyebrow and title,
  the general render borrowed from `hero` through `sceneMedia.epilogue` and
  `StoryImage` (cover, 4:3 → 16:9, capped at the window height), night fades as
  decorative overlays, and the `blockquote` over the lower edge from 768 px
  (in the flow below that, or when the render is unresolved); the body follows.
- **Credits section** (`src/components/landing/credits-section.tsx`): epilogue
  E2, the playbill (Phase 7). Server Component: one `paper-sheet` with the
  season/title/degree header and review marker, a role `dl` with decorative
  dotted leaders, a facts `dl` with "A confirmar" markers, fine-print notices
  and the pending contact, then "Fin."; the back-to-top link below the sheet.
  It exposes no unapproved destination. Helpers in `credits-section-data.ts`:
  `getPlaybillScenography` (reference names and their verification state) and
  `getBorrowedTextKey` (a catalog key read from an enabled owner section).
- **Landing media-state resolver**
  (`src/components/landing/media-state.ts`): shared pure guard used by extracted
  modules. Only approved project-relative sources are final media; candidate
  and pending records retain non-final state, while absent, unavailable, and
  malformed approved records resolve to the unavailable state. A shared guard
  permits project-relative candidate previews with persistent section-owned
  status markers.
- **Landing section registry** (`src/components/landing/section-registry.ts`):
  compile-time known-ID map. It currently exposes the implemented `hero`,
  `concept`, `site`, `references`, `process`, `programme`, `experience`,
  `proposal`, `materiality`, `physical-model`, `reflection`, and `credits`.
  JSON values never become import paths.
- **Reference register entry**: non-interactive precedent article with meaningful
  media, place, title, and lesson. It deliberately exposes no link indicator or
  hover affordance while destinations and image rights remain unresolved.
- **Language switcher**: client control that preserves the route while switching between `/es` and `/en`.
- **Scroll narrative** (retired 2026-12-03): the Lenis/GSAP coordinator, its
  generic section reveals and the scroll-drawn plan paths were removed with the
  theatrical acts structure. Scroll progress now comes from the story chrome.
- **Plan reveal**: accessible inline SVG whose meaningful paths are fully drawn (scroll drawing was retired with GSAP on 2026-12-03).
- **Site map** (`src/components/site-map.tsx`): local accessible SVG abstraction
  available as a fallback if the regional-map source is missing or unusable.
  Its translated alternative and placeholder caption come from the owning
  module; it does not use a remote mapping service.
- **Image comparison**: retained client component, currently unused by the
  manifest-driven proposal because no comparison pair is defined.
Reuse these compositions before introducing variants. Every new component updates this inventory.

- **Spatial narrative** (`src/components/landing/spatial-narrative.tsx`): narrow
  client boundary around the three known Server Component sections. Native sticky
  positioning, current-evidence projection and media readiness are separate from
  semantic content. The projection is decorative and has no controls/tab stops.
- **Narrative beats** (`src/components/landing/narrative-beats.tsx`): server helper
  resolving manifest beat/copy references into headings, paragraphs, canonical
  figures once per owner, and the optional native silos enlargement. Comparison
  images accompany their own explanation in the linear reading.
- **Spatial selector/controller**: the pure data helper resolves media ownership
  and active geometry; the browser controller owns scoped observers, events,
  frames and decode callbacks with explicit cancellation. See the
  [feature contract](../features/spatial-narrative.md).

## Prototype recovery (2026-12-05)

See the [prototype recovery plan](../plans/landing-page-prototype-recovery.md).

- **StoryChrome · stage tone.** The scroll loop collects every
  `main [data-tone]:not([data-tone-local])` band and sets the innermost one
  crossing the middle of the window (`getStageTone`) on `<html
  data-stage-tone>`. The tone tokens are registered with `@property`, so
  `:root` fades between tones over 1.4 s (0.2 s with reduced motion); tone
  wrappers then inherit the page tokens and paint nothing. Without JavaScript
  each wrapper keeps its own tone. `data-tone-local` marks a surface, not a
  tone (the diagnosis sheet).
- **Centred stepped scenes.** `data-scene-steps="center"` makes the step that
  crosses the middle of the window current (`getCentredStep`), as in the
  prototype: the arch readings, the programme beats and the material systems.
  The timeline keeps even spacing. Defense stops in a centred scene put the
  step's middle at the middle of the window.
- **Arch readings frame.** The pinned diagram and the static pairs sit on a
  white sheet with a 1 rem margin and a soft shadow (no cream frame); static
  pairs are at most 45vh high.
- **ProgrammeCamera** (`programme-camera.tsx`, Server Component;
  `programme-camera-data.ts`): the four programme beats step past one pinned
  drawing (76vh, running off the right edge, no card). Each beat carries the
  camera move from its manifest `focus` (`getCameraMove`); the controller
  copies the current beat's move into `--cam-x/--cam-y/--cam-scale` and shows
  its drawing layer (`data-shown`). Static: each beat with its view as an SVG
  `viewBox` crop (`getCameraViewBox`), at most 45vh high; a drawing is
  described once, later crops are decorative.
- **DiagramViewer** (`diagram-viewer.tsx`, client): a link over a sheet's
  frame to the drawing (the no-JavaScript fallback) that opens a native modal
  `<dialog>`: the sheet fits the window, "Acercar" doubles it for panning by
  scroll, Esc or "Cerrar" closes it and focus returns to the link. Defense
  mode leaves keys in an open dialog alone. Replaces the `<details>`
  enlargements in materiality and proposal.
- **MotionNotice / MotionToggle** (`motion-notice.tsx`, client;
  `motion-preference.ts`): see the [motion opt-in ADR](../decisions/2026-12-05-motion-opt-in.md).
  A fixed `role="status"` panel, rendered after hydration, explains the
  reduced version and offers "Ver con animaciones"; a short-window variant
  suggests a taller window. The act index carries the lasting toggle when the
  system reduces motion.
