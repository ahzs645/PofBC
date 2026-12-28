# BC fire emblems, rebuilt from parameters

All 205 emblems on the PofBC fire-departments page, rebuilt as vector drawings from numbers. Nothing is auto-traced: shapes are written by hand from measured points, and the solver only moves the numbers.

Each emblem was laid over its original and corrected where the two disagree:

| Middle value of the 205 | Before | Now |
|---|---|---|
| Colours agree with the original | 81% of the picture | 90% |
| Clearly wrong area once both have the same sharpness | not measured | 1.0% (worst 3.3%) |
| Clearly wrong area (one pixel of shift allowed) | 8.9% | 1.3% |

69 emblems use the shared cross directly. In another 105 the arm outline was corrected by hand, because nine numbers could not reach the published shape. The studio keeps a "Shared-arm version" of those, with every slider. The other 31 carry no cross.

| Where | What |
|---|---|
| `dist/bc-fire-emblems-studio.html` | One offline page: the shared arm with sliders, every emblem beside its published art, and an editor with SVG export |
| `dist/svg/` | 205 SVG files, lettering as outlines, no embedded pictures |
| `dist/emblem-specs.json` | The numbers behind each emblem |
| `src/engine.js` | Turns a spec into an SVG string. No dependencies |
| `src/charges.js` | The kit: hydrant, ladder, axes, helmet, flags, animals and the rest |
| `src/specs-a.js`, `src/specs-b.js` | Hand-written structure and first-guess numbers |
| `src/specs-c.js` | Second pass on the 20 weakest matches, measured against a grid |
| `src/pass3.json` | The solved build from the shared arm and kit alone (174 crosses) |
| `src/edits/` | Hand corrections, one file per emblem |
| `src/pass4.json`, `src/edits2/` | The finished first round, and the second round of corrections for the 25 weakest (and Lavington, which shares Coldstream's art) |
| `src/pass5.json`, `src/edits3/` | The finished second round, the next 24 corrections and the Port Moody civic arms |
| `src/fitted.json` | The finished emblems. This is the master copy |
| `src/fonts.json` | Outlines of the typefaces used |

## The cross

`armPath()` in `src/engine.js` draws one arm and turns it four times. The crown sits at radius 100. Nine numbers set the shape:

| Key | Meaning |
|---|---|
| `ta`, `tr` | angle and radius of the tip |
| `sh`, `kl` | tilt and length of the shoulder leaving the tip |
| `kc` | how broad the crown is |
| `wa`, `wi` | angle and radius of the waist |
| `sb` | bend of the side |
| `cr` | rounding at the tip |

Outlines are a list of `[colour, reach]` pairs stacked behind the fill.

Three more settings cover emblems that are not four equal arms:

| Key | Meaning |
|---|---|
| `side`, `bot` | the same numbers again for the side arms or the bottom arm |
| `pt` | how much of each outline keeps a point at the tip (0 round, 0.9 sharp) |
| `ax`, `ay` | stretch across and down |

Lettering can be shaped too. `fw` fits a word to a width. `env` bends its top edge (`te`, `tm`) and bottom edge (`be`, `bm`, `bt`).

## Use it

```js
import { setFonts, render } from './src/engine.js';
setFonts(JSON.parse(await readFile('src/fonts.json')));
render({ W: 800, H: 800, v: [.5, .5, 236], parts: [
  { t: 'cross', fill: '#c8202a', lines: [['#fff', 3.5], ['#161414', 8]] },
  { t: 'disc', r: 48, fill: '#fff' },
  { t: 'use', n: 'scramble', s: 78 },
  { t: 'text', s: 'YOUR TOWN', r: 78, a: 0, h: 11, k: .8, fill: '#fff' } ] });
```

## Re-solve

In PofBC the tools read `../../public/fire-departments/catalogue.json` and the local
published originals. No downloads are needed to solve or rebuild after installing the
package dependencies. Run the commands below from `artwork/bc-fire-emblems/`.

```bash
npm ci
```

For a standalone copy, `npm run fetch` creates a snapshot under `site/`. Set
`SITE=./site` when using that snapshot. Numeric correction files follow the original
positions stored in `src/fitted.json`, even when the live catalogue order changes.

### Port Moody Fire Rescue

[Edit 142](src/edits3/142.js) replaces only the older centre. The [city drawing](../reconstruction/port-moody.mjs) supplies the two supporters, mural crown, three firs, shield and compartment. Its ship comes from the [police plan cover](../../public/identity-collected/police/port-moody-plan.svg). The code places them in the red roundel and stores ordinary editable paths in the offline studio. The outside cross, lettering, leaf, hydrant and ladder stay in the fire drawing.

Run the following in this directory after installing both the repository and studio dependencies. Use a clean `work/` directory because the merge reads all the pending edits. Inspect the overlay before merging.

```sh
node tools/edit.mjs 142 --3
node tools/overlap.mjs 142 --png work/port-moody.png --json work/overlap.json
node tools/merge.mjs
cd ../..
npm run build:fire-emblems
node --test src/fire/emblems.test.js src/arms/reconstructions.test.js
```

### Other emblems

Solve some emblems by catalogue position, or leave the list out for all of them (about ten minutes on four cores):

```bash
node tools/fit.mjs 12,40-49
```

To redraw an emblem by hand, put a measuring grid over the published art and read off coordinates. Add `fine: true` to the spec so the solver only settles your numbers:

```bash
node tools/grid.mjs grid.png 900 115:.504,.584,290
```

Rebuild `dist/`:

```bash
npm run build
```

To update PofBC after editing, run `npm run build:fire-emblems` from the repository
root. It rebuilds this package, copies the drawings, specifications and standalone studio to
`public/fire-departments/`, creates the SVG archive and regenerates the display copies and
catalogue. The display step uses the [directory build tools](../../research/fire/departments/README.md#rebuilding).
Run `npm run check:fire-departments` at the root to verify the result.

## Correct an emblem

`CORRECTING.md` explains how an edit file works. The tools, in the order they were used:

```bash
node tools/merge.mjs --unpack
```

```bash
node tools/overlap.mjs 12,40 --png overlap.png
```

| Tool | What it does |
|---|---|
| `overlap.mjs` | Lays the redraw over the original and lists the biggest mismatches and the part that causes each |
| `soft.mjs` | The same comparison with our drawing first softened to the original's resolution, so a crisp edge beside a blurry one is not an error. `--align` finds the best position |
| `edit.mjs` | Applies `src/edits/<id>.js` to the shared-arm build, or with `--2` applies `src/edits2/<id>.js` to `src/pass4.json`, or with `--3` applies `src/edits3/<id>.js` to `src/pass5.json`. This replaces later settling for that emblem |
| `weight.mjs` | Compares the ink in every word, which shows a typeface that is too bold or too thin |
| `settle-words.mjs` | Nudges size, spacing and position of words. Faces are not touched |
| `parametrise.mjs` | Swaps a hand-drawn cross for the shared arm where the picture stays as close |
| `alpha.mjs` | Checks that see-through areas are see-through |
| `merge.mjs` | Puts `work/` back into `src/fitted.json` and stops if a typeface is missing |

A part with `cut: 1` is a real hole through everything below it.

## Lettering

`tools/match-fonts.py` compared each lettering style with 4,379 font files, and `tools/pick-fonts.py` chose the closest. Lettering with no good match was drawn letter by letter. Most faces come from Fontsource (OFL, Apache or Ubuntu licences). The Nimbus, URW, TeX Gyre and Liberation faces have their own open licences. The emblems hold outlines only, but check the licence before passing on `src/fonts.json` as a font.

## Limits

- Fine detail in coats of arms, animals and scenes is simplified.
- Typefaces are the nearest open fonts, not always the originals.
- Photo backgrounds, embroidery and metal are suggested with blends.
- Some originals are only 70 to 200 pixels wide, so small details there are a reading of a blurry picture.
- The emblems belong to their departments.
