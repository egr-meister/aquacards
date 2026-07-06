# AquaCards

AquaCards is a calm, offline, manual water tracker for Android built with React Native and Expo. Instead of one generic counter, the day is split into four time-of-day cards — Morning, Afternoon, Evening, and Night — and every drink is added to the card that matches the moment. The result is a structured daily water journal.

## Features

- Four daily time-period cards: Morning (06:00–11:59), Afternoon (12:00–16:59), Evening (17:00–20:59), Night (21:00–05:59)
- Per-period totals, entry counts, and share of the daily goal
- Compact full-day summary with remaining amount and goal-reached state
- Quick add glass presets (Small Glass 150 ml, Regular Glass 250 ml, Large Bottle 500 ml)
- Customizable glass preset names and amounts
- Custom amount input with period selection and optional label
- Daily journal grouped by period with edit/delete actions
- History of past days as a collection of day cards with four mini period bars
- Gentle in-app reminder cards by period
- Edit and delete water entries (date, time, period, amount, label)
- Reset day with confirmation
- Compact mode
- Everything stored locally with AsyncStorage

## Manual Tracking Disclaimer

**AquaCards is a manual water tracker. It does not detect drinking automatically and does not connect to Health Connect, Google Fit, sensors, or wearable devices.**

Water entries are added manually. There is no automatic water detection of any kind.

## Non-Medical Disclaimer

AquaCards is a practical wellness-style tracking utility. It is not a medical app. It does not provide medical advice, does not diagnose dehydration or any condition, and does not make treatment or sport-performance claims. The daily goal is only a personal tracking target.

## Offline-First

AquaCards is fully offline. There is no backend, no cloud sync, no account registration, no external API, no analytics, no ads, and no payments. The app works fully in airplane mode.

## Permissions

The app requests **no runtime permissions** and its manifest contains **no INTERNET permission** (it is explicitly blocked via `android.blockedPermissions` in `app.json`). There is no internet, location, camera, microphone, contacts, storage, files, notifications, calendar, alarms, activity recognition, body sensors, Google Fit, Health Connect, or wearable device access.

- **No sensors** — the app never reads any device sensor.
- **No Google Fit** — no Google Fit SDK is included.
- **No Health Connect** — no Health Connect SDK is included.
- **No wearable integration** — no watch or wearable SDKs are included.
- **No notification permission** — reminders exist only inside the app.

## In-App Reminders

**AquaCards uses in-app reminder cards only. It does not send system notifications.**

When the app is open, it checks the current time period and today's progress and may show a calm reminder card inside the current period card:

- Morning: after 10:00 with nothing logged — "Morning is almost over. Add any drinks you had."
- Afternoon: after 15:00 with progress below 40% — "You can add your afternoon drinks here."
- Evening: after 19:00 with progress below 70% — "Evening card is ready for anything you missed."
- Night: after 21:00 with the goal not reached — "Review your day and add any drinks you forgot."

Reminders work only while the app is open. They never run in the background, never use alarms, and never appear as phone notifications. Each period reminder can be toggled individually, plus a master switch. No `expo-notifications`, no background tasks, no alarm manager, no calendar integration, no FCM, no push tokens.

## The Four Time-of-Day Water Cards Layout

The layout is deliberately different from typical water trackers. It is not a circular ring tracker, bottle tracker, jar tracker, tower tracker, planet tracker, drop grid, timeline, spreadsheet logbook, or generic dashboard. There is no mascot header and no vertical stack of identical navigation buttons.

The home screen is a structured daily card board: a compact header with the app title and settings icon, a compact day summary, and four large tinted period cards — sunrise yellow for Morning, sky blue for Afternoon, lavender for Evening, deep navy for Night. The card matching the current device time is highlighted with a "Now" chip. Each card carries its own quick add chips, custom amount shortcut, entry count, share of the daily goal, and a small progress strip.

## Period Progress

Each period's share is calculated against the daily goal:

```
periodSharePercent = periodTotalMl / dailyGoalMl * 100
```

The daily goal remains the single main goal; period cards show their contribution to it.

## Daily Goal

Default goal is 2000 ml (used automatically if the stored goal is missing or invalid). The goal must be greater than 0 and must not exceed 10000 ml. When the day total reaches the goal, the summary shows a calm "Goal reached" state — no confetti, no prizes, no rewards.

## Glass Presets

Three quick-add presets ship by default: Small Glass 150 ml, Regular Glass 250 ml, Large Bottle 500 ml. Names and amounts are editable (name non-empty, amount between 1 and 5000 ml). **Preset changes apply to future entries only** — existing entries keep their original amounts.

## Custom Amount

Any amount from 1 to 5000 ml can be added with a chosen period and an optional label. Opening the custom screen from a period card preselects that period; otherwise the current period is inferred from the local time.

## Daily Journal

The journal shows all entries of a selected day grouped under Morning / Afternoon / Evening / Night headers, with per-period totals and counts. Entries show time, amount, label, and source, and can be edited or deleted. The journal is local only.

## History

History lists previous days in reverse chronological order as day cards: date, total vs. goal, progress percentage, goal-reached state, entry count, and a four-bar mini period breakdown. Tapping a card opens the full day detail with edit, delete, and reset-day actions.

## Local Storage

All data lives in AsyncStorage on the device: water entries, daily goal, glass presets, reminder settings, onboarding flag, and app settings. Data survives restarts. Loading merges stored data with defaults and tolerates empty storage, missing fields, and corrupted JSON (safe fallback to defaults, never a crash).

## Privacy Note

AquaCards stores water entries, goals, glass presets, reminders, history, journal data, and settings only on this device. No account, no ads, no analytics, no internet connection, no sensors, no Google Fit, no Health Connect, no wearable integration, and no notification permission.

## Visual Style — "Soft Daily Water Cards"

Warm white background, pale aqua surfaces, deep blue-gray text, muted teal controls, soft gray dividers. Period tints: soft sunrise yellow, clean sky blue, muted lavender, deep navy with light text. No neon, no heavy gradients, no 3D assets, no photos, no mascots, no medical or casino styling.

## App Icon Concept

Rounded square pale aqua background with four small water cards in a 2x2 grid — one per period tint — each with a small water line and drop mark. No text, no medical symbols. Readable at small sizes. Generated by `scripts/generate-assets.py` (Pillow).

## Splash Screen Concept

Centered four-card symbol with the app name "AquaCards" on a pale aqua / warm white background. Configured through the `expo-splash-screen` config plugin in `app.json` — no default Expo splash, no heavy image assets.

## Project Setup

### Scaffold with Expo

The project was created from the standard Expo template:

```bash
npx create-expo-app aquacards
```

### Install dependencies through `npx expo install`

Every imported package is a direct dependency, installed via Expo so versions stay compatible:

```bash
npx expo install @react-native-async-storage/async-storage
npx expo install @react-navigation/native
npx expo install react-native-screens react-native-safe-area-context
npx expo install @react-navigation/native-stack
npx expo install expo-status-bar expo-splash-screen
```

Do not hand-edit dependency versions; if versions drift, run:

```bash
npx expo install --fix
npx expo-doctor
npx expo install --check
```

Commit the complete `package-lock.json` produced by a full `npm install`.

### Run locally

```bash
npm install
npx expo start
```

Press `a` to run on a connected Android device or emulator.

### Build Android locally

```bash
npx expo prebuild --platform android
node scripts/configure-android-signing.js   # after placing android/app/release.p12
cd android
ANDROID_KEYSTORE_PASSWORD=... ANDROID_KEY_ALIAS=... ANDROID_KEY_PASSWORD=... ./gradlew assembleRelease
ANDROID_KEYSTORE_PASSWORD=... ANDROID_KEY_ALIAS=... ANDROID_KEY_PASSWORD=... ./gradlew bundleRelease
```

Outputs: `android/app/build/outputs/apk/release/app-release.apk` and `android/app/build/outputs/bundle/release/app-release.aab`.

## Android Signing and Build Stability

Release APK and AAB are signed with a **real PKCS12 keystore**, never a debug key. The `scripts/configure-android-signing.js` script patches the generated `android/app/build.gradle` so the `release` buildType uses `signingConfigs.release`, explicitly overriding the default Expo/React Native debug signing. Signing works from the very first release build.

### Generate the PKCS12 keystore

```bash
keytool -genkeypair -v -storetype PKCS12 -keystore aquacards-release-key.p12 -alias aquacards_key -keyalg RSA -keysize 2048 -validity 10000
```

Use the same password for the keystore and the key. Never commit keystore files or passwords to the repository (`.gitignore` already excludes `*.p12`, `*.keystore`, `*.jks`).

### GitHub Secrets

Provide the keystore and passwords only through GitHub Secrets:

| Secret | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | `base64 -w0 aquacards-release-key.p12` output |
| `ANDROID_KEYSTORE_PASSWORD` | keystore password |
| `ANDROID_KEY_ALIAS` | `aquacards_key` |
| `ANDROID_KEY_PASSWORD` | same as the keystore password |

Add them in the repository under Settings → Secrets and variables → Actions.

### APK signing verification

CI runs `apksigner verify --print-certs` on the release APK, prints the certificate to the logs, and **fails the build if the certificate contains `CN=Android Debug`**. This guarantees the artifact will not be rejected by Google Play for being debug-signed.

### Google Play upload

Upload **`.aab` only** to Google Play. The APK artifact is for direct device testing.

## GitHub Actions

`.github/workflows/android-build.yml` runs on push to `main`: installs Node 20 and JDK 17, runs `npm install`, runs the pre-flight checks (`npx expo install --fix`, `npx expo-doctor`, `npx expo install --check`), installs Android SDK Platform 35 and Build Tools 35.0.0 via `sdkmanager`, decodes the keystore from secrets, runs `expo prebuild`, applies the release signing config, builds the signed APK and AAB, verifies the APK signature, and uploads both artifacts. CI is responsible for fast, stable build and signing only — no emulator smoke tests on free runners.

## Google Play Compatibility Notes

- **Android API 35**: the Expo SDK used here compiles and targets SDK 35 (`compileSdkVersion 35`, `targetSdkVersion 35`, never 34), meeting current Play target-API requirements. `minSdkVersion` is 24, as required for React Native 0.79+.
- **16 KB page sizes**: the AAB is built with a current Expo SDK / React Native / NDK toolchain whose native libraries support Android 15+ 16 KB memory page sizes. No old native libraries or extra native SDKs are added.
- **No unexpected permissions**: INTERNET is blocked in `app.json`; no other permissions are introduced.
- **Not debug-signed**: enforced by the CI signature check.

## Release Optimization

Verify a **non-minified** release build first:

```gradle
minifyEnabled false
shrinkResources false
```

After the non-minified release launches cleanly, enable standard Android R8/Proguard only:

```gradle
minifyEnabled true
shrinkResources true
proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
```

Re-test launch after enabling minify/shrink. Hermes is the JS engine. No third-party obfuscation libraries.

## Local Launch Verification Checklist

CI build success is not proof the app launches. Before release:

```bash
adb install app-release.apk
adb logcat
```

Confirm there are no errors such as: Cannot find native module, Module has not been registered, Invariant Violation, `theme.fonts.regular` is undefined, AsyncStorage JSON parse crash, missing route params crash, invalid date/time/period/number crash, glass preset crash, period card rendering crash, or signature misconfiguration.

Test pass:

1. First launch with empty storage
2. Complete onboarding
3. Add Small Glass to Morning
4. Add Regular Glass to Afternoon
5. Add Large Bottle to Evening
6. Add custom amount to Night
7. Edit an entry; delete an entry; change an entry's period
8. Edit a glass preset amount
9. Check daily total, period totals, and goal-reached state
10. Open daily journal and history
11. Reset selected day
12. Check in-app reminders by period
13. Reset all local data and relaunch
14. Launch in airplane mode
15. Confirm no sensor, Google Fit, Health Connect, wearable, notification, or internet permission is requested:

```bash
aapt dump permissions app-release.apk
```

Confirm `android.permission.INTERNET` is not present.
