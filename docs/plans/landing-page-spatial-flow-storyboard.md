# Spatial flow storyboard

> Status: static study prepared; initial browser review complete; proposal and experience rhythm revisions implemented, independent comprehension pending · 2026-11-28

This is the first deliverable of the [spatial flow plan](landing-page-spatial-flow-prototype.md). It studies `programme → experience → proposal` together before changing one application module at a time. The three modules follow this baseline with the dated remediation briefs below; the programme exit was shortened after the first application browser audit.

## Review artifact

Open the [responsive static storyboard](../prototypes/spatial-flow/index.html) in a browser at 320 and 1440 CSS pixels. It loads the original approved assets through relative local paths and needs no server, JavaScript, external fonts, or network service. The annotation checkbox exposes design notes without interrupting the default continuous reading. Its English review chrome is documentation; the Spanish thesis content is a verbatim catalog snapshot, not new editorial copy.

The [stylesheet](../prototypes/spatial-flow/storyboard.css) is isolated from the application. Regenerate the HTML from the current manifest and Spanish catalog with:

```bash
python3 docs/prototypes/spatial-flow/generate.py
```

The generator reads existing text and asset records; it does not write the catalogs or manifest. `data-copy`, `data-asset`, and `data-status` attributes make the snapshot traceable. The artifact is an implementation reference, not a second content provider or a public route.

## Source order and scope

The complete three-section content is present in this order:

1. `programme`: heading and body; premises; buildings; pending area facts; masterplan; axonometry.
2. `experience`: heading; editorial-review marker; body; groups; ordered conceptual stops; pending circulation figure.
3. `proposal`: heading and body; editorial-review marker; public space; silos image and intact silos description/enlargement; remaining five images; three hall descriptions; three pending technical-drawing figures.

The preceding process principles and following materiality introduction/systems register are explicit boundary excerpts, not redesigned full sections. No section or asset is enabled, removed, reordered, or approved by this study.

## Composition and handoffs

| State | Mobile study | Desktop study | Intended continuity |
| --- | --- | --- | --- |
| Programme entry and register | Single column; compact premises and building ledger before pending facts | Introduction remains a single editorial group; premises span four columns and buildings share a row with facts | Process principles lead to concrete uses without another viewport-sized cover. |
| Programme exit | Masterplan, then axonometry, both fully contained | Full masterplan followed by an inset axonometry | The axonometry is the final evidence anchor. No masterplan is falsely described as the immediate boundary. |
| Experience entry | Smaller heading immediately follows the drawing sequence | Heading, groups, stops, and circulation figure inherit the axonometry's left edge | Building names and recognizable silos carry orientation into the human account without a traced route. |
| Experience sequence and exit | Compact urban thresholds, larger building names, then Hall/Salas; a small 16:9 pending thumbnail beside its existing description | Three threshold columns, two larger building columns, then two closing columns on the inherited edge; the captioned pending reservation is at most 36rem wide | Typographic hierarchy varies the conceptual reading without tracing a route. The compact reservation retains the missing circulation evidence before the dark field. Implemented only in `experience` on 2026-11-28. |
| Proposal entry and image sequence | Complete source order; broad public-space/theatre views, contained silos sheet, inset hall, then compact room comparisons | A compact title rail and body precede public space on the inherited edge; silos start at the left margin, the theatre expands, the hall steps inward, and three rooms share a row | The dark background remains a deliberate change of evidence. Entry spacing is shortened, but whether the boundary still feels like a reset needs reader review. |
| Proposal exit | Three hall descriptions follow the images; the silos pair is adjacent to its sheet; small technical reservations close the module | Hall descriptions form two columns; the captioned reservations form three columns from 1280 pixels | The technical slots lead into materiality rather than falsely treating the last interior render as the section exit. |

The study reduces repeated introductory scale and spacing while retaining semantic headings. It does not claim that alignment alone establishes narrative continuity. In particular, the circulation placeholder and dark background remain potential interruptions to examine in continuous reading.

## Persistence experiment disposition

The original 2026-11-01 disposition below records the then-current source order.
The 2026-11-28 remediation moves the whole silos pair next to its sheet, without
creating multiple explanatory states. Persistence remains deferred, not rejected
for the project as a whole.

| Candidate state | Existing reference | Visible evidence | Gate result |
| --- | --- | --- | --- |
| Recognize recovered silos | `landing.proposal.route[1]`, `landing.proposal.assets.silos.alt` | `proposal-silos` detail drawing | A valid scene label and alternative, but not a distinct explanatory step. |
| Understand sound and immersive uses | `landing.proposal.spaces[3].description` | Named uses within the same detail drawing | Supported in the combined description; that description belongs after all seven images and the three hall descriptions in the then-current source order. |
| Understand the microtheatres and restaurant relationship | The same `landing.proposal.spaces[3].description` | Microtheatre labels and restaurant context in the drawing | A second relationship is available, but not a separate existing narrative step at the earlier image position. Splitting or relocating the copy would need a documented content/source-order change. |

The original study kept that description intact in its existing position. It neither invents intermediate labels nor duplicates the paragraph beside the earlier drawing. A persistent field that merely replaces the seven images would not test the planned same-evidence hypothesis. If a later content arrangement establishes two source-supported explanatory states without compromising source order, compare the static and persistent readings using the plan's comprehension protocol.

The two route lists remain distinct: city and heritage access have no independent proposal image, and the final conceptual halls stop expands into three performance configurations. Those images do not establish a walk between the rooms. User-group circulation and `journey-circulation` remain unresolved.

## Review record and next step

- Chromium review at 320×900 and 1440×900, with JavaScript disabled and reduced motion enabled: all nine approved images loaded; all thirteen asset slots retained their identities and states; all 88 marked text fragments matched the Spanish catalog; no horizontal overflow was found. Boundary screenshots were inspected. This verifies the static artifact, not a Next.js implementation or future scroll behavior.
- Reader comprehension, keyboard/assistive-technology review, `/en`, media failure, and future persistence remain unverified.
- Embedded drawing legends are not guaranteed legible at 320 pixels. The existing catalog alternatives and adjacent text remain available; this does not resolve missing detailed editorial explanations.
- The 2026-11-01 revision below supersedes the original proposal composition. The application and read-only experience re-evaluation are recorded in the spatial-flow plan. Experience was subsequently revised in its own module pass below. Next, review the full passage and collect independent reader-comprehension evidence; assistive-technology review remains open.

## Composition revision, 2026-11-01

The reader feedback reported understanding of the concept but little interest in
how elements were arranged along the scroll. Verbatim answers and viewport are
unavailable. This is motivation for a composition revision, not approval of either
boundary's comprehension. The subsequent read-only audit found seven repeated
mobile heading/image beats and three similar pending frames in proposal;
experience's uniform text register and pending frame remain a separate concern.

**Proposal brief (`update`, manifest ID `proposal`):** make the approved spatial
views tangible after experience's conceptual stops, then distinguish the three
performance configurations before handing the missing technical evidence to
materiality. Preserve heading/body/status, seven labelled images, four intact
space descriptions, and three drawing identities in their existing order.

- At 320 pixels, public space and the theatre exterior reach the viewport edges
  without cropping. The complete silos drawing stays in the reading column;
  the hall steps inward. This gives broad views more weight than detail evidence.
- The three performance images form consecutive compact rows with labels beside
  the images on mobile, then equal columns from 768 pixels. The shared geometry
  supports comparison, not a verified itinerary. Headings still precede images
  in the DOM, and no description moves beside an earlier scene.
- Three small 16:9 technical reservations follow the descriptions. Their existing
  manifest alternatives become visible captions, distinguishing plans, sections,
  and elevations without inventing titles or sources. They remain stacked until
  1280 pixels, when all three fit across the closing register.
- Public space inherits the preceding reading edge on desktop; the theatre view
  broadens the field and the hall returns inward. The dark field remains; the
  pending circulation frame and contrast at entry still need reader evaluation.
  The closing register points toward materiality's systems without modifying it.
- This image-scale and comparison composition is specific to proposal's evidence;
  experience's conceptual list or materiality's system descriptions could not be
  substituted without changing its layout. No motion, persistence, new copy,
  source approval, or circulation connection is introduced.

The revised static artifact was checked in Chromium at 320×900 and 1440×900
before application changes: all nine approved images loaded, all thirteen asset
identities/states and 88 catalog text fragments remained, and neither width
overflowed horizontally. Full-passage screenshots were inspected. This record
validates the artifact composition and content preservation, not comprehension.

## Experience composition revision, 2026-11-28

**Brief (`update`, manifest ID `experience`):** turn the programme axonometry's
building register into a human reading, then hand the conceptual sequence to
proposal's actual views. The diagram has no source; typography, not a simulated
map, must carry this section. Preserve the existing title, editorial marker,
complete body, five user groups, seven ordered stops, and `journey-circulation`.

- Keep the white field and inset desktop edge inherited from the axonometry.
  User groups remain a quiet, wrapping register without route assignments.
- Give the three urban/entry labels a compact opening cadence. Enlarge Silos and
  Nave Teatro as the named buildings already introduced by programme; Hall and
  Salas form a smaller closing pair. One ordered list retains catalog order:
  mobile stacks thresholds and buildings before the closing pair; desktop uses
  three threshold columns, two building columns, then two closing columns.
  These are typographic groupings, not verified adjacency, distances, travel
  time, or a mapping between user groups and routes. No connector is drawn.
- Keep a compact 16:9 pending thumbnail beside its existing translated
  description at every width, rather than the former 4:5 mobile reservation.
  Keep the pending label and media alternative. An eventual approved diagram
  uses a larger, contained 16:9 frame; the thumbnail is a pending-state treatment.
- Preserve the existing semantic order (heading, editorial marker, body, groups,
  stops, figure), no-JavaScript reading, and reduced-motion behavior. No new
  copy, imagery, animation, approval, or neighboring application change.

Unlike programme's measured ledger or proposal's comparative images, this
composition is organized by the names in the conceptual account. It cannot
accept either neighbor's media without reconsidering its layout. The compact
reservation aims to reduce interruption before the dark field; reader
comprehension of that transition remains unapproved.

## Programme remediation brief, 2026-11-28

`update`, exact manifest ID `programme`; process and experience are read-only
composition context. Its job remains organizing uses and quantities before the
human account. Keep the complete semantic sequence: heading/body, four premises,
six buildings, pending area facts, masterplan, then axonometry.

Replace the four tall premises cards with a compact ruled register: category and
its intact explanation share a row from 640 pixels; narrow mobile stacks each
category with its explanation using short spacing. This preserves the categories
without imitating process's three closing panels. Tighten the introduction and
register-to-drawing intervals rather than deleting any explanation or moving the
last axonometry. Desktop keeps a broad heading, ledger/facts relationship, full
masterplan, and inset axonometry. Both drawings have optimized web derivatives
and persistent alternatives. Their final edge and short exit into experience
remain intact. No new copy, route, crop, order, approval, or interaction.

Normal and reduced motion use the same static entry. Only programme's opt-in
reveal is removed in this pass; materiality's boundary correction is separate.
This named-use ledger cannot exchange media with process's staged diagrams or
experience's conceptual sequence without changing its composition.


## Materiality boundary motion correction, 2026-11-28

Exact manifest ID `materiality`: remove only its opt-in to the global whole-section
reveal. Its title, systems/acoustic registers, images, spacing, order, and states
stay unchanged. The proposal-to-materiality boundary must expose readable text
throughout entry in normal as well as reduced motion. This is a bounded shared-flow
correction, not an additional composition pass. The global coordinator remains
for other opted-in content.

## Proposal remediation brief and source-order revision, 2026-11-28

`update`, exact manifest ID `proposal`; experience and materiality remain boundary
context. Keep the seven scenes, three pending technical identities, and all four
space descriptions. Preserve image order and the rooms' comparison layout.

The silos paragraph is currently separated from its sheet by the remaining
five scenes and three hall descriptions. In this pass, move that one complete
existing `landing.proposal.spaces[3]` name/description pair immediately after the
silos figure's caption. Leave `spaces[0..2]` together after the three performance
images. Do not duplicate or split any paragraph, change its wording, or treat
image order as verified circulation. Resolve the fourth source item before
filtering malformed collections so an absent earlier description cannot shift
another room's explanation into the silos position. Empty English collections
keep the figure and control without an empty description list.

Revised semantic order: heading/body/status; public-space image; silos image,
existing alternative, intact silos description, optional enlargement; theatre,
hall, and three performance images; three hall descriptions; pending technical
register. This explicitly supersedes the earlier all-descriptions-after-scenes
contract for the silos pair only. The bounded persistence experiment stays
closed: this is a single adjacent explanation, not multiple explanatory states.

Provide a native `details`/`summary` enlargement with an internally scrollable
1,280-pixel diagram. Keyboard users can open it and focus/scroll the labelled
region; touch users can pan it. It works without JavaScript and introduces no
focus trap or modal. The duplicate enlarged image is decorative for assistive
reading because the original alternative and adjacent paragraph already convey
its meaning. Summary/instructions belong in both catalogs. Keep overflow inside
the panel, cap its height, and retain the complete static explanation when closed.
Only a valid approved/candidate-preview source enables enlargement; a missing
source must not present an unusable control. Native browser zoom remains possible.
