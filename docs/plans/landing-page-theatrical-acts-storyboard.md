# Theatrical acts — storyboard and copy ledger

> Status: **draft for agreement** · 2026-12-03 · part of the
> [implementation plan](landing-page-theatrical-acts.md) (Phase 0) ·
> decision: [ADR, proposed](../decisions/2026-12-03-theatrical-acts-narrative.md) ·
> visual reference: [story prototype](../prototypes/story/index.html)

This storyboard defines the scenes the implementation phases build, which
section and media each scene uses, and every new or moved text. It does not
approve copy, facts, assets, rights or translations. The IDs follow the plan's
proposed decisions D1–D9. If a decision changes, update this document before
implementation.

## Conventions

- **Owner**: the manifest section that owns the semantic content and asset
  record. `↗` marks an asset referenced from another section; its owner, status
  and credit do not change.
- **Scroll**: the desktop scene height in viewport heights (vh) when enhanced.
  "flow" means ordinary document flow.
- **Stop**: a defense-mode stop (`S01`…). Each stop focuses the scene's heading.
- **Fallback**: the state used with reduced motion, no JavaScript, short or
  small viewports, and failed media.
- **Asset status**: existing manifest status, or `new candidate` (D5): needs
  author approval before it can be final media.

## Scene inventory

### Curtain — `hero` (tone `dark`)

| # | Scene | Media | Scroll | Stop | Fallback |
|---|---|---|---|---|---|
| C1 | Closed curtain with the "presents" line and a scroll cue; a skip-curtain link comes first in focus order. | — | 150 (with C2) | S01 | Curtain shown open, with the title visible |
| C2 | The curtain opens over the 1885 corner photograph; the title, subtitle and act list appear. | `site-historical` ↗ (approved) | — | — | Static photograph with scrims, title and metadata |

The hero keeps its title, subtitle, body, authors, institution and year in its
catalog. The body and metadata follow the title after the curtain opens,
preserving the current hero reading contract. `hero-primary` moves to the
epilogue by reference (D3).

### Act I · Memory — `concept`, `site`, `history` (tone `memory`)

| # | Scene | Owner | Media | Scroll | Stop | Fallback |
|---|---|---|---|---|---|---|
| I0 | Act card: "I · La memoria" plus intro | story | — | flow | S02 | Same |
| I1 | Building on memory: concept title, body and keywords (the quote moves to Interlude 2) | `concept` | `concept-collage`, `concept-diagram`, `concept-existing` (approved) | flow | S03 | Same |
| I2 | Reading the territory: body, conditions, facts with their verification markers, map and location plan | `site` | `site-regional-map`, `site-location-plan`, `site-aerial` (approved) | flow | S04 | Same |
| I3 | Horizontal timeline: a large year follows the active era; seven eras with captions | `history` | `process-history` (approved; owner moves to `history`, ID kept) and `history-era-1…7` (new candidates: crops of the HISTORIA 1–7 sheets) | 90 per era ≈ 630 | S05 | Vertical list with every caption |
| I4 | The same corner: the 1885 photograph is wiped into the 2026 corner render | `history` | `site-historical` ↗ (approved), `proposal-corner` ↗ (new candidate, owner `proposal`: RENDER VISTA ESQUINA SAN MARTIN Y RIVADAVIA) | 250 | S06 | Side by side, labelled 1885 / 2026 |

The current photographs `site-current` and `site-historical` remain in `site`.
Whether `site-current` stays in I2 or moves to Act II is decided during
Phase 3; the default is to keep it in `site`.

### Interlude 1 (tone `dark`, after `history`)

| # | Scene | Text | Scroll | Stop | Fallback |
|---|---|---|---|---|---|
| X1 | The words light up with scroll | `landing.story.interludes.memory` (new, see ledger) | 120 | S07 | The whole sentence |

### Act II · Silence — `process` (tone `silence`)

| # | Scene | Media | Scroll | Stop | Fallback |
|---|---|---|---|---|---|
| II0 | Act card: "II · El silencio" plus intro | — | flow | S08 | Same |
| II1 | Full-bleed view of the current state, desaturated, with the covered area | `process-current-state` (new candidate: VISTA ACTUAL 2) | 100 | S09 | Same image, not desaturated |
| II2 | Diagnosis: the four families of pathology | `process-diagnosis` (approved) | flow | S10 | Same |
| II3 | Decide: conserve / intervene / demolish. Native toggle buttons, each with its diagram | `process-intervention`, `process-heritage-value` (approved), `site-aerial` ↗ | flow | S11 | All three criteria and diagrams listed |

`process` keeps its eyebrow, title, body and anchor. Its research steps move:
step 0 goes to `history`, steps 1–3 stay, step 4 goes to `arc`.

### Interlude 2 (tone `dark`, after `process`)

| # | Scene | Text | Scroll | Stop |
|---|---|---|---|---|
| X2 | The words light up with scroll | `landing.concept.quote` (existing, unchanged) | 120 | S12 |

### Act III · Transformation — `arc`, `references`, `programme`, `materiality` (tone `afternoon`)

| # | Scene | Owner | Media | Scroll | Stop | Fallback |
|---|---|---|---|---|---|---|
| III1 | Going through the arch: an arch-shaped mask over brick grows to reveal the theatre entrance | `arc` | `proposal-theatre-exterior` ↗ (approved) | 250 | S13 | The image framed in a static arch |
| III2 | Three readings: structure, protection and memory, with a sticky diagram | `arc` | `process-arc` (approved; owner moves to `arc`), `arc-protection`, `arc-memory` (new candidates) | flow, 80 per step | S14–S16 | Three text and diagram pairs |
| III3 | Rehearsals: three precedents and their lessons | `references` | three reference photographs (approved; `reference-credits` stays open) | flow | S17 | Same |
| III4 | Container and content: premises and uses, plus a slider comparing the current state with the proposal | `programme` | `site-aerial` ↗, `programme-axonometry-new` (new candidate: AXONOMETRIA CONJUNTO NUEVO), `programme-masterplan`, `programme-axonometry` (approved) | flow | S18 | Both images side by side; the slider is a native range input |
| III5 | Materiality: systems and acoustics, with pending reservations | `materiality` | approved structure/envelope; pending sustainability/acoustics | flow | S19 | Same |

The arch is the dark-to-afternoon threshold: the act card for Act III is the
arch scene itself, so there is no separate card.

### Act IV · Performance — `experience`, `proposal`, `physical-model`, `digital-model` (tones `dusk` → `night`)

| # | Scene | Owner | Media | Scroll | Stop | Fallback |
|---|---|---|---|---|---|---|
| IV0 | Act card: "IV · La función" plus intro (tone `dusk`) | story | — | flow | S20 | Same |
| IV1 | Living Tomba: user groups and the conceptual route; circulation reserved | `experience` | `journey-circulation` (pending) | flow | S21 | Same |
| IV2 | Public space and silos: sound, immersion, microtheatres | `proposal` | `proposal-public-space`, `proposal-silos` (approved) | flow | S22 | Same |
| IV3 | Lights on: the night render goes from dark to lit; two lines change (tone `night`) | `proposal` | `proposal-theatre-night` (new record, same original as `reflection-final`) | 220 | S23 | Lit image with both lines |
| IV4 | Hall: a common hall that brings the rooms together | `proposal` | `proposal-hall` (approved) | flow | S24 | Same |
| IV5 | Billing: three rooms with a spotlight that follows a fine pointer | `proposal` | `proposal-italian-hall`, `proposal-circular-hall`, `proposal-experimental-hall` (approved) | flow | S25–S27 | Images lit; no hover needed |
| IV6 | Technical reservations: plans, sections, elevations | `proposal` | pending | flow | — | Same |
| IV7 | Backstage: physical model and 3D slots | `physical-model`, `digital-model` | pending | flow | S28 | Same; the 3D control is disabled until a model exists |

Experience beats and proposal beats from the spatial narrative stay as catalog
copy and are reused per scene. The persistent projection is removed (D2).
`proposal-experimental-hall`: the current optimized SVG did not rasterize in
the prototype tooling, so the prototype used RENDER INT SALA EXP 2. Resolved in
Phase 2 (2026-12-04): the approved original rasterizes correctly, so the story
collection uses it and no substitution is needed.

### Epilogue — `reflection`, `credits` (tone `night`)

| # | Scene | Owner | Media | Scroll | Stop | Fallback |
|---|---|---|---|---|---|---|
| E1 | The reflection quote over the general exterior render | `reflection` | `hero-primary` ↗ (approved) | flow | S29 | Same |
| E2 | Playbill: the credits as a programme sheet, the facts, the notices, then "Fin." | `credits` | — | flow | S30 | Same |

## Copy ledger (Spanish working copy)

Legend: **E** = an existing key, unchanged. **M** = an existing value moved to a
new key path. **N** = new working copy, pending editorial approval. **N?** =
new copy that contains a factual claim needing author confirmation. All new
keys need matching English keys, reserved as pending until Phase 10.

### Chrome and acts — `landing.story.*`

| Key | Type | ES working copy |
|---|---|---|
| `chrome.indexLabel` | N | Programa |
| `chrome.skipCurtain` | N | Saltar el telón |
| `chrome.progressStart` / `progressEnd` | N | 1885 / 2026 |
| `chrome.defenseToggle` | N | Modo defensa |
| `chrome.defenseExit` | N | Salir del modo defensa (Esc) |
| `chrome.defenseCounter` | N | Escena {current} de {total} |
| `motion.reducedNotice` | N | Estás viendo la versión sin animaciones porque tu sistema pide reducir el movimiento. *(2026-12-05)* |
| `motion.shortNotice` | N | La experiencia completa necesita una ventana más alta. Agrandá la ventana o usá pantalla completa (F11). *(2026-12-05)* |
| `motion.enable` / `motion.disable` / `motion.dismiss` | N | Ver con animaciones / Volver a la versión reducida / Cerrar aviso *(2026-12-05)* |
| `acts.curtain.label` | N | Tomba · Programa |
| `acts.memory.label` / `.title` | N | Acto I · La memoria / La memoria |
| `acts.memory.intro` | N | Antes de ser ruina fue bodega. Antes de ser teatro fue vino, ferrocarril y barrio. Todo empieza en una esquina de Godoy Cruz. |
| `acts.silence.label` / `.title` | N | Acto II · El silencio / El silencio |
| `acts.silence.intro` | N | Un edificio abandonado no muere de golpe. Lo erosionan la humedad, el tiempo, los usos que no le corresponden. Escucharlo es el primer paso del proyecto. |
| `acts.transformation.label` | N | Acto III · La transformación |
| `acts.performance.label` / `.title` | N | Acto IV · La función / La función |
| `acts.performance.intro` | N | Cae la tarde en Godoy Cruz. Las naves que guardaban vino ahora guardan público. Se encienden las luces. |
| `acts.epilogue.label` | N | Epílogo |
| `interludes.memory` | N | El patrimonio no debe permanecer inmóvil, sino adaptarse a cada época sin perder su identidad. *(condensed from `landing.concept.body`)* |
| `interludes.silence` | E | uses `landing.concept.quote` |

### Curtain — `landing.hero.curtain.*`

| Key | Type | ES working copy |
|---|---|---|
| `presents` | N | Facultad de Arquitectura · UNCuyo · presenta *(depends on `institution-degree`)* |
| `playTitle` | N | una obra en cuatro actos |
| `lede` | N | La historia de una bodega de 1885 que vuelve a abrir sus puertas como Centro de Artes Escénicas. |
| `cue` | N | Deslizá para abrir el telón |

### History — `landing.history.*`

| Key | Type | ES working copy |
|---|---|---|
| `navLabel`, `eyebrow` | N | Historia / Línea de tiempo |
| `title` | N | Ciento cuarenta años en una esquina |
| `eras[0]` | N? | 1885 — Se funda la bodega. Muros de ladrillo y arcos de medio punto definen su carácter. *(year in the HISTORIA sheet and the `site` facts)* |
| `eras[1]` | N? | 1889 — El conjunto crece junto a quienes lo trabajan. **Needs author confirmation.** |
| `eras[2]` | N? | Principios s. XX — El ferrocarril llega a sus puertas. *(Camino del Vino link: `site.body`)* |
| `eras[3]` | N? | Demolición del conjunto original — Parte del conjunto original desaparece. **Date and extent need author confirmation.** |
| `eras[4]` | N? | 1996 — Un nuevo uso comercial ocupa parte del predio. **Needs author confirmation.** |
| `eras[5]` | N? | 2009 — Declaración patrimonial. *(`site` facts; verification pending)* |
| `eras[6]` | N | Actualidad — Los muros siguen en pie. Las naves, en silencio. |
| `corner.eyebrow` | N | San Martín y Rivadavia |
| `corner.line` | N | La misma esquina, ciento cuarenta años después. |
| `corner.beforeLabel` / `afterLabel` | N | Contenedor · 1885 / Contenido · 2026 |
| `steps[0]` | M | from `process.steps[0]` (Investigación histórica) |

### Process — `landing.process.*`

| Key | Type | ES working copy |
|---|---|---|
| `currentState.eyebrow` / `title` | N | Relevamiento · estado actual / Lo que el tiempo dejó |
| `currentState.caption` | N | 6.545 m² cubiertos esperando un nuevo uso. *(area from `site` facts, verification pending)* |
| `pathologies[]` | N? | Físicas: humedad ascendente, erosión de materiales · Mecánicas: fisuras, deformaciones, hundimientos · Biológicas: anidamiento de organismos vivos, presencia de excremento · Antrópicas: pérdidas de material, suciedad *(transcribed from the diagnosis sheet; confirm)* |
| `criteria[]` | N | Conservar: las naves de mayor valor conservan su lectura histórica · Intervenir: las naves de valor medio se adaptan al nuevo programa · Demoler: lo que no tiene valor patrimonial deja lugar al espacio público *(summarizes the conservation sheet; confirm)* |

### Arc — `landing.arc.*`

| Key | Type | ES working copy |
|---|---|---|
| `navLabel`, `eyebrow` | N | El arco / Acto III |
| `title` | N | Atravesar el arco |
| `caption` | N | El arco deja de ser muro y se vuelve umbral. |
| `principles[]` | M | from `process.arcPrinciples` (Estructura, Protección, Memoria) |
| `steps[0]` | M | from `process.steps[4]` (Transformación del arco) |

### Act III and IV additions

| Key | Type | ES working copy |
|---|---|---|
| `references.rehearsalsEyebrow` | N | Ensayos |
| `programme.compare.title` | N | Lo que existía y lo que se suma, en un mismo dibujo. |
| `programme.compare.instruction` | N | Contenedor y contenido · deslizá |
| `programme.compare.beforeLabel` / `afterLabel` | N | Estado actual / Propuesta 2026 |
| `proposal.lights.eyebrow` | N? | Nave Teatro · 20:30 h *(the time is invented: drop it or confirm)* |
| `proposal.lights.before` / `after` | N | Silencio en la sala… / Comienza la función. |
| `proposal.billing.eyebrow` / `title` | N | Cartelera / Tres salas, tres formas de mirar |
| `proposal.billing.spotlightHint` | N | Mové el cursor: sos el foco |
| `digitalModel.*` | N | Modelo 3D · Recorrer la nave · El modelo se carga solo si lo pedís. · Cargar modelo 3D |

### Epilogue — `landing.credits.playbill.*`

| Key | Type | ES working copy |
|---|---|---|
| `season` | N | Programa de mano · temporada {year} *(the year is interpolated from `credits.year`, governed by `presentation-year`)* |
| `castLabel` | N | Elenco *(the authors)* |
| `directionLabel` | N | Dirección *(the tutor; `tutor` stays open)* |
| `productionLabel` | N | Producción *(the institution)* |
| `scenographyLabel` | N | Escenografía *(the references)* |
| `stageLabel` | N | Escenario *(Ex Bodega Tomba, 1885)* |
| `scriptLabel` | N | Libreto *(the thesis PDF; `thesis-pdf` stays open)* |
| `stage` | N? | Ex Bodega Tomba (1885) *(added in Phase 7 as the stage value; the year is a `site` fact pending verification)* |
| `end` | N | Fin. |

Existing credits keys (authors, institution, degree, year, tutor, notices,
download, contact) stay unchanged and keep their decisions. Phase 7 also added
`confirmLabel` (A confirmar). Implemented (2026-12-04): the degree is the
sheet's subtitle, the reference names (`references.items`) are the
scenography value and the `site` facts are repeated with their markers, all
read from their owners; the contact stays as fine print above "Fin.". E1
borrows `hero-primary` and does not repeat `reflection-final`.

## Unresolved decisions to add to the manifest (Phase 1)

| Proposed ID | Sections | Question |
|---|---|---|
| `history-captions` | history | Confirm the 1889, demolition and 1996 events, and the wording of every era caption. |
| `story-working-copy` | all acts | Approve the act, interlude, curtain, lights, billing and playbill working copy. |
| `theatrical-vocabulary` | hero, credits | Confirm that the play vocabulary (presents, cast, direction, "Fin.") suits the thesis audience. |
| `story-candidate-assets` | history, process, arc, programme, proposal | Approve the new candidate crops and renders as publishable media. |

## Defense-mode stops

S01–S30 as listed above, in document order. S14–S16 (the readings) and
S25–S27 (the rooms) are sub-stops inside one scene. A stop on a scroll-linked
scene targets the scene's final state: the curtain open, the corner fully
revealed, the arch passed, the lights on. One keypress therefore shows a
completed image.

Implemented in Phase 8 (2026-12-05) as `data-stop` markers, 36 in all (44
since the prototype recovery on the same day, which added the four programme
beats and the four material systems as centred steps): the
timeline (S05) is split into its seven eras, stepped like the readings, so a
presenter can walk the history with a remote. Stop names, in order:

| Storyboard | `data-stop` | Reached as |
|---|---|---|
| S01 | `curtain` | scene end |
| S02–S04 | `card-memory`, `concept`, `site` | flow |
| S05 | `era-1` … `era-7` | timeline steps |
| S06 | `corner` | scene end |
| S07 | `interlude-memory` | sentence fully lit |
| S08–S11 | `card-silence`, `ruin` (scene end), `process` (heading and diagnosis), `criteria` | flow except `ruin` |
| S12 | `interlude-silence` | sentence fully lit |
| S13 | `arch` | scene end |
| S14–S16 | `reading-structure`, `reading-protection`, `reading-memory` | reading steps |
| S17–S19 | `references`, `programme`, `materiality` | flow |
| S18a | `programme-ensemble-overview` … `programme-meet-and-perform` (2026-12-05) | centred steps (camera over the plan) |
| S19a | `material-system-1` … `material-system-4` (2026-12-05) | centred steps (pinned structure sheet) |
| S20–S22 | `card-performance`, `experience`, `proposal` (heading, public space, silos) | flow |
| S23 | `lights` | scene end |
| S24 | `hall` | flow |
| S25–S27 | `room-italian`, `room-circular`, `room-experimental` | one view; the other rooms dim |
| S28 | `physical-model` (the 3D slot follows without its own stop) | flow |
| S29–S30 | `reflection`, `credits` | flow |

## Resolved for Phase 1 (2026-12-03)

- D1–D9 accepted.
- `site-current` stays in `site`.
- `physical-model` is visible with its pending reservations now;
  `digital-model` follows in Phase 6.
- Implemented keys so far: `landing.story.chrome.*`, `landing.story.acts.*.label`,
  `landing.story.interludeLabel`, `landing.story.interludes.memory`,
  `landing.history.{navLabel,eyebrow,title,stage}`,
  `landing.arc.{navLabel,eyebrow,title,caption,stage,principles}`. The arc
  eyebrow is "Reinterpretación del arco" rather than "Acto III", because the act
  label already shows in the chrome. The remaining ledger keys arrive with their
  scenes.

## Phase 3 notes (2026-12-04)

- C1/C2: implemented as one 150 vh scene. The title stays visible on the closed
  curtain (a theatre curtain carries the show title), so a failed or late
  controller never hides it; "presents" and the cue fade out, the act list and
  the lower band (eyebrow, subtitle, body, metadata) fade in. The ledger's
  `curtain.lede` was **not added**: the existing hero body already carries that
  sentence's role, and the hero reading contract keeps the body.
- I0: implemented from `acts.memory.{numeral,title,intro}`.
- I2: `site-current` stays in `site` (default kept); `site-historical` is no
  longer repeated in `site`, because the curtain and I4 already stage it.
- I3: 600 vh rather than 630; the large year uses the era `mark`, so
  non-numeric marks ("Principios s. XX", "Demolición", "Actualidad") wrap. The
  approved `process-history` sheet stays reachable in a disclosure.
- I4: 250 vh; the old photograph is not sepia-filtered (only the curtain is).
- Era copy lives in `landing.history.eras` as `{id, mark, caption,
  verification?}`; `verification: "pending"` marks 1889, the demolition and
  1996. 1885 and 2009 keep the `site` facts' pending verification.

## Phase 4 notes (2026-12-04)

- X1/X2: no pinned height. The words light up in ordinary flow between 90 %
  and 40 % of the window (`reveal` scene); the "120" scroll length was not
  needed. Both interludes fade between the neighbouring act tones.
- II0: implemented from `acts.silence.{numeral,title,intro}` (ledger copy).
- II1: 170 vh rather than 100 (a pinned scene no taller than the window has no
  scrub span). The photograph desaturates in the scene and keeps its colour in
  the fallback, as the table says. The caption repeats the `site` covered-area
  fact, so it carries "A confirmar" (`historical-and-area-claims`).
- II2: `pathologies[]` became `landing.process.pathologies` as `{id, name,
  description}` (`physical`, `mechanical`, `biological`, `anthropic`); the
  approved diagnosis sheet is shown beside them. The heading reuses
  `process.steps[0]` instead of a new "Diagnóstico · cuatro tipos" line.
- II3: `criteria[]` became `landing.process.criteria` (`conserve`,
  `intervene`, `demolish`), paired with `process-intervention`,
  `process-heritage-value` and `site-aerial` through `sceneMedia`, following
  the prototype. New keys: `confirmLabel`, `copyStatus`, `criteriaGroupLabel`.
  `steps[1]` and `steps[2]` label the valuation eyebrow and the criteria
  heading. The pairing (especially valuation ↔ "Intervenir" and the aerial
  view ↔ "Demoler") is listed for the authors.

## Phase 5 notes (2026-12-04)

- III1: 250 vh as planned. The opening grows over the first 75 % of the scene
  (its final height is the larger of 260vh and 170vw, so wide windows are
  covered); the eyebrow and title fade out by 42 %; the threshold line
  (`arc.caption`) fades in from 70 %. No "Nave Teatro · acceso" label was
  added: the render's own signage names the nave. Interlude 2 fades into the
  wall colour (`--arch-wall`) in the scene and into the afternoon paper
  elsewhere. The entrance is `sceneMedia.throughArch` →
  `proposal/proposal-theatre-exterior`.
- III2: about 80 vh per reading in a stepped scene; the readings are labelled
  "Lectura 01–03" (`arc.readingLabel`, N) and the `stage` value labels the
  block. `principles[]` gained IDs (`structure`, `protection`, `memory`)
  paired with `process-arc`, `arc-protection` and `arc-memory`. The structure
  diagram is the approved original SVG (27.5 KiB, not in the story
  collection).
- III3: `references.rehearsalsEyebrow` ("Ensayos") sits beside the existing
  "Referencias" eyebrow; the lessons are unchanged (no new theatrical copy
  was written for them).
- III4: `programme.compare.{title,instruction,beforeLabel,afterLabel}` as in
  the ledger, plus `rangeLabel` (N: "Comparar el estado actual y la
  propuesta"). The instruction ("… · deslizá") shows only with scripting.
  `compareBefore` → `site/site-aerial`, `compareAfter` →
  `programme/programme-axonometry-new` (candidate).
- III5: unchanged content; typography only.

## Phase 6 notes (2026-12-04)

- IV0: implemented from `acts.performance.{numeral,title,intro}` (ledger
  copy). With no interlude before it, the card fades in from the afternoon
  tone (`getActEntryTone`); the same rule now fades the Act I card in from the
  curtain's dark tone.
- IV1: `experience` draws the five user groups as lines that converge where
  the seven-stop route line begins (desktop, decorative SVG); elsewhere the
  groups wrap above a vertical route. The three experience beats are reused as
  scene copy (`sharedGround`, `manyWaysToInhabit` with the circulation
  reservation, `publicSpaceHandoff` as the handoff line).
- IV2: the public-space render beside its beat; one silos drawing with its
  enlargement and the three silos beats as a ruled triad below it.
- IV3: 220 vh as planned. The eyebrow is "Nave Teatro" (the invented "20:30 h"
  was dropped, user decision 2026-12-04). The render brightens from
  `brightness(.16)` to 1; "Silencio en la sala…" fades out by 60 % and
  "Comienza la función." rises from 55 %. The tone turns to `night` just before
  this scene and stays there through `digital-model`. The daytime
  `proposal-theatre-exterior` is not repeated in Act IV (it opens Act III
  through the arch); its beat ("Distinguir lo nuevo de lo existente") follows
  the night scene instead.
- IV4: the hall render full bleed (21:9 from 768 px), its beat offset to the
  right.
- IV5: the billing as three posters under a double-ruled marquee; room names
  come from `spaces[0–2]` and the readings from the room beats. The spotlight
  is a decorative radial beam that follows a fine pointer only while it is over
  a room; the hint shows only for fine pointers with motion allowed.
- IV6: "Documentación técnica" (`proposal.drawingsLabel`, N) over the three
  pending drawings.
- IV7: `physical-model` keeps its two reservations in the night tone;
  `digital-model` is a new visible section (user decision 2026-12-04) with a
  pending poster, the budget line and a disabled "Cargar modelo 3D" button
  described by its status. New keys: `digitalModel.{navLabel,eyebrow,title,
  body,budget,loadLabel,status}` and the poster/model alternatives.

## Phase 2 notes (2026-12-04)

- Prepared story records: every full-bleed scene image (C2, I3, I4, II1, III1,
  IV3–IV5, E1), the decide diagrams (II3), the arc readings (III2) and the new
  axonometry (III4). The other references (IV2's public space and silos, which
  keep their spatial-flow SVG derivatives; the concept and site sheets,
  `process-history`, `process-diagnosis`, `process-arc`, the reference
  photographs, the masterplan/axonometry, materiality) keep their current
  originals or derivatives until their section pass decides otherwise.
- `history-era-1…7` crop the photographs out of the HISTORIA sheets. The
  HISTORIA 2 sheet reads "1899 · Fallecimiento Antonio Tomba" while the later
  sheets show 1889 (recorded under `history-captions`). The HISTORIA 3
  photograph carries a "MENDOZANTIGUA" watermark (recorded under
  `story-candidate-assets`).
- The new candidate records, their alternatives (Spanish working copy, English
  pending) and `story-candidate-assets` are in the manifest.

