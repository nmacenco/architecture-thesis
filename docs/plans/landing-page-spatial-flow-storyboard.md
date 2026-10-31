# Spatial flow storyboard

> Status: static study prepared; initial browser review complete; proposal application baseline implemented, comprehension and application browser review pending · 2026-10-31

This is the first deliverable of the [spatial flow plan](landing-page-spatial-flow-prototype.md). It studies `programme → experience → proposal` together before changing one application module at a time. The `proposal` module now follows this static baseline; the other two passage modules remain unchanged by that implementation.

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
| Proposal entry and image sequence | Complete source order; image labels are not renumbered as experience stops | A compact title rail and body precede the public-space image on the inherited edge; the theatre exterior expands to full width; silos and hall are inset; three performance rooms share a concluding row | The dark background remains a deliberate change of evidence. Entry spacing is shortened, but whether the boundary still feels like a reset needs reader review. |
| Proposal exit | All descriptions and pending drawings remain after the image sequence | Descriptions form two columns and technical reservations form a compact three-column register | The technical slots lead into materiality rather than falsely treating the last interior render as the section exit. |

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
- Next module: `$build-landing-section proposal`, using the static composition and retaining the neighboring sections as review context. Keep implementation changes limited to that ID and its necessary dependencies; do not transfer the entire storyboard into the application at once.
