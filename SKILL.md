---
name: sandstone-ui
description: "Design and build complete products in the calm, warm, premium 'sandstone' style: warm off-white neutrals, DM Sans headings with a muted first line, hairline rails, soft gray cards with 22px corners, black pill buttons, topographic and grid backgrounds, generated mountain art, blur-in reveals, rolling numbers, glass cubes, flow diagrams, and a hero frame that snaps into a card between the title words. Ships a drop-in CSS/JS kit plus template landing, app and docs pages. Use this skill whenever the user wants a landing page, marketing site, product page, SaaS or fintech or crypto app screen, dashboard, settings or form screens, or a docs site in this look, says 'sandstone', 'calm premium', 'warm minimal', or gives an idea and wants the whole thing end to end (landing, then app, then docs), even if they do not name the style."
---

# Sandstone UI

A design language for products that want to feel calm, exact and expensive without shouting. The kit in `assets/` holds the look and the motion; your job is to apply it to the user's own idea, words and data.

Build every page from the user's own product: its name, words, numbers and art. Never reuse another brand's name, logo, photos, renders or copy.

## The style in ten rules

Read these first. They are why the pages look the way they do; when a case is not covered below, decide by them.

1. **Warm paper, not white.** Page `#fdfcfc`, text `#0a0a0a`, cards `#f5f5f5`, hairlines at 5 to 8% black. Color comes from one quiet accent ramp (sandstone, iris, moss, plum, or a custom hue at low chroma). Saturated color is reserved for state: green success, amber warning, red error.
2. **Two-tone headings.** Section titles are DM Sans 500 at 48px, tight leading, split in two lines: the first in the muted accent (`.mute`, accent-450 nudged toward 500 to keep 3:1 contrast), the second in full black. "Rain is a guess. / Soil data is not." The contrast does the emphasis; no bold, no gradients on text.
3. **Rails and hairlines.** The page sits inside a 1280px frame with 1px vertical rails; each section starts with a full-width hairline. It reads like a technical drawing and makes every edge line up.
4. **Soft boxes, round corners.** Cards are flat gray (`.card`) or white with a 6% border (`.card-white`), radius 22px, no shadow. Shadows only on things that float: menus, the code window, white chips on art, dialogs.
5. **Black pills.** Primary buttons are black pills, 36px tall, 14px medium text. White pills on dark or photo areas. One primary per view.
6. **Small type, big numbers.** Body Inter 16/24, UI text 14/20, captions 12/16. Figures are DM Sans at 48 to 56px with tabular digits; decimals and units drop to 40% size and half opacity (`31.4%` → `31` + `.4%`).
7. **Art is generated, quiet and on-ramp.** Topographic lines, mountain terrain, grid lines, dot fields, hatching, glows, glass cubes, coins, flow lanes with moving packets. All drawn in the accent ramp, so they never fight the content. No stock photos, no emoji, no icon-in-colored-square grids.
8. **Motion is slow at the start and soft at the end.** One curve does most of the work: `cubic-bezier(.22,1,.36,1)`. Content blurs in (10px blur, 24px rise, 0.8s, 80ms stagger). Numbers roll. Headings fill letter by letter. Menus take 0.3s. Buttons press to 0.97. Every effect has a reduced-motion fallback.
9. **One signature move per page.** The landing hero frame that snaps into a card between the words is the signature. Do not stack three showpieces in one viewport.
10. **Few words.** Short sentences, plain words, real facts. A heading says what the section is. Buttons name the result ("Book a field visit", "See the field app").

## Workflow: idea to finished pages

Follow these steps in order. Steps 1 and 2 take minutes; do not skip them, because the brief is what keeps the copy specific and the art meaningful.

### 1. Write a short brief (in your head or in a file)

From the user's idea, fix: product name (lowercase wordmark plus a dot, e.g. `basin.`), one-line promise, who it is for, 3 to 5 real features, the 2 to 4 numbers that matter, and the one action the landing wants. If the user gave no numbers, use clearly fictional sample numbers in the demo and tell them which ones to replace. Ask one question only if a missing fact changes the whole result (for example: is this a web app or only a landing?). Otherwise pick a sensible default and say which.

### 2. Pick the accent and the art

- Accent ramp by mood: **sandstone** (neutral, money, legal, real estate), **iris** (software, AI, developer tools), **moss** (nature, health, climate, food, farming), **plum** (consumer, creative, premium membership). For a brand color use `data-accent="custom"` with `style="--hue:H"` and keep `--chroma` between .02 and .05. Details: [references/tokens.md](references/tokens.md).
- Pick the hero art and one figure per feature with the table in [references/art.md](references/art.md). Example: storage product → glass cube; payments → flow lanes with packets; analytics → bars and area chart; anything physical or geographic → terrain and topo lines.

### 3. Start from the kit

Copy `assets/sandstone.css` and `assets/sandstone.js` into the project, then copy the closest template page:

| Building | Start from | What it shows |
|---|---|---|
| Landing or product site | `assets/landing.html` | nav with dropdown and mobile sheet, snap hero, rolling stats, auto feature list, statement fill, bento, testimonials, app showcase, articles, CTA, footer |
| App screen, dashboard, settings | `assets/app.html` | app header, folder tabs, tinted hero card, stats strip, detachable panels, treemap, table, forecast form with live chart, validated settings, dialog flow, ⌘K palette, empty and loading states, dark mode |
| Docs | `assets/docs.html` | docs bar with search, tabs, filled sidebar, cover, prose, steps, code blocks with copy, callouts, table of contents with scroll spy, theme switch |

Read the template page before editing it, then replace the sample product (a farm-water startup called Basin) with the user's product everywhere: names, copy, numbers, icons, art seeds. Remove sections the brief has no content for; never keep filler.

For React, Next.js, Vue or Svelte projects, keep `sandstone.css` as a global stylesheet and port the markup into components that keep the same class names; port only the JS helpers the page uses (each one is a small self-contained function in `sandstone.js`). With Tailwind, keep using the CSS classes for the components and map the tokens in the theme (`--color-*`, `--radius-*`, `--font-*` from tokens.md) for layout utilities. Use the project's icon set if it has one; otherwise Lucide at 16px and 1.5 stroke.

### 4. Build section by section

Use [references/blueprints.md](references/blueprints.md) for the order of sections, what content each needs and the variants (three hero types, app shells, docs). Use [references/components.md](references/components.md) for the exact markup of every part, from nav to footer and from button to form. Use [references/motion.md](references/motion.md) when you add or change any animation, and [references/art.md](references/art.md) for backgrounds and figures.

### 5. Check the real render

Open the pages in a browser (start a static server if needed) and look at them; do not claim done from the code alone.

- Widths 390, 768, 1024 and 1440 px: no sideways scroll, no clipped text, buttons wrap instead of overflow.
- Scroll the whole landing: the hero snaps, stats roll, sections blur in, the statement fills, carousels move.
- App: open every panel, dialog, menu and select with mouse and keyboard; submit the form empty to see errors; switch to dark.
- `prefers-reduced-motion`: content is visible and still.
- Every input has a visible label; every icon-only button has `aria-label`.
- Note: a hidden or background browser tab slows transitions and timers, so judge end states, not mid-animation frames.

### 6. Final copy pass

Run the words through the rules below (and the `unslop-ui` skill if it is installed). Then report what you built, which sample facts the user must replace, and what you left out.

## Copy and polish rules

These rules win wherever they differ from the visual rules above.

- Short sentences, common words, one idea each. Sentence case. No "seamless", "robust", "leverage", "empower", "unlock", no em dashes, no "Not just X, but Y".
- No eyebrow label on every section. A small pill tag (`.tag`) is allowed only when it names a real thing (a product, a plan, a release) and at most three per page.
- No arrow after button text. Arrows only as icon-only next/previous buttons, in mobile menu rows, or `↗` on links that leave the site.
- Buttons and links say the result or destination, never "Learn more", "Click here", "Submit".
- Never join facts with " · " into one gray line. Give each fact its own place.
- No decorative numbering (01, 02, 03), no badges or live dots without real state, no icon in a tinted square above every card.
- Show numbers compact with `S.fmt.compact()`: $2.12B, $454K, 8.28M, $717.99, <$0.01.
- Do not invent testimonials, customer logos, ratings or user counts as if real. In demos use plainly fictional names and tell the user they are placeholders.
- Empty states and errors: one or two plain sentences that say what happened and what to do next.
- Fewer boxes: hairlines and whitespace between sections, never a card inside a card. One leading figure per screen; the others quieter.
- Inputs are filled pills with no border; focus lifts the fill to white. No native `<select>` or date input: use the custom select in the kit.
- Every page fills the screen height so the footer sits at the bottom.

## Files

- `assets/sandstone.css`: tokens (four accent ramps, custom hue, dark theme), base, layout, type, nav, buttons, surfaces, forms, data, overlays, landing, app and docs blocks, backgrounds, figures, motion. Sections are numbered in the header comment.
- `assets/sandstone.js`: vanilla helpers wired by data attributes (list at the top of the file). Exposes `S.toast`, `S.fmt.compact`, `S.chart`, `S.topo`, `S.terrain`, `S.roll`, `S.reveal`.
- `assets/landing.html`, `assets/app.html`, `assets/docs.html`: complete template pages. The landing embeds the app in its showcase, so keep the three files together while previewing.
- `scripts/selftest.mjs`: checks the number formatter (`node scripts/selftest.mjs`).
