# Feature: architecture thesis editorial landing page

> Status: shipped foundation; Tomba content and asset rights in editorial review · Last updated: 2026-10-22

## Purpose

Present an architecture thesis as a bilingual visual narrative. The scroll is the primary interface: each stage pairs concise copy with a visual scene, and transitions preserve visual continuity instead of behaving as disconnected slides. The planned Tomba narrative includes hero, concept, context, references, process, programme, “Habitar Tomba” users and journeys, proposal, materiality, optional physical model, reflection, and credits. It does not include a CMS, database, authentication, final PDF, interactive mobile menu, external map provider, or 3D runtime.

## Architecture and flow

`/` redirects to the default locale. `src/app/[locale]/page.tsx` renders the landing page; `next-intl` loads `messages/es.json` or `messages/en.json`. The selector preserves the route when changing locale. Since 2026-12-03 the page groups sections into acts declared in the manifest (see [theatrical narrative](theatrical-narrative.md)). One client component, the story chrome, owns wayfinding and scroll progress; GSAP, Lenis and Framer Motion were removed. Final renders and plans replace the local visual stand-ins from `public/`.

`content/landing-page.json` defines the Tomba composition's ordered section IDs, visibility, navigation metadata, translation references, asset slots, localization status, and unresolved decisions. Every section now uses a manifest-selected module and `landing.*` catalog namespace through a typed accessor and known-ID registry. The `physical-model` section is enabled since 2026-12-03 with pending photograph reservations; it still returns no markup when disabled. The implemented sequence uses content-derived transitions: `concept` layers multiple forms of evidence, `programme` condenses process into a building register, `experience` follows provisional human routes, `proposal` presents route-aligned spaces, `materiality` measures their systems, and `reflection` closes with a single night view before credits.

The manifest records project-relative sources and unresolved media slots. All
29 configured images currently displayed across the implemented modules have
approved selection status, including the hero render and programme drawings.
This selection does not settle image authorship, usage rights, or credits. The
experience circulation diagram, proposal technical drawings, and materiality
diagrams without sources remain placeholders. The physical-model photographs
have no source and its section remains disabled.

The context scene uses a local SVG map. The programme/experience/proposal passage has a scoped
[persistent spatial narrative](spatial-narrative.md): explanatory paragraphs scroll
beside one native sticky visual field on suitable desktop viewports. Its complete
linear reading remains the default without JavaScript, in reduced motion or on
small/short viewports. There is no synthetic before/after comparison. All scenes retain a readable
static state when reduced motion is requested.

## i18n and accessibility

All visible content and accessible labels come from message catalogs. `es` and `en` are supported; Spanish is the public fallback. Final images require descriptive alt text. SVG scenes and pending frames have text alternatives. The footer presents catalog attribution under a visible editorial-review marker and reserves rights over the site's texts, plans, diagrams, and renders without making a blanket ownership claim over photographs or other images. PDF and contact destinations remain unavailable.

## Tests

- Routing: supported locales, default locale, and mandatory prefix.
- Catalogs: matching translation keys in both languages.
- Delivery validation: lint, typecheck, test, coverage, and build.
- Manual review: reduced-motion fallback and desktop/mobile scene behavior.

## TODOs

- Approve the Spanish `landing` editorial namespace and resolve or defer the manifest decisions.
- Replace the reserved English `landing` values with an editorial translation.
- Replace placeholders with final renders, plans, diagrams, photographs, and PDF.
- Define mobile navigation when needed.
