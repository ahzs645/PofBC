// Helpers for the hand corrections in src/edits/<emblem id>.js. Coordinates are emblem units, read off tools/overlap.mjs or tools/grid.mjs.
import { X, H, T, L, V, U, B, RB, G, PA, RECT, PATH, ROPE, GUT, C as COL } from '../dsl.js';
export { X, H, T, L, V, U, B, RB, G, PA, RECT, PATH, ROPE, GUT, COL };
export const W = '#ffffff', K = '#0b0b0b', deg = 180 / Math.PI;
/** ink stroke along a path */
export const I = (d, c, w, o) => PATH(d, null, { ink: [c, w], ...o });
/** replace the whole drawing: v = [origin x, origin y, units across the longer side]; the layout was measured, so the solver only settles it */
export const all = (sp, v, parts, o) => Object.assign(sp, { v, parts: parts.filter(Boolean), fine: true, ...o });
export const circ = (x, y, r, q = r) => `M${x - r} ${y}A${r} ${q} 0 1 1 ${x + r} ${y}A${r} ${q} 0 1 1 ${x - r} ${y}Z`, box = (x, y, x2, y2) => `M${x} ${y}H${x2}V${y2}H${x}Z`;
/** one arm of a cross from three measured points: tip (tx right, ty up), crown height, waist (wx, wy) */
export const arm = (tx, ty, top, wx, wy, o) => ({ ta: Math.atan2(tx, ty) * deg, tr: Math.hypot(tx, ty), top: top / 100, wa: Math.atan2(wx, wy) * deg, wi: Math.hypot(wx, wy), sb: 0, ...o });
/** lettering shaped between a curved cap line (te at the ends, tm in the middle) and base line (be, bm): word, width, centre x */
export const E = (s, w, x, te, tm, be, bm, lean, f, fill, o) => ({ t: 'text', s, env: 1, x, h: Math.abs(bm - tm), fw: w, te, tm, be, bm, lean, f, sp: .03, fill, ...o });
/** every part, groups included, that passes a test */
export const find = (sp, f) => { const o = []; const w = e => { if (f(e)) o.push(e); (e.of || []).forEach(w) }; sp.parts.forEach(w); return o };
export const word = (sp, s) => find(sp, e => e.s === s)[0], use = (sp, n) => find(sp, e => e.t === 'use' && e.n === n);
/** right half of an outline (M, L, C only, top to bottom on the axis) -> the whole symmetrical outline */
export const sym = d => { const q = [...d.matchAll(/([MLC])([^MLC]+)/g)].map(m => [m[1], m[2].trim().split(/\s+|(?<=\d)(?=-)/).map(Number)]), end = q.map(([, a]) => a.slice(-2)); let o = d; for (let i = q.length - 1; i > 0; i--) { const [c, a] = q[i], [x, y] = end[i - 1]; o += c === 'L' ? `L${-x} ${y}` : `C${-a[2]} ${a[3]} ${-a[0]} ${a[1]} ${-x} ${y}` } return o + 'Z' };
