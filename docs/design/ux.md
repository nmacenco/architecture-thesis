# UX rules

- Reading follows the thesis narrative order and navigation uses clear anchors.
- Section modules form one continuous scroll experience rather than isolated
  viewport slides. Every module defines an entry from the previous enabled
  section and a handoff to the next one; visual review includes those neighbors.
- Reuse shared behavior, tokens, and primitives without treating another
  section's full composition as a template. Repeated shells, uniform panels,
  interchangeable grids, and hard resets require a narrative justification.
- Compositional contrast must follow content and preserve semantic order,
  readability, accessibility, and the complete reduced-motion state.
- The language selector preserves the current view and communicates the active language through `aria-pressed`.
- Placeholders state that the final asset is pending and must not be confused with finished material.
- The hero remains a complete static reading at 320 CSS pixels and larger:
  eyebrow, title, subtitle, body, project metadata, meaningful media state, and
  next-section cue remain available without animation or JavaScript. Mobile uses
  a protected single reading column; desktop separates the supporting narrative
  and metadata across an asymmetric cover without reordering either. Its scroll
  cue follows the next enabled manifest section rather than a hardcoded target;
  its responsive and focus states are colocated as Tailwind utilities. A strong
  vertical mobile scrim and combined vertical/directional desktop scrims protect
  white text from the approved render's sky, foliage, and facade detail. Small
  text retains high opacity; text shadow may reinforce but never replace the
  contrast layers.
- The concept section preserves heading, body, quote, keywords, and meaningful
  media in that source order. Mobile text remains linear before a full-bleed
  collage; supporting evidence steps inward and may overlap the collage edge
  without hiding either media alternative or requiring interaction. Larger
  widths expand the same palimpsest without reordering content. Empty reserved
  English keywords do not create an empty landmark, missing required media keeps
  stable unavailable space, and an absent optional photograph leaves no layout
  gap. The configured images have approved selection status and descriptive
  alternatives at every width. A
  tightly cropped collage, restrained overlaps, and the entry datum bridge the
  hero's immersive cover and the site's measured grids rather than resetting
  into another autonomous panel. Cropped image content is contained by its
  figure and never enlarges the page's scroll width at the 320-pixel gate.
- Since 2026-12-12 the site section reads heading → body → conditions (in the
  body's column) → map pair → facts, with no photographs; the facts close it.
  Earlier contract: the site section preserves narrative, conditions, context drawings, pending
  facts, and photographs in semantic source order. Mobile is linear; larger
  grids do not reorder content. The context drawings remain fully contained,
  the aerial establishes orientation, and historical/current photographs form
  a temporal comparison. Unverified dates, areas, and capacities carry an
  explicit editorial-review label; the approved context drawings and photographs
  have descriptive alternatives associated with their figures.
  The closing space after the photographs is shorter than the opening space,
  bringing the references rule closer to the comparison. Missing map evidence
  falls back to the provisional abstraction, and
  empty reserved English collections do not create empty landmarks.
- The references section preserves introduction, pending-review status, and
  an ordered precedent register in source order. Each entry reads as number,
  image, place, name, then lesson in a single mobile column; at larger widths
  its image and lesson share a row without reordering. The register carries the
  site's evidence toward the process's ordered stages without another uniform
  card grid. Each approved photograph keeps descriptive alternative text;
  rights and credits remain unresolved. Empty or malformed reserved catalog entries retain their
  required media identity, do not shift later precedents, and never expose a
  link affordance until a destination is approved.
- The process section preserves heading, body, five ordered design stages, and
  arc principles in source order. Its approved diagrams remain meaningful,
  translated 16:9 frames at every width. Desktop staggers the two-column sequence. Empty or malformed reserved collections keep every required
  diagram identity without creating empty text landmarks. The module has no
  input or motion dependency, so the complete reading is unchanged with reduced
  motion or without JavaScript.
- Programme, experience and proposal form one light reading field with native
  semantic section anchors. Programme moves from four premises to the masterplan
  and three grouped-use beats; six uses remain represented. Its two area values
  are visibly unverified. Experience introduces five groups and seven conceptual
  names while explicitly reserving differentiated circulation. Proposal moves
  through public space, three supported silos uses, theatre/hall and three room
  distinctions, then the pending technical figures.
- The complete linear reading pairs each owning figure with its explanation,
  retains all nine meaningful images and distinct pending captions, and does
  not require opening the optional silos enlargement. Borrowed stage references
  do not duplicate canonical figures. Missing copy cannot reassign images or
  activate an incomplete projection; reserved English legacy arrays may be empty.
- At 1024×700 and above with supported JavaScript and normal motion, a single
  decorative right-hand stage persists while left-hand explanations advance.
  Axonometry continues from programme into experience; public space continues
  into proposal; the same silos drawing explains three uses. A stable comparison
  emphasizes the discussed room. No geometric itinerary is inferred. Canonical
  alternatives remain available to assistive reading and the stage adds no tab
  stops. Mobile, short windows, reduced motion and failure restore linear figures.
- Eligibility changes tear down scoped observation and active markers. Initial
  decode leaves the complete linear reading in place; later pending evidence
  displays its own loading caption, and failure restores the group. A visible
  native hash target keeps its offset across layout activation/deactivation;
  a departed hash is never used to pull the reader back. Native hash scrolling
  otherwise retains the existing page behavior.
- Since 2026-12-12 materiality ends on the systems and the structure sheet (no
  reservations), and the proposal header states its thesis once; the public
  space stacks its reading below 1024 px. The lights-on scene leads straight
  into the hall.
- Since 2026-12-06 materiality ends on the systems, the structure sheet and its
  reservations; the escantillón is a secondary sheet with the proposal's
  technical drawings (pending drawing sets are not shown) and each hall card
  carries its acoustic line. Act II's selector offers valuation → conservation
  → existing volumetry; the curtain reveals the title only as it opens; the
  programme's three use beats zoom into the intervened axonometry with an
  "A definir" marker. Earlier contract follows.
- The materiality section follows proposal with a compact stacked introduction
  and ruled systems ledger, then acoustics, a full-width structural drawing,
  and an inward envelope sheet. Both approved drawings retain descriptive
  alternatives and external captions, with native optional enlargements for
  narrow-screen detail. Required sustainability and optional acoustics remain
  distinct caption-led reservations with decorative 16:9 thumbnails; status and
  description remain visible and are announced once. Missing required drawings
  retain unavailable frames; absent optional records leave no gap.
- The physical-model section contributes no markup, spacing, or anchor while
  disabled. The current reading moves directly from materiality to reflection.
- The reflection section (epilogue, Phase 7) answers the curtain: a centred
  title, the general render full bleed, fading from the night at its top and
  into it under the quote, which overlaps the render from 768 px and follows
  it on narrow screens. No scene, motion or control; the reading is the same
  with reduced motion and without JavaScript. A failed render keeps its frame
  and the shared unavailable placeholder.
- Navigation, links, and controls must work with a keyboard and have translated accessible labels.
- Defense mode (Phase 8) is opt-in, from 1024 px with JavaScript. With it on,
  → / PageDown and ← / PageUp (most presentation remotes) move between the 44
  scene stops, Home / End go to the first and last, and Esc exits (in
  fullscreen, the first Esc leaves fullscreen). Space, the vertical arrows,
  the wheel and touch scrolling are never taken over; keys typed into a field
  or the programme range stay there, and modified keys are ignored. A stop on a
  running scroll-linked scene shows its final state (the curtain open, the
  corner revealed, the arch passed, the lights on); stepped scenes (the seven
  eras, the three arch readings) stop at each step; with reduced motion or a
  short window every stop is the element's top. The move is smooth unless
  reduced motion asks otherwise. Focus follows the stop's heading, without a
  ring (a heading is not a control); the counter reads "Escena n de N". After
  a manual scroll the next key resolves from the position. The three rooms
  share one view: the current room stays lit and the other two dim.
- On small screens, the composition becomes a single column. Wayfinding is the act index in the story chrome, which works at every width and without JavaScript; the journey line is hidden below 760 px.
- Scroll scenes may reveal, draw, or persist an element only when that motion explains the thesis narrative. The spatial passage uses native CSS sticky without a synthetic pin or spacer.
- `prefers-reduced-motion` removes smooth scrolling, pinning, scrub animation, and continuous transforms while retaining the complete visual reading. Since 2026-12-03 there is no smooth-scroll library: scenes receive their final state (`--p: 1`) with reduced motion or below 1024×700, and live preference changes update immediately. Since 2026-12-05 a visitor whose system reduces motion can opt in to the full experience on this site (see "Prototype recovery" below).
- The former image-comparison component was removed on 2026-12-03. The container/content comparison planned for `programme` (Phase 5) will use a native range input.
- The credits are the playbill (Phase 7): one paper sheet on the night tone.
  Roles read as label/value pairs (stacked below 640 px, two columns with
  dotted leaders above); pending items (tutor, thesis PDF, contact) are plain
  text with a dotted underline and no destination; each unverified fact and
  the reference names carry a visible "A confirmar". The sheet ends with the
  notices and "Fin."; the back-to-top link below it is the last tab stop, with
  a visible outline. No motion or JavaScript dependency.

Historical 2026-11 static remediation (superseded for programme/experience/proposal below) kept programme and materiality static during
entry in normal motion as well as reduced motion. Their whole-section reveal
opt-ins are removed; the shared Lenis/GSAP coordinator and other opt-ins remain.

Programme's four premises use compact ruled rows rather than repeating process's
closing card grid. The complete copy, six buildings, pending facts, masterplan,
and final axonometry retain their order and the exit into experience.

Programme/proposal captions remain visible before JavaScript and while media is
slow or blocked. Native image alternatives explicitly retain readable color;
with JavaScript a failed image becomes the existing unavailable treatment.
Runtime availability never changes editorial selection approval. Technical
proposal thumbnails are decorative; their caption announces the translated
status and description once.

The 2026-11-28 proposal source-order brief places the intact silos name/description
pair beside its sheet. Only the three hall descriptions remain after all scenes.
The optional native enlargement has translated summary/instructions, visible
keyboard focus, and a labelled focusable scroll region. Its 1,280-pixel duplicate
is decorative to assistive reading; overflow stays inside a panel capped at 65vh.
It works without JavaScript, does not trap focus, and is not the only way to read
the explanation. No route connection, narrative step, or persistence is inferred.

Scroll cleanup stops/resets Lenis before destroying it so a pending native-scroll
timer cannot restore its document classes after reduced motion or unmount.
Full-bleed proposal views retain the normal mobile inset for captions while
keeping their image frames at viewport width.

The spatial narrative revision of 2026-12-02 supersedes the earlier static source
order for programme/experience/proposal. Internal paragraphs may be split and
relocated under the delegated editorial authority while preserving their meaning
and all media identities. The [storyboard](../plans/landing-page-spatial-narrative-storyboard.md)
records each source and new location. Section order/navigation remain unchanged.

At 1024×700 and above with JavaScript and normal motion, one visual field holds
architectural evidence beside advancing prose. Forward/reverse scrolling and
direct anchor/reload use current geometry; no wheel/touch interception, scroll
trap or GSAP pin distance is added. Every step's prose is always visible.
Canonical figures preserve assistive meaning; the visual projection is excluded
from assistive reading and focus. Inline image captions/native silos enlargement
remain available in small/short/no-JavaScript/reduced-motion readings. Failed
enhancement restores the linear group without changing editorial approval.
Live viewport/preference changes and unmount clean scoped work; no blank timeline
spacer or old-image/new-text pairing is an accepted state.

## Theatrical acts (2026-12-03, Phase 1)

The [theatrical acts narrative](../features/theatrical-narrative.md) supersedes the
spatial-narrative revision below. Sections are grouped into acts in manifest
order: curtain, I Memory, II Silence, III Transformation, IV Performance, epilogue.
Each act wrapper sets its tone. Interludes sit after `history` and `process`.
`process` is split into `history`, `process` and `arc` (D1), and the concept quote
moves to Interlude 2.

The skip-curtain link is the first focusable element and jumps to Act I. The act
index lists the acts and their navigable sections and closes after a choice.
Tone boundaries are hard edges in this phase; scene motion is added per act in
later phases. The physical-model section is now visible with its two pending
photograph reservations, by user decision of 2026-12-03.

The credits light-token override was removed in Phase 7: the playbill is a
`paper-sheet` on the night tone. The hero
was rebuilt as the curtain in Phase 3 and uses the `dark` tone. The persistent sticky field described in the
2026-12-02 passage below is retired. Its per-beat prose and canonical figures
remain as a linear reading.

## Curtain and Act I (2026-12-04, Phase 3)

Scroll scenes apply only under the `scene` variant: JavaScript on, motion
allowed and a window of at least 1024×700. Their layout is decided by CSS before
hydration, so there is no jump when the controller starts; elsewhere the same
markup is the complete static reading.

- **Curtain:** 1.5 viewports. Closed, it shows the "presents" line, the title,
  "una obra en cuatro actos" and a decorative scroll cue; the drapes part over
  the 1885 corner while the four act names, the descriptor, the body and the
  metadata fade in. The static curtain is open with everything visible. The
  skip-curtain link stays first in focus order, then the index, the languages
  and the next-section link. The hero supersedes the former cover rule above.
- **Act I card:** a centered pause (numeral, "La memoria", introduction) before
  `concept`. Static at every width.
- **Timeline:** horizontal and sticky in the scene; the large year follows the
  nearest era and is hidden from assistive technology, because every era
  carries its own mark in the list. Static: a list of eras, two columns from
  768 px. Captions are working copy with a shared marker, and the three
  unconfirmed events carry "A confirmar".
- **The same corner:** 2.5 viewports; the render is wiped in over the 1885
  photograph. Static: two labelled figures side by side (stacked on mobile).
- **Research sheet:** the approved HISTORIA sheet is one native disclosure
  away, between the timeline and the corner; it works without JavaScript and
  its image loads only when opened.
- Failed media keeps text, geometry and the unavailable label in every scene.

## Interludes and Act II (2026-12-04, Phase 4)

- **Interludes:** the words light up as the sentence rises from 90 % to 40 % of
  the window; nothing is pinned and scrolling is never held. Screen readers
  hear the sentence once. With reduced motion, without JavaScript and below
  1024×700 every word is lit. Since 2026-12-05 the act boundaries are a change of
  light of the whole page in time, not painted fades.
- **Act II card:** the same centered pause as Act I, in the silence tone.
- **Current state:** 1.7 viewports in the scene: the photograph loses most of
  its colour while the survey caption rises (the covered area carries "A
  confirmar"). Static: the photograph in colour with the caption below.
- **Diagnosis:** the approved sheet beside the four pathology families, a
  numbered list; a shared working-copy marker describes the list and the
  criteria.
- **Criteria:** three large verbs are native toggle buttons (keyboard: Tab, then
  Enter or Space; touch: tap; 44 px minimum height). The pressed verb is shown
  by ink, an underline and a filled dot, not by colour alone. One criterion and
  its diagram show at a time, with and without reduced motion and at every
  width. Without JavaScript the three criteria and diagrams are listed.

## Act III (2026-12-04, Phase 5)

- **Through the arch:** 2.5 viewports in the scene. The opening grows over the
  first 75 % until the theatre entrance fills the window (its final size is
  derived from the window width, so wide windows are covered too); the title
  fades out early and the threshold line appears over the last 30 %. The page fades
  from the interlude's dark into Act III as the wall arrives. Static (reduced motion, no JavaScript,
  below 1024×700): the title, the entrance framed in a fixed arch and the line
  below it.
- **Three readings:** in the scene each reading takes about 0.8 viewports while
  its diagram stays pinned at the right; the current reading is lit and the
  others dim to 25 %. The pinned diagrams are decorative copies; each reading's
  own figure carries the alternative. Static: three text and diagram pairs
  (side by side from 768 px). Failed diagrams show the unavailable state in both.
- **Rehearsals:** three stills in one strip from 768 px, each as wide as its
  photograph's ratio at one shared height; stacked on mobile. No controls.
- **Container and content:** a native range input (0–100, step 1, starts at 50)
  cuts the current state over the proposal. Keyboard: Tab to the slider, then
  arrow keys, Page Up/Down, Home/End; touch and pointer drag the native thumb.
  The visible focus ring is the solid outline; the cut moves without
  re-rendering the drawings. It is user-driven, so reduced motion keeps it.
  Without JavaScript the slider and its "deslizá" instruction are not shown and
  the two drawings stand side by side (stacked on mobile) with their labels.
- **Materiality:** since 2026-12-05 the systems step past the pinned
  structure sheet and both sheets open in the diagram viewer (see "Prototype
  recovery" below).

## Act IV (2026-12-04, Phase 6)

- **Act card:** "IV · La función"; since 2026-12-05 the page fades from the
  afternoon into dusk as the card reaches the middle of the window.
- **Meeting of routes:** from 1024 px five group names at the left, decorative
  lines converging into a horizontal route of seven stops (labels alternate
  above and below the line). Below 1024 px the groups wrap as one line of names
  and the route is a vertical list. Static, no controls; English (empty lists)
  omits the drawing and keeps the prose.
- **Silos:** one drawing that opens in the diagram viewer (2026-12-05), then
  three numbered uses (three columns from 768 px).
- **Lights on:** 2.2 viewports in the scene. The night entrance brightens
  (`brightness` .16 → 1, `saturate` .3 → 1); "Silencio en la sala…" fades out
  between 30 % and 60 %, "Comienza la función." rises from 55 %. Static
  (reduced motion, no JavaScript, below 1024×700): the lit render, then both
  lines in order. The tone turns from dusk to night over an 18 vh gradient just
  before the scene and stays night until the end of the page.
- **Billing:** three posters (three columns from 768 px). With a fine pointer
  and motion allowed, the room under the pointer darkens except a circle around
  it and the hint "Mové el cursor: sos el foco" is shown; touch, keyboard,
  reduced motion and no JavaScript always see the rooms lit and no hint. The
  rooms have no controls and no tab stops.
- **3D slot:** the "Cargar modelo 3D" button is disabled (not focusable), and
  its status line explains why; nothing is downloaded.

## Prototype recovery (2026-12-05)

- **Light.** The page changes tone in time when a new act or interlude
  crosses the middle of the window; there are no painted gradient bands. With
  reduced motion the change is 0.2 s.
- **Readings, programme, materiality.** The step crossing the middle of the
  window is current, so the pinned image changes where the eye is reading.
  The programme camera pans and zooms to the naves each beat names. Defense
  mode has 44 stops in Spanish: the four programme beats and the four
  material systems are step stops, and each centred stop puts its step in the
  middle of the window.
- **Diagram viewer.** Click or Enter on a sheet opens it in a modal dialog
  (focus on "Cerrar"); "Acercar" doubles it for panning by scroll; Esc closes
  it and focus returns to the sheet. Without JavaScript the same link opens
  the drawing. Keys pressed in the dialog never reach defense mode.
- **Reduced motion and opt-in.** When the system asks for reduced motion the
  static reading shows, with a notice: "Estás viendo la versión sin
  animaciones porque tu sistema pide reducir el movimiento.", the button "Ver
  con animaciones" and "Cerrar aviso" (dismissed for the session). Opting in
  is remembered on this site and applied before the first paint; the act
  index then offers "Volver a la versión reducida". Windows at least 1024 px
  wide but under 700 px high get a notice suggesting a taller window or full
  screen (F11); narrow windows get none. The notice is fixed, so it never
  shifts the page, and it never covers the skip link.
