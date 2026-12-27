import { G, PATH } from './_kit.js'; import { crest, names } from './161.js';

/** Copperplate lettering, one parametric path per word: [[letter, x left, x right], …] · y base line · h cap height · s stem · t thin bars · f serif */
export const copper = (L, y, h, s, t, f, fill, o) => {
  const n = v => +v.toFixed(2), bold = { // round letters in a unit box
    S: 'M.99 -.95L.87 -.68C.75 -.8 .5 -.83 .32 -.78C.25 -.75 .24 -.7 .26 -.68C.35 -.63 .5 -.62 .74 -.6C.95 -.56 1 -.46 1 -.31C1 -.08 .79 0 .5 0C.32 0 .17 -.05 .07 -.11L0 -.05L.1 -.38L.17 -.31C.26 -.23 .4 -.2 .5 -.2C.65 -.2 .73 -.25 .73 -.33C.73 -.41 .65 -.42 .41 -.44C.17 -.46 .03 -.54 .03 -.7C.03 -.91 .21 -1 .46 -1C.65 -1 .75 -.97 .88 -.91Z',
    C: 'M.96 -.94L.82 -.63C.71 -.74 .61 -.78 .51 -.78C.32 -.78 .24 -.66 .24 -.5C.24 -.32 .34 -.22 .52 -.22C.64 -.22 .75 -.26 .84 -.36L.99 -.09L.9 -.12C.8 -.03 .67 0 .52 0C.2 0 0 -.19 0 -.5C0 -.81 .2 -1 .51 -1C.66 -1 .79 -.97 .88 -.9Z',
    G: 'M.94 -.94L.82 -.65C.71 -.75 .61 -.78 .51 -.78C.32 -.78 .24 -.66 .24 -.5C.24 -.32 .34 -.2 .54 -.2C.62 -.2 .68 -.21 .73 -.24V-.34H.56L.52 -.31V-.54L.56 -.51H1V-.12C.88 -.04 .72 0 .53 0C.2 0 0 -.19 0 -.5C0 -.81 .2 -1 .51 -1C.66 -1 .77 -.97 .86 -.9Z' };
  const st = (x, a = 0, b = h) => `M${n(x - f)} ${n(y - b)}H${n(x + s + f)}L${n(x + s)} ${n(y - b + f)}V${n(y - a - f)}L${n(x + s + f)} ${n(y - a)}H${n(x - f)}L${n(x)} ${n(y - a - f)}V${n(y - b + f)}Z`;
  const bar = (x, r, q, w = 1) => { const T = y - q - t, B = y - q; return `M${n(x)} ${n(T)}H${n(r - f)}L${n(r)} ${n(T - f * w)}V${n(B + f * w)}L${n(r - f)} ${n(B)}H${n(x)}Z` };
  const di = (x1, y1, x2, y2, w) => `M${n(x1)} ${n(y - y1)}H${n(x1 + w)}L${n(x2 + w)} ${n(y - y2)}H${n(x2)}Z`;
  const bowl = (x, r, a, b) => { const m = y - (a + b) / 2, R = (b - a) / 2, k = Math.min(R, (r - x) * .55), q = k - s * .9, Q = R - t; return `M${n(x + s * .5)} ${n(y - b)}H${n(r - k)}C${n(r - k * .4)} ${n(y - b)} ${n(r)} ${n(m - R * .6)} ${n(r)} ${n(m)}C${n(r)} ${n(m + R * .6)} ${n(r - k * .4)} ${n(y - a)} ${n(r - k)} ${n(y - a)}H${n(x + s * .5)}ZM${n(x + s)} ${n(y - b + t)}V${n(y - a - t)}H${n(r - k)}C${n(r - s - q * .3)} ${n(y - a - t)} ${n(r - s)} ${n(m + Q * .6)} ${n(r - s)} ${n(m)}C${n(r - s)} ${n(m - Q * .6)} ${n(r - s - q * .3)} ${n(y - b + t)} ${n(r - k)} ${n(y - b + t)}Z` };
  const g = { E: (a, b) => st(a + f) + bar(a + f, b, h - t) + bar(a + f, a + (b - a) * .77, h / 2 - t / 2) + bar(a + f, b, 0), F: (a, b) => st(a + f) + bar(a + f, b, h - t) + bar(a + f, a + (b - a) * .78, h * .46 - t / 2), L: (a, b) => st(a + f) + bar(a + f, b, 0), I: a => st(a + f),
    H: (a, b) => st(a + f) + st(b - f - s) + `M${n(a + f)} ${n(y - h / 2 - t / 2)}H${n(b - f)}v${n(t)}H${n(a + f)}Z`,
    T: (a, b) => st((a + b - s) / 2, 0, h - t * .3) + `M${n(a)} ${n(y - h - f)}L${n(a + f)} ${n(y - h)}H${n(b - f)}L${n(b)} ${n(y - h - f)}V${n(y - h + t + f)}L${n(b - f)} ${n(y - h + t)}H${n(a + f)}L${n(a)} ${n(y - h + t + f)}Z`,
    P: (a, b) => st(a + f) + bowl(a + f, b, h * .42, h), R: (a, b) => st(a + f) + bowl(a + f, b, h * .4, h) + di(a + (b - a) * .52, h * .45, b - s * 1.25 - f, 0, s * 1.25) + `M${n(b - s * 1.25 - 2 * f)} ${n(y)}l${n(f)} ${n(-f)}h${n(s * 1.25)}l${n(f)} ${n(f)}Z`, D: (a, b) => st(a + f) + bowl(a + f, b, 0, h),
    A: (a, b) => { const c = (a + b) / 2; return di(c - t * .9, h, a + f, 0, t * 1.1) + di(c - s * .6, h, b - s * 1.2 - f, 0, s * 1.2) + `M${n(a + (b - a) * .24)} ${n(y - h * .26 - t)}H${n(b - (b - a) * .24)}v${n(t)}H${n(a + (b - a) * .24)}ZM${n(a)} ${n(y)}l${n(f)} ${n(-f)}h${n(t * 1.1)}l${n(f)} ${n(f)}ZM${n(b - s * 1.2 - 2 * f)} ${n(y)}l${n(f)} ${n(-f)}h${n(s * 1.2)}l${n(f)} ${n(f)}ZM${n(c - s * .6 - f)} ${n(y - h)}h${n(s * 1.2 + 1.4 * f)}l${n(-f)} ${n(f)}h${n(-s * 1.2)}Z` },
    N: (a, b) => { const z = s * .9, k = s; s = z; const d = st(a + f) + st(b - f - z) + di(a + f, h, b - f - z * 1.5, 0, z * 1.5); s = k; return d },
    M: (a, b) => { const c = (a + b) / 2; return st(a + f) + st(b - f - s) + di(a + f, h, c - s * .5, h * .06, s) + di(b - f - s, h, c - s * .5, h * .06, s) },
    Z: (a, b) => bar(a + f, b, 0) + di(b - s * 1.4, h - t * .6, a, t * .5, s * 1.4) + `M${n(a)} ${n(y - h - f)}L${n(a + f)} ${n(y - h)}H${n(b)}v${n(t)}H${n(a + f)}L${n(a)} ${n(y - h + t + f)}Z` };
  const d = L.map(([c, a, b, hh = h]) => { if (bold[c]) { let i = 0; const O = hh * 1.03, t0 = y + hh * .015; return bold[c].replace(/([MLCHV])([^MLCHVZ]*)/g, (_, q, v) => { i = q === 'V' ? 1 : 0; return q + v.trim().split(/\s+/).map(u => i++ % 2 ? n(t0 + u * O) : n(a + u * (b - a))).join(' ') }) } const k = h; h = hh; const r = g[c](a, b); h = k; return r }).join('');
  return PATH(d, fill, o) };
export default sp => { const g = sp.parts[0];
  Object.assign(g.of[5], { r: 80.6, h: 15 }); Object.assign(g.of[6], { r: 81, h: 15 });
  sp.parts = [G(-77.1, -.5, .2325, [...crest('#272528', '#e02a30'), ...names(g.of[5], g.of[6])]),
    copper([['S', -44.7, -34.4], ['E', -32, -22.4], ['C', -20, -8.9], ['H', -6.3, 4.7], ['E', 8, 17.5], ['L', 20.4, 30.3], ['T', 31.4, 41.7], ['F', 55.3, 65], ['I', 67.7, 71.4], ['R', 75, 85.4], ['E', 88.1, 97.7]], -3.8, 10, 2.9, 2.2, .45, '#241b16', { fine: 1 }),
    copper([['D', -44.8, -33.7], ['E', -29.2, -20], ['P', -15.2, -5.4], ['A', -2.2, 9], ['R', 13.2, 23.4], ['T', 27.3, 37.1], ['M', 41.2, 53.4], ['E', 58.6, 68], ['N', 72.7, 83.5], ['T', 88, 97.7]], 12.3, 10, 1.75, 1.35, .5, '#dc3a1c')];
  sp.fine = true };
