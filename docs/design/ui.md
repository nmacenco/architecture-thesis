# Visual system

The tone is editorial and appropriate for an architecture studio: expressive serif type, technical monospace for chrome and metadata, abundant negative space, and a terracotta palette. Since 2026-12-03 the type is self-hosted Fraunces (variable, optical size) for headlines and text and IBM Plex Mono for the story chrome. Both are OFL, latin subset, in `src/app/fonts/`, exposed as `font-serif` / `font-mono`.

The landing is a continuous visual narrative, not a vertical deck of autonomous
slides. Shared tokens and primitives provide coherence, but sections must not
repeat a complete heading-copy-media shell by default. Composition should derive
from each section's evidence and narrative role, varying scale, density,
alignment, media relationship, negative space, and transition rhythm when the
content supports it. Repetition is valid only when it intentionally establishes
comparison or cadence; novelty without an editorial reason is equally invalid.

The color system uses semantic CSS custom properties. Light mode pairs `--bg-main` (`#FAF7F5`) and `--bg-surface` (`#FFFFFF`) with `--text-primary` (`#2C130B`) and `--text-secondary` (`#6E4334`). Brand accents are `--color-primary-base` (`#CF6D55`), `--color-primary-hover` (`#A94F39`), `--color-secondary-base` (`#A5573C`), and `--color-terracotta-dark` (`#532316`). Dark mode is activated with `[data-theme="dark"]` and overrides the background, border, and text tokens.

Motion is a content device, not decoration. Use a short reveal (`power2.out`) and progress-linked SVG strokes where they explain the narrative. The spatial narrative uses a bounded native sticky evidence field on suitable
desktop viewports; its complete linear version is used for reduced motion and
small/short windows. Typography may establish the pace between scenes. Prefer opacity and transform changes; do not use continuous decorative parallax. Reduced-motion mode renders the final visual state without scroll-driven animation.

Images structure the reading experience. Until final assets exist, use identifiable placeholders that must be replaced by renders, plans, diagrams, or photographs while preserving their proportions and alt text. When a bounded editorial review explicitly needs configured candidate images in context, show them only with their manifest statuses preserved and a persistent translated pending treatment. A visually grouped sequence may use one quiet shared marker when every preview remains unambiguously associated with it, including for assistive technology.

The proposal's 2026-11-01 static rhythm revision gives broad spatial renders more
width than detail evidence without cropping the approved 16:9 sources. The
performance rooms deliberately share a compact comparative geometry, while the
closing technical reservations are smaller and individually captioned using
existing alternatives. This is a content-specific composition, not a template
for adjacent sections. The dark entry remains subject to reader review.

The experience revision of 2026-11-28 uses typographic hierarchy rather than
invented circulation graphics: small urban/entry labels, larger building names,
and a smaller Hall/Salas closing pair. Its captioned pending thumbnail is a quiet
reservation rather than a viewport panel. This naming-led composition belongs to
experience; it does not replace programme's drawings or proposal's images.

The post-audit programme register uses compact category/explanation rows to avoid
repeating process's tall closing panels. Programme/materiality entrances remain
static. Proposal keeps its varied image scale and comparative rooms, while the
existing silos explanation accompanies its sheet. Optional enlargement uses
native disclosure and contained scrolling, not pinning or a modal. Persistent
media captions support delayed/failed reading and keep geometry reserved.

The 2026-12-01 closing pass follows proposal with a compact technical ledger and
complete drawing pair, then two low captioned reservations. Materiality and
reflection share the light field: reflection's smaller introduction gives the
complete quote typographic priority before the inward night view. Credits ends
with a modest title and compact dark attribution register. These content-derived
hierarchies preserve source order and avoid three successive title/body covers.
No closing section depends on the global reveal; shared media behavior remains
separate from composition.

The 2026-12-02 spatial narrative uses a single light field across programme,
experience and proposal. A right-hand visual atlas holds the axonometry through
several programme uses and into human occupation; the same silos drawing remains
while sound, immersion and microtheatres are explained. Typography and an active
rule guide the left-hand prose. Room images form a comparison with restrained
emphasis, without route arrows or a synthetic before/after. The desktop field
releases at pending technical drawings; materiality retains its own composition.
The linear version uses the same text and canonical images, with no paragraph
hidden behind animation. Earlier static rhythm notes describe their dated version.

## Act tones (2026-12-03)

The theatrical acts narrative replaces the unused `[data-theme="dark"]` set with
six act tones declared on `[data-tone]`: `dark`, `memory` (sepia paper),
`silence` (cold grey), `afternoon` (warm), `dusk` and `night`. Each tone re-declares
`--bg-main`, `--bg-surface`, `--border-color`, `--text-primary`,
`--text-secondary` and `--color-primary-base/hover`. Sections that already use
these tokens adapt without per-section changes. Accent colors are adjusted per
tone so small accent text keeps AA contrast on the background. The hero was
rebuilt in the `dark` tone (Phase 3); the credits light-token override was
removed when the playbill was built (Phase 7).

**Paper (2026-12-04, Phase 7).** `.paper-sheet` is a local token set, not an act
tone: the playbill sheet laid on the night tone (`--bg-main: #F4ECDF`, text
`#2C130B` / `#6E4334`, accent `#A94F39`, rule `#CDB9A3`). It re-declares the same
semantic tokens, so the sheet's children use `var(--*)` as everywhere else, and
it leaves the chrome reading "Epílogo".

## Curtain and Act I (2026-12-04)

The curtain uses deep red drapes and a brass valance line over a sepia-toned
1885 photograph with radial and vertical scrims; the title is light Fraunces
with the play title in italic accent. Act cards use a large italic numeral in
the act accent. Act I headings use a light weight and `-0.035em` to `-0.04em`
tracking: the Georgia-era `-0.065em`/`-0.075em` values make Fraunces words run
together (sections still using them are revised in their own phases). The
timeline's large year is light, tabular and right-aligned; the corner labels
are large white serif over scrims. Media treatments (sepia, scale) apply only to
the curtain backdrop; historical photographs elsewhere are shown unfiltered.

## Interludes and Act II (2026-12-04)

Tone backgrounds are tokens (`--tone-<tone>-bg`) shared by the tone sets.
Since 2026-12-05 there are no painted interlude or act-card edges: the whole
page fades between tones in time (see "One stage, one light" below). Unlit interlude words are 14 % opaque.
In the Act II scene the current-state photograph is desaturated up to 85 % with
a slight contrast lift and a bottom scrim under white text; the static
photograph keeps its colour (the storyboard fallback). The diagnosis sheet is
lettered in white, so it sits on the dark tone's surface. The criteria verbs are
light Fraunces at `clamp(2rem, 5.2vw, 4.6rem)`; unpressed verbs use the
secondary text colour at full opacity (≥ 3:1 for large text). The `process`
title uses `-0.015em` tracking.

## Act III (2026-12-04)

Act III has no act card: the arch scene is its threshold. The wall is the dark
terracotta with brick courses drawn by two repeating gradients at 35 %
(the former `--arch-wall` token was removed with the interlude edges on
2026-12-05); the opening is an arch-shaped CSS mask (a 2:3 rectangle with a
semicircular top) over the theatre entrance render. The static arch is the same
render in a 3:4 frame with a semicircular top and a 0.75 rem border in the
brick colour (`--color-secondary-base`). Act III headings (arc, references,
programme, materiality) are light Fraunces with `-0.015em` tracking; mono
eyebrows use IBM Plex Mono. The reference lessons are set in light italic as
the line each rehearsal teaches. The comparison legend marks the current state
with the brick swatch and the proposal with the accent swatch; the cut is a 2 px
accent line.

## One stage, one light (2026-12-05)

As in the [story prototype](../prototypes/story/index.html), the page is one
stage: with JavaScript, the tone of whatever crosses the middle of the window
lights the whole page, and background, text, borders and accents fade into it
over 1.4 s (0.2 s with reduced motion). The sequence follows the prototype:
curtain dark → memory (Act I) → interlude dark → silence (Act II) → interlude
dark → afternoon (Act III, which opens on the brick wall) → dusk (Act IV card,
experience, proposal) → night (lights on, hall, billing, backstage, epilogue,
playbill). Sections no longer paint panels of their own (the programme's
surface panel was removed). Without JavaScript each act keeps its own tone with
hard edges.

Act III sheets are differentiated by their content: the arch readings sit on
a white sheet with a soft shadow; the programme plan lies larger and runs off
the right edge without a card; the materiality sheet runs off the left edge
with the systems as its numbered legend. Sheets that open in the viewer carry a
small mono "Ampliar la lámina" label in the top right corner.
