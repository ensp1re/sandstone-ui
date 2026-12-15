# Blueprints

Page plans for a landing, an app and a docs site, plus the extra sections and hero variants the template pages do not show. Start from the brief (SKILL.md step 1); every section below lists the content it needs. Drop a section when the brief has nothing true to put in it.

Contents: Idea to sections · Landing order · Hero variants · Extra landing sections (use cases, FAQ, pricing, logo band) · App blueprint · Docs blueprint · Responsive rules

## Idea to sections

Fill this before writing markup:

| Question | Becomes |
|---|---|
| Product name, one-line promise | wordmark, `<title>`, hero headline, meta description |
| Who it is for, the one action | nav button, hero after-text, CTA button |
| 3 to 5 features, each with a fact | feature list items, bento cards (one figure each) |
| 2 to 4 numbers that matter | hero stats, testimonial results, app hero figure |
| A sub-product or the app | lockup (`name. APP`), showcase section |
| Proof (customers, audits, partners) | logo marquee, trust strip, testimonials; only if real |
| How it works, step by step | use cases or numbered steps in docs |
| Accent mood | `data-accent`, art choice (art.md table) |

## Landing order

1. **Nav**: wordmark, 3 to 4 links (one dropdown for sub-products), one black pill to the app or the main action.
2. **Hero**: variant A (snap) by default, with the stats row under it. Use B (panel with diagram) or C (centered with app image) only when the user asks for a quieter hero or the page is a secondary product page.
3. **Feature split**: tag (real name) + two-tone title + one-sentence lead; auto accordion with 3 to 5 items on the left; figure card swapping per item on the right.
4. **Statement band**: one sentence that is the product's belief, letter fill, glow behind. 6 to 12 words.
5. **Product block**: lockup + two-tone title + one button; bento of four cards (7/5, 6/6) each with one figure; trust strip under it.
6. **Use cases** (optional, below): segmented tabs per audience.
7. **Testimonials**: carousel of quote cards; only with real quotes, otherwise skip or show results without names.
8. **App showcase**: centered head, browser mock with the real app page on a silk card, then a 4-column features row.
9. **FAQ** (optional).
10. **Articles**: two-tone title, carousel of post cards, button to all articles. Skip if there is no blog.
11. **Topo band + CTA band**: dark accent band, two-line title, one line, one white button.
12. **Footer**: wordmark + one line, 3 to 4 link columns, giant outline wordmark, legal row.

Short landings (a waitlist, a single feature): 1, 2, 3, 5 (two cards), 11, 12.

## Hero variants

### A. Snap hero (signature)

See motion.md for markup and rules. Needs a three-part headline with a short middle word, calm media (terrain canvas, photo or muted video), and 2 or 3 stats.

### B. Panel hero with a diagram

For products best shown as a process (APIs, payments, data flows). A tinted rounded panel inside the frame, title top-left in display size two-tone, short lead bottom-left, diagram across the right two thirds.

```html
<section class="hero-panel grain" style="margin-top:0">
  <div class="overlay grid-lines dark"></div>
  <h1 class="display" style="font-size:clamp(40px,5vw,72px)" data-reveal><span class="line">Better yield.</span><span class="line mute">Less hassle.</span></h1>
  <svg class="flow" viewBox="0 0 1000 260" aria-hidden="true" style="color:var(--a-600)">
    <!-- left: idle lanes; right: fan lines growing -->
    <path class="lane" d="M0 130 H480"/><path class="lane" d="M0 112 H480"/><path class="lane" d="M0 148 H480"/>
    <line x1="490" y1="40" x2="490" y2="220" stroke="currentColor" stroke-opacity=".5"/>
    <g fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.25">
      <path d="M500 130 C700 130 820 110 1000 10"/><path d="M500 130 C700 130 830 120 1000 40"/><path d="M500 130 C700 130 840 128 1000 70"/>
      <path d="M500 130 C700 130 850 134 1000 100"/><path d="M500 130 C700 130 860 138 1000 130"/>
    </g>
    <circle cx="760" cy="117" r="4" fill="currentColor"/><circle cx="900" cy="96" r="4" fill="currentColor"/>
  </svg>
  <p class="lead" data-reveal>Bring savings to your users in ten lines of code.</p>
</section>
```
Add `.chip-float` labels on the diagram ("0% idle balance", "Earning 3.8%") and token or logo dots on the idle lanes. A logo marquee band can follow right under the panel, between hairlines.

### C. Centered hero with the app

For apps whose screen is the best argument.

```html
<section class="section first" style="text-align:center">
  <div class="backdrop"></div>
  <div class="head center" data-reveal style="max-width:760px">
    <h1 class="display" style="font-size:clamp(40px,6vw,80px)">One headline <span class="mute">in two tones.</span></h1>
    <p class="lead" style="--measure:440px">One sentence with the promise.</p>
    <div class="row" style="justify-content:center"><a class="btn btn-primary btn-lg" href="/app">Open the app</a><a class="btn btn-lg" href="/docs">Read the docs</a></div>
  </div>
  <div class="showcase silk grain" data-reveal> …browser mock with the app… </div>
</section>
```

## Extra landing sections

### Use cases (segmented tabs)

```html
<section class="section line-top">
  <div class="wrap stack" style="--gap:40px">
    <h2 class="title"><span class="mute">Yield available,</span> where your users are.</h2>
    <div class="split" style="align-items:stretch;gap:12px;grid-template-columns:minmax(0,5fr) minmax(0,7fr)">
      <div class="stack" style="--gap:12px">
        <div class="seg block" role="tablist" aria-label="Use case">
          <button role="tab" aria-selected="true" aria-controls="uc-1" type="button">Neobank</button>
          <button role="tab" aria-controls="uc-2" type="button">Wallet</button>
        </div>
        <div class="card" id="uc-1" role="tabpanel"><h3 class="h3">Give your users a better place to save.</h3><p class="small subtle">…</p></div>
        <div class="card" id="uc-2" role="tabpanel" hidden>…</div>
      </div>
      <div class="tint-card grain" style="min-height:420px"> …flow diagram with .node cards… </div>
    </div>
  </div>
</section>
```

### FAQ

```html
<div class="acc-auto" data-acc style="max-width:760px">
  <div class="acc-item"><button class="acc-btn" type="button" style="color:var(--fg)">Question in plain words?<i data-lucide="chevron-down" class="chev"></i></button>
    <div class="acc-panel"><div><div style="padding-left:0">Two or three sentences.</div></div></div></div>
</div>
```
Without `data-acc-auto` it is a normal accordion (one open at a time; add `data-multi` for many). Put the title on the left in a split at desktop widths.

### Pricing

Three plans in `.grid` with `--cols:3`: the two outer ones `.card`, the recommended one `.card-white` with `box-shadow:var(--shadow-lg)`. Inside: plan name (`.h4`), price as `.amount` with the period in `.frac`, one line of who it is for, a 5-item list with check icons, and a full-width button (black only on the recommended plan). No "Most popular" badge unless the data says so.

### Logo band

A `.marquee` between two hairlines, logos 24 to 32px tall in `--fg` at 85% opacity (or white inside a hero frame). Only logos the user is allowed to show.

## App blueprint

Shell:
- Header: wordmark left; search box with ⌘K, an overflow menu (theme, docs, settings), and the main action as a black pill or split button on the right. Same width as the column.
- Body: one centered column, 960px, inside rails. No sidebar unless the app has more than about six top-level areas; then use the docs sidebar pattern (filled gray, groups, current item in white).
- Top-level objects as folder tabs (`.ftabs`), each tab with a state badge when the data has one.

Screen types:
| Screen | Parts |
|---|---|
| Overview | tint hero card (one big figure, one or two actions, one glass info card), strip of 3 figures with one sparkline, detachable panels for the details |
| List | filters in one row above the table (search, custom selects, no Apply button, no titles above filters), table with row actions, empty state |
| Detail | header row (name, state badge, actions), strip, panels or tabs |
| Settings | panels per group, each a `form[data-validate]` with fields in a 2-column grid, Reset and Save on the right |
| Flow (deposit, create, invite) | dialog with 1 to 3 steps: fields, a `.control.big` for the main amount, quick choices in a `.seg`, a summary row, a full-width primary button; success step with the drawn check |
| Onboarding | docs-style `.steps` inside a white card, one action per step |
| Loading / empty / error | skeletons shaped like content on first load; `.empty` card with one action; inline error text next to the thing that failed, plus a retry button |

Numbers: one leading figure per screen, compact formats, units and decimals smaller. Tables: right-aligned tabular numbers.

## Docs blueprint

Top bar (wordmark | DOCS, centered search with ⌘K, black pill to the app), tabs row per product area, then three columns: filled sidebar (groups in uppercase 11px, items with icons, theme switch at the bottom), content (cover banner in the accent with the lockup, breadcrumbs, H1, prose with code, steps, callouts, cards for next steps, previous/next pager), table of contents with scroll spy and a "Was this helpful?" row if the product collects feedback. Docs follow the system theme by default.

## Responsive rules

- Check 390, 768, 1024, 1440. Under 900px all splits and bentos stack; under 820px nav links move into the sheet; under 640px dialogs become bottom sheets and the hero title shrinks.
- Grids holding buttons or long labels use `minmax(0,1fr)`; labels wrap instead of overflowing.
- Carousels keep the peek offset so the next card shows; dots stay visible.
- Tap targets at least 36px; inputs at 16px text so phones do not zoom.
