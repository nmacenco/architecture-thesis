# Landing page spatial flow prototype

> Status: remediation implemented and technically verified; independent readers deferred; full screen-reader sign-off pending; closing-sections plan prepared · Last updated: 2026-11-29

## Objective

Test whether the existing `programme → experience → proposal` passage can read as a continuous spatial account rather than three adjacent section layouts. Test two distinct outcomes: continuity across both section boundaries, and improved understanding when ordered text explains the same persistent architectural evidence. Swapping images inside a fixed frame does not by itself demonstrate either outcome.

The implementation scope is these three enabled manifest IDs, in their existing order. Include `process` and `materiality` as entry and exit review context. The static storyboard and all three module baselines are implemented. Technical browser verification passed for the remediation working tree on 2026-11-29; independent reader comprehension and full assistive-technology validation remain pending.

The [post-audit remediation sequence](#post-audit-remediation-sequence-2026-11-28)
is implemented and technically verified. Its [integration review](../reviews/spatial-flow-2026-11-29.md)
records resolved findings and the remaining human checks. Continue with the
[closing-sections plan](landing-page-closing-sections.md). The original delivery
sequence and dated records below preserve history; they do not restart completed
work or imply publication approval.

## Evidence and approval boundaries

- The design direction is accepted. The available Spanish narrative remains in editorial review; `experience-narrative` still covers approval of the title, user groups, and city-to-halls sequence.
- The two programme drawings and seven proposal images have approved selection status. That status does not approve the narrative, image rights, credits, or circulation claims.
- `journey-circulation` has no source and remains pending. The prototype may test a visibly provisional conceptual sequence without waiting for that diagram, but it must not draw invented paths, establish physical adjacency from image order, or imply verified differentiated user routes.
- The five user groups express an editorial intention. Existing copy does not establish a specific route for each group; do not invent user-to-space assignments to make the narrative appear more human-centered.
- Preserve manifest order, section and asset identities, visibility, navigation, unresolved decisions, and existing semantic source order. Use catalog copy and approved assets; any proposed redistribution of copy must be documented against the module's source-order contract before implementation.

## Static storyboard gate

Before implementing `proposal`, produce a static storyboard of the complete passage at 320 CSS pixels and a representative desktop width. Include headings, body copy, media, editorial-review markers, background changes, spacing, and pending frames. Show entry, explanatory states, and exit for each section. The table below is a brief for that deliverable, not a completed storyboard.

The [first static storyboard and experiment disposition](landing-page-spatial-flow-storyboard.md) are prepared. Its review record distinguishes artifact checks from reader comprehension and application validation. The first module will use a static composition; persistence remains deferred until two explanatory states fit the content and source-order contract.

| Beat | Existing evidence | Intended understanding | Actual boundary to resolve |
| --- | --- | --- | --- |
| 1. Programme register | Building/use register, pending area facts, approved masterplan, then programme axonometry | Named buildings and public spaces organize the cultural programme. | Enter from the closing process principles. The axonometry is the last drawing and the default handoff anchor; do not describe the masterplan as the immediate exit while another drawing follows it. |
| 2. People and conceptual stops | Provisional user groups and city-to-halls sequence, followed by the pending circulation frame | The account shifts from building uses to possible human experiences, with differentiated circulation still unverified. | Carry recognizable names or evidence relationships from the axonometry. Include the pending frame before proposal; keep its identity and meaningful reservation without making it an autonomous viewport panel. |
| 3. Spaces and architectural evidence | Seven approved images, followed by space descriptions and three pending technical-drawing slots | Public space and interiors make the programme tangible; the halls show different performance configurations. | Resolve the entry from the circulation placeholder and the change to the dark proposal background. Include descriptions and pending plans, sections, and elevations before the materiality register; the final render is not the section's actual exit. |

Use recognizable elements such as silos, facades, and named buildings for continuity without tracing a route. Preserve accessible section headings while questioning repeated full eyebrow/title/body/media entrances. Shared alignment and restrained spacing can bridge boundaries without persistent graphics. Repetition needs an explicit comparison or pacing purpose.

### Correspondence between stops, text, and images

The following references use zero-based array positions in the current Spanish catalog; bracket notation identifies existing values, not new translation keys. Preserve asset IDs when locale collections are empty. These are editorial correspondences, not verified geometric links.

| Conceptual stop | Existing catalog references | Asset IDs | Supported relation and remaining uncertainty |
| --- | --- | --- | --- |
| City | `landing.experience.route[0]`; `landing.programme.body` | `programme-masterplan`, `programme-axonometry` | Establish the site within its context; no independent city image in proposal and no verified entry path. |
| Public space | `landing.experience.route[1]`; `landing.proposal.route[0]`; `landing.proposal.assets.publicSpace.alt` | `proposal-public-space` | Show public space and heritage access; not evidence of a complete urban route. |
| Heritage access | `landing.experience.route[2]`; `landing.proposal.assets.publicSpace.alt` | `proposal-public-space` | Shares evidence with public space; no separate proposal stop or independently verified access itinerary. |
| Silos | `landing.experience.route[3]`; `landing.proposal.route[1]`; `landing.proposal.spaces[3]` | `proposal-silos` | Detail drawing and available copy describe multiple uses; links to other stops remain conceptual. |
| Nave Teatro | `landing.experience.route[4]`; `landing.proposal.route[2]`; `landing.proposal.body` | `proposal-theatre-exterior` | Show the theatre exterior and existing facades; do not infer a walked connection from the preceding image. |
| Hall | `landing.experience.route[5]`; `landing.proposal.route[3]`; `landing.proposal.assets.hall.alt` | `proposal-hall` | Show the central interior; differentiated user circulation remains pending. |
| Halls | `landing.experience.route[6]`; `landing.proposal.route[4]`, `[5]`, `[6]`; `landing.proposal.spaces[0]`, `[1]`, `[2]` | `proposal-italian-hall`, `proposal-circular-hall`, `proposal-experimental-hall` | One conceptual stop expands into three performance configurations. Their editorial order does not establish a consecutive physical itinerary. |

The former winery is the overall project context, not an additional stop or asset. Avoid synchronized numbering between the two route lists: they do not have a one-to-one correspondence. Retain the three halls in source order while making their comparative role clear.

## Bounded persistence experiment

`proposal` remains the first implementation module because its approved images allow a bounded experiment. First select one image and at least two explanatory relations supported by existing copy and visible evidence. `proposal-silos` is a candidate for examining the relationship between the recovered silos and their different uses; it is not a preselected interaction or a newly approved claim.

For each explanatory state, record the exact catalog reference, the visible feature it explains, what remains unchanged, and what the reader should newly understand. Reject the experiment at the storyboard gate if a second relation would require invented copy, unsupported geometry, or an unapproved source-order change. In that case retain a static composition and continue testing the boundary handoffs.

Compare a complete static baseline with a desktop enhancement that retains the same evidence for a small number of explanatory steps. Changing assets within a fixed frame may serve a separate image sequence, but is not evidence that persistence improves understanding. Keep all seven images and the remaining proposal content available in semantic order in both versions.

Ask a reviewer unfamiliar with the implementation to explain the selected relationships after reading each version. Record the answers, confusion, version order, viewport, and whether persistence made a specific relationship easier to understand. Also ask what is still provisional. Treat this as qualitative design evidence, not a measured general improvement. If persistence adds no identifiable benefit or suggests a false route, choose the static version.

## Acceptance and review matrix

The following matrix defines acceptance. Historical records preserve their original limits; the 2026-11-29 integration record supplies current technical results. Comprehension and full assistive-technology checks remain pending. Record pass/fail, evidence, and any unreviewed state. DOM presence, automated checks, and asset previews alone do not demonstrate visual completion.

### Application review record, 2026-10-31

- The first production-browser audit covered `/es` and `/en` at 320, 768, and 1440 CSS pixels across 18 JavaScript/motion combinations. It found no horizontal overflow or page errors; the pending circulation frame retained its translated description, and empty English collections produced no empty lists. Approved images loaded when brought into view; blocked images retained 16:9 frames and alternatives. Screenshots showed a large programme-to-experience pause, and changing to reduced motion while the page remained open left Lenis active.
- After correcting both findings, Chromium at 320 and 1440 CSS pixels showed the programme axonometry-to-experience heading gap at 72 and 80 pixels in the complete reduced-motion state. With normal motion, changing the preference to reduced motion removed Lenis and inline scroll effects; restoring normal motion reactivated them. Both widths retained zero horizontal overflow. These checks establish the specific fixes, not reader comprehension or full assistive-technology completion.

| Review | Observable pass condition |
| --- | --- |
| Narrative continuity | A reviewer explains the programme-to-human-experience and experience-to-proposal relationships using identifiable evidence beyond section headings. Neither transition implies verified circulation. |
| Composition and rhythm | Both boundary storyboards and continuous scrolling include actual pending frames and closing content. Neighboring sections retain evidence-specific compositions; exchanging their content would require substantial recomposition. No unexplained repeated shell, background reset, or uniform viewport panel is introduced. |
| Persistence value | The recorded comparison identifies a specific explanatory benefit. Otherwise the static version is retained; persistence is not a release requirement. |
| Mobile at 320 CSS pixels | Complete single-column reading, no horizontal overflow or clipped text, and no essential relationship dependent on tiny embedded drawing labels. Existing catalog explanations remain readable outside images; unsupported or insufficient text is recorded as an editorial dependency. No long pinned distance or pointer-only action is required. |
| Desktop and responsive transitions | Review at a recorded desktop viewport, including a short viewport, and around the selected enhancement breakpoint. Resize and orientation changes retain text/image correspondence without overlap or stranded scroll space. |
| JavaScript and motion | At both 320 pixels and desktop, review all four combinations of JavaScript enabled/disabled and normal/reduced motion. Without JavaScript or with reduced motion, every image and explanation is visibly available in order, with no pinning, scrub-dependent disclosure, or animation-only spacer. Reduced motion also removes smooth scrolling. Test changing the motion preference while the page is open. |
| Keyboard and assistive reading | Controls and anchors work by keyboard with visible, unobscured focus. Figures, descriptions, headings, and provisional markers form a coherent reading order with assistive technology. Do not add tab stops to static images merely to make them reachable. Any decorative duplicate of persistent evidence is excluded from assistive reading without hiding the meaningful original. |
| Scroll and navigation | Direct anchor entry, reload within the passage, forward/reverse scrolling, and leaving the enhanced region show the correct evidence and do not trap focus or scrolling. |
| Slow, failed, or missing media | Meaningful alternatives and stable layout remain; a pending or failed image cannot be mistaken for approved circulation evidence. Delayed loading does not leave text associated with a previous image. |
| Locales | Review narrative comprehension in `/es`. In `/en`, empty reserved lists retain required asset identities, avoid empty landmarks, and do not break enhancement logic. Pending English text is not a narrative or publication approval. |

## Design-contract alignment

- [UI](../design/ui.md): retain the content-derived composition rule. The current static, unpinned proposal is the baseline, not evidence that the experiment exists. For a sequence, the reduced-motion "final visual state" means the complete reading, not only the last image.
- [UX](../design/ux.md): preserve actual semantic order and define both neighboring handoffs. Static fallback must satisfy the same explanatory purpose without relying on desktop persistence.
- [Components](../design/components.md): reuse primitives, tokens, and behavior; the editorial label/headline/body inventory is not a mandatory full-section template. Any new client behavior must remain narrow and preserve server-rendered content.
- When implementation changes a contract, update the affected design documents and [section profiles](../features/landing-page-sections.md) in that implementation step. Do not describe future behavior as shipped. Record any proposed copy redistribution explicitly before changing the source-order contract.

## Delivery sequence and completion gates

1. **Shared planning:** complete the static storyboard, correspondence checks, and bounded experiment brief before module implementation. Include `process` and `materiality` as context, without expanding implementation scope.
2. **`proposal`:** use `$build-landing-section proposal` to implement the static baseline and, only if the brief supports it, the bounded persistence experiment. Verify the complete module and compare comprehension. Its local result cannot validate both cross-section transitions.
3. **`experience`:** use `$build-landing-section experience` to resolve both handoffs against the storyboard, keeping user groups and route provisional and `journey-circulation` pending.
4. **`programme`:** use `$build-landing-section programme` to connect the existing drawing sequence to experience, with the axonometry as the default final anchor and area claims still marked for review.
5. **Integration:** run `$audit-landing-flow` for `programme → experience → proposal`, including enabled boundary neighbors. Apply the review matrix to continuous scrolling and compare against the static storyboard. Route any remediation through one exact manifest ID at a time.
6. **Completion:** synchronize affected feature/design documentation and changelog, run the repository quality gates, and record actual browser/comprehension evidence. If a browser is unavailable, report that limitation and leave visual completion pending. Do not extend persistence elsewhere until this passage has passed review.

Follow the accepted [spatial scroll narrative decision](../decisions/2026-10-26-spatial-scroll-narrative.md). Successful prototype review does not resolve editorial approval, image rights, English translation, or pending asset decisions.

## Proposal rhythm revision, 2026-11-01

The user reported that one reader understood the concept but found the placement
of elements along the scroll insufficiently engaging. Her verbatim answers and
device are unknown. Neither boundary's comprehension is approved by that report.
The following visual audit at 320 and 1440 pixels was read-only: it found a clear
programme axonometry handoff, a uniform experience register with a pending frame
before the dark field, and seven repeated mobile heading/image beats plus three
similar pending frames in proposal. No compositional remediation had been applied.

After commit `92174a3`, the storyboard was revised first and only the `proposal`
application module was updated. The composition brief and static-artifact checks
are recorded in the [storyboard](landing-page-spatial-flow-storyboard.md).
Broad views, a complete silos sheet, an inset hall, compact room comparisons, and
captioned technical reservations now vary the pace without changing catalog copy,
semantic order, seven image identities, three pending slots, or approval states.
The programme spacing and live reduced-motion fixes in that commit remain intact.
Persistence remains deferred for the existing content/source-order reason.

The read-only experience re-evaluation is recorded below; any implementation
remains a separate `$build-landing-section experience` task.
Collect reader answers and device/version information before approving either
transition. Technical drawings and `journey-circulation` remain pending.

### Neighbor re-evaluation, 2026-11-02 (read-only)

Continuous-scroll screenshots of `programme → experience → proposal → materiality`
were inspected at 320×900 and 1440×900 after the proposal revision. The axonometry
still provides a clear visual handoff into experience. Proposal now distinguishes
broad views, the detail sheet, and performance comparisons; the three captioned
technical reservations form a compact exit rather than three large mobile panels.

Experience still has a uniform conceptual-stop register and the same 4:5 mobile
circulation reservation before the dark proposal introduction. The boundary
therefore remains a compositional concern, particularly on mobile, despite the
improved proposal image sequence. This is an implementation review, not a reader
answer or approval. No experience source, spacing, content, or status was changed.
The next module pass should examine that register and reservation in context while
preserving the unresolved route and existing order; no redesign is approved here.

The existing catalog explanations remain available outside the images. Embedded
silos legends are still too small for detailed mobile reading, and the compact
room images support overview comparison rather than close study. No zoom control
or additional editorial explanation was introduced.

### Production verification, 2026-11-02

- Chromium covered `/es` and `/en`, 320×900 and 1440×900, JavaScript on/off,
  and normal/reduced motion: 16 combinations. All seven proposal images loaded,
  all ten asset identities stayed in order, every frame kept its 16:9 ratio,
  no empty localized lists or headings appeared, and no horizontal overflow or
  page JavaScript errors were recorded. English content remains reserved.
- Screenshots of Spanish entry and room comparisons were inspected with
  JavaScript enabled in normal and reduced motion at both widths, alongside the
  earlier complete continuous-scroll review with JavaScript disabled. English
  mobile comparison and desktop entry screenshots were also inspected for the
  reserved-content layout; this does not validate an English narrative.
- Live motion changes left proposal static and complete. Lenis was absent with
  reduced motion and present again with normal motion when JavaScript was on;
  computed document scrolling was `auto` in reduced motion.
- Resize checks at widths 639, 640, 767, 768, 1279, 1280, and 1440 with a
  600-pixel viewport height retained frame ratios and zero horizontal overflow.
  These are geometry checks, not independent reader or device evaluations.
- Blocking proposal image requests at 320 and 1440 retained all seven `alt`
  attributes and stable frame geometry. The browser's native broken-image
  treatment remains; no new client error UI was introduced.
- `pnpm lint`, `pnpm typecheck`, `pnpm test` (46 tests), `pnpm test:coverage`,
  and `pnpm build` passed on Node 24. Build required permission to bind a local
  Turbopack worker port outside the sandbox. Coverage remains limited to routing
  by the existing configuration. The storyboard generator reproduced its HTML;
  `git diff --check` passed. Catalogs, manifest, neighboring application modules,
  and the committed motion-preference changes are untouched.

Independent comprehension of both boundaries and a full keyboard/screen-reader
review remain open. These technical results do not approve circulation, copy,
asset rights, pending drawings, or persistence.


## Experience rhythm revision and verification, 2026-11-28

The authorized `experience`-only pass revised the storyboard before updating the
application. Its [composition brief](landing-page-spatial-flow-storyboard.md#experience-composition-revision-2026-11-28)
retains all catalog content and semantic order: compact urban thresholds,
larger Silos/Nave Teatro building names, then Hall/Salas. A 7.5rem-wide 16:9
pending thumbnail and the existing description replace the 4:5 mobile panel;
the diagram identity and status remain pending. The section no longer opts into
the shared whole-section reveal. Programme and proposal application sources,
catalogs, manifest, navigation, approvals, and shared primitives are unchanged.

### Review evidence

- Final static storyboard reviewed in Chromium at 320×900 and 1440×900 with
  JavaScript disabled and reduced motion: seven conceptual stops, all thirteen
  passage asset identities/states, no horizontal overflow. All 88 marked text
  fragments still match the Spanish catalog; generation is deterministic.
- Production Chromium covered `/es` and `/en`, 320×900 and 1440×900, JavaScript
  on/off, and normal/reduced motion: sixteen combinations passed. Spanish retains
  five user groups and seven ordered stops; empty English collections produce
  no empty lists. The pending thumbnail measures 120×67.5 CSS pixels throughout,
  its translated description remains available, and the section adds no controls
  or tab stops. No horizontal overflow or page JavaScript errors occurred.
- Context screenshots from the last programme axonometry through experience and
  the first proposal image were inspected at both widths with JavaScript off
  and reduced motion. The white inset entry remains recognizable; larger building
  names vary the stop register, and the compact reservation reduces the blank
  pause before the dark field. That contrast still needs independent reader
  feedback; this visual review does not approve either transition's comprehension.
- JavaScript-enabled normal-motion entry and reduced-motion section screenshots
  were also inspected at both widths. Live preference changes preserved opacity
  1, no transform, and all seven stops in experience. Lenis stopped in reduced
  motion, document scrolling became `auto`, and normal motion restored Lenis.
- Direct anchor entry and reload retained the sequence. The existing desktop
  navigation link reached `#experience` using Enter. Chromium's accessibility
  snapshots expose the heading, editorial marker, body, both lists, and one
  circulation figure announcing its status and description; this is not a full
  screen-reader evaluation.
- Geometry checks at 375, 639, 640, 767, 768, 1024, and 1440 pixels with a
  600-pixel viewport height found no horizontal overflow. These supplement the
  inspected mobile/desktop compositions rather than establishing visual review
  at every breakpoint or on physical touch devices.
- `pnpm lint`, `pnpm typecheck`, `pnpm test` (46 tests), `pnpm test:coverage`,
  and `pnpm build` passed. Scripts ran on Node 24; the standalone pnpm launcher
  emitted a Node 26 engine warning in the initial sandboxed checks, while
  `pnpm exec node --version` confirmed Node 24.11.1 for subprocesses. Coverage
  still measures routing only. Browser/server/build execution required local
  sandbox exceptions. The initial development-browser attempt timed out during
  compilation; the completed review used the successful production build.

No approved circulation source exists, so the future approved-image layout is
unreviewed. Full screen-reader review, independent comprehension, the English
translation, editorial decisions, rights, and credits remain open. The subsequent
integration audit and planned follow-up are recorded below. Persistence remains
deferred.

## Post-audit remediation sequence, 2026-11-28

### Objective, baseline, and scope

Make the `programme → experience → proposal` passage load its visual evidence
reliably, retain readable explanations on mobile, and avoid repeated section
resets. Preserve the existing successful axonometry-to-experience handoff and
the comparative treatment of the three performance rooms.

The read-only audit reviewed commit `041b75f` on `feat/proposal-spatial-flow`.
`process` and `materiality` supplied enabled boundary context; the disabled
physical model was not included. The working tree was clean after the audit,
and the temporary local server was stopped. This paragraph records the original
audit baseline; the later execution records describe the remediation working tree.

| Finding | Recorded evidence | Follow-up |
| --- | --- | --- |
| F1 — visual delivery, high | Nine selected programme/proposal SVGs total about 128 MiB on disk and embed PNG images. Masterplan is 39.9 MiB; silos is 51.7 MiB. The local masterplan request transferred 29.8 MiB compressed. Blocking proposal images left white rectangles with `alt` attributes but no legible visible alternative. | Steps 1–2 |
| F2 — repeated entry, medium | Process's three closing cards are followed by programme's similar four-card premises register. At 320 px, the premises occupy about 805 px; the first programme drawing starts about 2,540 px after the section begins. | Step 4 |
| F3 — detached explanation, medium | At 320 px, the silos diagram is 280×158 px and its embedded legends are too small. Its explanatory block begins about 1,320 px after the image ends. | Step 5 |
| F4 — generic reveal, medium | Normal-motion entry attenuates and translates whole programme/materiality sections; observed opacity was approximately 54–77%. Experience/proposal remain static. | Step 3 |
| F5 — duplicate accessible description, low | Proposal's pending technical figures expose the same description as both a simulated image and caption in Chromium's accessibility tree. | Step 5 |

Evidence locations: [selected assets](../../content/landing-page.json),
[programme composition](../../src/components/landing/programme-section.tsx),
[proposal media and descriptions](../../src/components/landing/proposal-section.tsx),
and [shared reveal](../../src/components/scroll-narrative.tsx).
File sizes and local transfer bytes are separate measurements; no mobile-network
loading-time benchmark was established. Geometry measurements identify the
reviewed version and viewport, not universal spacing limits.

The audit inspected the continuous Spanish passage in Chromium at 320, 768,
and 1440×900 with reduced motion; normal-motion entrances and live preference
changes at 320 and 1440; and blocked proposal images without JavaScript at both
widths. All nine core images loaded in the complete reduced-motion review, with
no horizontal overflow or page JavaScript errors. Vitest passed 46 tests.
English catalogs were read, but this audit did not repeat English browser
validation. Physical devices, full screen-reader behavior, and independent
reader comprehension were not validated.

### Ordered work packages

Record each package's actual changes, checks, remaining limitations, and commit
(or a working-tree review reference while commit is pending) before proceeding. Shared work is a bounded
dependency, not permission to redesign multiple modules in one section pass.

1. **Optimize the nine selected assets — implemented; verification recorded below.**
   - Scope: the two programme drawings and seven proposal images only. Inventory
     source dimensions, embedded rasters, file bytes, and actual browser requests.
     Compare a programme drawing and proposal render before choosing export
     settings; keep source provenance and originals available.
   - Produce web derivatives without changing crop, annotations, asset identity,
     editorial status, alternatives, or credit state. Preserve real vector detail
     where useful rather than treating every SVG as either a required vector or
     an automatic raster conversion. Do not serve embedded print-resolution
     rasters merely because their wrapper is SVG.
   - Planning targets: at most 1 MiB per render, 2 MiB per drawing, and 10 MiB
     total for the nine web derivatives. These are proposed engineering budgets,
     not measured results. Record any exception with legibility evidence and an
     explicit revised budget before closing the package.
   - Expected files: scoped derivatives under `public/images/`, source references
     in `content/landing-page.json`, media sizing only where necessary, and
     affected asset/feature documentation. Integrate programme and proposal
     through separate `build-landing-section` invocations if component changes
     are required. The broader publication asset pass remains in
     [Plan 6](landing-page-plan-6-publication.md).
   - Exit: measured before/after file and transfer bytes, correct mobile/desktop
     source selection, visual fidelity at reviewed widths, preserved manifest
     identities/statuses and catalog parity. Record quality gates; selection
     approval does not settle image rights or final credits.

2. **Make failed/delayed media readable — implemented; six browser cases passed.**
   - Define a bounded media contract for the programme/proposal figures using
     existing primitives first. Distinguish runtime load failure from editorial
     pending status without changing the manifest's selection approval.
   - Reserve geometry and keep a legible localized alternative when media is
     delayed or blocked, including without JavaScript. A client error handler
     alone cannot satisfy the no-JavaScript requirement. Add a narrow client
     boundary only if the selected treatment needs browser events.
   - Expected files: owning media wrappers and, only if necessary, the shared
     placeholder/media primitive, both catalogs for any new labels, focused
     behavior tests, and design/feature docs. Pilot one manifest ID, then reuse
     the verified contract in a separate pass for the other.
   - Exit: normal, delayed, and blocked requests at 320/1440; stable frames,
     visible status/alternative, meaningful accessible output without duplicate
     announcements, and complete no-JavaScript reading. Shared behavior changes
     run all five repository quality gates.

3. **Resolve the generic entry reveal — implemented; lifecycle regression verified.**
   - Compare static entrances for `programme` and the `materiality` boundary
     against the current reveal. Prefer explicit opt-in motion only when it
     explains existing evidence; do not remove Lenis/GSAP globally or change
     unrelated sections. Experience/proposal keep their static behavior.
   - Expected files: affected opt-in attributes, a narrowly scoped shared motion
     change only if needed, regression tests when behavior changes, and design
     docs. Route section-local changes through one exact module ID at a time;
     `materiality` is a bounded entrance correction, not a full redesign.
   - Exit: entry text remains readable during forward/reverse scrolling, anchor
     entry, and reload at mobile/desktop widths. Live reduced-motion changes
     still tear down and restore smooth scrolling correctly. Shared changes
     pass the complete quality gates.

4. **Revise `programme` composition — implemented; continuous visual review passed.**
   - Use `build-landing-section programme`. Revise its storyboard/brief before
     layout code. Reduce the repeated card-and-introduction cadence after
     process; test a denser premises register using the existing complete copy.
   - Preserve buildings, unverified area markers, masterplan then axonometry,
     and the final inset handoff to experience. Keep process as read-only context.
     Do not move drawings or copy across the source order without recording the
     revised contract first.
   - Expected files: `programme-section.tsx`, its storyboard reference, module
     profile, affected design docs, and changelog. Content utilities/tests change
     only if their behavior actually changes.
   - Exit: continuous process → programme → experience review at 320/768/1440,
     complete content in both locale shapes, reduced/no-JavaScript reading,
     no overflow, and an entry that is no longer interchangeable with process's
     closing card grid. Record first-drawing distance as comparison evidence,
     not an instruction to shorten every gap.

5. **Revise `proposal` explanation and accessible figures — implemented; keyboard/structure verified, full screen-reader use pending.**
   - Use `build-landing-section proposal`. Establish how a mobile reader can
     understand the silos diagram and its existing explanation together.
     Evaluate readable enlargement or a documented content arrangement before
     adding sticky behavior, controls, duplicate paragraphs, or new prose.
   - Preserve the current source order until a revised brief explicitly defines
     any redistribution of existing copy. Do not split the silos paragraph into
     invented explanatory steps or infer a walked connection between scenes.
   - Keep all seven scene identities, four space descriptions, the three pending
     technical reservations, and the halls' comparative role. Expose each pending
     technical description once in assistive reading. Review the dark entry
     from experience and the technical handoff to materiality in context.
   - Expected files: `proposal-section.tsx`, a small interaction boundary only
     if justified, storyboard, module profile, affected design docs, and changelog.
     New controls require translated names, keyboard/touch operation, focus
     handling, and complete static alternatives.
   - Exit: legible mobile explanation, preserved evidence and provisional states,
     no duplicate technical descriptions in the accessibility tree, and actual
     keyboard/screen-reader review of any new behavior. Record each state not
     available for verification rather than claiming completion.

6. **Re-audit and validate comprehension — technical audit passed; readers deferred by user and full screen-reader sign-off pending.**
   - Run `audit-landing-flow` read-only for `programme → proposal`, with process
     and materiality context. Compare the same boundaries and measurements with
     this baseline. Apply any further remediation through one exact module ID.
   - Review Spanish continuous reading at 320/768/1440 and reserved English
     layouts at 320/1440; cover JavaScript on/off, normal/reduced motion, live
     preference changes, keyboard anchors, and delayed/blocked media. Inspect
     screenshots as well as geometry and DOM results.
   - Independent reader responses are explicitly deferred until the end of the
     technical batch at the user's request (2026-11-29). When that review opens,
     ask what each transition explains and which circulation
     claims remain provisional. Record their actual answers, device/viewport,
     version, and confusion. Include a full keyboard/screen-reader pass; keep
     these gates open if participants or tools are unavailable.
   - Exit: F1–F5 are individually resolved or explicitly deferred with a reason,
     measured evidence supports the decisions, canonical docs/changelog reflect
     the implementation, and `pnpm lint`, `pnpm typecheck`, `pnpm test`,
     `pnpm test:coverage`, and `pnpm build` pass. Separate technical remediation
     from reader-comprehension approval and publication readiness.

7. **Prepare the next section plan — completed, 2026-11-29.**
   - The original remediation ended at Step 6. The user requested a continuation
     plan; [closing sections](landing-page-closing-sections.md) covers
     `materiality → reflection → credits`, with the disabled model conditional.
   - Source inventory, file ownership, dependencies, proposed media budgets,
     section acceptance, and integration checks are documented. Implementation
     of these three section passes is pending; creating their plan does not
     claim they are completed. Reader responses remain deferred to the end.

### Preserved boundaries and completion tracking

Throughout the sequence, retain manifest order, visibility, navigation, asset IDs,
unresolved decisions, and both locale shapes. `journey-circulation` and technical
drawings remain pending until evidence is supplied. Experience's successful
typographic composition is review context, not a default redesign target.
English editorial translation, factual approval, image rights/credits, PDF,
contact details, and physical-model publication remain separate work.

The main risks are detail loss during optimization, repeated alternatives or
JavaScript dependence in error states, source-order drift when bringing text
closer to images, and confusing visual review with comprehension approval.
Address each risk in the corresponding package's exit checks. Keep persistence
deferred until the existing same-evidence/content gate is met; this plan does
not reopen that experiment.


### Execution record — media exports, 2026-11-28

Step 1 is implemented in the working tree, based on `041b75f`; no commit or index
change was made because the user already had the planning documents staged.
`programme` sources were integrated and regenerated first, then `proposal`.
The [provenance record](../assets/spatial-flow-media.json) retains original paths,
SHA-256 hashes, output sizes, embedded raster dimensions, and export settings.
Originals and vector structure are unchanged. All nine derivatives satisfy the
per-file budgets and total 5.79 MiB, down from 128.18 MiB (about 95.5% smaller).
`pnpm media:optimize --check` verified deterministic regeneration for all nine.

Production Chromium loaded all nine derivatives at 320 and 1440×900 without
JavaScript and with reduced motion, with zero horizontal overflow. Combined
transfer was 3,804,751 bytes (3.63 MiB) in each fresh context. Mobile and desktop
figures were captured; the masterplan, silos detail, and theatre exterior were
visually compared with the baseline. The masterplan/public-space browser pilot
retained the source appearance and annotations. No mobile-network latency claim
is made. The production build passed. Asset budget/provenance regression tests
passed; full checks are repeated as the subsequent media behavior work lands.

Existing source order, image identities, approved selection states, pending
technical/circulation slots, credits, catalogs, and section composition remain
unchanged by Step 1. Image rights and detailed mobile drawing reading remain
separate gates. See [media delivery](../features/landing-media-delivery.md).


### Execution record — technical closure and continuation, 2026-11-29

Steps 2–5 are implemented in the working tree based on `041b75f`. Step 6's
technical integration audit passed. The [complete review](../reviews/spatial-flow-2026-11-29.md)
records F1–F5 individually, the tested visual grammar and boundaries, and all
limitations. Programme's premises now occupy about 489 px at 320; its first
drawing starts at 2,071 px. The intact silos explanation now follows its drawing
with a native enlarged reading instead of remaining detached after the halls.

Final production verification covered twenty locale/viewport/JavaScript/motion
cases, four keyboard enlargement cases, six failed/delayed-media cases, ten
short-height responsive checks, anchor reload/navigation, accessible structure,
and emulated touch scrolling without JavaScript. Mobile, tablet, and desktop
screenshots were inspected through both passage boundaries. Emulation does not
replace physical-device or full screen-reader review.

The re-audit exposed a Lenis native-scroll callback surviving `destroy()`;
calling public `stop()` first prevents delayed class resurrection. Two regression
tests and real preference-switch checks cover the fix. Mobile full-bleed image
captions also retain the 20-pixel reading inset. `pnpm lint`, `pnpm typecheck`,
`pnpm test` (56 tests), `pnpm test:coverage`, and `pnpm build` passed after the
final source changes. Coverage still measures routing only.

No reader answers have been collected or fabricated. Independent readers were
deferred by the user until the end; full screen-reader use remains pending.
Record actual version, viewport/device, answers, confusion, and provisional-claim
recognition when these gates open. Technical closure does not approve
comprehension, facts, translation, rights, credits, circulation, or publication.
The requested Step 7 is the new closing-sections plan, with source inventory
prepared and individual implementation passes still pending.
