# Overview

`tesis-ro` is a bilingual editorial landing page for presenting an architecture thesis visually. It prioritizes renders, plans, diagrams, and photographs over dense text.

The root route redirects to the default locale (`/es`). `/es` and `/en` share the same composition and load copy from `messages/<locale>.json`. Since 2026-12-03 the landing is told as a play: the curtain (hero), Act I Memory (concept, site, history), Act II Silence (process), Act III Transformation (arc, references, programme, materiality), Act IV Performance (experience, proposal, physical model) and an epilogue (reflection, credits), with two interludes.

`content/landing-page.json` is the static editorial manifest for section order, visibility, navigation metadata, translation-key references, visual slots, and unresolved decisions. It does not contain localized visible copy and is not a remote data layer.

Components live in `src/components/`; routes live in `src/app/[locale]/`. The app has no database or endpoints in this phase. `AGENTS.md` is the operating contract; `CLAUDE.md` is an entry-point pointer for agents that auto-load it.

The localized page remains server-rendered. Scroll animation, SVG drawing, and pointer interaction are isolated in client components so that the narrative still renders meaningfully without JavaScript or when motion is reduced.

The page composes acts from the manifest's `acts` and `interludes`. Each act is
a wrapper `<div>` that sets its tone and contains Server Component sections. One
narrow client boundary, `StoryChrome`, owns the act indicator, act index,
skip-curtain link and the single scroll loop for scene progress. The earlier
`SpatialNarrative` sticky field was retired by the
[theatrical acts ADR](../decisions/2026-12-03-theatrical-acts-narrative.md). See
the [theatrical narrative feature](../features/theatrical-narrative.md).
