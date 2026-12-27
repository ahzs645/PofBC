# Correcting an emblem

The goal: our vector redraw should be hard to tell from the published emblem at normal size. Everything is authored geometry (numbers and hand-written paths). **Never auto-trace** (no potrace, contour extraction, or image-to-path code of any kind), never embed a picture, never use `<text>`.

## Loop for one emblem

1. `node tools/overlap.mjs 24 --png /tmp/x.png --cell 700` writes published | ours | mismatch with a grid in emblem units, and prints the biggest mismatched patches with the part that sits there. Look at the picture.
   For detail, `node tools/grid.mjs /tmp/g.png 900 '24:ox,oy,u,x0,y0,x1,y1'` shows a crop of the published art under a fine grid. `ox,oy,u` is `v=` from the overlap printout.
2. Print the current parts: `node -e "const r=JSON.parse(require('fs').readFileSync('src/pass3.json'));const x=Object.values(r).find(q=>q.i===24);x.spec.parts.forEach((p,i)=>console.log(i,JSON.stringify(p)))"`
3. Write `src/edits/24.js` (only this file for this emblem; never touch another emblem's file or shared source):
   ```js
   import { all, sym, arm, find, word, use, H, T, L, V, U, X, PATH, RECT, RB, I, W, K } from './_kit.js';
   export default sp => { Object.assign(sp.parts[0], { pt: .7 }); sp.parts[3] = PATH('M…Z', '#c00', { ink: [K, 1.2] }) };
   ```
   Small fixes: change `sp.parts`. Badly wrong emblem: `all(sp, [ox, oy, u], [ …parts ])` replaces it.
4. `node tools/edit.mjs 24` applies it without solving, then repeat step 1. The overlap tool shows `work/24.json` when it exists.
5. When it looks right: `NW=1 node tools/fit.mjs 24 --polish --edit` lets the solver settle the numbers (20-60 s), then look once more. If the solver made something worse, add `lock: ['x','y','s']` (any keys, also `'lines'`, `'ink'`) to that part, or `sp.fine = true` for the whole emblem, and rerun.

`src/edits/172.js` is a finished full example.

## Units and parts

Origin at the hub, x right, y down, a cross has crown radius 100. `v: [ox, oy, u]` = where the origin is (fraction of width, of height) and how many units the longer side spans. Later parts paint over earlier ones.

- `X(fill, lines, {ta, tr, sh, kl, kc, wa, wi, sb, cr, …})` cross. `ta, tr` tip angle and radius, `sh` shoulder tilt at the tip (negative dips), `kl` shoulder length, `kc` crown breadth, `wa, wi` waist angle and radius, `sb` side bend, `cr` tip rounding. `side: {…}`, `bot: {…}` = own numbers for side or bottom arms, `pt` 0–0.9 = outlines keep sharp tips (many originals have pointed tips where ours are round), `ax, ay` stretch, `top` crown height. `arm(tx, ty, top, wx, wy, {…})` builds these from measured points. `fill` may be an array [top, right, bottom, left].
- `lines: [[colour, reach], …]` = outlines behind the fill, reach measured outward from the edge. `ink: [colour, width]` = a centred line on top. `halo` = the same as lines for kit drawings. `join: 'miter'` for sharp corners.
- `H(r, fill, lines, {x, y, ry, nohub})` disc or ellipse. `RECT(cx, cy, w, h, fill, lines, {rad})`. `ROPE(r, w, fill, line, n, {tw})`. `B(r, angle, degrees, height, fill, lines)` curved band. `RB({x, y, w, h, r, a, tail, drop, fold, notch, fill, back, shade, lines})` ribbon with folded tails (`tail: 0` = none). `PA(points, fill, lines)` symmetric patch: right half `[x, y, corner radius, edge bulge]` top to bottom.
- `T(word, r, angle, height, font, fill, {k, sp, y, …})` on an arc (angle 0 top, 180 bottom reads left to right). `L(word, x, y, height, font, fill, {rot, fw})` straight. `V(word, x, y, height, font, fill, {p, bow})` stacked. `E(word, width, x, te, tm, be, bm, lean, font, fill)` shaped between a curved cap line and base line. `k` letter width, `sp` spacing, `fw` fits the word to a width, `wt` extra weight, `lines` outlines, `it` slant, `sh: [colour, dx, dy]` drop shadow. **The typefaces were matched against 4,300 fonts: keep `f` as it is** unless the word is plainly in the wrong style; if you change one, use a key from `src/fonts.json`. A logo word no font matches can be drawn by hand as one path per letter.
- `PATH(d, fill, {ink, lines, x, y, s, rot, mir})` hand-written path. `mir: 2` adds a left-right mirror copy, `mir: 4` all four quarters. `I(d, colour, width)` = a stroke. `sym(rightHalf)` turns the right half of an outline (M, L, C commands, from top to bottom on the axis) into the whole outline.
- `G(x, y, scale, [parts], rot)` group. `in: 'hub'` on a part (also `'cross'`, `'top'`, `'right'`, `'bottom'`, `'left'`, the `id` of an earlier part, or several joined with `+`) clips it to that shape: use it for flags and scenes inside an arm or the hub. The clip uses the group's own coordinates when the part is inside a `G`.
- If two emblems share artwork, write one file and let the other re-export it: `export { default } from './12.js';`
- Colours are `#rrggbb`, or a blend `{ g: ['#a', '#b', …], a: angle }` / `{ g: […], r: 1 }` radial.
- `U(name, x, y, height, {rot, k, flip, c, d, e, f, g, w, halo})` = kit drawing from `src/charges.js`. `c` main, `d` line, `w` line weight. Kit: hydrant (`v: 'a'|'b'|'c'|'d'`, `sd: ±1`), ladder, pike, ladderpike (`lr`, `pr` leans, `hk: ±1`, `w`, `N`, `tk`), axe, axes (`a, hd, cy, ht`), helmet, leather (side view, shield left), helmetfront, combat, trumpet, nozzle, jaws, scramble (helmet over tools: `v: 'LPAT'`, `la, pa, aa` angles, `cs` casing, colours c helmet, e trumpet, f ladder, p pike, g axe head, h axe handle, d line), leaf, flagCA, flagBC, life, rod, waves, sun, crown, mural, flame, fire, conifer, mountains, feather and more. If the original drawing differs, draw it properly with PATHs.

## What to look for, in this order

1. Wrong or missing structure: arm shape, pointed or round tips, patch outline, ribbons, gutter marks, parts that are missing, invented, clipped (flag leaves cut off) or in the wrong place or order.
2. Lettering: overlapping an edge, clipped, wrong size, spacing or curve, missing outline or shadow.
3. The centre picture: redraw it with enough hand-written paths that it reads as the same drawing (pose, silhouette, main inner shapes, colours). A crude stand-in is not acceptable when the source is clear.
4. Colours, outline widths, blends.

Skip noise you cannot fix: JPEG speckle, embroidery texture, photo backgrounds (use a simple blend). Do not report something as fixed without having looked at the final picture.

## Faults already seen by eye (check each; this list is not complete)

- Tips drawn round that are pointed in the original: 19 30 31 54 64 67 68 76 113 116 137 143 150 151 157 177 182. Maltese type: 62 157. Wrong outer outline: 191. Missing sawtooth rim: 192.
- Lettering clipped or running over an edge: 1 (1956), 9 (VOLUNTEER hidden), 54 (FIRE DEPT), 70 (RESCUE squashed), 97 (LONE BUTTE), 99, 106 (FIRE RESCUE), 131 (SERVICE), 161, 167, 173, 175, 187 (Est. 1935). 51 60 129 204: COLUMBIA VALLEY is shaped lettering, and the flames are missing.
- Clusters: 137 has crossed axes over a trumpet with a disc; 127 crossed trumpets and an upright ladder; 57 63 70 119 189 the seven-tool clip art (scramble `v: 'S'`). 12 53 75 79: axe heads hidden, handles too short.
- Crude centres to redraw properly: beaver 13 14 17; stagecoach 0 1 21; animals 9 (raccoon) 120 (ram) 148 (caribou) 168 169 179 (bears) 126 (snake) 128 (eagle) 145 (bird) 157 (goat) 166 (phoenix); First Nations art 18 71 151 (redraw respectfully and exactly, do not stylise); coats of arms 44 49 58 64 82 90 122 123 139 142 167 170 176 184 199; islands 45 74 133 154 163; scenes 29 51 56 65 101 135 158 174 185 186 197 201; trucks 38 132; fire engines 124 141; firefighters 16 143 146; monograms 20 33 41 161 202.

## Second round: the weakest emblems

- Base = `src/pass4.json`, the finished first round. Write `src/edits2/<id>.js`; it changes the current `sp` (`import { … } from '../edits/_kit.js'`). Apply with `node tools/edit.mjs <id> --2`, which always starts again from pass4 and writes `work/<id>.json`. Do not use `fit.mjs`.
- `node tools/soft.mjs <id> --png x.png --cell 700` shows published | ours softened to the same blur | real differences, and the real error. Work from this picture: a crisp edge beside a blurry original is not an error, so ignore thin halos in `overlap.mjs`. `overlap.mjs <id>` still names the part at each mismatch. The aim is a lower real error AND a picture that looks more like the original.
- Print parts: `node -e "JSON.parse(require('fs').readFileSync('work/ID.json')).spec.parts.forEach((p,i)=>console.log(i,JSON.stringify(p).slice(0,300)))"`
- Finish each emblem, in this order, only after the last `edit.mjs`: `node tools/settle-words.mjs <id>` (nudges words), then `node tools/soft.mjs <id> --align`. Running edit.mjs again wipes both, so repeat them.
- Keep lines crisp and clean. Never add blur, noise or ragged edges to imitate a poor scan or JPEG. Photo or embroidery backgrounds: a handful of layered blends and simple authored shapes that give the same colours in the same places.
- Keep a `cross` part a `cross` (it has sliders) unless its shape is plainly wrong; try its numbers, `side` and `bot` first.
- Small unreadable originals: draw what the thing is (a ladder, a hydrant) in the right place, size and tone. Do not invent details.
- Check by eye after `settle-words.mjs`: it skips words whose colour is close to what is behind them, and can misplace a lone full stop.
- `soft.mjs` chooses the blur with the lowest average difference, so an edit can switch it and make the percentage jump. Compare the average difference too.
- Third round: the same steps with `src/pass5.json`, `src/edits3/` and `--3`.
- `settle-words.mjs` spoils shadowed lettering on a background of its own colour, and can tilt single letters. Check `rot` afterwards.
- A blend on a curve can sit differently in a browser, because the test renderer sizes it from the control points. Split the curve at its highest or lowest point.
- Clip names `top`, `right`, `bottom` and `left` always mean the cross arms.
