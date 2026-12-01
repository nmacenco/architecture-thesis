---
name: create-plan
description: Analyze a tesis-ro task and create a repository implementation plan with scoped phases, affected contracts and acceptance evidence. Use when explicitly asked to create a plan; planning alone does not authorize implementation.
---

# Create a repository plan

## Analyze the requested work

Read `AGENTS.md` and [plan conventions](../../../docs/plans/plan-conventions.md).
Resolve the objective from the request and context; ask only when missing
information prevents a useful plan. During analysis use read/search tools without
changing application files, installing dependencies or starting the app. Do not
require a plan-mode tool from another agent product or claim to switch modes when
the environment provides none.

Classify the task using the repository tiers and load their required context.
Use the graph-first discovery and coverage procedure in `AGENTS.md` for code;
read documentation, manifests, catalogs and configuration directly. Preserve
existing local changes. Identify current contracts separately from future targets.

For landing work, inspect `content/landing-page.json`, affected locale namespaces,
feature/design docs, target modules and enabled neighbors. Resolve section IDs,
asset states and unresolved editorial decisions. Plan around supported placeholders;
do not invent thesis facts, translations approved for publication, credits, rights
or destinations. Record decisions requiring the user's editorial input.

## Shape the plan

Choose a proportionate number of coherent, independently verifiable phases.
Explain alternatives when they materially affect scope, risk or reviewability;
do not require the user to select a granularity menu for every task. Prefer early
observable feedback when meaningful without bypassing content or asset contracts.

For each phase, connect requirements to affected files/contracts, risks, checks and
observable acceptance evidence. Relevant landing contracts include manifest order,
visibility/navigation, catalog parity, media status/identity, component boundaries,
source order, responsive behavior and interaction cleanup. Include only contracts
that the task affects. Distinguish implementation evidence from pending visual,
editorial, rights or publication acceptance.

Structure multi-section work so `build-landing-section` can operate on one exact
manifest ID per step. Include `audit-landing-flow` after an adjacent section batch
when continuity is affected. These are sequential skill steps, not an instruction
to spawn agents or to load all skills at once.

Read canonical requirements instead of copying a general quality catalog into
the plan. Include documentation synchronization and the repository ship checks.

## Agree and save

Present material phase/contract choices for agreement before treating the plan as
approved. Reuse approval already given in the conversation. If the user requests
a concrete plan document with clear scope, save the proposed plan as a draft and
identify any decisions still awaiting agreement; saving does not approve execution.

Save English Markdown under `docs/plans/<semantic-kebab-case-name>.md`, following
existing filenames and updating an explicitly selected plan rather than creating
a competing copy. Link new documents from `docs/README.md` and add the required
changelog entry. Do not move or rewrite unrelated historical plans.

If the session enforces read-only planning, provide the full Markdown and intended
path in chat, explicitly stating it was not saved. Do not pretend to exit that mode.

Validate links, structure, scope and acceptance mapping. Finish with the required
repository close format, saved path or unsaved artifact, approval state and next
step. A plan-only request does not authorize application implementation, staging,
commits or publication.
