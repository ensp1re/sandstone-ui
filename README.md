# Sandstone UI

A Claude skill that designs and builds whole products in one calm, warm style: the landing page, the app and the docs. Give it your idea and it plans the pages, picks the art and writes working HTML, CSS and JS.

It ships with a drop-in CSS/JS kit and three template pages, so you can also use the style without Claude.

![Landing page hero](screenshots/landing.jpg)

| App | Docs (dark theme) |
|---|---|
| ![App screen](screenshots/app.png) | ![Docs page](screenshots/docs.png) |

## What you get

- **The look.** Warm off-white paper, a centered frame with hairline rails, two-tone headings, soft gray cards with large corners, black pill buttons, filled inputs.
- **Motion.** A hero that snaps from a full frame into a card between the words of the headline. Blur-in reveals, rolling numbers, a heading that fills in as you scroll, an auto-advancing feature list, carousels and dialogs. Everything respects `prefers-reduced-motion`.
- **Generated art.** Contour lines, mountain terrain, grids, dot fields, hatching, glows, glass cubes, coins, flow lanes with moving packets, donuts, bars and area charts. All of it is drawn with CSS, SVG or canvas in your accent color. No image files needed.
- **Every part.** Nav with dropdown and mobile menu, footer, buttons, tags, badges, forms with inline errors, custom select, switches, sliders, tables, stats, tabs, dialogs, bottom sheets on phones, toasts, tooltips, a ⌘K command palette, empty and loading states.
- **Three templates.** A landing page, an app dashboard and a docs page that share one design system and link to each other.
- **Theming.** Four accent ramps (sandstone, iris, moss, plum) or any custom hue, plus light, dark and system themes.

## Install

### Claude Code

For all your projects:

```bash
git clone https://github.com/ensp1re/sandstone-ui.git ~/.claude/skills/sandstone-ui
```

For one project only (run it in the project folder):

```bash
git clone https://github.com/ensp1re/sandstone-ui.git .claude/skills/sandstone-ui
```

Start a new Claude Code session. The skill loads by itself when you ask for a landing page, app screen, dashboard or docs site in this style.

To update later:

```bash
git -C ~/.claude/skills/sandstone-ui pull
```

### Claude apps

Download this repository as a ZIP (**Code → Download ZIP**) and upload it where you manage skills in the Claude app.

## Use it

Describe your product and say which pages you need. For example:

- "I run a small ceramics studio. Make a landing page and a booking app where students pick a class and a free wheel. Sandstone style."
- "Build the landing page, dashboard and docs quick start for my API monitoring tool in the sandstone look."
- "Restyle my settings page in the calm warm minimal style."

The skill:

1. Writes a short brief from your idea: name, promise, audience, the main action, key numbers.
2. Picks an accent color and the art that fits the product.
3. Starts from the closest template and replaces all sample content with yours.
4. Checks the result at phone, tablet and desktop widths, with reduced motion, keyboard and dark theme.
5. Does a final pass on the copy: short sentences, no filler, no fake testimonials, compact numbers like $2.12B.

It tells you which facts are placeholders that you must replace.

## Use the kit without Claude

Copy `assets/sandstone.css` and `assets/sandstone.js` into your project and add them to the page:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400..700&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="sandstone.css">
<script src="https://unpkg.com/lucide@0.469.0/dist/umd/lucide.min.js" defer></script>
<script src="sandstone.js" defer></script>
```

Behavior is wired by data attributes, so most parts need no JavaScript from you:

```html
<html data-accent="iris" data-theme="auto">
...
<h2 class="title" data-reveal><span class="line mute">Rain is a guess.</span><span class="line">Soil data is not.</span></h2>
<dd data-roll>3.1B L</dd>
<button class="btn btn-primary" type="button" data-dialog="water-now">Water now</button>
```

The full list of hooks is at the top of `sandstone.js`. The markup for every component is in `references/components.md`.

To see the templates, serve the `assets` folder and open a page:

```bash
cd assets && python3 -m http.server 8000
```

Then open `http://localhost:8000/landing.html`, `app.html` or `docs.html`. Keep the three files together: the landing page shows the app inside a browser frame.

### Accent and theme

```html
<html data-accent="moss">                                       <!-- sandstone (default), iris, moss, plum -->
<html data-accent="custom" style="--hue: 250; --chroma: .035">  <!-- any hue, OKLCH -->
<html data-theme="dark">                                        <!-- light (default), dark, auto -->
```

## Repository layout

```
SKILL.md              the skill: style rules, workflow, copy rules
assets/
  sandstone.css       tokens, layout, components, backgrounds, figures, motion
  sandstone.js        vanilla helpers wired by data attributes (window.S API)
  landing.html        template landing page
  app.html            template app dashboard
  docs.html           template docs page
references/
  tokens.md           colors, type, spacing, radii, shadows, accents, dark theme
  components.md       markup for every component, nav to footer
  motion.md           timing, easing and recipes for each animation
  art.md              backgrounds, generated art and figures per product type
  blueprints.md       page plans for landing, app and docs, hero variants
scripts/
  selftest.mjs        test for the number formatter
screenshots/          images for this README
```

## Accessibility

- All motion turns off or shortens under `prefers-reduced-motion`.
- Text colors pass WCAG AA contrast on the light surfaces of every accent ramp.
- Dialogs, menus, tabs, the custom select and the command palette work with the keyboard.
- Every input has a visible label, and every icon-only button has an `aria-label`.

## Test

```bash
node scripts/selftest.mjs
```

## Credits

- Icons: [Lucide](https://lucide.dev) (ISC license), loaded from unpkg.
- Fonts: DM Sans, Inter and DM Mono from Google Fonts (SIL Open Font License 1.1).
- "Basin", the farm-water product in the templates, is fictional sample content.

## License

[MIT](LICENSE)
