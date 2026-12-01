# Plan conventions

## Location, language and authority

Save new implementation plans in `docs/plans/<semantic-kebab-case-name>.md` and
link them from `docs/README.md`. Follow an explicitly selected existing plan;
these conventions do not require renaming or restructuring historical plans.
Plan files are English even when the conversation is Spanish.

`AGENTS.md` owns task classification, required context and completion gates.
Architecture, feature, design and decision documents own their respective
contracts. Plans propose scoped changes to those contracts; future phases are
not requirements already implemented. Reference canonical sources instead of
duplicating a second general quality policy.

## Required content

- **Goal:** the testable outcome and boundaries of the requested work.
- **Status and approval:** draft/agreed/in progress/implemented, authorized phases
  and the source of agreement. A checked task or new file is not proof of approval.
- **Context:** relevant repository links, current behavior, existing local changes
  where material, dependencies and unresolved decisions.
- **Phases:** a proportionate sequence of coherent, verifiable changes. Each has
  a brief purpose, action checkboxes, affected files/contracts, risks, acceptance
  evidence and required documentation/checks. Omit irrelevant contract categories.
- **Remaining acceptance:** visual, editorial, rights or publication decisions
  that remain pending, separately from implementation tasks.
- **Next step:** the next authorized action or unresolved decision.

Prefer early observable feedback when it fits the work. Do not force preparation
of content, assets or tooling into an artificial UI milestone. Phases should leave
the repository coherent; do not separate a new dependency from its necessary use
solely to increase the phase count.

## Landing-specific contracts

For affected sections, identify exact manifest IDs, enabled boundary neighbors,
order, visibility/navigation, locale keys, media identity/status, source order,
responsive composition, accessible alternatives and applicable interaction states.
Keep factual copy in catalogs and structure in `content/landing-page.json`.
Supported placeholders are valid implementation states; image selection approval
does not establish rights or credits, and catalog parity does not approve English
editorial copy. Record genuine editorial blockers without inventing their answers.

When using `build-landing-section`, each implementation step selects one ID.
An adjacent section batch includes a contextual `audit-landing-flow` step when
continuity is affected. Neither step changes manifest scope implicitly.

## Execution and evidence

Planning does not authorize application implementation. Discuss material choices
before marking a plan agreed; a clearly requested draft may be saved with its
unresolved choices visible. Preserve existing approval across turns. Executing a
whole plan satisfies intermediate continuation checkpoints unless the user
explicitly reserves an acceptance decision. Respect narrower phase authorization.

Mark a task done only with evidence for its acceptance criteria. Record actual
commands/results and reviewed UI states. Focused intermediate checks do not replace
the five ship checks in `AGENTS.md`: `pnpm lint`, `pnpm typecheck`, `pnpm test`,
`pnpm test:coverage` and `pnpm build`. Passing automation cannot close unperformed
visual/editorial acceptance. For documentation-only phases validate links and
structure; for helper changes run their own language-specific tests as well.

Every shippable change updates the changelog and applicable canonical docs.
Implementation, staging, commits and publication are distinct actions: plan
approval alone authorizes none of the latter operations.
