# Tokens

All tokens live at the top of `assets/sandstone.css`. Change values there, never hard-code a color or size in a page.

## Color

### Neutrals (always on)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#fdfcfc` | `#0b0a09` | page |
| `--fg` | `#0a0a0a` | `#fafafa` | text, primary icons |
| `--fg-2` | `#3d3d3d` | `#d6d3d1` | secondary text in code, icons in boxes |
| `--subtle` | `#5e5e5e` | `#a8a29e` | body copy under headings, lead text |
| `--muted` | `#6b6b6b` | `#8a837d` | labels, captions, axis text (still 4.7:1 on `--field`; do not go lighter) |
| `--surface` | `#f5f5f5` | `#171513` | gray cards, hover fills, chart panels |
| `--card` | `#ffffff` | `#110f0e` | white cards, menus, dialogs |
| `--field` | `#f2f2f2` | `#1f1c1a` | input fill |
| `--line` | 8% black | 10% white | borders that must be seen |
| `--line-soft` | 6% black | 7% white | card borders, table rows |
| `--hair` | 6% black | 6% white | rails and section lines |
| `--primary` / `--on-primary` | black / `#fafafa` | `#fafafa` / black | primary button |
| `--success` `--warning` `--danger` | `#16a34a` `#b45309` `#dc2626` | same | state only |
| `--backdrop` | mix of accent 200/300 | `--bg` | warm gradient behind hero and footer |
| `--cta-bg` | accent 800 | same | the dark call-to-action band |

### Accent ramps

Set one on `<html data-accent="...">`. The whole page then reads its accent from `--a-25` … `--a-950`.

| Ramp | 200 | 300 | 450 (muted heading) | 600 | 800 | Mood |
|---|---|---|---|---|---|---|
| sandstone (default) | `#eeebe7` | `#e4dfd9` | `#978d87` | `#5f5854` | `#2a2522` | money, legal, property, neutral |
| iris | `#e5e3e8` | `#d3d0d7` | `#9992a2` | `#615a69` | `#2d2933` | software, AI, developer tools |
| moss | `#e4e7e3` | `#d3d8d2` | `#8f968d` | `#586056` | `#252b24` | nature, health, food, climate |
| plum | `#e6dae4` | `#d3bccf` | `#9c6d96` | `#64355e` | `#32112f` | consumer, creative, membership |

Where the accent appears: muted line of headings (450 mixed 70/30 with 500, so it stays above 3:1), tag pills (450), statement text (600 filled, 300 unfilled), glows (200 to 300), tinted cards and covers (400 to 600), CTA band (800), footer headings (700) and links (600), testimonial cards (500 to 600 mix, white text), selection color (300), generated art (all steps).

A page may borrow one second ramp for one element, for example a plum CTA on a sandstone page: `style="--cta-bg: var(--plum-800)"`.

### Custom brand hue

```html
<html data-accent="custom" style="--hue: 250; --chroma: .035">
```

The ramp is built in OKLCH with fixed lightness steps, so any hue gets the same quiet ladder. `--chroma` .02 is nearly gray, .03 to .04 matches the built-in ramps, .06 to .08 is as loud as this style should get. Pick the hue from the brand color (OKLCH hue, not HSL).

## Type

Fonts (Google Fonts link is in the CSS header):

- Headings and figures: **DM Sans** 500, `--font-heading`. It is the closest free match to the reference's custom grotesk: round, slightly geometric, calm at large sizes.
- Body and UI: **Inter** 400/500/600, `--font-body`, with `letter-spacing: .01em`.
- Code and data labels: **DM Mono** 400/500, `--font-mono`.

| Role | Size / line height | Tracking | Class |
|---|---|---|---|
| Display (hero) | `clamp(44px, 7.2vw, 104px)` / 1 | -0.025em | `.display`, `.hero-title` |
| Section title | `clamp(34px, 3.2vw + 8px, 48px)` / 1.04 | -0.015em | `.title` |
| Figure | 48 to 56px / 1, tabular | -0.02 to -0.03em | `.amount`, `.stat dd` |
| Card heading | 20/28 DM Sans or 16/24 Inter 500 | | `.h3`, `.card-title` |
| Body | 16/24 | .01em | default |
| UI, lead in cards | 14/20 | .01em | `.small` |
| Caption | 12/16 | | `.xs` |
| Caps label (docs sidebar, footers) | 11/16, 500, uppercase | .06em | `.caps` |

Never use font weights above 600. Emphasis comes from color (two-tone) and size, not weight.

## Space

4px base: `--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 20 · `--s-6` 24 · `--s-8` 32 · `--s-10` 40 · `--s-12` 48 · `--s-14` 56 · `--s-16` 64 · `--s-20` 80 · `--s-24` 96 · `--s-32` 128.

- Section padding: 96px top and bottom (`.section`), 64px for `.section.tight`, 128px top for the first section after a hero.
- Page side padding: `--pad` = `clamp(16px, 4vw, 48px)`.
- Bento gap 12px. Heading to lead 16px. Head block to content 40 to 48px.
- Frame: `--site-max` 1280px, `--content-max` 1160px, `--frame-inset` 8px (hero frame and full-bleed edges).

## Radius

`--r-sm` 6 · `--r-md` 8 (icon boxes) · `--r-lg` 10 (tiles) · `--r-xl` 16 (code window, post covers) · `--r-2xl` 18 (menus, sidebar) · `--r-3xl` 22 (cards, hero frame, CTA, panels) · `--r-4xl` 26 (inputs, tags, dialogs) · `--r-full` (buttons, badges, dots).

## Shadow

Only for floating things. `--shadow-xs` (selected segment), `--shadow-sm` (focused input, post cover, chips), `--shadow-md`, `--shadow-lg` (menus, code window, white cards on art). Dialogs use a deeper custom shadow.

## Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | almost everything: reveals, menus, hero snap, charts |
| `--ease-roll` | `cubic-bezier(.32,.72,0,1)` | rolling digits |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | accordion height, panels detaching, slow drifts |
| `--ease-std` | `cubic-bezier(.4,0,.2,1)` | color and background changes |
| `--dur-press` | .15s | hover and press |
| `--dur-menu` | .3s | menus, sheets, selects |
| `--dur-reveal` | .8s | blur-in |
| `--dur-snap` | .85s | hero frame to card |

## Dark theme

`<html data-theme="dark">`, or `data-theme="auto"` to follow the system. Dark is warm near-black (`#0b0a09`), never blue-black. Landing pages in this style are usually light only; apps and docs offer light, dark and system (the kit's `[data-theme-set]` buttons store the choice).
