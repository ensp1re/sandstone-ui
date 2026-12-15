# Backgrounds, art and figures

Everything here is drawn by CSS, SVG or canvas from the accent ramp, so it changes color with `data-accent` and never needs an image file. Use real photos only when the user supplies them (team, product, place). Never use stock photos or another brand's renders.

## Pick art for the idea

Every landing opens with the snap hero (blueprints.md, variant A): it is the signature move, whatever the product. The table picks what fills its frame. Use the panel or centered hero only when the user asks for a quieter page or for a secondary product page; then the diagram from this table moves into the panel.

| The product is about… | Snap hero frame | Feature figures |
|---|---|---|
| land, farming, travel, outdoors, maps, energy | terrain canvas + topo lines | donut gauge, flow lanes, bars |
| money, payments, savings, banking | terrain or silk surface | coin, flow lanes with packets, area chart, rolling figures |
| storage, infrastructure, security, scale | silk surface + grid lines | glass cube, checklist pill card, code window |
| developer tools, APIs | silk surface + grid lines (diagram goes in the first feature) | code window, lanes and nodes, checklist |
| analytics, reporting, finance ops | silk surface + fan lines | bars, area chart, treemap tiles, donut |
| health, people, community | silk surface (moss or plum) | avatar grid, area chart, checklist |
| AI, automation | silk surface + topo lines | flow lanes, floating chips, code window |
| crafts, food, places, physical goods | the object from above or side in CSS/canvas, or the user's own photo | simple CSS/SVG drawings of the objects, rolling numbers |

One figure per card, one idea per figure. If a card's idea has no honest figure, use a big rolling number instead.

## Surfaces and backgrounds

| Class / hook | Looks like | Use |
|---|---|---|
| `.backdrop` (+ `.bottom`) | warm gradient from `--backdrop` to paper, 940px tall | top of the landing behind the hero; the footer has its own |
| `.frame` + `.line-top` | 1px rails and full-width hairlines | page structure |
| `canvas[data-topo]` | contour lines from warped noise (`data-seed`, `data-levels`, `data-step`, `data-scale`; color from `--topo`) | hero background in card state, pattern band above the CTA, article covers |
| `canvas[data-terrain]` | layered ridges with sandstone strata, a soft dune in front, faint dome grid in the sky, grain | hero frame, article covers, quote sides |
| `.grid-lines` (`.dark` for dark lines on light) | 40px square grid at 7% | tinted cards, CTA band, docs cover, panel heroes |
| `.dots-bg` | 22px dot field at 7% | behind figures in feature cards |
| `.hatch` | 135° hairline hatching | treemap tiles, empty chart areas |
| `.glow` | 680px blurred ellipse in accent 200 to 300, slow drift | behind statements and article rows |
| `.silk` | soft folded-fabric gradient in the ramp with a diagonal sheen | showcase card, quote sides, covers |
| `.grain` | 8% film grain overlay | on silk and tinted areas so gradients do not band |
| `.notch` (`.mid`) | smooth V cut into both side edges at 77% (or 50%) height | hero frame, CTA band, special cards |
| `.pblur` (4 `i` children) | progressive blur that thickens toward the bottom | where a mock or image fades into a bar |
| `.band` + topo canvas | 112px strip of contour lines between hairlines | a pause before the CTA |
| `.tint-card` | accent 500 to 600 gradient with a light bloom | app hero card, cover cards |

Combine at most two of these in one area (for example tint + grid, silk + grain).

## Figures

| Figure | Markup | Notes |
|---|---|---|
| Glass cube | `.cube-scene` > three `.cube` (with `--s` 215/140/76px) > six `i` each | nested, slowly turning, middle one reversed; looks like glass because faces are translucent gradients with a white hairline |
| Coin | `.coin` > 11 `i` with `--layer` 0…10 + `.face` and `.face.back` | stacked layers give edge thickness; put one letter or symbol on the face |
| Flow lanes | `svg.flow` with `path.lane` (dashed, marching) + `.packet` spans with `style="offset-path:path('…')"` + `.node` cards | the path string in `offset-path` must match the SVG path and the SVG must render at its viewBox size (or scale the packets with the same factor) |
| Floating chips | `.chip-float` with a `.live` dot or an icon | stack 2 or 3, offset their `animation-delay` |
| Bars | `.bars` > `i` with `--bar-v` (height) and inner `b` with `--bar-part` (darker part) | inside `data-in`; 7 to 14 bars |
| Donut | `svg.donut` with `circle.track` and `circle.val`, `pathLength="100"`, `--donut-v` | stack the number on top with a grid |
| Area / line chart | `<div data-chart="[…]" data-labels="a,b,c" style="--chart-h:220px">` | `S.chart(el, values, {labels, mini, step, prefix})`; `el.chart.update(values)` redraws; color is `currentColor` (default green), so set `color` on the element |
| Sparkline | `data-chart="[…]" data-mini` | for strips and table rows |
| Treemap tiles | `.tiles` > `.tile.hatch` with `--tile-w` (of 12 columns) and `--tile-h` (rows); phones fall back to 2 columns | label with dot (`--tile-c` for a state color) and percent |
| Avatar grid | `.avatars` > `i` | user counts, community |
| Pill card + checklist | `.pill-card` + `ul.checklist` | automated steps |
| Code window | `.code-window` | real code from the product, 6 to 10 lines |

## Hero media from an image model (optional)

If the user has an image generator and wants a rendered 3D hero, write a prompt in this shape and use the result inside `.hero-frame`:

"Soft studio 3D render of [subject tied to the product, e.g. eroded sandstone mesas / a stack of frosted glass blocks / a quiet field at dawn], muted [accent] palette, warm off-white light gray sky, very shallow depth of field with a blurred foreground, gentle grain, no text, no logos, calm, minimal, wide 16:9."

Keep it low contrast so white headline text reads on it. A short muted loop video (5 to 8 s, no cuts) works the same way.
