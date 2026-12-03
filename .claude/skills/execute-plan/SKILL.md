---
name: execute-plan
description: Execute authorized phases of a tesis-ro repository plan, preserving landing contracts and recording verification and remaining acceptance. Use for explicit plan implementation or continuation requests.
---

# Execute an authorized plan

1. Read the selected plan, `AGENTS.md` and
   [plan conventions](../../../docs/plans/plan-conventions.md). Resolve the plan
   from the request/context; ask only if the choice remains materially ambiguous.
   A request to create or approve a plan alone is not a request to implement it.
2. Resolve authorized phases and existing approvals. A request to execute the full
   plan or continue without stops authorizes intermediate continuation. Otherwise
   honor the selected scope and explicit review checkpoints. Do not ask again for
   authorization already given. Material editorial decisions or scope expansion
   still need resolution; continue independent authorized work where possible.
3. Before editing, classify the phase using the repository tiers, read required
   architecture/feature/design sources, and identify affected contracts, risks,
   acceptance evidence and existing local/index changes. Apply `AGENTS.md` graph
   discovery and coverage requirements. Preserve unrelated edits and staging.
4. Implement one coherent phase at a time. For landing work, preserve manifest
   order, visibility, navigation, asset identities/statuses and unresolved
   decisions. Visible copy and accessible labels come from both locale catalogs;
   parity does not establish English editorial approval. Use Server Components
   by default and isolate browser behavior. Missing final media can use the
   documented placeholder contract; do not approve assets, facts or rights.
5. When a phase implements sections, use `build-landing-section` for one resolved
   manifest ID per step. Use `audit-landing-flow` for an affected adjacent batch
   after implementation. Apply one primary skill per step; this orchestration
   does not request agent delegation. Audit findings become fixes only within
   the user's implementation scope; report anything beyond it.
6. Run focused verification for the changed behavior and the five repository ship
   checks before delivering a shippable result. Record exact commands, workspace,
   actual outcomes and limitations. A local intermediate check is not the final
   ship gate. Run Python helper tests separately when this tooling changes;
   Vitest/TypeScript do not validate Python. Never treat skipped checks as passed.
7. For UI work, verify applicable mobile/desktop, keyboard/touch, image failure,
   no-JavaScript and reduced-motion behavior. Review neighbor transitions when
   composition changes. Record unreviewed states explicitly: a passing build is
   not visual acceptance. Use relevant media checks when media contracts change.
8. Synchronize feature/design/architecture documentation as required by the change,
   update the changelog and link new docs from `docs/README.md`. Check off only
   plan tasks supported by evidence. Keep implementation completion, pending
   visual/editorial acceptance and publication readiness distinct; update the
   plan's status and next step accordingly.
9. Finish with the repository close format, delivered phases, changes, checks and
   unresolved acceptance. Implementing a plan does not authorize staging,
   committing, pushing, PR creation or deployment. Do not export conversations
   or create unrelated artifacts automatically.
