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
  gap. Configured candidate images share a quiet, visible translated pending
  marker at every width and remain individually associated with that status for
  assistive technology; they must not be mistaken for approved final media. A
  tightly cropped collage, restrained overlaps, and the entry datum bridge the
  hero's immersive cover and the site's measured grids rather than resetting
  into another autonomous panel. Cropped image content is contained by its
  figure and never enlarges the page's scroll width at the 320-pixel gate.
- The site section preserves narrative, conditions, context drawings, pending
  facts, and photographs in semantic source order. Mobile is linear; larger
  grids do not reorder content. The context drawings remain fully contained,
  the aerial establishes orientation, and historical/current photographs form
  a temporal comparison. Unverified dates, areas, and capacities carry an
  explicit editorial-review label; candidate context drawings and photographs
  have separate nearby pending markers, each associated with its figures.
  The closing space after the photographs is shorter than the opening space,
  bringing the references rule closer to the comparison. Missing map evidence
  falls back to the provisional abstraction, and
  empty reserved English collections do not create empty landmarks.
- The references section preserves introduction, pending-review status, and
  an ordered precedent register in source order. Each entry reads as number,
  image, place, name, then lesson in a single mobile column; at larger widths
  its image and lesson share a row without reordering. The register carries the
  site's evidence toward the process's ordered stages without another uniform
  card grid. Each candidate photograph keeps a visible translated pending label
  that is associated with its alternative text; the photos remain previews while
  rights and credits are unresolved. Empty or malformed reserved catalog entries retain their
  required media identity, do not shift later precedents, and never expose a
  link affordance until a destination is approved.
- The process section preserves heading, body, five ordered design stages, and
  arc principles in source order. Its candidate diagrams remain meaningful,
  translated 16:9 frames at every width, each with a visible and accessible
  pending marker. Desktop staggers the two-column sequence. Empty or malformed reserved collections keep every required
  diagram identity without creating empty text landmarks. The module has no
  input or motion dependency, so the complete reading is unchanged with reduced
  motion or without JavaScript.
- The programme section preserves heading, body, premises, buildings, pending
  area facts, masterplan, and axonometry in semantic order. Its mobile register
  expands into a building ledger beside a quantitative datum on larger screens,
  then closes with accepted `16:9` drawing sheets without cropping their content.
  Empty localized collections do not create empty landmarks, missing required
  media retains stable space, and unverified areas remain explicitly marked for
  editorial review. It has no input or motion dependency, so reduced motion and
  no-JavaScript reading remain complete.
- The experience section reads user groups and journey stops in source order,
  followed by a stable pending circulation frame. The provisional route is
  visibly marked for editorial review. Its mobile line becomes a wider register
  without hiding or reordering stops; no pointer or motion is required.
- The proposal section extends those stops into seven source-matched 16:9
  candidate previews, each with its own translated pending marker, then space
  descriptions and three technical-drawing slots. Its desktop variation follows
  the public-to-interior scale of the evidence; mobile retains one reading
  column. Empty English lists do not remove required media identities. The
  section is static in reduced motion and without JavaScript.
- Navigation, links, and controls must work with a keyboard and have translated accessible labels.
- On small screens, the composition becomes a single column and primary navigation is hidden until a functional mobile menu exists.
- Scroll scenes may reveal, draw, or persist an element only when that motion explains the thesis narrative. The current proposal image sequence has no pin.
- `prefers-reduced-motion` removes smooth scrolling, pinning, scrub animation, and continuous transforms while retaining the complete visual reading.
- The retained image-comparison component is inactive until a real comparison
  pair is defined by the editorial manifest.
- The footer presents its bilingual rights notice as readable text between the
  attribution grid and actions. It must wrap at 320 CSS pixels and must not imply
  ownership of photographs or other images whose rights remain unconfirmed.
