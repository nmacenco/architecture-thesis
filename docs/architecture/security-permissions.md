# Security and permissions

The landing page is public and has no authentication, accounts, or mutations. It handles no secrets, tokens, or personal information.

External links and future assets must use explicit destinations, and images must include suitable alt text. If a form, API, or private area is added, document permissions, input validation, and the session model here before implementation.

## Inline boot script (2026-12-05)

The root layout runs one inline script in `<head>` (`motionBootScript` in
`src/components/story/motion-preference.ts`): it reads the visitor's motion
opt-in from `localStorage` (`tomba-motion`) and the reduced-motion preference,
and sets `data-motion` on `<html>` before the first paint. It is a constant
string with no input, no network access and no personal data; the stored value
is only `"full"`. There is no Content Security Policy today; if one is added,
allow this script by hash. See the
[motion opt-in ADR](../decisions/2026-12-05-motion-opt-in.md).
