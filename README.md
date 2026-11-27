# Tapza Care — React Native assignment

A polished Expo + React Native + TypeScript patient-app slice for Tapza Clinic. The backend is mocked in-process, so the app works without a server.

## Run locally

1. Install Node.js LTS and Android Studio (Android SDK + emulator), or install Expo Go on an Android phone.
2. Extract the project and run:
   ```bash
   npm install
   npx expo start
   ```
3. Press `a` to open an Android emulator, or scan the QR code with Expo Go.
4. Run `npm run typecheck` and `npm test` for static checks and tests.

> Expo SDK 54 is pinned in `package.json`. If your local Expo CLI reports a package mismatch, run `npx expo install --fix` and commit the resulting lockfile.

## Features

- Config-driven home: ordered sections, per-section color/gradient backgrounds, normal and Diwali configs, runtime switch in the header or Profile.
- Safe renderer: supported types render via a registry-style switch; unknown types return `null`.
- Config resilience: validates the response, caches the last good config in AsyncStorage, and shows a retryable warning when remote config fails.
- Booking: doctor selection, seven-day date picker, availability, selectable slots in a modal bottom sheet, optimistic pending state, mock reconciliation, 409 conflict handling and success state.
- Prescriptions: list, detail view and morning/afternoon/night dose checkmarks.
- Admin/demo controls: Profile exposes festival theme, forced failures and latency presets.
- Localization foundation: English, Hindi and Telugu labels.

## Folder structure

- `src/data`: normal/festival config and realistic Hyderabad doctor/prescription fixtures.
- `src/services`: mock endpoints, config validation and last-good-config cache.
- `src/theme`: design tokens derived from the remote theme.
- `src/components`: reusable screen, section shell and section renderer.
- `src/screens`: Home, Booking, Prescriptions, Prescription detail and Profile.
- `src/state`: app-level state and API/config lifecycle.
- `src/navigation`: bottom tabs and detail/booking stack.
- `src/i18n`: translation dictionary.
- `__tests__`: focused config, renderer coverage and booking state tests.

## Architecture decisions

- Expo managed workflow for quick reproducible setup and Android delivery.
- Typed in-process mock API models the requested GET `/config`, GET `/doctors`, GET `/slots`, POST `/bookings`, and GET `/prescriptions` contracts.
- The mock supports latency and failure injection. Booking returns a 409-style error for a slot that has already been taken.
- Theme colors come from the config; spacing, radii and typography are centralized in tokens. Components avoid literal color definitions except white text over a known dark hero surface and neutral system overlays.
- React Native Animated is used for section entrance and collapsing header. Horizontal lists use ScrollView for small curated content; larger prescription lists can be migrated to FlatList as data grows.

## What was cut and why

- Offline booking queue and background sync: needs durable queue semantics and connectivity reconciliation beyond the first slice.
- OS local notifications: requires permission UX, notification scheduling and Android channel configuration; dose tracking is included.
- Deep links, shared-element transitions and Detox/Maestro: deferred to keep the core flows complete and reviewable.
- Production backend/authentication: assignment explicitly asks to mock backend.
- Remote image upload/admin authoring: the demo switch selects two bundled remote-config-shaped objects; a real admin CMS is outside this slice.

## Honest status / time

This is a runnable first-slice implementation, not a production clinical product. Validate package compatibility with your installed Android toolchain before recording the final demo. Time spent should be filled in honestly by the candidate after running and reviewing the project.

## Demo checklist

1. Open Home and show the everyday layout.
2. Toggle `Diwali` and show the changed theme, banner copy, section order and offers.
3. Open Profile, enable forced failures, return Home and pull to refresh to show cached content remains available.
4. Turn failures off, open Booking, choose doctor/date/slot and confirm.
5. Turn failures on before confirmation to show error recovery; turn them off and complete a booking.
6. Open Prescriptions, select a prescription and mark a morning/afternoon/night dose taken.

## Android APK / repository submission

Create an installable build after validating the app on your machine:

```bash
npx expo prebuild --platform android
cd android
./gradlew assembleRelease
```

On Windows use `gradlew.bat assembleRelease`. The APK is produced at `android/app/build/outputs/apk/release/app-release.apk` (signing configuration may be required). Publish it as a GitHub Release asset and add the release URL here. Screenshots and a 2–3 minute real-device demo should be added under `/docs` after recording. Do not claim an APK or demo is attached until you have generated and tested it.
