# Data model

The current phase has no persistent data model. The public landing page consumes local translation catalogs and assets in `public/`.

The repository includes `content/landing-page.json`, a versioned static editorial manifest rather than a database. It records ordered sections, visibility and navigation metadata, translation-key references, asset slots, localization status, and unresolved editorial decisions. Localized visible copy remains in `messages/`; the manifest must not become a competing copy source.

If the project introduces remote editing, users, or persistent content, define a repository interface first. Only then evaluate Supabase (Postgres) with Drizzle and document schema, migrations, relationships, and access policy in this file.

Optional section-local `narrative.beats` now describe stable step IDs, localized
text-key objects, explicit `{sectionId, assetId}` media references, and an optional
comparison focus asset. Top-level `narrativeGroups` list contiguous known enabled
section IDs. Cross-section projections retain the original asset owner and do not
duplicate inventory, change selection/credit status, or turn JSON into import paths.
The prose stays in the two catalogs; the group is local presentation structure,
not persistence. See the [feature](../features/spatial-narrative.md).

### Acts and interludes (2026-12-03)

The manifest gains two top-level arrays. `acts` lists `{ id, tone, labelKey,
introKey?, sectionIds }`; every section belongs to exactly one act, and
concatenating the acts reproduces section order (both are tested). `interludes`
lists `{ id, afterSectionId, textKey }`. `narrativeGroups` was removed with the
spatial narrative, while section-local `narrative.beats` remain as linear
reading data. The `process` section was split into `history`, `process` and
`arc`. The `process-history` and `process-arc` asset IDs keep their identity,
status and source under their new owner sections, and only their `altKey` moves
to the new namespace. Three unresolved decisions were added:
`history-captions`, `story-working-copy` and `theatrical-vocabulary`.

### Act cards and scene media (2026-12-04)

An act may declare its opening card with `numeralKey?`, `titleKey?` and
`introKey?`; the card renders only when both title and intro exist (Act I in
Phase 3). A section may declare `sceneMedia: { <slot>: { sectionId, assetId } }`
for media a scene borrows: `hero.backdrop` → `site/site-historical`,
`history.cornerBefore` → `site/site-historical`, `history.cornerAfter` →
`proposal/proposal-corner`. `resolveSceneMedia` returns nothing when the owner
is disabled or no longer lists the asset; ownership, status and credit stay
with the owner. Tests check that every reference resolves to a prepared story
derivative. The new catalog keys (`landing.hero.curtain.*`,
`landing.history.{eras,captionsStatus,confirmLabel,corner.*}`,
`landing.story.acts.memory.{numeral,title,intro}`) are Spanish working copy with
pending English.

Phase 4 (2026-12-04) adds the Act II card keys
(`landing.story.acts.silence.{numeral,title,intro}`) and, for `process`, the
text keys `currentState{Eyebrow,Title,Caption}`, `confirmLabel`, `copyStatus`,
`pathologies`, `criteria` and `criteriaGroupLabel`, plus three `sceneMedia`
slots that pair the criteria with their diagrams: `decideConserve` →
`process/process-intervention`, `decideIntervene` →
`process/process-heritage-value`, `decideDemolish` → `site/site-aerial`.
Since the architect review (2026-12-06) those slots are `valuation` →
`process/process-heritage-value`, `conservation` → `process/process-intervention`
and `existingVolume` → `site/site-aerial` (the three selector readings);
`sequenceLead` and `volumetryTitle` were added. The same change adds the
optional asset field `placeholderKey` (a catalog key for a pending asset's
reservation label, e.g. `landing.media.toCompleteLabel`, validated in both
locales), the optional beat field `focusPending` (an "A definir" framing,
label `landing.programme.focusPendingLabel`; the programme's three use beats
now reference `programme-axonometry-new`), the pending asset `process-diagnosis-photo`,
`proposal.sceneMedia.detailSheet` → `materiality/material-envelope`, and moves
the halls' acoustics from `landing.materiality.acoustics` to
`landing.proposal.billing.acoustics` (keyed by room ID). A scene media
reference may point at a story derivative or at a closing/spatial prepared sheet.
`pathologies` and `criteria` are lists of `{id, name, description}` with fixed
IDs (`physical`, `mechanical`, `biological`, `anthropic`; `conserve`,
`intervene`, `demolish`); unknown, repeated or incomplete entries are dropped,
and both locales must list the same IDs. `process` now belongs to
`historical-and-area-claims` (the covered area) and `story-working-copy`.

Phase 5 (2026-12-04) adds three `sceneMedia` slots: `arc.throughArch` →
`proposal/proposal-theatre-exterior` (the entrance seen through the arch),
`programme.compareBefore` → `site/site-aerial` and `programme.compareAfter` →
`programme/programme-axonometry-new` (candidate). New text keys:
`arc.readingLabel`, `references.rehearsalsEyebrow` and
`programme.compare{Title,Instruction,BeforeLabel,AfterLabel,RangeLabel}`. The
arc readings pair `structure` → `process-arc`, `protection` →
`arc-protection` and `memory` → `arc-memory` by ID (`arc-section-data.ts`);
unknown, repeated or incomplete entries are dropped. `references` and
`programme` join `story-working-copy`. No asset status, owner or credit changed.

Phase 6 (2026-12-04) declares the Act IV card
(`landing.story.acts.performance.{numeral,title,intro}`) and adds the
`proposal` text keys `lightsEyebrow`, `lightsBefore`, `lightsAfter`,
`billingEyebrow`, `billingTitle`, `spotlightHint` and `drawingsLabel`. A new
section, `digital-model` (`landing.digitalModel`), sits between
`physical-model` and `reflection` in the `performance` act: enabled, outside
navigation (anchor `#digital-model`), with the text keys `eyebrow`, `title`,
`body`, `budget`, `loadLabel` and `status` and two pending assets without a
source, `model-3d-poster` (required, type `render`) and `model-3d` (optional,
type `model`). The new decision `digital-model` asks whether a publishable
glTF (≤ 8 MiB) and poster will exist; `proposal` and `digital-model` join
`story-working-copy`. The billing pairs each room with its render, its
`spaces` slot (0–2) and its narrative beat by fixed ID
(`proposal-section-data.ts`). No asset status, owner or credit changed.

Phase 7 (2026-12-04) adds `reflection.sceneMedia.epilogue` →
`hero/hero-primary` (D3); `reflection-final` stays listed and approved but is
not rendered (the Act IV night scene stages the same original). `credits` gains
the text keys `playbillSeason` (ICU `{year}`), `castLabel`, `directionLabel`,
`productionLabel`, `scenographyLabel`, `stageLabel`, `stage`, `scriptLabel`,
`confirmLabel` and `end`, under `landing.credits.playbill.*`. The playbill also
reads two catalog keys owned by other sections, resolved in code from the
enabled owner's `textKeys` (`getBorrowedTextKey`): `references.items` (names
and verification) and `site.facts`; the copy and its verification markers stay
with their owners. `credits` joins `story-working-copy` and
`historical-and-area-claims`. No asset status, owner or credit changed.

Phase 8 (2026-12-05) adds no manifest field. D9 spoke of stops "declared in the
manifest"; the plan's Phase 8 and the storyboard place them in the markup
instead, as `data-stop` attributes on the scenes the sections already own
(names derived from stable IDs: `card-<act>`, `interlude-<id>`, `era-<n>`,
`reading-<id>`, `room-<id>` or the section ID), so a disabled section or a
missing scene drops its stop with it. `defense-stops.test.tsx` pins the order.

### Story media candidates (2026-12-04)

Thirteen asset records were added with status `candidate`, `required: false`
and no credit: `history-era-1…7` (crops of the HISTORIA 1–7 sheets),
`process-current-state` (VISTA ACTUAL 2), `arc-protection`, `arc-memory`,
`programme-axonometry-new`, `proposal-corner` and `proposal-theatre-night` (a
new slot for the same original as `reflection-final`). Their `src` is the
untouched original; the served files are prepared derivatives resolved by
`{sectionId, assetId}` from `docs/assets/story-media.json`, which a stale or
moved record cannot match. The decision `story-candidate-assets` tracks their
approval and the watermarked HISTORIA 3 photograph. Existing approved slots that
also gained story derivatives keep their identity, status and `src`.

## Programme camera focus (2026-12-05)

A narrative beat may carry `focus: { x, y, scale }` (`CameraFocus` in
`src/content/landing-page.ts`): the centre of the camera's view as fractions of
the beat's first drawing (0–1) and its zoom (1–4, 1 = the whole drawing). The
four `programme` beats use it for the camera over the plan. It is structure,
not a fact: the focus boxes are reviewed visually by the authors. The manifest
test checks the ranges.
