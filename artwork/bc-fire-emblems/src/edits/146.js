import { all, word, H, I, PATH, circ } from './_kit.js';
import { textPath } from '../engine.js';

/* Helpers for artwork with real see-through parts (also used by 64, 106, 181): absolute M L H V C Q A(circles) Z paths only */
const parse = d => { let x = 0, y = 0; return d.split(/(?=M)/).filter(s => s.trim()).map(s => { const o = []; for (const [, c, a] of s.matchAll(/([MLHVCQZ])([^MLHVCQZ]*)/g)) { const v = (a.match(/-?\d*\.?\d+/g) || []).map(Number); if (c === 'Z') continue; if (c === 'H') v.forEach(q => { o.push([[q, y]]); x = q }); else if (c === 'V') v.forEach(q => { o.push([[x, q]]); y = q }); else { const n = { M: 2, L: 2, C: 6, Q: 4 }[c]; for (let i = 0; i + n <= v.length; i += n) { const p = []; for (let k = 0; k < n; k += 2) p.push([v[i + k], v[i + k + 1]]); o.push(p);[x, y] = p[p.length - 1] } } } return o }) };
const f2 = v => Math.round(v * 100) / 100, put = o => o.map((p, i) => (i ? { 1: 'L', 2: 'Q', 3: 'C' }[p.length] : 'M') + p.map(q => f2(q[0]) + ' ' + f2(q[1])).join(' ')).join('') + 'Z';
const back = o => { const r = [[o[o.length - 1].slice(-1)[0]]]; for (let i = o.length - 1; i > 0; i--) r.push([...o[i].slice(0, -1).reverse(), o[i - 1].slice(-1)[0]]); return r };
const area = o => { const p = o.map(q => q[q.length - 1]); return p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) };
/** wind a whole path so that its largest outline runs in the given direction */
export const wind = (d, dir) => { const s = parse(d), m = s.reduce((a, b) => Math.abs(area(b)) > Math.abs(area(a)) ? b : a); return s.map(o => put(Math.sign(area(m)) === dir ? o : back(o))).join('') };
/** shape minus holes, as one path */
export const cut = (d, ...holes) => wind(d, 1) + holes.map(h => wind(h, -1)).join('');
/** words as holes */
export const lettersOf = e => textPath(e);
export const disk = (x, y, r) => { const k = r * .5523; return `M${x - r} ${y}C${x - r} ${y - k} ${x - k} ${y - r} ${x} ${y - r}C${x + k} ${y - r} ${x + r} ${y - k} ${x + r} ${y}C${x + r} ${y + k} ${x + k} ${y + r} ${x} ${y + r}C${x - k} ${y + r} ${x - r} ${y + k} ${x - r} ${y}Z` };
/** open top-left quarter, from the top axis to the left axis -> closed fourfold outline */
export const quad = d => { const q = parse(d)[0], m = (o, a, b) => o.map(p => p.map(([x, y]) => [x * a, y * b])); return put([...q, ...back(m(q, 1, -1)).slice(1), ...m(q, -1, -1).slice(1), ...back(m(q, -1, 1)).slice(1)]) };
/** mirror copies of a closed path */
export const mirror = (d, ...ax) => d + ax.map(([a, b]) => parse(d).map(o => put(o.map(p => p.map(([x, y]) => [x * a, y * b])))).join('')).join('');
export const area1 = area, parsePath = parse;

/* 146 Quadra Island: slotted cross with see-through lines and letters, figure over ladder and axe */
export default sp => { const R = '#fa0505', Y = '#f0c03a', t = s => word(sp, s);
  const body = quad('M0 -100.4C-10 -100.4 -18 -99 -27 -95.4C-38 -90 -50 -87.2 -62 -88.4C-70 -89 -76 -90 -80.8 -92L-74 -79.2L-72 -76.8L-42 -46.4L-46.6 -41.6L-76 -72.4C-79 -75 -82 -76 -86 -78C-90 -80 -91 -81.6 -93.2 -83.6C-90 -76 -89 -70 -88.4 -62C-88 -50 -90 -44 -94 -33C-99 -20 -101 -10 -101 0');
  const stripe = 'M-67 -82.6C-60 -80 -52 -79.4 -44 -80.8C-34 -83 -26 -87 -16 -89.6C-10 -91 -5 -91.5 0 -91.5S10 -91 16 -89.6C26 -87 34 -83 44 -80.8C52 -79.4 60 -80 67 -82.6L36 -50L34.4 -51.6L60 -78.3C48 -76 38 -76.5 28 -80.6C20 -84 12 -87 0 -87S-20 -84 -28 -80.6C-38 -76.5 -48 -76 -60 -78.3L-34.4 -51.6L-36 -50Z'.replace('5 0 -91.5S10 -91 16 -89.6', '5 0 -91.5C5 -91.5 10 -91 16 -89.6').replace('0 -87S-20 -84 -28 -80.6', '0 -87C-12 -87 -20 -84 -28 -80.6');
  const side = 'M-82 -68.4C-80 -60 -79.6 -52 -80.4 -46C-82 -38 -86 -30 -88.4 -21C-90.5 -14 -91.4 -8 -91.4 0C-91.4 8 -90.5 14 -88.4 21C-86 30 -82 38 -80.4 46C-79.6 52 -80 60 -82 68.4L-50.4 36.4L-52 34.8L-78 60.4C-75.4 46 -76.5 38 -80.6 28C-84 19 -86.4 10 -86.4 0C-86.4 -10 -84 -19 -80.6 -28C-76.5 -38 -75.4 -46 -78 -60.4L-52 -34.8L-50.4 -36.4Z';
  const red = cut(body, stripe, mirror(stripe, [1, -1]).slice(stripe.length), side, mirror(side, [-1, 1]).slice(side.length), disk(0, 0, 56.2), lettersOf(t('FIRE')), lettersOf(t('DEPT.')));
  all(sp, sp.v, [t('QUADRA ISLAND'),
    PATH(red, R, { x: 0, y: 0, s: 1 }), PATH(body, null, { x: 0, y: 0, s: 1, ink: [Y, 2.4], join: 'miter' }), H(52, null, null, { ink: [R, 4] }),
    I('M-30 29L16.4 -39M-15.8 39L30.8 -29.6M-14.6 7L.4 16.4M-21.6 15.6L-6.6 25.4M-27 24.6L-12.4 34.2M14 -34.6L28.4 -25.6M8 -26L22.4 -16.8', '#d2282a', 1.4),
    PATH('M-23.4 -14.8L-11 -9.4L-13 -6.4L-25 -12Z', '#8a6432'), PATH('M6.4 2.4C10 1 14 5 20 9.8C26 14.6 31 18.4 34.4 21.6C36 24 33 26.6 31 25.6C26 20 18 12 6.4 2.4Z', '#8a6432'), PATH('M-24 -31.4L-26 -23.4L-24.8 -20.4L-25 -18L-23 -15L-25.4 -12.2L-27.8 -12L-28.6 -3C-32 -6 -36 -7.6 -41 -7.6C-39 -18 -32 -29.4 -24 -31.4Z', R),
    PATH(cut('M-20.8 -34.6L-12 -37L-6 -38L-7 -40.4L-2 -40.6L0 -42L4 -41.4L6.6 -38.4L6.4 -34.6L4 -31.6H7L9 -28L12.4 -26L13.6 -23L17 -21.6L18.4 -18L20 -15L18.8 -10L17 -4.6L14 -4L12.4 -3L13 1L12 3.4L9 2.6L7.6 5L8 9L11 12L12 15L13.4 14.6L14 22L16 29L19 36.4L15.4 40.4L11.2 41.6L11 32L7 29L7.4 26L6 23.4L8.4 21L7.4 17.6L3 16L0 12L-1 15L-5 10L-9 4L-12.4 3L-15 5L-15.4 -2L-12.4 -4L-11.8 -8L-16 -17L-18.2 -22L-18.4 -26.4L-13 -25L-8 -23.6L-8.4 -27L-3 -29.4L-8 -30.4L-13 -30.6L-18 -33.6Z',
      'M-6.6 -36.2L-3.4 -37.6L-3.6 -35.6ZM-1 -36.4L.4 -37L.6 -35.4ZM1 -27.6L5.4 -29.4L5 -27ZM-4.6 -22.6L-1.6 -21.6L-2.4 -20ZM.8 -19.4L1.6 -23L4 -21.4L3 -19ZM.4 -16.8L3.8 -17.8L7 -19.6L11.6 -18.8V-15.4L14.6 -12.4L11 -11.4L12.4 -6.4L11.4 -5.4L9 -9.6L9.4 -13.4L10 -15.4L6 -16L2 -15.6ZM1 -10.6L2 -13L3.2 -11.4L2.4 -9.4ZM-9 .8L-7 -.8L-4.6 1L-5 2L-8 1.8ZM3.6 5L6 5.4L5.4 8.6Z'), '#060505'),
    PATH('M2 17.6L4 18.4L5.6 21.4L3.6 21ZM4 23.6L6 23L5 25Z', '#e0cf4a'),
    PATH(cut('M-74 -20H-69.6V-16.6C-67 -15.6 -65.4 -13 -65 -11H-63.4Q-62.4 -9 -63.6 -7.4H-65.4V11.4H-64.4L-63.6 15.6L-62.4 16.6L-63.2 18.4C-67 19.8 -76 19.8 -79.6 18.4V16.6L-79 11.6L-78.2 11.4V-1H-80.4V-4.8H-78.4V-7.2L-80.4 -7.6V-10.6L-78.4 -11C-78 -14 -76.4 -15.6 -74 -16.6Z'), Y, { ink: ['#f6cf1e', .8] }), I('M-75.2 -7V11.4M-72.2 -7V11.4M-68.4 -7V11.4', '#a5a680', 1.1), PATH('M-78 -10C-77 -14 -74.6 -16 -72 -16.4C-69 -16 -67 -14 -65.6 -10L-64 -8.6L-79 -8.8Z', '#fdd40c'),
    I('M62.2 -23V23M68.8 -23V23M62.2 -19.4H68.8M62.2 -15.4H68.8M62.2 -11H68.8M62.2 -6H68.8M62.2 0H68.8M62.2 5H68.8M62.2 9.6H68.8M62.2 14.6H68.8M62.2 19.6H68.8', '#f3a01c', 1.6), PATH('M57.4 10.6L73.6 -21.6L75 -23.4L75.4 -21C77 -18.6 78.4 -15.6 78 -12.4C77 -14 76.4 -16.4 74.4 -17.4L58.6 11.8Z', '#f3a01c', { ink: ['#f3a01c', .6] })]) };
