# Content and localization

Public routes are `/es` and `/en`; Spanish is the default locale. `next-intl` handles routing and translations. Every visible key must exist in both files under `messages/`.

Current content is local: short copy, cards, context facts, credits, and labels live in the translation catalogs. Final images will be placed in `public/` and replace the landing-page placeholders.

`content/landing-page.json` defines the planned section structure and references catalog keys; it must not duplicate localized copy. Its Spanish `landing` namespace is an editorial working copy until stakeholder approval. Matching English keys currently reserve catalog shape for later editorial translation and must not be treated as publication-ready content.

The manifest records assets as `pending`, `candidate`, `approved`, or `unavailable`. Pending and unavailable assets have no source path. Only approved project-relative paths may be rendered as final media. A bounded module may expose a project-relative candidate as an editorial preview when the composition requires review, but it must keep the candidate status and show a persistent translated pending treatment. A grouped treatment is valid only when every preview remains unambiguously associated with it visually and accessibly; candidate media is not publication-ready. The 29 currently sourced images have approved selection status; approval does not establish authorship, image usage rights, or final credits, which remain separate editorial decisions.

If the project later requires remote editing, users, or persistence, first define a repository interface. Supabase and Drizzle can then be introduced behind that boundary without coupling the UI to database queries.

The spatial narrative adds bounded working English title/body steps and meaningful
English alternatives for its nine existing media, alongside restructured Spanish
steps. Spanish remains in editorial review and English remains pending; these
drafts do not approve publication translation. Legacy reserved collections remain
supported. Narrative ID/media/copy correspondence is tested explicitly in addition
to catalog key parity, because parity treats arrays as leaf values.

Since 2026-12-03 the catalogs add `landing.history`, `landing.arc` and
`landing.story` (chrome labels, act labels, interlude label and the first
interlude). The moved values (`process.steps[0]` → `history.stage`,
`process.steps[4]` → `arc.stage`, `process.arcPrinciples` → `arc.principles`,
and the two image alternatives) keep their Spanish text. New Spanish values are
working copy tracked by `story-working-copy` in the
[storyboard ledger](../plans/landing-page-theatrical-acts-storyboard.md).
English chrome and act labels are working drafts; English editorial copy stays
"Pending English translation" until Phase 10. `landing.spatial` was removed.
Phase 4 (2026-12-04) adds the Act II card and the `process` current-state,
pathology and criteria copy in Spanish working copy, with the same IDs and
pending English values; the existing `process.steps` labels now title the
diagnosis, the valuation and the criteria (English reserves three pending
labels instead of an empty list).
Phase 5 (2026-12-04) adds Spanish working copy for Act III with pending English:
`landing.arc.readingLabel` ("Lectura {number}", an ICU argument),
`landing.references.rehearsalsEyebrow` ("Ensayos") and
`landing.programme.compare.{title,instruction,beforeLabel,afterLabel,rangeLabel}`.
`landing.arc.principles` entries gain fixed IDs (`structure`, `protection`,
`memory`) that pair them with their diagrams; English keeps an empty list.
Phase 6 (2026-12-04) adds Spanish working copy for Act IV with pending English:
`landing.story.acts.performance.{numeral,title,intro}`,
`landing.proposal.lights.{eyebrow,before,after}` (the eyebrow is "Nave Teatro";
the ledger's invented time was dropped), `landing.proposal.billing.{eyebrow,
title,spotlightHint}`, `landing.proposal.drawingsLabel` and the new
`landing.digitalModel` namespace (English: "3D model" for the navigation label,
pending text otherwise). The Act IV scenes reuse the existing experience and
proposal narrative beats as scene copy; English keeps `userGroups`, `route` and
`spaces` empty, so the route drawing and the room names are omitted there.
Phase 8 (2026-12-05) adds the defense-mode chrome labels
`landing.story.chrome.{defenseToggle,defenseExit,defenseCounter,defenseFullscreen}`.
Like the other chrome labels they have English values (parity does not approve
them for publication). `defenseCounter` holds `{current}` and `{total}`; the
page passes it raw and the client fills it.
Phase 7 (2026-12-04) adds the playbill working copy under
`landing.credits.playbill.*` (`season` interpolates `{year}`, the role labels,
`stage`, `confirmLabel`, `end` "Fin."), English pending. The playbill reads the
reference names and the `site` facts from their owners' catalog keys instead of
copying them; with English reserved those lists are empty, so the scenography
row and the facts are omitted there.

## Prototype recovery keys (2026-12-05)

- `landing.story.motion.{reducedNotice,shortNotice,enable,disable,dismiss}`:
  the reduced-motion notice and opt-in, Spanish working copy (ledger in the
  storyboard) and English interface copy, both pending editorial review.
- `landing.media.viewer.{open,close,zoomIn,zoomOut}` replace
  `landing.media.enlargeDiagramLabel` and `enlargedDiagramInstructions`,
  removed with the `<details>` enlargements.
