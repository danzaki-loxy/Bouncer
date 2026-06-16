# Brand — Bounce

Short-form clip streaming for live sessions and replays, with every clip capped at 20 minutes.

_Generated on `2026-06-14`. Update this file whenever the brand system, type system, or tone changes._

## Non-Regression Rule

Bounce may become more refined than the approved `Graphite Flame` preview and its strongest in-app execution, but it must never regress below that quality bar. Future changes should sharpen, edit, and elevate the product, never make it feel cheaper, softer, louder, or more generic.

## Palette — Graphite Flame

- **Category:** `consumer/social`
- **Mood:** `minimal`, `premium`
- **Owner:** `V1n3tech`
- **Status:** selected and applied

### Core idea

Graphite Flame is a dark, controlled palette with a restrained ember accent. It should feel expensive because it is calm, not because it shouts. Orange appears on actions, progress, and a few signature marks. The product stays mostly graphite, charcoal, and soft off-white.

### Seed colors

| Role | Hex | Usage |
|---|---|---|
| bg-base | `#080808` | App background |
| bg-elevated | `#101111` | Cards, panels, auth surfaces |
| primary | `#FF6D2D` | Primary action, active progress, key emphasis |
| primary-soft | `rgba(255,109,45,0.10)` | Soft fills, subtle highlights |
| fg-base | `#EFEBE5` | Main text |
| muted-fg | `#A59D93` | Secondary text |
| border | `rgba(255,255,255,0.08)` | Dividers and outlines |

### Light reference

These are the paired light-mode values for future surfaces or marketing pages:

| Role | Hex |
|---|---|
| light background | `#F6F1EA` |
| light foreground | `#1B1713` |
| light primary | `#D65B17` |
| light primary foreground | `#FFF8F3` |

## Applied tokens

This project is React Native + NativeWind, not Next.js shadcn on web. The source of truth is therefore:

- `constants/theme.ts`
- `tailwind.config.js`
- `global.css`

### Current dark tokens

```css
--background: #080808;
--foreground: #EFEBE5;
--card: #101111;
--primary: #FF6D2D;
--primary-foreground: #FFF8F4;
--muted-foreground: #A59D93;
--border: rgba(255,255,255,0.08);
--input: rgba(255,255,255,0.03);
--ring: rgba(255,109,45,0.32);
```

### Contrast notes

- `foreground / background`: high-contrast dark pairing, safe for body text
- `muted-foreground / background`: safe for secondary copy at current sizes
- `primary / background`: strong enough for CTA emphasis without flooding the screen
- `primary-foreground / primary`: readable on all current buttons

## Typography

- **Brand / display accent:** `Sora`
- **UI body / headings:** `Space Grotesk`
- **Metrics / time / counters:** `Space Mono`

### Application rule

- Use `Sora` for the Bounce wordmark, hero headlines, and selective display moments only
- Use `Space Grotesk` for page headings, paragraphs, buttons, labels, and form content
- Use `Space Mono` only for metrics, timestamps, clip lengths, and live counters

### Why this pairing

The product now needs a cooler, more futuristic, and more minimal read without becoming game-like or noisy. `Sora` gives display moments a sharper, more advanced silhouette than `Aldrich`, while `Space Grotesk` keeps the interface clean, modern, and controlled. `Space Mono` preserves the technical rhythm for timers and metrics without dragging the entire UI into a terminal aesthetic.

### Implementation

Fonts are loaded through `expo-font` in `app/_layout.tsx` and mapped through `tailwind.config.js`.

## Motion and surface direction

- No gradient background
- No loud color floods
- No soft, rounded consumer blobs
- Use flat graphite surfaces with sharp corners and thin borders
- Motion should be quick and quiet
- Press feedback should feel crisp, not bouncy
- Keep the primary CTA label-only unless the action truly needs directional iconography
- Page content may cascade in with short staged delays, but the primary action should remain immediately available

## Tone and voice

### Words to use

Be spare, direct, and controlled. Prefer short sentences, active verbs, and understated confidence. This product should sound edited.

### Words to avoid

Avoid hype, startup clichés, exaggerated luxury language, and filler phrases like "seamless", "powerful", or "easy". Avoid copy that sounds like placeholder product text.

### Voice example

> Watch live. Save the replay. Keep it under twenty minutes.

## Design brief

- **Direction:** dark editorial social product with graphite panels and ember actions
- **Density:** comfortable, not sparse, not crowded
- **Surface:** flat cards on a dark base with thin borders
- **Type mood:** controlled, sharp, premium
- **Motion:** crisp press feedback, restrained transitions

### Do

- Keep one accent color
- Let whitespace create confidence
- Use large headings sparingly and intentionally
- Give metrics a calm, premium rhythm
- Keep corners sharp at `1dp`

### Don't

- Don't use orange as a background wash
- Don't overuse Aldrich
- Don't make every label uppercase and oversized
- Don't stack too many decorative cards on one screen
- Don't reintroduce gradient page backgrounds

## Files tied to this brand

- `constants/theme.ts`
- `tailwind.config.js`
- `global.css`
- `app/index.tsx`
- `app/login.tsx`
- `app/signup.tsx`

## Maintenance rule

When any human or AI changes the look, feel, copy tone, palette, or typography of Bounce, update both `brand.md` and `memory.md` in the same work session.
