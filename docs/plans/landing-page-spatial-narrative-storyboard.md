# Spatial narrative storyboard and copy ledger

> Status: execution brief; exact working copy recorded before implementation · 2026-12-02

The full-plan execution request authorizes the scoped text/source-order changes.
Spanish and English below are working catalog drafts; factual/rights/publication
approval is separate. Base commit: `251cf8a`; branch:
`feat/spatial-narrative-persistence`. The index is clean; existing local plan,
index and changelog edits are preserved.

## Composition and responsive states

| Width/state | Reading and visual field |
| --- | --- |
| 320 | Section heading/review marker, narrative beats with canonical 16:9 figures, complete explanations and pending figures in one column; native silos enlargement stays optional |
| 768 | Wider linear reading with the same source order, no sticky stage |
| 1440 × 900, JavaScript + normal motion | Left narrative, right native sticky field. Axonometry holds across uses and the programme/experience boundary; silos holds through three uses; rooms share one comparison |
| Reduced motion, no JavaScript, height below 700 or width below 1024 | Complete linear reading with every meaningful figure; no fixed field, hidden explanations or animation spacer |
| Entry / active / exit | Start with overview; preserve one evidence identity through related beats; change evidence only with subject; release at technical reservations before materiality |

Proposal's primary gesture is the fixed silos evidence followed by room comparison.
Programme explains the ensemble through a masterplan and three axonometry uses,
preserving four premises and pending areas. Experience retains the ensemble as
a shared reference without drawing circulation paths. These compositions serve
different evidence; they do not repeat autonomous title/body/media covers.

## Asset inspection and baseline

Production Chromium base captures at 320/768/1440×900, JavaScript off and reduced
motion, decoded the programme/proposal images and found no page overflow.
Temporary evidence is `/tmp/spatial-execution.F0XIl7/baseline.json` and section
captures. The actual silos sheet was inspected at 1280 pixels: its legend names
sound lookout, immersive use with projection surface, and two microtheatres beside
the restaurant. The masterplan and axonometry visibly name the ensemble/buildings.
No overlay geometry is needed: the active caption and text carry emphasis.

## Source order and retained meaning

Programme: introduction/four premises → overview/masterplan → three grouped uses
and axonometry → visibly unverified interior/exterior areas. Experience: heading,
review marker, provisional account/groups → shared-ground and conceptual-name
beats → public-space handoff → pending circulation figure. Proposal: introduction
and review marker → public space → three silos beats and optional enlargement →
theatre exterior → central hall → three-room comparison → pending technical
drawings. Section boundaries/order/navigation do not change.

The six programme use entries are redistributed into the three use paragraphs;
none is dropped. Existing proposal body is distributed into public-space, facade
and hall explanations. The single silos paragraph is split and expanded only
with labels visible on the existing sheet. All three room distinctions remain.
The unsupported implication of already-demonstrated differentiated circulation
is replaced by an explicit provisional statement. New drafts replace redundant
legacy paragraphs rather than adding duplicate spoken explanations. Asset
alt/credit/status/source identity and unresolved decisions remain intact.

## Exact working narrative copy

Text keys are `landing.<section>.narrative.<key>.{title,body}`. Stable structural
IDs/media references are separate in the manifest. These quoted catalog values
are content data, not a change to the English documentation policy.

### `proposal`

**`public-space` / `publicSpace`** — evidence: `proposal-public-space`

- ES title: El espacio público abre el conjunto
- ES body: Los espacios públicos y el paseo cultural amplían el uso del conjunto más allá de los espectáculos. El render presenta el acceso y su relación con el patrimonio.
- EN title: Public space opens the ensemble
- EN body: Public spaces and the cultural promenade extend the use of the ensemble beyond performances. The rendering shows the entrance and its relationship with the heritage buildings.

**`silos-sound` / `silosSound`** — evidence: `proposal-silos`

- ES title: Escuchar el silo
- ES body: El mirador sonoro incorpora la experimentación sonora a los silos recuperados. La lámina identifica este uso como una de las formas de habitar la preexistencia.
- EN title: Listening to the silo
- EN body: The sound lookout brings sound experimentation into the recovered silos. The drawing identifies this use as one way of inhabiting the existing structure.

**`silos-immersion` / `silosImmersion`** — evidence: `proposal-silos`

- ES title: Una experiencia inmersiva
- ES body: El segundo uso se centra en la experiencia inmersiva. La lámina muestra una superficie adaptada para proyecciones y la posibilidad de actividades rotativas.
- EN title: An immersive experience
- EN body: The second use focuses on an immersive experience. The drawing shows a surface adapted for projections and the possibility of rotating activities.

**`silos-microtheatres` / `silosMicrotheatres`** — evidence: `proposal-silos`

- ES title: Dos microteatros, junto al restaurante
- ES body: El esquema propone dos microteatros vinculados al restaurante. Son otra forma de incorporar las artes escénicas a los silos recuperados.
- EN title: Two microtheatres beside the restaurant
- EN body: The scheme proposes two microtheatres linked to the restaurant. They offer another way of bringing performing arts into the recovered silos.

**`theatre-exterior` / `theatreExterior`** — evidence: `proposal-theatre-exterior`

- ES title: Distinguir lo nuevo de lo existente
- ES body: La intervención conserva las fachadas históricas de la bodega y separa los nuevos volúmenes de los muros existentes. Ese vacío permite distinguir ambas etapas constructivas.
- EN title: Distinguishing new and existing fabric
- EN body: The intervention preserves the historic winery facades and separates the new volumes from the existing walls. This gap distinguishes the two stages of construction.

**`central-hall` / `centralHall`** — evidence: `proposal-hall`

- ES title: El hall y las salas
- ES body: El hall central atraviesa la Nave Teatro. La propuesta reúne aquí la Sala Italiana, la Sala Circular y la Sala Experimental.
- EN title: The hall and the performance rooms
- EN body: The central hall crosses the theatre building. The proposal brings together the Italian, Circular and Experimental performance rooms.

**`italian-room` / `italianRoom`** — evidence: `proposal-italian-hall`, `proposal-circular-hall`, `proposal-experimental-hall`

- ES title: Escenario y público frente a frente
- ES body: La Sala Italiana es una sala clásica con fosa de orquesta y separación entre escenario y público.
- EN title: Stage and audience facing one another
- EN body: The Italian Room is a classical performance space with an orchestra pit and a separation between stage and audience.

**`circular-room` / `circularRoom`** — evidence: `proposal-italian-hall`, `proposal-circular-hall`, `proposal-experimental-hall`

- ES title: Un escenario central
- ES body: La Sala Circular dispone el escenario en el centro y al público a 360 grados para una experiencia inmersiva.
- EN title: A central stage
- EN body: The Circular Room places the stage at the centre, with the audience surrounding it through 360 degrees for an immersive experience.

**`experimental-room` / `experimentalRoom`** — evidence: `proposal-italian-hall`, `proposal-circular-hall`, `proposal-experimental-hall`

- ES title: Una sala que puede cambiar
- ES body: La Sala Experimental es un espacio flexible para teatro de pequeño formato y conferencias. Son tres configuraciones para comparar, no etapas de un recorrido entre salas.
- EN title: A room that can change
- EN body: The Experimental Room is a flexible space for small-scale theatre and conferences. These are three configurations to compare, not stages of a route between rooms.

### `programme`

**`ensemble-overview` / `ensembleOverview`** — evidence: `programme-masterplan`

- ES title: Leer el conjunto
- ES body: El programa reutiliza las naves existentes e incorpora nuevos espacios para la producción artística, la formación y el encuentro ciudadano. Los espacios públicos articulan el conjunto.
- EN title: Reading the ensemble
- EN body: The programme reuses the existing buildings and introduces new spaces for artistic production, learning and civic encounters. Public spaces connect the ensemble.

**`learn-and-remember` / `learnAndRemember`** — evidence: `programme-axonometry`

- ES title: Aprender y recordar
- ES body: Administración reúne oficinas, reunión, educación y exposiciones temporarias. Museo y Salas incorpora ensayo, grabación y el museo patrimonial en la cava histórica.
- EN title: Learning and remembering
- EN body: Administration brings together offices, meetings, education and temporary exhibitions. Museum and Rooms includes rehearsal, recording and the heritage museum in the historic cellar.

**`make-and-rehearse` / `makeAndRehearse`** — evidence: `programme-axonometry`

- ES title: Producir y ensayar
- ES body: El Taller reúne carpintería escenográfica y costura de vestuario. El Restaurante combina gastronomía con ensayo escénico de mayor escala.
- EN title: Making and rehearsing
- EN body: The Workshop brings together scenery carpentry and costume sewing. The Restaurant combines food with larger-scale performance rehearsals.

**`meet-and-perform` / `meetAndPerform`** — evidence: `programme-axonometry`

- ES title: Encontrarse y asistir
- ES body: Los Silos incorporan mirador sonoro, experiencia inmersiva y microteatros. La Nave Teatro reúne la Sala Circular, la Sala Experimental y la Sala Italiana. Son usos distintos dentro de un mismo conjunto.
- EN title: Meeting and attending performances
- EN body: The Silos incorporate a sound lookout, an immersive experience and microtheatres. The Theatre brings together the Circular, Experimental and Italian rooms. These are different uses within one ensemble.

### `experience`

**`shared-ground` / `sharedGround`** — evidence: `programme-axonometry`

- ES title: Un lugar compartido
- ES body: Visitantes, artistas, estudiantes, trabajadores y vecinos encuentran distintas maneras de habitar el conjunto. El espacio público reúne esa diversidad de actividades.
- EN title: Shared ground
- EN body: Visitors, artists, students, workers and neighbours find different ways to inhabit the ensemble. Public space brings this diversity of activities together.

**`many-ways-to-inhabit` / `manyWaysToInhabit`** — evidence: `programme-axonometry`

- ES title: De los nombres a las experiencias
- ES body: Ciudad, espacio público y acceso patrimonial permiten introducir la lectura. Silos, Nave Teatro, hall y salas nombran los espacios que el relato explica después. Esta secuencia es conceptual: los recorridos diferenciados siguen pendientes de documentación.
- EN title: From names to experiences
- EN body: City, public space and heritage access introduce the reading. Silos, Theatre, hall and performance rooms name the spaces explained next. This is a conceptual sequence: differentiated circulation still awaits documentation.

**`public-space-handoff` / `publicSpaceHandoff`** — evidence: `proposal-public-space`

- ES title: El conjunto se vuelve espacio vivido
- ES body: La vista del espacio público acerca la lectura a los espacios de la propuesta. A partir de aquí, las láminas y los renders explican sus usos y configuraciones.
- EN title: The ensemble becomes inhabited space
- EN body: The public-space view brings the reading closer to the proposed spaces. From here, drawings and renderings explain their uses and configurations.


## Implemented localization and figure adjacency

The nine existing programme/proposal alternative keys now have bounded meaningful
English descriptions alongside the working narrative. Key identities and asset
metadata remain unchanged; English editorial approval remains pending. In linear
reading, each room's canonical image accompanies its own explanation. The shared
projection retains the same three-image comparison while emphasis changes.
