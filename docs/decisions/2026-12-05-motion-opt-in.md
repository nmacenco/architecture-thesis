# Motion opt-in for visitors whose system reduces motion

- **Date:** 2026-12-05
- **Status:** accepted on 2026-12-05 (the user confirmed the notice with a
  button and agreed R1–R3 of the
  [prototype recovery plan](../plans/landing-page-prototype-recovery.md))
- **Amends:** [theatrical acts narrative](2026-12-03-theatrical-acts-narrative.md),
  "Behavior that holds across all acts"

## Context

The theatrical landing shows its complete static reading when the system asks
for reduced motion. On Windows that preference follows "Show animations"
(Settings → Accessibility → Visual effects), which many people turn off for
reasons unrelated to motion sensitivity. While reviewing the page, one of the
authors did not see the scroll scenes and only found the cause by asking. The
reduced version was working as designed, but nothing explained it.

## Decision

- When the system asks for reduced motion, the page keeps the reduced
  version and shows a fixed notice explaining why, with "Ver con
  animaciones" and a session dismiss.
- Choosing "Ver con animaciones" is remembered in `localStorage`
  (`tomba-motion`) for this site only. The act index then offers "Volver a la
  versión reducida", so the way back is always one click away.
- The opt-in only overrides reduced motion (R2). Scenes still need a
  1024×700 window. A desktop-wide window that is too short gets a notice
  suggesting a taller window or full screen, with no override (R3). Narrow
  windows get no notice: their linear reading is the designed one.
- A tiny inline script in `<head>` resolves `<html data-motion="full|reduced">`
  before the first paint (R1). The `scene` Tailwind variant and the scene CSS
  require `data-motion="full"`, so an opted-in page is laid out for the
  scenes from the start and never shifts on hydration. The script is a
  constant with no input and no network access.
- The global reduced-motion rule (instant transitions and animations) does not
  apply once the visitor opts in. The room spotlight and image fade-ins keep
  following the system preference.

## Alternatives

- **No notice (status quo).** The reduced version stays unexplained; visitors
  with animations off for unrelated reasons never see the scenes.
- **A notice without an opt-in.** It explains, but sends visitors to their
  operating system settings, which changes every other app too.
- **Ignore the preference.** It removes an accessibility safeguard for people
  who need it.
- **Apply the opt-in after hydration.** No inline script, but the page shifts
  from the static to the scene layout on every load for opted-in visitors.

## Consequences

- The repository has its first inline script (documented in
  [security and permissions](../architecture/security-permissions.md)); a
  future Content Security Policy must allow it by hash.
- `canAnimateScenes` receives the resolved mode; the controllers listen for
  `tomba-motion-change` and for live changes of the system preference.
- New catalog keys `landing.story.motion.*` in both locales (working copy).
