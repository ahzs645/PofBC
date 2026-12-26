# Archive pins

Pins and buttons redrawn as vectors from the archived photographs assessed in
[`research/pins`](../../../research/pins). The photographs are not in this repository.

One module in `pins/` is one design. `npm run build:pin-archive` draws them all into
`public/pins/archive/<id>.svg` and `.json`, and writes the shelf's index, `public/pins/archive.json`.
Give it ids to draw only those and leave the index alone; `-- --check` reports what is out of date.
The site gives every one the same viewer, tour, 3D model and back options as its other pins.

## A pin

```js
const NAVY = '#101d6b'
const SITE = 'public/identity-collected/northern-bc-travel-guides/fort-st-john-energetic-black-2012.svg'

export default {
  id: 'fort-st-john-energetic-city',      // the file's name
  title: 'Fort St. John, The Energetic City', place: 'Fort St. John',
  topic: 'north',                         // a series in src/pins/archiveShelf.js
  listings: ['296872241070'],             // every archive record of this design. Never shown
  kind: 'enamel',                         // round, oval, square, enamel, plaque or brooch
  enamel: 'soft', metal: 'gold',          // enamel only: soft, hard or printed; gold, brass, silver, copper or black
  size: [300, 204],                       // the drawing's units; the longer side is 300
  mm: 25, sizeFrom: 'ruler',              // the whole width. 'usual' when nothing shows the size
  ground: NAVY,                           // the colour that reaches the edge
  cut: 'M0 104 …Z',                       // the die's outline: one closed path that reaches all four sides
  when: '1993', maker: '…',               // only when the pin says so
  blurb: '…', about: ['…'],               // one line for the card; one to three paragraphs
  details: [{ part: 'Sunrise', label: 'Sunrise', words: '…' }],   // one to four layers worth pointing out
  uses: [SITE],                           // site drawings reused: the pin links to their records by itself
  links: [{ label: '…', to: { view: '…' } }],                     // other places on the site, from links.mjs
  backing: { pattern: 'waffle' }, backSeen: true,
  draw(k) { return [k.layer('Ground', k.p(this.cut, NAVY)), …] }
}
```

- `round` is drawn 300 by 300 without a `cut`; paint the ground past the circle, since it wraps the rim.
  `oval` needs no cut either, and may stand tall or wide. `square` is a printed film button, rectangles too. `plaque` is moulded
  plastic, `brooch` a printed plate with a bar pin.
- `openings: ['M…Z', …]` cuts holes right through the metal, one closed path each (`expo-86-xerox`), with no sharp
  notch pointing into the hole: the rounded edge needs about 0.2 mm to turn (`surrey-i-love`). `pins.test.js`
  checks that none is bridged over.
- `enamel` pins are modelled from their colours: paint raised metal with `k.metal` and lettering or
  lines struck into metal with `k.struck`; every other colour becomes enamel. Finish with a `Rim`
  layer, the cut stroked with `k.metal` (about 7 wide, half of it falls outside). A metal line lies
  between two enamels on a real die, so give shapes their outline.
- `sculpted: true` is for soft enamel pins modelled in the round (`fort-nelson-gold-moose`). Every part a closed
  `k.struck` line encloses swells to a rounded crown; an open struck line inside a part is only cut into it, as fur
  or a fold. Draw a figure as overlapping parts (haunch, body, neck, head), each with its own line about 1.8 wide.
- Layers go back to front. The first is `Ground` and covers the whole face. Name the others for what
  they show; the tour lights them one at a time, so keep one subject to a layer.
- No gradients, shadows, highlights or wear: flat colours as the pin was made. Under 90,000 characters.

## The kit (`scripts/pins/archive/kit.mjs`, given to `draw` as `k`)

| | |
|---|---|
| `p(d, fill, stroke, width)` `l(d, stroke, width)` `c(x, y, r, fill, …)` `e(x, y, rx, ry, fill, …)` | shapes |
| `rect(w, h, corner, x, y)` `ellipse(cx, cy, rx, ry)` `polygon([x, y], …)` `star(cx, cy, outer, inner, points, turn)` | paths |
| `shift(d, { x, y, scale, sx, sy, turn, about })` `move(x, y, markup, sx, sy)` `rot(angle, x, y, markup)` `repeat(n, fn)` | moving things |
| `text(words, { x, y, h, w, font, align, track, slant, turn, fill, stroke, strokeWidth })` | `y` is the baseline, `h` the capitals' height, `w` fits the line to a width, `track` a share of `h` |
| `arcText(words, { cx, cy, r, ry, h, at, inside, span, … })` | round a circle: `at` in degrees clockwise from the top, `inside` to read along the bottom |
| `pathText(words, { along, h, w, fit, … })` | along any open path |
| `reuse(file, { x, y, w, h, crop, colours, all, drop })` | a drawing the site has already |
| `traced(id, name)` | a shape traced from the photograph |
| `flag(…)` `leaf(…)` `tree(…)` | from `scripts/pins/drawing.mjs` |

Fonts are the files in `fonts/`, by name (`oswald-700`, `eb-garamond-500i`).

## Tools

```
node scripts/pins/archive/links.mjs kelowna                      places to link to, drawings to reuse
node scripts/pins/archive/links.mjs --look FILE.svg [OUT.png]    a drawing's ink box, colours and picture
python3 scripts/pins/archive/trace.py --help                     square up a photograph, list colours, trace shapes
npm run -s build:pin-archive -- ID [ID …]                        draw some
node scripts/pins/archive/compare.mjs OUT.png ID=FLAT.png …      photograph, drawing and both, side by side
```

`trace.py find` then `square --pin ID` gives a flat picture and the die's outline as the trace `cut`.
`shape` traces one colour. Straight and round outlines are better written by hand over the trace, and
lettering in a known face is better set than traced.

## Copy

It is a showcase. Say what the pin shows, whose it was and what is good about it, in plain words a
visitor enjoys. Say only what the pin or the site's own records support. Nothing about photographs,
sellers, listings, measuring or how it was redrawn, and no long dashes. The build refuses those.
