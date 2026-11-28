# Spatial flow storyboard

> Status: static study prepared; initial browser review complete; proposal rhythm revision implemented, independent comprehension pending · 2026-11-01

This is the first deliverable of the [spatial flow plan](landing-page-spatial-flow-prototype.md). It studies `programme → experience → proposal` together before changing one application module at a time. The three modules now follow this static baseline; the programme exit was shortened after the first application browser audit.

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
2. `experience`: heading and body; editorial-review marker; groups; ordered conceptual stops; pending circulation figure.
3. `proposal`: heading and body; editorial-review marker; seven approved images; four space descriptions; three pending technical-drawing figures.

The preceding process principles and following materiality introduction/systems register are explicit boundary excerpts, not redesigned full sections. No section or asset is enabled, removed, reordered, or approved by this study.

## Composition and handoffs

| State | Mobile study | Desktop study | Intended continuity |
| --- | --- | --- | --- |
| Programme entry and register | Single column; compact premises and building ledger before pending facts | Introduction remains a single editorial group; premises span four columns and buildings share a row with facts | Process principles lead to concrete uses without another viewport-sized cover. |
| Programme exit | Masterplan, then axonometry, both fully contained | Full masterplan followed by an inset axonometry | The axonometry is the final evidence anchor. No masterplan is falsely described as the immediate boundary. |
| Experience entry | Smaller heading immediately follows the drawing sequence | Heading, groups, stops, and circulation figure inherit the axonometry's left edge | Building names and recognizable silos carry orientation into the human account without a traced route. |
| Experience exit | The pending circulation figure retains its existing provisional 4:5 frame and translated description | The pending frame remains 16:9 on the inherited edge, with a proposed 30rem maximum width | The smaller reservation reduces the blank interruption without removing the placeholder. This is a storyboard proposal, not a change to the application contract. |
| Proposal entry and image sequence | Complete source order; broad public-space/theatre views, contained silos sheet, inset hall, then compact room comparisons | A compact title rail and body precede public space on the inherited edge; silos start at the left margin, the theatre expands, the hall steps inward, and three rooms share a row | The dark background remains a deliberate change of evidence. Entry spacing is shortened, but whether the boundary still feels like a reset needs reader review. |
| Proposal exit | All descriptions remain after the images, followed by small technical reservations beside their existing alternatives | Descriptions form two columns; the captioned reservations form three columns from 1280 pixels | The technical slots lead into materiality rather than falsely treating the last interior render as the section exit. |

The study reduces repeated introductory scale and spacing while retaining semantic headings. It does not claim that alignment alone establishes narrative continuity. In particular, the circulation placeholder and dark background remain potential interruptions to examine in continuous reading.

## Persistence experiment disposition

The first implementation should use the static `proposal` baseline. Persistence is deferred at this storyboard gate, not rejected for the project as a whole.

| Candidate state | Existing reference | Visible evidence | Gate result |
| --- | --- | --- | --- |
| Recognize recovered silos | `landing.proposal.route[1]`, `landing.proposal.assets.silos.alt` | `proposal-silos` detail drawing | A valid scene label and alternative, but not a distinct explanatory step. |
| Understand sound and immersive uses | `landing.proposal.spaces[3].description` | Named uses within the same detail drawing | Supported in the combined description; that description belongs after all seven images and the three hall descriptions in the current source order. |
| Understand the microtheatres and restaurant relationship | The same `landing.proposal.spaces[3].description` | Microtheatre labels and restaurant context in the drawing | A second relationship is available, but not a separate existing narrative step at the earlier image position. Splitting or relocating the copy would need a documented content/source-order change. |

The study keeps that description intact in its existing position. It neither invents intermediate labels nor duplicates the paragraph beside the earlier drawing. A persistent field that merely replaces the seven images would not test the planned same-evidence hypothesis. If a later content arrangement establishes two source-supported explanatory states without compromising source order, compare the static and persistent readings using the plan's comprehension protocol.

The two route lists remain distinct: city and heritage access have no independent proposal image, and the final conceptual halls stop expands into three performance configurations. Those images do not establish a walk between the rooms. User-group circulation and `journey-circulation` remain unresolved.

## Review record and next step

- Chromium review at 320×900 and 1440×900, with JavaScript disabled and reduced motion enabled: all nine approved images loaded; all thirteen asset slots retained their identities and states; all 88 marked text fragments matched the Spanish catalog; no horizontal overflow was found. Boundary screenshots were inspected. This verifies the static artifact, not a Next.js implementation or future scroll behavior.
- Reader comprehension, keyboard/assistive-technology review, `/en`, media failure, and future persistence remain unverified.
- Embedded drawing legends are not guaranteed legible at 320 pixels. The existing catalog alternatives and adjacent text remain available; this does not resolve missing detailed editorial explanations.
- The 2026-11-01 revision below supersedes the original proposal composition. The application and read-only experience re-evaluation are recorded in the spatial-flow plan. Next, address experience in its own module pass and collect independent reader-comprehension evidence; assistive-technology review remains open.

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
