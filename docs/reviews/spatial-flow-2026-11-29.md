# Spatial-flow integration review — 2026-11-29

> Status: technical verification passed; independent readers deferred by user; full screen-reader sign-off pending

## Scope and version

Audited manifest range: `programme → experience → proposal`. The closing process
register and materiality introduction supplied enabled boundary context. The
physical model remained disabled. This is not an audit of all remaining sections
or a publication approval.

Evidence refers to the working tree derived from `041b75f` on
`feat/proposal-spatial-flow`, after the native-scroll cleanup and caption-inset
corrections. No commit or index mutation was made; the user already had planning
documents staged. Graph metadata was stale for these modules, so material code
claims used exact current source after coverage checks.

## Findings and dispositions

| Priority | Finding | Result and evidence |
| --- | --- | --- |
| High | F1: oversized visual delivery and unreadable failed images | Nine derivatives total 5.79 MiB instead of 128.18 MiB; recorded combined transfer is 3.63 MiB. Originals/vector structure remain intact. Persistent captions, readable native alternatives, and runtime error treatment passed blocked/delayed checks. Export budgets/provenance have regression tests. |
| Medium | F2: process/programme repeated card shell | Programme now uses compact ruled premises, not another tall card grid. At 320 px, premises decreased from about 805 to 489 px; first drawing starts at 2,071 px instead of about 2,540. Complete copy and final axonometry remain. |
| Medium | F3: detached, tiny silos explanation | The intact silos pair follows its sheet; explanation register starts 60 px after the image at 320, 42 px at tablet/desktop. Native enlargement provides a 1,280-pixel diagram with internal scrolling, a 65vh cap, translated instructions, and no JavaScript requirement. |
| Medium | F4: generic whole-section reveal | Programme/materiality opt-ins are removed; tested entries retain opacity 1 and no transform in normal and reduced motion. Other opt-ins are unchanged. |
| Medium | Additional lifecycle defect found during re-audit | A Lenis native-scroll timer could restore its root class after destruction. The coordinator now calls public `stop()` before `destroy()`. Two regression cases cover reduced-motion cleanup and unmount; real browser checks drain the delayed callback and retain the reduced-motion state. |
| Low | F5: repeated technical descriptions | Technical thumbnails are decorative, with one accessible status/description caption. Accessibility snapshots no longer expose a second simulated-image description. This is structural evidence, not full screen-reader approval. |
| Low | Full-bleed captions touched mobile viewport edges | Proposal's public-space/theatre captions now inherit the 20-pixel mobile reading inset; the images remain full bleed. Responsive checks confirm the inset below 640 px and no horizontal overflow. |

Evidence paths:

- [Programme composition](../../src/components/landing/programme-section.tsx)
- [Proposal composition and native enlargement](../../src/components/landing/proposal-section.tsx)
- [Media boundary](../../src/components/landing/landing-image.tsx)
- [Motion lifecycle](../../src/components/scroll-narrative.tsx)
- [Deferred-scroll regression](../../src/components/scroll-narrative.test.tsx)
- [Export provenance](../assets/spatial-flow-media.json)

## Visual grammar and transitions

| Module | Evidence, composition, and rhythm | Entry/exit and motion |
| --- | --- | --- |
| Programme | Existing four premises and six buildings form a measured register, followed by pending area facts, the full masterplan, and an inset axonometry. Reduced card height changes density without dropping content. | Process's closing panels now lead to ruled rows rather than an interchangeable panel grid. The final axonometry retains the short white-field handoff into experience. Static entrance. |
| Experience | Smaller heading, complete human account, wrapping groups, three typographic cadences, and compact circulation reservation. The figure is still visibly pending. | Axonometry alignment and building names provide a recognizable entry. The small reservation no longer supplies a viewport-sized pause before proposal. Static reading and no invented route. |
| Proposal | Broad views, complete detail sheet, inset hall, adjacent silos explanation, and deliberately comparable room images. Three small captioned technical reservations close the module. | The inherited image edge connects from experience despite a deliberate dark-field change. Technical reservations hand off to materiality's systems. Static sequence with optional native enlargement, no pinning. |

The three room frames repeat for a documented comparative purpose. The premise
register and building ledger repeat a compact classification grammar within one
section; this is distinct from repeating a complete neighboring section shell.
Replacing these three modules' content with a neighbor's evidence would require
substantial recomposition.

Reviewed transitions are more compact and evidence-specific. The dark proposal
entry still changes register and includes a substantial introductory paragraph;
independent readers must establish whether that boundary is understandable.
Alignment, shorter distance, and automated checks alone cannot establish it.

## Verification record

- Production Chromium: twenty distinct locale/viewport/JavaScript/motion cases.
  Spanish: 320, 768, and 1440×900; English reserved layouts: 320 and 1440×900;
  each covers JavaScript on/off and normal/reduced motion. All cases retained
  thirteen unique passage asset identities, stable 16:9 media frames, four
  correctly ordered Spanish space descriptions, valid empty English collections,
  and no horizontal overflow or page JavaScript errors. All nine meaningful
  images decoded successfully before checks.
- Continuous Spanish passage screenshots were inspected from process's closing
  register through materiality's introduction at mobile, tablet, and desktop.
  Geometry is supplemented by actual image and boundary inspection.
- Enlargement: Enter/Space opens/closes the native disclosure; Tab reaches the
  labelled region, arrow keys pan both axes, and Shift+Tab returns to the summary.
  These checks passed at 320/1440 with and without JavaScript. Overflow remains
  inside the panel; the duplicate image is excluded from assistive reading.
- Touch emulation at 375×812 without JavaScript opened the summary and panned
  the region horizontally without page overflow. This is not physical-device
  testing.
- Reload at the experience anchor and Enter navigation to proposal passed.
  Ten widths (320, 375, 639, 640, 767, 768, 1024, 1279, 1280, 1440) at a
  600-pixel height retained no horizontal overflow and correct caption insets.
- Live normal/reduced changes keep programme/materiality static, stop/restore
  Lenis, and retain the stopped state after delayed native-scroll work. A
  separate browser reproduction confirmed the former class resurrection and
  its absence after the fix. Fixed sleeps were replaced with state polling;
  the final checks additionally drain the known deferred callback.
- Four blocked-image cases (320/1440, JavaScript on/off) and two delayed-image
  cases passed. Frames retain geometry; captions stay visible; native failed
  alternatives have readable color without JavaScript, while the enhanced case
  exposes the existing translated unavailable treatment.
- `pnpm lint`, `pnpm typecheck`, `pnpm test` (56 tests), `pnpm test:coverage`,
  and `pnpm build` passed on Node 24. Coverage remains scoped to routing;
  this percentage does not establish component, visual, or accessibility coverage.

## Remaining evidence and handoff

Independent reader responses are deferred until the end of technical work at
the user's request. Full screen-reader use and physical touch devices remain
unverified; Chromium accessible structure and emulated input do not replace
those checks. English narrative remains reserved, not editorially translated.
Circulation, technical drawings, factual approval, rights/credits, PDF, and
contact decisions retain their existing unresolved status.

The current technical pass is ready for working-tree review. Continue with the
[closing-sections plan](../plans/landing-page-closing-sections.md), starting with
its scoped baseline/media pilot and then `materiality` alone. Do not enable the
model or extend persistence to make the next batch appear complete.
