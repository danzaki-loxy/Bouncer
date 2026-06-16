# Bounce Project Memory

## Design Guardrail

The approved quality bar for Bounce must never be downgraded below the level established by the selected `Graphite Flame` direction in `.brand-preview/index.html` and its best in-app implementation. Future work may push the design further, but it must never become flatter, cheaper, noisier, or more placeholder-like than the current approved standard.

Last updated: `2026-06-14T01:09:01Z`

## Purpose

This file preserves product context, implementation decisions, and working agreements for `Bounce` so any future human or AI contributor can continue without losing momentum.

## Collaboration Rule

Every contributor, human or AI, must update `memory.md` with timestamped notes whenever meaningful progress is made. Do not leave important decisions undocumented. This file is part of the product workflow, not optional project lore.

## Product Summary

- Project: `Bounce`
- Company: `V1n3tech`
- Product type: cross-platform mobile app for Android and iOS
- Primary category: `consumer/social`
- Core concept: a premium clip-streaming app for live or replayable short-form video, with clips capped at 20 minutes
- Tone: `minimal`, `premium`, sleek, dark-first, with orange as the signature accent

## Company Context

Based on `v1n3tech.com`, V1n3tech presents itself as a multi-domain engineering studio building production-grade web platforms, mobile applications, agritech systems, blockchain infrastructure, and AI integrations for African enterprise. The studio emphasizes shipping quality, technical rigor, and long-term maintainability. Bounce should inherit that disciplined, premium product feel.

## Current Visual Direction

- Base theme: dark interface
- Accent: controlled ember orange
- Surface style: sharp edges with a default `1dp` radius across the app
- CTA treatment: translucent orange background with orange outline
- Primary CTA text: white / greyish white
- Chosen palette: `Graphite Flame`
- Background rule: no gradient background
- Typography direction: `Aldrich` used selectively for brand/display, `Inter` used for core UI text
- Component approach: shadcn-inspired structure adapted for React Native with `NativeWind`

## Implemented So Far

- Scaffolded an Expo-based React Native project for Android and iOS
- Switched the project to `expo-router`
- Added `NativeWind` and a shadcn-style token system for app-wide UI primitives
- Built the first `Home` screen
- Added a top-right `Get Started` button with:
  - dark translucent fill
  - orange outline
  - white text
  - `1dp` radius
- Connected `Get Started` to the `Login` screen
- Created a `Signup` screen
- Opened a browser-based brand preview with 6 candidate directions in `.brand-preview/index.html`
- Applied the selected `Graphite Flame` direction into theme tokens and screen styling
- Reduced the placeholder feel by shifting to a flatter editorial layout, calmer accent usage, and stronger type hierarchy
- Added `brand.md` as the brand system source of truth

## Route Map

- `/` -> Home screen
- `/login` -> Login screen
- `/signup` -> Signup screen

## Shared UI Primitives

- `components/ui/button.tsx`
- `components/ui/card.tsx`
- `components/ui/input.tsx`
- `components/ui/logo-mark.tsx`
- `components/ui/screen-shell.tsx`

These are intended to serve as the base for future screens so the app remains visually cohesive.

## Technical Stack

- Framework: Expo + React Native
- Routing: `expo-router`
- Styling: `NativeWind`
- Fonts: `@expo-google-fonts/aldrich`, `@expo-google-fonts/inter`
- Animation / polish helpers already available in dependencies:
  - `expo-blur`
  - `expo-linear-gradient`
  - `expo-haptics`
- Future auth backend already included in dependencies:
  - `@supabase/supabase-js`

## Known Product Decisions

- Bounce is not a general video app. It is intentionally constrained to short clips of 20 minutes and below.
- The visual system should remain premium and disciplined, not noisy or overly playful.
- Orange is a signature accent, not a page-flooding background.
- Sharp corners are part of the identity.
- Future contributors should keep using shadcn-style primitives everywhere, including the home page and auth flows.

## Brand Preview Notes

- Preview file: `.brand-preview/index.html`
- Preview contains 6 candidate themes tuned for a `consumer/social` product with a `minimal + premium` mood
- Candidate names currently included:
  - `Ember Glass`
  - `Burnt Signal`
  - `Copper Night`
  - `Solar Trace`
  - `Graphite Flame`
  - `Pulse Tangerine`
- Until a final brand direction is explicitly chosen, the in-app implementation should stay close to the current ember/orange dark theme

## Brand Decision

- Selected palette: `Graphite Flame`
- Rejected for now: gradient backgrounds
- Approved improvement direction: make the screens feel less placeholder-like and more premium, cool, sleek, and dynamic
- Chosen type pairing:
  - `Sora` for brand moments and display headlines
  - `Space Grotesk` for UI copy and interface labels
  - `Space Mono` for metrics and timers

## Next Suggested Steps

- Finalize the preferred brand candidate from the preview
- Add real auth flows with Supabase
- Build the post-login feed / clip discovery screen
- Design creator streaming entry points
- Define reusable navigation patterns before expanding beyond the first 3 screens

## Timestamped Log

### `2026-06-14T00:54:41Z`

- Interpreted the product as a cross-platform consumer/social app under V1n3tech
- Established the initial visual direction as dark, minimal, premium, and orange-accented
- Converted the starter project into an Expo Router + NativeWind structure
- Implemented the first Home, Login, and Signup routes
- Generated and opened a 6-option brand preview for later refinement
- Recorded the requirement that all future contributors must keep this file updated with timestamped progress

### `2026-06-14T01:09:01Z`

- User selected palette `5` from the preview: `Graphite Flame`
- User explicitly requested no gradient background
- User asked for a less placeholder-like result and emphasized premium, cool, dynamic, sleek quality
- Updated theme tokens to align with Graphite Flame
- Refined Home, Login, and Signup to reduce generic stacked-card feel
- Wrote `brand.md` so future contributors can follow the chosen brand system

### `2026-06-15T00:00:00Z`

- Compared `memory.md` against `.brand-preview/index.html` and recorded a strict non-regression design rule at the top of this file
- Upgraded the typography direction from `Aldrich + Inter` to `Sora + Space Grotesk + Space Mono` to push the product toward a sleeker, more futuristic minimal feel
- Planned the home screen refresh around a fixed hovering `Get Started` button, a floating 4-item bottom fragment bar, and smoother fragment transitions

### `2026-06-15T00:20:00Z`

- Removed the directional icon from the fixed `Get Started` button and tightened its right offset so it sits closer to the frame
- Refined the floating bottom bar selector with more inset spacing, slightly smaller active text, and a subtler third glitch color
- Added short staged page-enter delays to the home, login, and signup content so screen transitions feel more deliberate without delaying the first action

### `2026-06-16T21:07:58Z`

- Added delayed fragment switching on the home screen so the bottom bar highlight and content swap feel more intentional when moving between `Home`, `Library`, `Wallet`, and `Profile`
- Smoothed fragment handoff by keeping the staged content entrance while letting the outgoing fragment exit as a single block instead of hard-swapping each section immediately
- Reduced the fixed `Get Started` button right inset to `12dp`
- Hid the fixed `Get Started` button on the `Profile` fragment so the identity view reads cleaner
