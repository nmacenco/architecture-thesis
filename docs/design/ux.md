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
- The site section preserves narrative, conditions, context drawings, pending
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
- The programme section preserves heading, body, premises, buildings, pending
  area facts, masterplan, and axonometry in semantic order. Its mobile register
  expands into a building ledger beside a quantitative datum on larger screens,
  then closes with accepted `16:9` drawing sheets without cropping their content.
  The axonometry is the final evidence anchor, with short bottom spacing leading
  into experience's aligned introduction.
  Empty localized collections do not create empty landmarks, missing required
  media retains stable space, and unverified areas remain explicitly marked for
  editorial review. It has no input or motion dependency, so reduced motion and
  no-JavaScript reading remain complete.
- The experience section retains heading, editorial marker, body, user groups,
  ordered conceptual stops, and circulation figure in source order. It continues
  programme's white field and inset axonometry edge. Urban thresholds have a
  compact opening cadence, Silos and Nave Teatro receive larger type, and Hall
  and Salas close as a smaller pair. Mobile stacks thresholds and buildings;
  desktop opens them into three and two columns respectively. No visual
  connector, user assignment, distance, or verified adjacency is implied.
  Pending/unavailable circulation uses a 7.5rem-wide 16:9 thumbnail beside the
  existing translated description, up to 36rem overall. Its thumbnail is hidden
  from assistive reading and the caption announces both status and alternative.
  An approved source would instead receive a contained 16:9 frame up to 30rem;
  no current diagram supports reviewing that future media. The provisional
  account remains marked for editorial review. This section opts out of global
  reveal motion and needs no pointer, JavaScript, or animation to read completely.
- The proposal section extends those stops into seven source-matched 16:9
  approved images with descriptive alternatives, adjacent silos explanation, and
  three technical-drawing slots. A short entry follows the pending circulation
  frame. Below 640 pixels the public-space and theatre views reach the viewport
  edges; silos remain fully contained and the hall steps inward. The three
  performance rooms read in compact label/image rows below 768 pixels and equal
  columns above it, preserving heading-before-image DOM order. This shared
  geometry supports comparison, not a physical itinerary. Desktop public space
  inherits the preceding reading edge, the silos sheet starts at the left margin,
  and the hall returns inward after the full-width theatre view. The intact silos
  pair follows its sheet; the three hall descriptions follow the scene sequence. Three small 16:9 technical reservations retain their
  individual pending states and show their existing translated alternatives as
  captions; they stack until 1280 pixels, then share a row toward materiality.
  Empty English collections retain media identities without empty headings or
  lists. No pointer interaction, JavaScript, or motion is needed to read proposal.
  The remaining experience-to-proposal background change needs reader review.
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
- The reflection section continues materiality's light field with a smaller
  introduction, a dominant complete quote, and one inward 16:9 night view. Its
  optimized source and descriptive caption reuse the failure contract. The
  section has no reveal opt-in; its source-order conclusion is complete without
  JavaScript or motion. No approved selection, framing, or credit state changes.
- Navigation, links, and controls must work with a keyboard and have translated accessible labels.
- On small screens, the composition becomes a single column and primary navigation is hidden until a functional mobile menu exists.
- Scroll scenes may reveal, draw, or persist an element only when that motion explains the thesis narrative. The current proposal image sequence has no pin.
- `prefers-reduced-motion` removes smooth scrolling, pinning, scrub animation, and continuous transforms while retaining the complete visual reading. Changing the preference while the page is open also stops or restores Lenis and scroll reveals.
- The retained image-comparison component is inactive until a real comparison
  pair is defined by the editorial manifest.
- The credits footer presents attribution and bilingual rights notices before
  pending PDF/contact labels and the translated back-to-top link. Its modest heading and shorter pauses close the narrative; attribution grows
  from one to two/three columns without changing source order. The review marker
  wraps and notices retain readable contrast at 320 CSS pixels. It provides
  visible keyboard focus and does not offer an example
  contact destination or imply ownership of unconfirmed photographs.

The spatial-flow remediation keeps programme and materiality static during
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
