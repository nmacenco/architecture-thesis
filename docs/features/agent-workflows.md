# Feature: planning, execution and staged review skills

## Purpose and installation

Three repository-local skills adapt the `create-plan`, `execute-plan` and
`review-staged` workflows from the sibling `gastto` project. Their maintained
copies live directly in `.agents/skills/`, matching the existing landing skills.
They have no runtime dependency or symlink back to that repository.

- [Create Plan](../../.agents/skills/create-plan/SKILL.md) analyzes work, proposes
  scoped phases/contracts and saves English plans in `docs/plans/`.
- [Execute Plan](../../.agents/skills/execute-plan/SKILL.md) implements authorized
  phases and records actual verification and remaining acceptance.
- [Review Staged](../../.agents/skills/review-staged/SKILL.md) reviews the exact Git
  candidate without fixing, staging, committing or publishing it.

The first two retain explicit invocation through Codex's
`policy.allow_implicit_invocation: false`. Staged review remains available for
normal selection when the user requests that review. `agents/openai.yaml`
provides display names and example prompts; no Claude/Cursor-specific mode tool
is required. New sessions discover the installed skills through `.agents/skills/`.

## Invocation and scope

Example requests:

```text
$create-plan Plan a keyboard-accessible mobile navigation for the landing.
$execute-plan Implement phases 1 and 2 of docs/plans/mobile-navigation.md.
$review-staged Review staged changes against approved phase 1 of that plan.
$review-staged Review staged code quality only; no plan applies.
```

The example navigation plan is a possible future task, not an existing file or
an implemented feature. [Plan conventions](../plans/plan-conventions.md) define
location, approval state, phase acceptance and next steps. Clear draft requests
may be saved before agreement, with unresolved decisions visible. Creating or
approving a plan does not request application implementation. Execution respects
the authorized phases; full-plan authorization satisfies intermediate continuation
questions without settling unresolved editorial decisions.

`AGENTS.md` and canonical architecture/feature/design/decision sources own quality
requirements. There is no imported backend policy or new parallel quality catalog.
Multi-section execution uses `build-landing-section` one manifest ID per step and
`audit-landing-flow` after affected adjacent batches. One primary skill applies per
step; the workflow does not request parallel agents.

## Landing acceptance

The workflows preserve manifest order, visibility/navigation, known section IDs,
catalog parity and media identities/statuses. Supported missing-media placeholders
remain valid. Factual copy, translations approved for publication, credits, rights
and destinations are not invented. Image selection approval does not settle
rights or credits; catalog parity does not approve English editorial copy.

Plans and execution records distinguish implementation evidence from visual,
editorial and publication acceptance. Mobile/desktop, keyboard/touch,
no-JavaScript, image failures, reduced motion and neighbor transitions require
applicable evidence; passing static checks cannot establish rendered quality.

## Exact staged evidence and limitations

The unchanged standard-library helper and its regression suite were copied from
`gastto/ai/skills/review-staged/scripts/`. It requires Git and Python 3.9 or newer.
It captures HEAD/index identity and reads immutable Git blobs, avoiding accidental
review of unstaged repairs or untracked dependencies. Source index changes during
review invalidate the result. Tests mutate only newly created disposable repos.

Reports pin approved contract/plan sources separately from proposed edits and
attribute evidence to `index` or `head`. Output statuses are `outdated`,
`no_staged_changes`, `needs_changes`, `incomplete` and `no_blocking_findings` in
that precedence. No staged changes means no substitute working-tree review.
An explicit quality-only review can mark plan compliance `not_applicable`.

The helper excludes protected paths and limits content to regular UTF-8 blobs
without NUL, up to 2 MiB. Binary media and larger SVGs can therefore be missing
from an export despite being present in the candidate. A `/images/a.svg` manifest
source resolves to the `public/images/a.svg` candidate entry. Compare captured
entries before alleging a missing source. Metadata establishes membership only;
image validity, dimensions and rendering remain unverified without suitable
evidence. The synthetic binary fixture deliberately contains invalid image bytes
and cannot establish image validity.

Do not fill export omissions from the working tree. Media-dependent tests/builds
may remain unverified, and a passing export check cannot validate omitted media.
Dependency provenance, including staged lockfile changes, is also explicit. The
export is not a security sandbox. See the skill's
[report contract](../../.agents/skills/review-staged/references/review-report.md)
for the complete attribution and helper limits.

## Maintenance verification

Validate each skill with the installed `skill-creator` validator. Run capture
regressions separately because the project's ESLint, TypeScript and Vitest checks
do not validate Python:

```bash
python3 -B -m unittest discover -s .agents/skills/review-staged/scripts -p 'test_*.py'
```

To prepare synthetic scenarios, create an owned temporary directory with `mktemp
-d`, then pass a new child path outside every Git workspace:

```bash
python3 -B .agents/skills/review-staged/evals/build_fixtures.py /tmp/owned-review-evaluation/cases
```

The builder creates nine repos covering partial staging, current/future phases,
untracked media/imports, hardcoded copy, weakened contract proposals, index-only
files, an empty staged diff and binary export omissions. Review prompts and
expected outcomes live in
[evals.json](../../.agents/skills/review-staged/evals/evals.json).
Fixture construction/capture checks do not prove an independent agent passed the
behavioral prompts. Do not execute evaluations against the project index.

Shippable changes also run the five repository ship checks and synchronize
applicable docs/changelog. No website behavior, dependency or environment variable
is introduced by these workflows.
