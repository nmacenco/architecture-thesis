# Components

- **Site header**: anchor navigation and language selector. It does not render a
  logo or placeholder monogram until a project identity is approved.
- **Editorial section**: narrative block with label, headline, and concise copy.
- **Media placeholder** (`src/components/landing/media-placeholder.tsx`):
  identifiable visual reservation shared by extracted and legacy sections. It
  accepts an optional translated description so meaningful pending media exposes
  its manifest alt-key behavior without presenting the placeholder as final
  work. Its reusable presentation uses complete, statically detectable Tailwind
  variants so position and background utilities cannot conflict through cascade
  order.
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
  optional meaningful-media states. Its project-relative candidate sources are
  visible only as editorial previews beneath one quiet, persistent translated
  status marker; malformed or absent sources retain non-final fallback states.
  Its mobile-first palimpsest tightly crops the configured collage into the
  dominant evidence field, crosses its edge with the diagram, and retains the
  optional existing photograph as a smaller memory fragment. Desktop positions
  those supporting figures over the collage's right edge without changing DOM
  order; this is a module-specific composition, not a reusable section shell.
- **Site section** (`src/components/landing/site-section.tsx`): manifest-driven
  Server Component for urban context, conditions, pending facts, map/plan slots,
  and optional/required photography. It uses semantic lists and definition data
  in a mobile-first grid while preserving unverified claims visibly as pending.
  Project-relative candidate assets can be reviewed in context beneath separate
  translated markers for context drawings and photographs without changing
  their manifest status.
- **References section**
  (`src/components/landing/references-section.tsx`): manifest-driven Server
  Component for the precedent introduction and ordered register. Entries retain
  stable manifest asset identities, meaningful media states, optional reserved
  catalog content, and no link affordance until destinations are approved. The
  three local candidate photographs render as individually labelled editorial
  previews, with frames matching their source proportions.
- **Process section** (`src/components/landing/process-section.tsx`):
  manifest-driven Server Component for the five design stages and the arc
  principles. It associates each ordered stage with a stable required diagram
  identity, preserves empty reserved locale collections, and presents the five
  configured candidate diagrams as individually marked editorial previews in a
  mobile-first sequence.
- **Programme section** (`src/components/landing/programme-section.tsx`):
  manifest-driven Server Component for premises, buildings, pending area claims,
  and the accepted masterplan and axonometry. Its mobile-first programme register
  expands into a ledger-and-facts composition followed by one full-width and one
  inset drawing sheet, while missing required assets retain stable fallbacks.
- **Experience section** (`src/components/landing/experience-section.tsx`):
  manifest-driven Server Component for provisional user groups and ordered
  journey stops. It retains the required circulation diagram as a meaningful
  placeholder until a source is provided.
- **Proposal section** (`src/components/landing/proposal-section.tsx`):
  manifest-driven Server Component for seven route-aligned candidate image
  previews, space descriptions, and three pending technical-drawing slots.
  Individual translated pending markers keep candidate status explicit.
- **Landing media-state resolver**
  (`src/components/landing/media-state.ts`): shared pure guard used by extracted
  modules. Only approved project-relative sources are final media; candidate
  and pending records remain placeholders, while absent, unavailable, and
  malformed approved records resolve to the unavailable state.
- **Landing section registry** (`src/components/landing/section-registry.ts`):
  compile-time known-ID map. It currently exposes the implemented `hero`,
  `concept`, `site`, `references`, `process`, `programme`, `experience`, and `proposal`; later modules are added
  explicitly and JSON values never become import paths.
- **Reference register entry**: non-interactive precedent article with meaningful
  media, place, title, and lesson. It deliberately exposes no link indicator or
  hover affordance while destinations and image rights remain unresolved.
- **Language switcher**: client control that preserves the route while switching between `/es` and `/en`.
- **Scroll narrative**: client boundary that coordinates Lenis and GSAP ScrollTrigger, and tears both down on unmount.
- **Plan reveal**: accessible inline SVG whose meaningful paths draw with scroll and are fully visible without motion.
- **Site map** (`src/components/site-map.tsx`): local accessible SVG abstraction
  for the pending regional-map slot. Its translated alternative and visible
  pending caption come from the owning module; it does not use a remote mapping
  service or represent an approved final asset.
- **Image comparison**: retained client component, currently unused by the
  manifest-driven proposal because no comparison pair is defined.
- **Credits footer**: closes the narrative with attribution, pending actions, a
  back-to-top control, and a bilingual rights notice sourced from the manifest.
  The notice reuses hero authors, institution, and year and limits its ownership
  statement to texts, plans, diagrams, and renders.

Reuse these compositions before introducing variants. Every new component updates this inventory.
