# Components

Every part, with the smallest markup that works and the rules that keep it in style. Class names are from `assets/sandstone.css`; behavior hooks (`data-*`) are wired by `assets/sandstone.js`. Icons are written as `<i data-lucide="name"></i>` (Lucide UMD script, pinned version in the template pages); swap for the project's icon set if it has one.

Contents: Frame and sections · Nav · Dropdown · Mobile sheet · Buttons · Tags and wordmark · Headings · Cards and bento · Feature list (auto accordion) · Features row · Trust strip · Stats · Testimonials · Carousel · Logo marquee · Article cards · Browser mock and showcase · Code window · Checklist and pill card · CTA band · Footer · Cookie banner · Forms · Select · Segmented control · Table · Badges and live dot · Tooltip · Toast · Dialog and bottom sheet · Command palette · Skeleton · Empty state · App tabs, tint card, strip, panels · Docs parts

## Frame and sections

```html
<main class="frame">                       <!-- 1280px column with 1px rails -->
  <section class="section line-top">       <!-- 96px padding, hairline across the full viewport -->
    <div class="wrap">…</div>              <!-- 1160px content -->
  </section>
</main>
```
`.bleed` lets a child break out of the frame to the viewport edges (hero stage, carousels). `.split` is a two-column grid that stacks under 900px. `.stack` / `.row` take `--gap`. `.grid` takes `--cols`.

## Nav

```html
<header class="nav" data-nav-top>          <!-- data-nav-top: transparent until the page scrolls -->
  <div class="nav-in">
    <a class="wordmark" href="/">name<span class="dot">.</span></a>
    <nav class="nav-links">
      <div class="dropdown hide-sm" data-menu data-hover>…</div>
      <a class="nav-link hide-sm" href="/pricing">Pricing</a>
      <a class="btn btn-primary" href="/app">Open app</a>
      <button class="btn btn-icon nav-burger" data-sheet-toggle aria-label="Menu" style="background:none">
        <i data-lucide="menu" class="ic-open"></i><i data-lucide="x" class="ic-close"></i></button>
    </nav>
  </div>
</header>
```
Rules: 60px tall, sticky, blurred paper background, hairline bottom. Three or four links at most; one black pill on the right. Links are 14px medium with a soft pill hover. `.hide-sm` items move into the sheet under 820px.

## Dropdown

```html
<div class="dropdown" data-menu data-hover>
  <button class="nav-link" type="button">Product <i data-lucide="chevron-down" class="chev"></i></button>
  <div class="menu">                         <!-- add .right to align right -->
    <a class="menu-item rich" href="#"><b>Sensors</b><span>Soil probes and flow meters.</span></a>
    <div class="menu-sep"></div>
    <button class="menu-item" type="button"><i data-lucide="sun"></i>Light</button>
  </div>
</div>
```
Opens on click (and hover with `data-hover` on mouse devices), closes on outside click and Escape. Panel is frosted white, 18px radius, items fade and rise with a 30ms stagger. Rich items: title plus one short line, only when names alone do not tell items apart.

## Mobile sheet

```html
<div class="scrim"></div>
<nav class="sheet">
  <p class="small muted">Product</p>
  <a href="#">Sensors<span>Soil probes and flow meters.</span><i data-lucide="arrow-right"></i></a>
  <hr>
  <a href="#">Pricing<i data-lucide="arrow-right"></i></a>
</nav>
```
Drops from under the header with a dim, lightly blurred scrim. Rows are 18px DM Sans with a one-line description and a right arrow (arrows are allowed here: they mark a row that navigates).

## Buttons

| Class | Look | Use |
|---|---|---|
| `.btn.btn-primary` | black pill | the one main action per view |
| `.btn` | gray pill | secondary |
| `.btn.btn-ghost` | outline pill | tertiary, Reset, Cancel |
| `.btn.btn-light` | white pill, accent text | on dark bands, photos, tinted cards |
| `.btn.btn-glass` | translucent white | second action on tinted cards |
| `.btn.btn-danger` | red tint | destructive |
| `.btn-sm` 32px · default 36px · `.btn-lg` 48px | | |
| `.btn-icon` | square/circle icon button | always with `aria-label` |
| `.btn.btn-circle` | 32px outline circle | carousel previous and next; add `.nudge` to the next arrow |
| `.btn-split` | two joined pills | main action plus a menu of related actions |
| `.is-loading` | spinner, label hidden | while a request runs |
| `.link` | text link, underline on hover; `.link-out` adds ↗ | inline and card links |

Press scales to 0.97 in 150ms. Labels say the result ("Save settings", "Book a field visit").

## Tags and wordmark

```html
<span class="tag">Field app</span>
<span class="wordmark">name<span class="dot">.</span> <span class="lockup">Field</span></span>
```
The wordmark is the product name in lowercase DM Sans 600 with an accent dot. Sub-products are the wordmark plus an outlined uppercase pill (`.lockup`). Tags are 28px outlined pills in the muted accent: at most three per page, only for real names.

## Headings

```html
<h2 class="title"><span class="line mute">Rain is a guess.</span><span class="line">Soil data is not.</span></h2>
<h2 class="title">Trusted by growers <span class="mute">in dry places.</span></h2>
<h2 class="title"><span class="mute">Meet the</span> field app</h2>
```
Head blocks: `.head` (stacked, left), `.head.center`, `.head-row` (heading left, actions right, aligned to the bottom). Lead under a heading: `.lead` (subtle color, 460px measure). Write the lead only when it adds a fact.

## Cards and bento

```html
<div class="bento">
  <article class="card span-7"><h3 class="card-title">Connect a probe with one call</h3><div class="art">…figure…</div></article>
  <article class="card span-5">…</article>
  <article class="card span-6">…</article><article class="card span-6">…</article>
</div>
```
Cards are 460px tall (`--bento-h`), title top-left in 16px Inter medium, the figure centered in `.art`. Each card shows one idea with one figure, no paragraph. Spans add up to 12 per row; all stack to full width under 900px. `.card-white` for white cards on gray.

## Feature list (auto accordion)

```html
<div class="acc-auto" data-acc data-acc-auto data-acc-media="#feature-art">
  <div class="acc-item is-open">
    <button class="acc-btn" type="button"><span class="ibox"><i data-lucide="droplets"></i></span>Soil moisture</button>
    <div class="acc-panel"><div><div>…one sentence… <a class="link small" href="#">How probes work</a></div></div></div>
    <span class="acc-progress"></span>
  </div>
  …
</div>
<div class="card dots-bg"><div class="media-stack" id="feature-art"> <figure 1/> <figure 2/> … </div></div>
```
The open item draws a black progress line under itself (7s, `--acc-dur`) and then opens the next; the figure on the right swaps with a blur cross-fade. Pauses on hover and when off screen. Closed items are muted gray. 3 to 5 items.

## Features row

```html
<div class="features" data-stagger>
  <div class="feature" data-reveal><h3><i data-lucide="map"></i>Draw your zones</h3><p>…</p></div> ×4
</div>
```
Four columns split by hairlines (two on tablet, one on phone). Icon in a small gray box, 14px title, 14px text, two lines at most.

## Trust strip

```html
<div class="trust"><span class="row"><span class="ibox"><i data-lucide="plug"></i></span>Works with most valve controllers</span>…</div>
```
Centered, under a bento. Two or three facts that are true.

## Stats

```html
<dl class="stats center">
  <div class="stat" data-reveal><dt>Fields</dt><dd data-roll>12K+</dd></div>
</dl>
```
`data-roll` turns digits into rolling columns when visible; the real text stays for screen readers. Use the compact format. Three stats at most; in apps prefer one large figure and quieter rest.

## Testimonials

```html
<section class="section line-top" data-carousel>
  <div class="wrap head-row"><h2 class="title">…</h2><div class="row"><div class="dots"></div><button class="btn btn-circle" data-prev aria-label="Previous">…</button><button class="btn btn-circle nudge" data-next aria-label="Next">…</button></div></div>
  <div class="carousel bleed" style="--peek:calc((100vw - min(100vw - 16px, 1280px))/2 + var(--pad))">
    <figure class="quote">
      <div class="quote-body"><span class="wordmark">Company</span><span class="quote-mark">“</span><blockquote>…</blockquote><figcaption class="quote-who">Name<span>Role, Company</span></figcaption></div>
      <div class="quote-side silk grain">photo or one result figure</div>
    </figure>
  </div>
</section>
```
Cards are taupe (accent 500 to 600 mix, so white text passes 4.5:1), 977px wide, starting at the content edge and running off the right side. The right half is a real photo if the user has one; otherwise one result figure on a silk surface. Never invent a quote as real.

## Carousel

Any `[data-carousel]` wrapper with a `.carousel` track (scroll-snap), optional `[data-prev]`, `[data-next]` and `.dots`. Dots are 6px; the current one stretches to 24px. `--slide-gap` sets the gap, `--peek` the start offset.

## Logo marquee

```html
<div class="marquee" data-speed="40"><div class="marquee-track" style="--logo-gap:56px"> logos… </div></div>
```
The script clones the items once and scrolls at `data-speed` px/s; edges fade out; hover pauses. Only logos the user owns or has permission to show; in demos use plain text names with an icon (`.logo-text`).

## Article cards

```html
<a class="post" href="#"><div class="post-cover">cover</div><h3>Title</h3><p>Excerpt</p><time datetime="2026-12-02">Dec 2, 2026</time></a>
```
373px wide in a carousel. Cover 1200:630, 16px radius, white border, small shadow, zooms to 1.04 on hover. Covers are generated: silk with a wordmark lockup, a topo canvas, a terrain canvas, a tinted card with one big number.

## Browser mock and showcase

```html
<div class="showcase silk grain">
  <div class="browser" style="height:min(600px,64vw)">
    <div class="browser-bar"><span class="lights"><i></i><i></i><i></i></span><span class="url">app.name.com</span></div>
    <iframe src="app.html" title="App preview" tabindex="-1" inert loading="lazy" style="width:133.34%;height:133.34%;border:0;transform:scale(.75);transform-origin:0 0"></iframe>
  </div>
  <div class="pblur"><i></i><i></i><i></i><i></i></div>
  <div class="showcase-bar"><span class="row">devices + one line</span><a class="btn btn-light" href="/app">Open the app</a></div>
</div>
```
The mock overlaps the top of the silk card by 90px; a progressive blur melts its bottom into the bar. Embedding the real app page (scaled iframe, inert) keeps the picture honest and always up to date.

## Code window

```html
<div class="code-window" data-in>
  <div class="code-tools"><span>ts</span><button data-copy-from="#c1" aria-label="Copy code">…</button></div>
  <pre id="c1"><span class="ln" style="--i:0">…</span><span class="ln" style="--i:1">…<span class="caret"></span></span></pre>
</div>
```
5px gradient border (accent 300 to 450), white inside, DM Mono 13/20, line numbers from CSS counters, lines blur in one by one, caret blinks at the end. Token colors: `.tok-k` keyword, `.tok-s` string, `.tok-c` comment, `.tok-v` value, `.tok-m` method.

## Checklist and pill card

```html
<div class="pill-card"><i data-lucide="cloud-rain"></i>Rain on Thursday<span class="btn btn-primary btn-icon">…</span></div>
<ul class="checklist" role="list"><li>Forecast checked<span class="ok" style="--i:0">✓</span></li>…</ul>
```
A white floating pill with a list tucked under it; green checks pop in one by one after the card enters view. Good for "what happens automatically" stories.

## CTA band

```html
<div class="cta notch mid" data-reveal>
  <div class="overlay grid-lines"></div>
  <h2 class="title"><span class="line">Water less.</span><span class="line">Grow the same.</span></h2>
  <p>One concrete line.</p>
  <a class="btn btn-light btn-lg" href="#">Book a field visit</a>
</div>
```
Dark accent 800 with a soft lighter glow at the bottom right, faint grid, side notches at mid height. Put a topo pattern band (`.band` with `canvas[data-topo]`) right above it.

## Footer

```html
<footer class="footer">
  <div class="wrap">
    <div class="footer-top"><div>wordmark + one line</div><nav class="footer-cols">4 columns of h4 + links</nav></div>
    <div class="footer-mark"><svg viewBox="0 0 1000 205"><text x="0" y="190" textLength="1000" lengthAdjust="spacingAndGlyphs">name.</text></svg></div>
    <div class="footer-legal"><span>© 2026 Company</span><span class="row"><a>Privacy</a><a>Terms</a></span></div>
  </div>
</footer>
```
Warm gradient to the backdrop color; giant outline wordmark drawn with a hairline stroke across the full width; legal text 12px. Keep legal text to what the product really needs.

## Cookie banner

`.cookie` fixed bottom-left card. Only when the site uses non-essential cookies. Two equal buttons ("Reject all" as `.btn`, "Accept all" as `.btn-primary`) plus a "Manage" link; rejecting must be as easy as accepting.

## Forms

```html
<form class="stack" data-validate data-done="Settings saved">
  <div class="field">
    <label class="label" for="low">Alert when moisture is below</label>
    <div class="control"><input id="low" type="number" min="5" max="60" required data-msg="Use a number from 5 to 60."><span class="affix">%</span></div>
    <p class="hint">5 to 60</p>
  </div>
  <div class="field"><label class="label" for="notes">Notes</label><div class="control area"><textarea id="notes"></textarea></div></div>
  <label class="choice"><input class="check" type="checkbox">Pause watering in strong wind</label>
  <label class="choice"><input class="switch" type="checkbox">Text me</label>
  <input class="range" type="range" min="0" max="100" value="40">
  <div class="row" style="justify-content:flex-end"><button class="btn btn-ghost" type="reset">Reset</button><button class="btn btn-primary" type="submit">Save settings</button></div>
</form>
```
- `.control` is a 44px filled pill with no border; focus turns it white with a hairline and a small shadow. `.control.big` (64px, 28px DM Sans) for the one amount a flow is about. `.control.area` for text areas.
- Prefix and suffix go in `.affix`. An inline option chip (`.chip`) can sit inside a control (for "Monthly ▾").
- `data-validate` uses the browser's constraint checks, shows `data-msg` in the hint, shakes the field, focuses the first error, then shows a loading button and a toast.
- Every input keeps a visible label tied by `for`/`id`. Placeholders show a format, not the label.
- Helper text only for a rule the user cannot guess.

## Select

```html
<div class="field select" data-select>
  <span class="label" id="sched-l">Schedule</span>
  <button class="control" type="button" aria-labelledby="sched-l"><span data-value>Every 2 days</span><i data-lucide="chevron-down" class="chev"></i></button>
  <input type="hidden" id="sched" value="2">
  <div class="menu">
    <div class="menu-item" role="option" data-value="1">Daily<i data-lucide="check" class="tick"></i></div>
    <div class="menu-item" role="option" data-value="2" aria-selected="true">Every 2 days<i data-lucide="check" class="tick"></i></div>
  </div>
</div>
```
Listbox with arrow keys, Enter, Escape; writes the hidden input and fires `change`. Never a native `<select>`.

## Segmented control

```html
<div class="seg" role="tablist" aria-label="Period"><button role="tab" type="button" aria-selected="true">Neobank</button><button role="tab" type="button">Wallet</button></div>
```
Gray track with a white pill that slides to the selected item (`.seg.block` stretches to full width). With `aria-controls` it switches panels (which blur in); without, listen to the `tabchange` event.

## Table

```html
<div class="table-wrap"><table class="table"><thead><tr><th>Alert</th><th class="r">Amount</th></tr></thead><tbody>…</tbody></table></div>
```
White, 18px radius, 12px gray headers, hairline rows, accent-tinted hover, numbers right-aligned with tabular digits. Each row needs a clear next action (a switch, a link, a menu).

## Badges and live dot

`.badge` neutral · `.badge-success` · `.badge-warning` · `.badge-danger`; inside dark areas they turn translucent white. `<span class="live"></span>` is a green dot with a slow ping. Use both only for state the data really has.

## Tooltip

`data-tip="Fields with at least one active probe."` on a focusable element (an info icon button with `aria-label`). Dark, 12px, appears after 0.3s.

## Toast

`S.toast('Settings saved')`. Black pill at the bottom center, blurs in, leaves after 2.4s, announced to screen readers.

## Dialog and bottom sheet

```html
<button data-dialog="water-now">Water now</button>
<dialog class="modal" id="water-now" aria-labelledby="t">
  <div class="modal-head"><h2 class="h3" id="t">Water now</h2><button data-close aria-label="Close">…</button></div>
  <div class="modal-body stack">…fields… <button class="btn btn-primary btn-lg btn-block">Start watering</button></div>
</dialog>
```
Native `<dialog>`: 440px, 26px radius, rises 24px and scales from 0.985; backdrop dims and blurs 2px. Under 640px it becomes a bottom sheet. Click outside or Escape closes. For a success step, swap the body for a drawn check (`svg.check-draw`), one sentence and a Done button.

## Command palette

`dialog.modal.palette[data-palette]` with an input, groups (`role=group` + `.palette-group`) and items (`.menu-item[data-item]` holding `<span data-t>`). ⌘K / Ctrl+K toggles it, typing filters and bolds the match, arrows move, Enter runs. Put the trigger in the header as a `.searchbox` with `.kbd` keys.

## Skeleton

`<span class="skel" style="height:74px;border-radius:var(--r-3xl)"></span>` shaped like the real content, with a soft sweep. Keep old content dimmed while refreshing instead of flashing skeletons.

## Empty state

```html
<div class="card-white empty"><span class="ibox"><i data-lucide="radio-tower"></i></span><p style="color:var(--fg);font-weight:500">No probes in this field yet</p><p>Add a probe to start getting readings.</p><a class="btn btn-primary" href="#">Add a probe</a></div>
```

## App tabs, tint card, strip, panels

- `.ftabs` + `.ftab[role=tab]`: folder tabs with rounded tops; the selected tab joins the page below it. Use for the top-level objects of the app (accounts, fields, projects).
- `.tint-card.on-dark` + `.overlay.grid-lines`: the hero card of an app screen in the accent (500 to 600) with a faint grid, one big `.amount`, a white primary and a glass secondary button, and a `.glass` info card on the right.
- `.strip`: one white row of key figures split by hairlines; the first cell can hold a `data-chart data-mini` sparkline.
- `.panels[data-acc]` of `.panel`: a stack of joined white rows; the open one detaches with 12px space above and below. Header: icon, name, `.meta` (one fact), chevron.

## Docs parts

`.docs-top` (`.docs-bar` + `.docs-tabs`), `.docs` 3-column grid, `.docs-side` filled sidebar with uppercase group labels and current-page item in white, `.docs-cover` tinted cover with the lockup, `.crumbs`, `.prose`, `.codeblock` with header and copy button, `.callout` (`.warn`), `.steps` (numbered black circles joined by a line), `.toc[data-toc]` with scroll spy, `.pager`.
