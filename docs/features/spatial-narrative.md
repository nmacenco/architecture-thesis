# Feature: persistent spatial narrative

> Status: **retired** · 2026-12-03. Superseded by the [theatrical acts narrative](theatrical-narrative.md). The sticky field, its controller and `narrativeGroups` were removed. Narrative beats remain as linear reading data. The text below is the historical record.

## Scope and content ownership

The known `programme → experience → proposal` group has one decorative sticky
visual field on viewports at least 1024×700 with JavaScript and normal motion.
The canonical semantic sections, headings, prose and meaningful figures remain
server-rendered. Mobile, short windows, reduced motion, unsupported APIs and
failed enhancement retain the complete linear reading.

`content/landing-page.json` owns optional section-local `narrative.beats`: stable
IDs, a `textKey` referencing a localized title/body object, explicit media owner/
asset references and optional `focusAssetId` for comparison. `narrativeGroups`
lists the known contiguous enabled section IDs. Catalog values remain in
`messages/es.json` and `messages/en.json`; the bounded English narrative is working
copy and localization status stays pending. References never become import paths.

Programme retains all four premises, six uses and the two visibly unverified
areas. Its masterplan establishes the ensemble; three use paragraphs share the
axonometry. Experience carries that same evidence into a provisional human
account and explicitly reserves differentiated circulation. Its public-space
handoff borrows proposal's image without changing asset ownership. Proposal splits
the silos account into sound, immersion and two microtheatres linked to the
restaurant, based on the existing paragraph and visible sheet legend. Theatre,
hall and three room distinctions follow. Pending technical figures release the
stage before materiality. No route geometry, approved claim or media is invented.

The [storyboard and copy ledger](../plans/landing-page-spatial-narrative-storyboard.md)
record source order and exact working copy. Legacy prose/arrays remain compatible
catalog data; the displayed explanation now comes from the narrative text keys,
not duplicated legacy paragraphs. Room canonical images accompany their own
paragraphs in the linear reading; the projection compares the same three images.

## Boundaries and behavior

- `NarrativeBeats` resolves canonical figures once per owning section, preserves
  translated alternatives/credits, keeps required fallbacks and native silos
  enlargement. It does not duplicate borrowed media into the asset inventory.
- `getNarrativeBeats` resolves typed descriptors and localized copy without
  reassigning by filtered array position. Invalid/missing copy or unavailable
  owner/media cannot activate a projection. Canonical figure identity remains.
- `SpatialNarrative` owns eligibility, media decode/cache and the single visual
  projection. Native CSS sticky sets position; a scoped controller resolves the
  active paragraph from current geometry. Images stay mounted across same-evidence
  steps; only active caption/emphasis changes. No second Lenis, pin spacer, scroll
  hijack, 3D runtime or dependency is added.
- `observeNarrativeSteps` handles intersection, native scroll, resize, hash entry,
  page restore and group resize. It selects deterministically in either direction,
  releases at the technical exit and removes active markers/listeners/observers/
  pending frames on teardown, including late queued notifications.
- A visible native hash target retains its offset across layout changes; a
  departed target is ignored. This compensates the layout change without taking
  over ordinary scrolling or adding a second scroll owner.
- `prepareNarrativeMedia` waits for the selected source to decode and ignores
  completions after cleanup. Initial readiness gates enhancement. A subsequent
  delayed source has its own loading state and caption rather than the previous
  picture. Failure restores the linear group; editorial selection is unchanged.

The projection is `aria-hidden`, has empty alternatives and no controls/tab stops.
Canonical figures become visually clipped only while enhancement is active and
retain assistive meaning. Prose always remains visible. Existing meaningful media
uses `LandingImage` for persistent captions and runtime failure handling. Reduced
motion/viewport changes restore inline figures and remove the sticky layout;
unmount cleans scoped activity. No narration depends on animation or hover.

## Checks and acceptance

Pure selector/reference/group, lifecycle cancellation/decode, SSR fallback and
proposal regressions run in Vitest's Node environment. Manifest tests validate
stable IDs, copy in both locales, reference ownership, focus asset membership and
known contiguous group order. Catalog parity alone is insufficient for beat
correspondence. Both existing media collections retain their budgets/provenance.

The proposal pilot recorded the same decoded silos SVG at image-top 160.61 pixels
across 797 pixels of actual forward scroll and reverse navigation. Production
integration, both cross-section handoffs, live preferences, input/media states
and remaining human acceptance are recorded in the execution plan/final review.
Static tests are not evidence of sticky geometry, comprehension or publication.

The [integration review](../reviews/spatial-narrative-2026-12-03.md) records the
final 2014px cross-section axonometry hold, 797px silos hold, 17 responsive/locale/
motion cases, native input/media states and the 80-test production candidate.
Independent readers and actual assistive/device review remain pending.

## Local development diagnosis — 2026-12-03

A reported 1200×700 linear view prompted an additional development-mode check.
On the running local server, `localhost:3000` activated the stage, while
`127.0.0.1:3000` failed to hydrate because Next blocked its development connection.
The loopback alias is now explicitly allowed in `next.config.ts`. This explains
one reproduced failure mode; the reporter's viewport/motion/runtime state must be
checked before attributing their screenshot to that cause. The earlier production
review remains limited to its recorded build and states. Reduced motion still
intentionally selects the complete linear reading.

Post-fix development verification at `127.0.0.1:3000`, 1200×700: the three silos
beats activated in order with the image at 144.61px throughout, no console/page
errors. The three reduced-motion samples stayed linear as intended. All five
ship checks passed again (80 tests / 25 files; configured routing coverage).
