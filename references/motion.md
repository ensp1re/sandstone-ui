# Motion

Motion in this style is slow to start, soft to land, and always says something: content arrives, a number becomes true, a choice is made. Nothing loops for decoration except quiet background life (a drifting glow, a marquee, packets on a lane), and all of it stops under `prefers-reduced-motion`.

## Rules

- Default curve `--ease-out` `cubic-bezier(.22,1,.36,1)`. Use `--ease-in-out` only for height changes and slow drifts, `--ease-roll` only for digits.
- Durations: press 150ms · menus and selects 300ms · panel height 350 to 450ms · reveals 800ms · hero snap 850ms · digit roll 1.6s · line draw 1.4s.
- Stagger 60 to 80ms between siblings; never more than about 8 staggered items.
- Animate `opacity`, `translate`, `scale`, `filter`, `clip-path`. Height only for opening content, through `grid-template-rows: 0fr → 1fr` (no inner scroll boxes, no fixed heights).
- Reveal content once, the first time it enters the view. Do not animate again on scroll back.
- One signature effect per viewport. A section that already has a moving figure gets a plain reveal for its text.
- Changing content in place (tabs, filters, chart range): keep the old content until the new is ready, then swap with the `swap-in` blur fade. Do not flash a skeleton for a same-page change.
- Everything must work and read correctly with motion off. The kit's reduced-motion block makes transitions instant and stops loops; when you add an effect, check it there too.

## Recipes

| Effect | Hook / class | What it does | Where |
|---|---|---|---|
| Blur-in reveal | `data-reveal`, `data-stagger` on a parent | from 0 opacity, 10px blur, 24px down to rest in 0.8s; `--i` sets the stagger | every section head, card, list |
| In-view flag only | `data-in` | adds `is-in` without its own animation, so a child can animate (bars grow, donut fills, checks pop, code lines appear) | figures |
| Hero snap | `data-hero` on `.hero` | after 8px of scroll the full frame clips (`clip-path: inset(... round 22px)`) into a centered square card; the title turns from white to black and its outer words move apart so the middle word sits on the card; logos fade; topo background fades in | landing hero |
| Rolling digits | `data-roll` | every digit becomes a 0 to 9 column that rolls to its value, 70ms apart | stats, prices, KPI |
| Letter fill | `data-fill` on a heading | letters change from accent 300 to the heading color as the heading crosses the viewport (scroll-linked, reversible) | the statement band |
| Auto feature list | `data-acc data-acc-auto` | open item draws a progress line for 7s, then the next opens; paired figure cross-fades with blur | feature split |
| Detaching panels | `.panels[data-acc]` | open panel moves apart from its neighbours (margin 12px, corners round) while its body grows | app |
| Menu / select | `data-menu`, `data-select` | panel fades, rises 6px and scales from 0.98 in 300ms; items follow 30ms apart | nav, app |
| Mobile sheet | `data-sheet-toggle` | sheet drops 12px into place, scrim dims and blurs 2px | phones |
| Dialog | `dialog.modal` | rises 24px and scales from 0.985 (CSS `@starting-style`); bottom sheet under 640px | app |
| Segmented pill | `.seg` | white pill slides to the selected option | choices |
| Press | `.btn:active` | scale to 0.97 in 150ms | every button |
| Next arrow nudge | `.nudge` | arrow moves 3px right and back on hover | carousel next |
| Marquee | `.marquee` | endless strip at `data-speed` px/s, faded edges, pauses on hover | logos |
| Carousel | `[data-carousel]` | native scroll-snap, buttons scroll one card, dots stretch to 24px | testimonials, articles |
| Code lines | `.code-window` inside `data-in` | each line blurs in 70ms after the previous; caret blinks | developer cards |
| Bars grow | `.bars` inside `data-in` | bars scale up from the bottom, 60ms apart | charts on landing |
| Donut fill | `.donut` inside `data-in` | arc grows to `--donut-v` in 1.1s | gauges |
| Line draw | `[data-chart]` | line draws itself in 1.4s when visible | charts |
| Check pop | `.checklist .ok` | checks pop with a small overshoot, one by one | "it happens for you" stories |
| Live ping | `.live` | dot with a slow 2.2s ping ring | real live state only |
| Lanes and packets | `.flow .lane`, `.packet` | dashed lanes march; packets travel along `offset-path` | money or data moving |
| Floating chips | `.chip-float` | chips bob 8px over 5s, offset with `animation-delay` | alerts, labels on art |
| Glass cube | `.cube-scene` | nested cubes turn slowly (22s), the middle one reversed | scale, storage, layers |
| Coin | `.coin` with stacked `i` layers | tilts back and forth; the stacked layers give it thickness so it never turns into a line | tokens, payments |
| Glow drift | `.glow` | blurred blob drifts 14px over 9s | behind statements, articles |
| Skeleton sweep | `.skel` | soft light band moves across | first load only |
| Field error | `.field.is-error` | 6px shake, red hint | forms |
| Toast | `S.toast()` | blurs in from 16px below, leaves after 2.4s | confirmations |
| Success check | `svg.check-draw` | circle pops, check stroke draws | end of a flow |

## The hero snap, in detail

Markup (from `assets/landing.html`):

```html
<section class="hero" data-hero>
  <div class="backdrop"></div>
  <div class="hero-bg"><canvas data-topo data-seed="4"></canvas></div>
  <div class="hero-stage bleed">
    <div class="hero-frame notch"><canvas data-terrain data-seed="11"></canvas></div>  <!-- or <img>/<video> -->
    <h1 class="hero-title"><span>Every</span> <span class="hero-mid">drop</span> <span>counted.</span></h1>
    <div class="hero-logos marquee">…</div>
  </div>
  <div class="hero-after"> lead + stats </div>
</section>
```

- The headline must have three parts with a short middle word (2 to 6 letters), because that word sits on the card. Good: "Every / drop / counted.", "Save / your / way.", "Ship / with / proof." If the product's best headline does not split like that, use the panel hero or the centered hero from blueprints.md instead of forcing it.
- `--hero-card` is the card size (150 to 400px, from viewport). The script measures the middle word into `--mid-w` so the outer words start next to it.
- The frame's media can be the terrain canvas, a user photo or a muted video. Keep it calm and low contrast so white text reads; the frame adds a bottom shade.
- Under reduced motion the state still switches, just without the transition.

## Adding a new effect

Write it as a class plus, if needed, a hook in `sandstone.js` that only toggles classes or CSS variables. Keep timing and easing in tokens. Check: does it explain something? does it run once? does it stop under reduced motion? does it still look right in a background tab where timers are throttled (judge the end state)?
