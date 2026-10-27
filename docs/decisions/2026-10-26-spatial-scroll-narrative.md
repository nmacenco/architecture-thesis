# Spatial scroll narrative for Tomba

- **Date:** 2026-10-26
- **Status:** accepted direction; prototype pending

## Context

The implemented landing has distinct media and content within its sections, but several boundaries restart with a similar eyebrow, headline, body, and media arrangement. The available Spanish narrative, still in editorial review, describes a conceptual sequence from the city through the public space, heritage access, silos, Nave Teatro, hall, and performance rooms. The `experience-narrative` decision and the circulation diagram that would substantiate differentiated user journeys remain pending; acceptance of this design direction does not approve them.

The editorial goal is a continuous, spatial, human-centered account of the thesis. The user selected the visual-essay approach demonstrated by The Pudding as the direction for improving the landing flow.

## Decision

Use the visitor's movement through Tomba as the primary continuity device. Across selected adjacent sections, let the same piece of architectural evidence remain in view long enough for the narrative to change its meaning: context drawing to intervention, programme drawing to journey, journey stop to approved render. Preserve the existing manifest order and section identities.

Prototype this approach in `programme → experience → proposal` before extending it to the rest of the landing. A persistent visual field is appropriate only when consecutive steps genuinely explain one drawing, route, or spatial change. Other sections may use static transitions, scale changes, or shared alignments. Remove generic whole-section reveal motion where it does not explain content.

Use existing approved assets and catalog copy. Do not imply that a circulation route, heritage claim, or image right has been approved when it remains unresolved. Keep the pending circulation diagram identifiable until approved evidence is available. The full sequence must be readable in semantic source order without JavaScript, at 320 CSS pixels, and with reduced motion; desktop persistence is an enhancement.

## Alternatives considered

- Continue polishing each section separately. This preserves local variety but does not address repeated visual resets across boundaries.
- Apply one sticky visual or animation to every section. This would produce another template and make motion decorative.
- Build a 3D walkthrough. The current evidence and accepted SVG-first architecture do not justify a new runtime or an invented spatial model.

## Consequences

The next design gate is a storyboard and a bounded prototype with explicit entry, changing evidence, and handoff states. The prototype must be judged in continuous mobile and desktop scroll sequences, including reduced motion, before the pattern spreads. It may require narrow client behavior for step changes, but the server-rendered reading remains complete.

## References

- [The Pudding: Easier scrollytelling with position sticky](https://pudding.cool/process/scrollytelling-sticky/)
- [The Pudding: Responsive scrollytelling best practices](https://pudding.cool/process/responsive-scrollytelling/)
- [W3C: Understanding animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions)
