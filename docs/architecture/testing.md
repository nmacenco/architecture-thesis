# Testing

The project is validated with ESLint, strict TypeScript, Vitest, and the Next.js production build. `vitest.config.mts` runs tests in Node and generates V8 coverage.

The `review-staged` skill has a separate Python regression suite. Run
`python3 -B -m unittest discover -s .agents/skills/review-staged/scripts -p 'test_*.py'`
when its helper changes; Vitest, ESLint and TypeScript do not validate Python.
Its nine landing-specific fixture cases exercise captured-candidate provenance,
catalog/import completeness and media export limitations in disposable repos.
Constructing/capturing fixtures is separate from running behavioral agent
evaluations. See [agent workflows](../features/agent-workflows.md) for commands,
scope and the distinction between automated and visual/editorial acceptance.

Pure routing and content logic covers its relevant branches, including supported locales and catalog integrity. Modules that depend on the Next.js runtime are verified through build and integration when they acquire custom logic. Purely editorial components are reviewed through build, responsive behavior, and basic accessibility. When a security boundary exists (API, auth, or data access), its helpers must have a 100% coverage threshold.

The landing-page manifest tests enforce section order and uniqueness, asset
identity and status rules, project-relative candidate and approved sources that
resolve to real files under `public/`, resolvable locale keys,
navigation-anchor uniqueness, and valid unresolved-decision references. Catalog
parity remains mandatory while English landing copy is marked as pending
editorial translation.

GitHub Actions runs the `CI` workflow for pull requests targeting `main` and pushes to `main`. Its `Quality gates` job installs the frozen pnpm lockfile and runs lint, strict type checking, tests, coverage, and the production build. Concurrent runs for the same pull request or branch cancel older in-progress runs.

CI is a quality gate only. Vercel's native Git integration remains responsible for preview and production deployments, and its deployment status remains a separate required check.

Husky applies the same five quality gates locally before each commit: lint, strict type checking, tests, coverage, and the production build. The hook stops on the first failure and does not modify source files. This local feedback complements, but does not replace, the required GitHub checks.

Vitest resolves the application `@/` alias to `src/` for server-rendered media
contract tests. The environment remains Node. Media budget/provenance tests
prevent oversized original SVGs returning to the spatial-flow manifest slots;
server-rendered image tests retain visible alternatives before JavaScript.

The Lenis/GSAP scroll coordinator, the spatial-narrative controller and their
regressions were removed with those modules on 2026-12-03.

Closing-media delivery has its own three-asset budget/hash/vector-structure
checks in `src/content/closing-media.test.ts`. The owning materiality/reflection
passes now require every manifest source to equal its prepared derivative, in
addition to preserving originals and vector hashes. Rendered section regressions
cover visible pending captions, native enlargement, required/optional media,
complete quote/source order, and reserved English collections before JavaScript. The spatial-flow nine-asset regression stays
unchanged and mandatory. `pnpm media:optimize --collection closing --check`
verifies the separate closing provenance and deterministic outputs.

Spatial narrative tests cover explicit beat/media ownership and group order, both
locale copy objects, current-geometry selection/reverse/exit behavior, SSR linear
reading without duplicate projections, and observer/frame/listener/decode cleanup.
Late callbacks after teardown cannot restore active state. Vitest stays in Node;
real sticky position, layout, media decode, input, anchors and live preference/size
changes need the production-browser review. Persistence completion requires actual
same-evidence scroll measurements, not passing mocks or a static screenshot.

A visible native hash target is preserved across spatial layout changes; regression
coverage checks restoration without pulling a reader back to a departed hash.
The [production review](../reviews/spatial-narrative-2026-12-03.md) records 80 tests
in 25 files and actual geometry/input/media checks; configured coverage still
covers only routing, not all of the new browser behavior.

Theatrical acts (2026-12-03) tests cover:

- act coverage (each section in exactly one act, act order equal to section
  order, known tones, act labels in both locales);
- interlude placement and copy;
- the story chrome labels;
- the visible physical-model reservations;
- the history/process/arc stage split;
- the pure story helpers: act resolution, coverage issues, scene and journey
  progress, and the viewport/motion gate (`src/components/story/story-data.test.ts`);
- since Phase 4: reveal progress and interlude edge tones, the interlude markup
  (one announcement, decorative word steps), the pathology/criteria parsing and
  locale ID correspondence, the criteria scene media references, and the
  server-rendered `process` order, selector and static list
  (`process-section.test.tsx`).
- since Phase 5: the arc reading pairing by ID and the decorative diagram
  sources (`arc-section-data.test.ts`); the server-rendered order and pairing of
  `arc`, `references` and `programme` in both locales, including reserved
  English, the decorative stack, the labelled range input and the omitted
  comparison when a drawing is not referenced; the Act III scene media
  references; and the `fill` placeholder regression
  (`media-placeholder-styles.test.ts`).
- since Phase 6: the act-card entry tone (`getActEntryTone`, both sides of an
  interlude and the ends), beat copy parsing (`narrative-copy.test.ts`), the
  room pairing by ID with reserved English lists, the 3D readiness rule
  (`digital-model-section-data.test.ts`), and the server-rendered Act IV:
  `experience` (one decorative line per group, ordered route, beats and the
  circulation reservation, no drawing in English), `proposal` (scene order,
  the silos regression, both lights lines and the candidate status, the
  billing and decorative beams, no daytime entrance, single drawing
  reservations) and `digital-model` (disabled control described by its status,
  pending poster); plus the Act IV keys and the `digital-model` manifest
  contract.
- since Phase 7: the playbill helpers (`credits-section-data.test.ts`:
  reference names and verification, malformed and empty catalogs, borrowed
  keys), the server-rendered `reflection` (borrowed render, order, the in-flow
  quote without a render, reserved English) and `credits` (role order and
  values, one marker per pending fact and for the references, notices → "Fin."
  → back-to-top, omissions in English), and the playbill keys and decisions in
  the manifest test.
- since Phase 8: the defense helpers (`defense-data.test.ts`: targets for flow,
  scene-end, stepped and reveal stops, the static fallback and clamping;
  navigation in both directions, at both ends, across stops that share one
  position and after manual scrolling; the key map, modifiers and fields) and
  the stop markers of the whole story in order (`defense-stops.test.tsx`,
  streamed render of act cards, sections and interludes). The browser
  run-through is recorded in the plan; it is not automated.

Narrative beat data keeps its ownership and copy regressions. Browser behavior
(the tone and label per act, the index, the skip link, no JavaScript, mobile)
is reviewed in the production build, because Vitest runs in Node.

Story media (2026-12-04, Phase 2 of the theatrical acts plan):
`src/content/story-media.test.ts` checks the declared budgets, every
derivative's bytes and hash, both formats at every width, widths never above the
recorded source detail, untouched originals, preserved drawing annotations,
manifest identity/ownership (including the prepared spatial/closing derivative
of an approved source), candidate status for the 13 new records, the history
crop boxes, refusal of moved or non-displayable slots, and a partial curtain
bound (curtain image plus fonts ≤ 768 KiB; the full 1.5 MiB curtain path is
measured in the browser once the curtain exists).
`src/components/story/story-image.test.tsx` checks the server markup: AVIF/WebP
sources, encoded paths, intrinsic size, lazy and priority loading, the blur
placeholder, caption/candidate/credit accessibility and the unavailable
placeholder. `pnpm media:optimize --collection story --check` regenerates the
collection in memory and must match byte for byte. The spatial-flow regression
now counts only the nine non-candidate slots of programme/proposal and requires
their story candidates to be in the story provenance.

## Prototype recovery (2026-12-05)

- `story-data.test.ts`: `getStageTone` (innermost band, edges, none) and
  `getCentredStep` (crossing, boundaries, nearest, empty).
- `programme-camera-data.test.ts`: camera moves (centre, clamped edges, no
  zoom below 1) and static `viewBox` crops.
- `motion-preference.test.ts`: the resolved mode, the notice kinds (reduced,
  short window, narrow, dismissed, opted in) and the boot script's key.
- `defense-data.test.ts`: centred step targets; keys in an open dialog are
  left alone. `defense-stops.test.tsx`: 44 stops in story order.
- Section tests: materiality (systems scene and stops, viewer links instead of
  `<details>`), proposal (silos viewer), manifest (beat `focus` ranges).
- Browser evidence was gathered with a scratch Playwright script outside the
  repository (no dev dependency added); see the plan.
