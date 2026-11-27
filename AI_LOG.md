# AI_LOG.md

## Prompts that shaped the implementation
- “Build the first slice of Tapza Care: a Zepto-style config-driven home, booking flow, prescriptions and medicine reminders using React Native + TypeScript.”
- “Make the normal-day and Diwali home layouts remotely switchable at runtime, with per-section backgrounds and unknown section types safely skipped.”
- “Add a mock API with configurable latency and forced failures; preserve the last good config and keep screens usable.”
- “Use Indian clinic content, INR pricing, accessibility-friendly tap targets and a Hindi/Telugu localization foundation.”

## Decisions and rejected approaches
- Chose Expo managed workflow to make Android setup and reviewer onboarding quick; rejected a bare native setup because this slice does not need custom native modules.
- Chose a small typed mock API over json-server/MSW so the assignment runs offline with no separate backend process.
- Chose React Native Animated for the collapsing header and section entrances to keep animation dependencies light; rejected a large animation-heavy home feed.
- Chose a native Modal bottom sheet with a clear drag/close affordance rather than adding a third-party sheet package to reduce setup risk.
- Unknown section types return `null`; malformed remote configs are rejected and the last good config is retained.

## Known limitations
- The booking demo reconciles optimistic local state with the mock API, but pending bookings are not persisted to an offline queue.
- Reminder dose checkmarks are local app state; OS push/local notifications are not wired in this first slice.
- Hindi and Telugu strings establish the i18n layer, but not every content value supplied by remote config is translated.
- Hero parallax and a production-grade gesture-driven bottom sheet can be added in a follow-up; current home uses a collapsing header and animated section entrances.
