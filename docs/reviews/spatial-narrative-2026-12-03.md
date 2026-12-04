# Spatial narrative integration review — 2026-12-03

> Historical record. The reviewed `SpatialNarrative` modules were removed on
> 2026-12-03 by the [theatrical acts ADR](../decisions/2026-12-03-theatrical-acts-narrative.md), so
> the source links below no longer resolve.

> Technical delivery complete; independent reader, assistive-technology/device,
> editorial and publication acceptance remain pending.

## Scope and evidence

Audited contiguous manifest range: **programme → experience → proposal**, with
**process** and **materiality** as immediate enabled boundary context. The latter
modules were not redesigned. Branch: `feat/spatial-narrative-persistence`, base
`251cf8a`; review applies to the unstaged execution working tree, not a commit or
publication. Earlier static reviews remain historical evidence for their versions.

The full-plan request authorized implementation and in-scope remediation. Each
section used its own `build-landing-section` pass; `audit-landing-flow` owns this
integration review. The [storyboard](../plans/landing-page-spatial-narrative-storyboard.md)
traces the working ES/EN copy and source order. The
[feature contract](../features/spatial-narrative.md) and
[ADR](../decisions/2026-12-02-persistent-spatial-narrative.md) describe the maintained
boundary. Graph Verify discovery used project `tesis-ro`, fast generation
`2026-09-07T16:11:58Z`; changed/untracked source and excluded tests required exact
source fallback. No conclusion assumes complete graph coverage.

Production browser checks ran on 2026-12-02; documentation was closed on
2026-12-03. Local artifacts are in `/tmp/spatial-execution.F0XIl7/`: baseline,
pilot and integrated sequential captures, browser scripts, logs, JSON receipts
and `canonical-accessibility.txt`. These are temporary local artifacts, not
published assets. Durable measurements and limitations are recorded below.

## Findings and disposition

1. **Resolved — direct-entry displacement during enhancement.** Switching from
   linear figures to the two-column field changed the position of a native hash
   destination. The bounded shared fix captures a visible in-group hash target
   and restores its offset after the layout change; a departed target is ignored.
   See [capture/restore](../../src/components/landing/spatial-narrative-controller.ts:3)
   and [layout integration](../../src/components/landing/spatial-narrative.tsx:72).
   A regression covers restoration, departed targets and malformed hashes. Fresh
   production entries finished at −0.16px for `#experience` and +0.14px for
   `#proposal`; mid-story hash reload also passed. This does not replace ordinary
   scrolling or the existing smooth-scroll owner.
2. **Remaining acceptance — comprehension and publication.** No independent
   reader responses or controlled order comparison were collected. Actual
   screen-reader use, physical touch devices and other browser engines were not
   reviewed. English narrative/alternatives are bounded drafts; legacy reserved
   copy and localization status remain pending. These limits prevent claims of
   comprehension, translation approval or publication readiness.

No unresolved implementation defect was identified in the bounded reviewed
states. That conclusion does not establish factual accuracy, rights or exhaustive
accessibility across devices. No further shared or section-local software
remediation is proposed from this audit; revisit the exact owning ID if human
review reveals an issue.

## Visual grammar and continuity

| Section | Narrative job / evidence | Composition and rhythm | Entry / exit and interaction |
| --- | --- | --- | --- |
| programme | Explain the ensemble through masterplan and axonometry; retain four premises, six uses and two unverified areas | Ruled premises, overview, three grouped-use paragraphs and a compact pending datum; one light field, contained media | Process's arc principles lead into uses; the axonometry holds into experience |
| experience | Introduce five groups and seven conceptual names without claiming verified circulation | Three short explanations on the same reading edge; distinct compact pending circulation caption | Same axonometry across the boundary, then public space held into proposal; no invented path or arrows |
| proposal | Explain public space, three silos uses, theatre/hall and three room distinctions | Nine evidence-derived beats, optional dense-diagram enlargement, stable three-room comparison and compact technical exit | Public-space continuity enters architectural detail; technical reservations release the stage before materiality's systems |

Wide/tall enhancement uses approximately 40/60 text/evidence columns, a 5vw gap
and 6vw outer inset. The stage is native sticky at 8vh. Beat padding is 12vh on
each side while enhanced; there is no per-beat viewport minimum or pin spacer.
Linear reading uses normal paragraph spacing and each owning figure once. Room
images accompany their own explanations in the linear version. Existing source
legends provide detail without fabricated geometric overlays.

Repeated typography, borders and beat markers support one shared passage.
Repeated axonometry/silos evidence is purposeful: each explanation adds a different
use or relation. The three room images repeat a comparison geometry so that the
emphasis can change without suggesting a walking route. Swapping these paragraphs
between neighbors would break their source references, distinctions and handoffs;
the passage is not three interchangeable section shells. The bounded experiment
still needs human reading feedback to establish that this cadence communicates.

Reviewed transitions include process → programme, programme → experience,
experience → proposal and proposal → materiality at 320/768/1440. Process's
principles hand off to the programme register; the two interior boundaries keep
one white field and one stage. At the technical exit the old room image clears;
materiality begins its existing warmer systems field. Blank right-side space
while headings/reservations lead or release the stage is intentional and has no
synthetic pinned tail. Mobile retains the sequence without desktop scroll distance.

## Actual persistence measurements

All measurements below use production Chromium at 1440×900, decoded derivatives,
actual native scroll positions and the same mounted media signature.

| Sequence | Scroll positions (CSS px) | Image top (CSS px) | Result |
| --- | --- | --- | --- |
| Axonometry: programme's three use beats → experience's first two beats | 10298, 10697, 11095, 11913, 12312 | 160.61 throughout | Same source across 2014px and a semantic section boundary |
| Silos: sound → immersion → microtheatres → reverse to immersion | 14073, 14472, 14870, 14472 | 160.61 throughout | Same drawing across 797px; text/caption advances and reverses |
| Experience public space → proposal public space | Sequential captured handoff | Stable field / matching source key | Ownership remains proposal; no duplicate inventory |
| Italian → circular → experimental room | 16196, 16613, 16984 | 162.61 / 354.61 / 546.61 for the three frames | Same comparison; discussed room emphasis changes |

`proof.json` and the numbered `proof-*.png` captures record the 14 sampled active
states. All sampled images decoded, no horizontal overflow/page errors occurred,
and the route contained exactly one spatial group. The pilot had independently
met the silos requirement before group integration. This is implemented persistent
evidence, not a static composition accepted as a substitute.

## Responsive, input, accessible and media states

| Check | Actual evidence / result |
| --- | --- |
| Spanish 320×900 and 1440×900 | JavaScript on/off × normal/reduced motion: all eight cases passed |
| Tablet, short window and gate | ES 768×900, 1440×600, 1023×900, 1024×699 remain linear; 1024×700 enhances; no page overflow |
| English drafts | 320×900 and 1440×900, JS on/off, normal motion: all four cases passed; working copy only |
| Live eligibility | Resize 1440→320→1440 and normal→reduce→normal restore/re-enter correctly; active markers clear and Lenis stops for reduced motion |
| Entry / exit | Fresh section hashes, mid-story hash reload, reverse scroll, technical release and re-entry passed; no stale image on exit |
| Locale | Actual ES→EN interface switch passed with translated stage content and one group; no page errors |
| Keyboard | Native silos summary opens with Enter; Tab reaches the labelled region; arrow pans; subsequent Tab leaves it |
| Emulated touch | 390×844: tap opens enlargement; dispatched touch drag pans it; no page overflow; physical device unreviewed |
| Accessible structure | Canonical tree retains nine meaningful images and 16 narrative h3 headings (plus four premise headings); projection is aria-hidden and has no tab stops |
| Unsupported enhancement | Disabling IntersectionObserver leaves the complete canonical group linear |
| Initial slow/failing image | Held silos source leaves linear prose/figures available; release enables; abort restores source-matched unavailable state |
| Later slow image | Held hall source clears the old picture, shows the hall/loading caption, then displays the decoded hall after release |
| No JavaScript / blocked image | Text, source alternative and persistent caption remain available |
| Empty/malformed data | Node tests cover empty group/SSR, missing copy/source, disabled borrowed owner, group order and unavailable selection; no claim of an independently translated empty catalog |

The 17 viewport/locale/motion cases are consolidated in `browser-results.json`
from successful per-case receipts. Runs resumed after server expiry and harness
selector/actionability errors; those interrupted attempts were not counted as
passes. The final input, unsupported-API, navigation and accessibility receipts
passed. Screenshots inspected include ES mobile proposal, tablet experience,
desktop axonometry/silos/room sequences, English desktop, delayed-hall state and
boundary captures. The no-JavaScript screenshot harness bypassed only Playwright's
font-ready wait; application rendering and motion behavior were unchanged.

Nine unique existing derivative URLs were requested during a fresh staged
traversal. Resource timing recorded **3,804,751 transferred bytes**, including
response overhead; repeated captions did not introduce new derivative identities.
This is a local compressed transfer observation, not a mobile-network or full-page
performance benchmark. The exporter still verifies 5.79MiB on disk for the nine
spatial assets and 2.08MiB for the three closing assets; neither budget changed.

## Verification and remaining acceptance

Workspace: `/home/nicolasmacenco/NICO/tesis-ro`. Node 24.11.1, pnpm 11.1.2;
commands used `/home/nicolasmacenco/.nvm/versions/node/v24.11.1/bin/pnpm`.
The final application candidate passed:

- `pnpm lint` and `pnpm typecheck`;
- `pnpm test`: 80 tests / 25 files;
- `pnpm test:coverage`: same 80 tests, configured routing coverage 100% (one
  executable line); this is not whole-application coverage;
- `pnpm build`: both locale routes statically generated;
- `pnpm media:optimize --check`: nine spatial records, 5.79MiB;
- `pnpm media:optimize --collection closing --check`: three records, 2.08MiB.

Manifest comparison against base `251cf8a` preserves exact section order,
visibility/navigation, assets/credits/source metadata and unresolved decisions;
only narrative descriptors, text references and the known group were added.
No dependencies, configuration, media derivatives, global scroll owner or closing
module implementation changed. Documentation/link/whitespace checks close the
record separately from application checks: `git diff --check` and 117 local
links/anchors passed; all six new docs are indexed and only independent-reader
acceptance remains unchecked in the plan. The index remains empty; nothing was
staged, committed, pushed or deployed.

Independent readers should compare the same reorganized text in linear/enhanced
modes, with viewing order varied, and explain what the drawing shows, what each
next paragraph adds and what remains provisional. No answers are fabricated here.
Spanish factual/area review, differentiated circulation, pending technical media,
English publication approval, rights/credits and actual assistive/device review
remain open under the existing decisions.

## Follow-up: reported development view — 2026-12-03

The user's screenshot showed the linear silos figure followed by the immersive
paragraph at 1200×700. Additional checks against the running development server
found `localhost:3000` enhanced normally, while `127.0.0.1:3000` failed to hydrate
because Next blocked that origin's HMR connection. The production-only evidence
above did not cover this local development failure. A separate bounded config
fix now permits only the IPv4 loopback alias in `allowedDevOrigins`; see
[configuration](../architecture/config-env.md). No spatial motion/size gate changed.

After the server restart completed, Chromium against development at
`127.0.0.1:3000`, 1200×700, recorded sound/immersion/microtheatre beats active in
order with a decoded stage at image-top 144.61px throughout and no console/page
errors. The same three reduced-motion samples remained linear. Receipts:
`/tmp/spatial-execution.F0XIl7/reported-fixed.json` and corresponding `reported-*.png`.
These are actual development-server checks. Lint, typecheck, 80 tests / 25 files,
configured coverage and production build all passed again after the config change.

The reporter's own motion/viewport/runtime result is still requested; this
reproduced alias failure is not proof of the cause in their screenshot. The
hydration warning in the existing developer log referenced Grammarly-injected
body attributes; that warning alone was not used to diagnose the spatial state.
The original review's unchanged-configuration statement describes its earlier
candidate; this follow-up explicitly records the additional config change.
