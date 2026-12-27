// Analysis by synthesis: solve the numbers in each spec against the published picture. Nothing is traced, the shapes never leave their parametric form.
//   node tools/fit.mjs [ids|all] [--from fitted] [--fast]
import fs from 'fs'; import os from 'os'; import { fork } from 'child_process';
import { SPECS, ITEMS, source, raster } from './lib.mjs';
const args0 = process.argv.slice(2), EDITS = {}; if (args0.includes('--edit')) for (const n of fs.readdirSync(new URL('../src/edits/', import.meta.url))) if (/^\d+\.js$/.test(n)) EDITS[parseInt(n)] = 1; // src/edits/<id>.js holds one emblem's hand corrections
const OUT = new URL('../src/fitted.json', import.meta.url), args = process.argv.slice(2), cl = o => JSON.parse(JSON.stringify(o));
const NW = +(process.env.NW || Math.max(2, os.cpus().length));

/* which numbers may move: key -> [first step, lower, upper] ; bounds are absolute, or relative ('*') to the hand-set value */
const R = {
  cross: { ta: [1.5, 24, 45], tr: [2, 84, 134], sh: [3, -40, 45], kl: [.06, .1, .7], kc: [.06, .3, 1], wa: [2, 8, 45], wi: [3, 14, 72], sb: [.03, -.25, .35], cr: [1.5, 0, 16], pt: [.12, 0, .9], hub: [2, '*', .7, 1.3], ax: [.02, .7, 1.4], ay: [.02, .7, 1.4] },
  disc: { r: [2, '*', .75, 1.3], ry: [2, '*', .75, 1.3], x: [1, '+', 12], y: [1, '+', 12] },
  text: { h: [.8, '*', .62, 1.4], k: [.07, .6, 1.7], sp: [.06, -.05, 1.2], wt: [.012, 0, .05], r: [2, '*', .8, 1.25], a: [2, '+', 14], x: [1.5, '+', 14], y: [1.5, '+', 14], rot: [2, '+', 12], ex: [.04, .7, 1.5], fw: [2, '*', .85, 1.15], te: [1.5, '+', 6], tm: [1.5, '+', 6], be: [1.5, '+', 6], bm: [1.5, '+', 6], bt: [1, '+', 5], lean: [1, '+', 5] },
  vtext: { h: [.8, '*', .5, 1.35], k: [.07, .5, 1.8], p: [.06, .95, 2.2], wt: [.012, 0, .07], bow: [1.5, -12, 12], x: [1.5, '+', 12], y: [1.5, '+', 12] },
  use: { x: [1.5, '+', 9], y: [1.5, '+', 9], s: [2, '*', .84, 1.4], rot: [3, '+', 14], k: [.05, .82, 1.35], a: [3, '+', 12], hd: [.05, .2, 1], cy: [4, -30, 30], ls: [.08, .3, 1.1], ly: [4, '+', 25], ss: [.1, .5, 1.5], sy: [4, '+', 20], jack: [4, 15, 60], bar: [5, 25, 80], la: [5, '+', 25], lr: [4, '+', 14], pr: [4, '+', 14], pa: [5, '+', 25], aa: [5, '+', 25], hs: [.05, .55, 1.2], ht: [.15, .6, 2.2] },
  group: { x: [1.5, '+', 20], y: [1.5, '+', 20], s: [.02, '*', .7, 1.35] },
  rope: { r: [1.5, '*', .8, 1.25], ry: [1.5, '*', .8, 1.25], w: [.6, '*', .5, 1.8], tw: [.15, .2, 2.4] },
  band: { r: [1.5, '*', .8, 1.2], w: [4, '*', .7, 1.4], h: [1.5, '*', .6, 1.6], y: [1.5, '+', 10], a: [2, '+', 8] },
  ribbon: { y: [1.5, '+', 14], x: [1.5, '+', 10], w: [4, '*', .7, 1.35], h: [2, '*', .6, 1.6], tail: [2, 4, 60], drop: [2, -30, 40], fold: [2, 2, 50], notch: [2, 0, 40], flare: [2, -30, 30], r: [6, '*', .5, 2.5] },
  gutter: { r: [1.5, '*', .75, 1.3], len: [1.5, '*', .5, 1.8], w: [1, '*', .5, 1.8] },
  rect: { x: [1.5, '+', 14], y: [1.5, '+', 14], w: [2, '*', .6, 1.5], h: [2, '*', .6, 1.5], rad: [1, 0, 20] },
  star: { r: [1.5, '*', .8, 1.25], r2: [1.5, '*', .8, 1.25], x: [1, '+', 10], y: [1, '+', 10] }, rays: { r1: [1.5, '*', .7, 1.3], r2: [1.5, '*', .7, 1.3], w: [.3, '*', .4, 2] },
  path: { x: [1.5, '+', 14], y: [1.5, '+', 14], s: [.04, '*', .7, 1.4] },
};
const SYM = { a: 1, x: 1, y: 1, rot: 1 }; // values sitting on an axis stay there unless moving them clearly pays
const fresh = { cross: ['ta', 'tr', 'sh', 'kl', 'kc', 'wa', 'wi', 'sb', 'cr'], use: ['x', 'y', 's', 'k'], text: ['h', 'k', 'sp', 'x', 'y', 'wt'], vtext: ['h', 'k', 'p', 'bow', 'x', 'y', 'wt'], group: ['x', 'y', 's'], ribbon: ['y', 'w', 'h', 'tail', 'drop', 'fold', 'notch'], patch: [] };
const DEF = { k: 1, x: 0, y: 0, bow: 0, wt: 0 };
const collect = (sp, base) => {
  const out = [], add = (o, k, st, lo, hi, g, sym) => out.push({ o, k, st, s0: st, lo, hi, g, sym });
  if (!sp.lockV) add(sp.v, 0, .006, sp.v[0] - .08, sp.v[0] + .08, 0); if (!sp.lockV) add(sp.v, 1, .006, sp.v[1] - .08, sp.v[1] + .08, 0); if (!sp.lockV) add(sp.v, 2, 5, base.v[2] * .8, base.v[2] * 1.25, 0);
  const walk = (e, b, depth) => {
    const rules = R[e.t] || {}, frame = e.t === 'cross' || e.t === 'patch', g = frame ? 0 : ['use', 'text', 'vtext', 'star', 'rays', 'path'].includes(e.t) ? 2 : 1;
    for (const k of fresh[e.t] || []) if (e[k] === undefined && DEF[k] !== undefined && !(e.t === 'text' && e.r && (k === 'x' || k === 'y')) ) e[k] = DEF[k];
    if (e.t === 'use' && e.n === 'axes') { e.a ??= 45; e.hd ??= .45; e.cy ??= 0 }
    if (e.t === 'ribbon') { e.drop ??= e.h * .35; e.fold ??= e.h * .4; e.notch ??= e.h * .3; e.tail ??= 16; e.y ??= 0 }
    for (const k in rules) {
      if (typeof e[k] !== 'number' || (e.fw && k === 'k') || (e.t === 'ribbon' && !e.tail && ['tail', 'drop', 'fold', 'notch'].includes(k)) || (e.env && (k === 'y' || k === 'h')) || (k === 'a' && e.t === 'use' && e.n !== 'axes') || (e.lock && e.lock.includes(k)) || ((k === 'la' || k === 'pa' || k === 'aa') && e.n !== 'scramble')) continue; if (e.t === 'text' && e.r && k === 'rot') continue;
      const [st, m, p, q] = rules[k], bv = b?.[k] ?? DEF[k] ?? e[k]; let lo, hi;
      if (m === '*') { lo = bv * p; hi = bv * q } else if (m === '+') { lo = bv - p; hi = bv + p } else { lo = m; hi = p }
      if (k === 'rot' && e[k] === 0 && e.t === 'use') continue;
      const s = SYM[k] && (k === 'a' ? bv % 90 === 0 : bv === 0) ? bv : null;
      add(e, k, st, Math.min(lo, e[k]), Math.max(hi, e[k]), g, s);
      // a shallow arc is a big radius around a far centre: turning the radius must not slide the arc itself
      if (k === 'r' && e.y && Math.abs(e.y) > 3 && ['text', 'ribbon', 'band'].includes(e.t)) out[out.length - 1].arc = (e.up ?? Math.cos((e.a || 0) * Math.PI / 180) < -.2) ? -1 : 1;
    }
    if (e.lines && !e.lock?.includes('lines')) e.lines.forEach((l, i) => add(l, 1, Math.max(.5, l[1] * .15), .25, Math.max(4, l[1] * 2.2), g));
    for (const q of ['side', 'bot']) if (e.t === 'cross' && e[q]) for (const k in e[q]) if (rules[k]) { const [st, lo, hi] = rules[k]; add(e[q], k, st, Math.min(lo, e[q][k]), Math.max(hi, e[q][k]), g) }
    if (e.halo) e.halo.forEach(l => add(l, 1, .6, .3, l[1] * 2, g)); if (e.ink && !e.lock?.includes('ink')) add(e.ink, 1, .4, Math.min(e.ink[1], (b?.ink?.[1] ?? e.ink[1]) * .7), e.ink[1] * 1.8, g);
    if (e.P) e.P.forEach((p, i) => { const q = b?.P?.[i] || p; if (p[0]) add(p, 0, 2, q[0] - 18, q[0] + 18, g); add(p, 1, 2, q[1] - 18, q[1] + 18, g); if (p[2]) add(p, 2, 3, 0, Math.max(p[2], q[2]) * 1.8, g); if (p[3] !== undefined) add(p, 3, .02, q[3] - .14, q[3] + .14, g) });
    if (e.of) e.of.forEach((c, i) => walk(c, b?.of?.[i], depth + 1));
  };
  sp.parts.forEach((e, i) => walk(e, base.parts[i], 0));
  if (sp.fine) for (const p of out) { p.f0 ??= p.o[p.k]; const w = p.st * (sp.fine === true ? 1.5 : sp.fine); p.lo = Math.max(p.lo, p.f0 - w); p.hi = Math.min(p.hi, p.f0 + w); p.st *= .4; p.s0 *= .4 } // measured layout: only settle it
  return out;
};

const pool = (a, w, h, f) => { const W = Math.floor(w / f), H = Math.floor(h / f), o = new Float32Array(W * H * 3); for (let y = 0; y < H * f; y++) for (let x = 0; x < W * f; x++) { const i = (y * w + x) * 3, j = (((y / f) | 0) * W + ((x / f) | 0)) * 3; o[j] += a[i]; o[j + 1] += a[i + 1]; o[j + 2] += a[i + 2] } const q = 1 / (f * f); for (let i = 0; i < o.length; i++) o[i] *= q; return o };
const l1 = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length / 255 };
const target = async (it, size) => { const s = await source(it, size); return { ...s, p: pool(s.d, s.w, s.h, 4), q: pool(s.d, s.w, s.h, 9) } };
const loss = (sp, t) => { const r = raster(sp, t.w, t.h); return .45 * l1(r, t.d) + .3 * l1(pool(r, t.w, t.h, 4), t.p) + .25 * l1(pool(r, t.w, t.h, 9), t.q) };

const search = (sp, ps, t, passes, best) => {
  best ??= loss(sp, t);
  for (let n = 0; n < passes; n++) {
    let live = 0;
    for (const p of ps) {
      if (p.st < p.s0 * .06) continue; live++;
      const v = p.o[p.k], tryv = (x, need = 0) => { x = Math.min(p.hi, Math.max(p.lo, x)); if (x === v) return 0; const y = p.o.y; p.o[p.k] = x; if (p.arc) p.o.y = y + p.arc * (x - v); const l = loss(sp, t); if (l < best * (1 - need) - 1e-7) { best = l; return 1 } p.o[p.k] = v; if (p.arc) p.o.y = y; return 0 };
      const need = p.sym !== null && v === p.sym ? .004 : 0, d = p.dir || 1;
      if (tryv(v + d * p.st, need)) p.st *= 1.4; else if (tryv(v - d * p.st, need)) { p.dir = -d; p.st *= 1.4 } else p.st *= .5;
    }
    if (!live) break;
  }
  return best;
};

/* ── colours: replace each flat colour by the median source colour under the pixels it paints ── */
const hexes = sp => { const m = new Set(); JSON.stringify(sp, (k, v) => { if (k === 'g' && Array.isArray(v)) return; if (typeof v === 'string' && /^#[0-9a-f]{3,6}$/i.test(v)) m.add(v); return v }); return [...m] };
const rgb = h => { h = h.slice(1); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)) }, hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const swap = (o, a, b) => { for (const k in o) { if (k === 'g' && Array.isArray(o[k])) continue; if (o[k] === a) o[k] = b; else if (o[k] && typeof o[k] === 'object') swap(o[k], a, b) } };
const recolour = (sp, t, best) => {
  if (sp.noColour) return best;
  for (const h of hexes(sp)) {
    const c = rgb(h), r = raster(sp, t.w, t.h), ch = [[], [], []];
    for (let i = 0; i < r.length; i += 3) if (Math.abs(r[i] - c[0]) + Math.abs(r[i + 1] - c[1]) + Math.abs(r[i + 2] - c[2]) < 4) { ch[0].push(t.d[i]); ch[1].push(t.d[i + 1]); ch[2].push(t.d[i + 2]) }
    if (ch[0].length < 24) continue; let m = ch.map(a => a.sort((x, y) => x - y)[a.length >> 1]); if (Math.min(...m) > 249) m = [255, 255, 255];
    const bins = new Map(); for (let i = 0; i < r.length; i += 3) if (Math.abs(r[i] - c[0]) + Math.abs(r[i + 1] - c[1]) + Math.abs(r[i + 2] - c[2]) < 4) { const q = [t.d[i], t.d[i + 1], t.d[i + 2]], key = q.map(v => v / 20 | 0).join(); const b = bins.get(key) || bins.set(key, { n: 0, s: [0, 0, 0] }).get(key); b.n++; q.forEach((v, k) => b.s[k] += v) }
    const top = Math.max(...[...bins.values()].map(b => b.n)), near = [...bins.values()].filter(b => b.n > top * .5).map(b => b.s.map(v => v / b.n)).sort((x, y) => x.reduce((s, v, i) => s + Math.abs(v - c[i]), 0) - y.reduce((s, v, i) => s + Math.abs(v - c[i]), 0))[0];
    m = near; if (Math.min(...m) > 243 && Math.max(...m) - Math.min(...m) < 8) m = [255, 255, 255];
    const d = m.reduce((s, v, i) => s + Math.abs(v - c[i]), 0); if (d < 6 || d > 130) continue;
    let q = hex(m); if (JSON.stringify(sp).includes(q) && q !== h) q = q.slice(0, 6) + (q[6] === 'f' ? 'e' : (parseInt(q[6], 16) + 1).toString(16));
    const keep = cl(sp); swap(sp, h, q); const l = loss(sp, t); if (l < best * .9985) best = l; else swap(sp, q, h);
  }
  return best;
};
/* ── lettering: try sibling faces, holding the word's width ── */
const FAM = [['ar', 'ab', 'an', 'at', 'os', 'rc', 'bc', 'ba', 'mo', 'lg', 'fj', 'bo', 'qu'], ['ti', 'lb', 'pf', 'ci', 'am', 'od'], ['ro', 'rs', 'al', 'ul', 'ho', 'ch', 'af', 'bo']];

const wid = (s, f, FONTS) => { let w = 0; for (const c of s) w += (FONTS[f].g[c] || FONTS.ar.g[c] || [300])[0]; return w / FONTS[f].cap };
let FJ; const faces = (sp, t, best) => {
  FJ ??= JSON.parse(fs.readFileSync(new URL('../src/fonts.json', import.meta.url)));
  const all = []; const w = e => { if ((e.t === 'text' || e.t === 'vtext') && !e.face) all.push(e); (e.of || []).forEach(w) }; sp.parts.forEach(w);
  for (const e of all) { const fam = FAM.find(f => f.includes(e.f)); if (!fam) continue; const f0 = e.f, k0 = e.k ?? 1, w0 = wid(e.s, f0, FJ); let bf = f0, bk = k0;
    for (const f of fam) { if (f === f0) continue; e.f = f; for (const q of e.t === 'text' ? [1] : [1, .85]) { e.k = Math.min(1.8, Math.max(.45, k0 * w0 / wid(e.s, f, FJ) * q)); const l = loss(sp, t); if (l < best * .996) { best = l; bf = f; bk = e.k } } }
    e.f = bf; e.k = bk }
  return best;
};
// lettering and drawings can sit in the wrong basin: sweep a small joint grid of size, width and position for each one
const nudge = (sp, t, best) => {
  const all = []; const w = e => { if (['text', 'vtext', 'use'].includes(e.t) && !e.in && !e.lock) all.push(e); (e.of || []).forEach(w) }; sp.parts.forEach(w);
  for (const e of all) {
    const k0 = { ...e }; let win = null; const tx = e.t !== 'use', H = tx ? [.66, .76, .88, 1, 1.14] : e.n === 'axes' ? [.85, 1, 1.12, 1.25] : [.88, 1, 1.13], K = tx ? [.74, .86, 1, 1.18] : [1], ax = e.r ? ['r', 'a'] : ['x', 'y'], q = Math.max(2, (tx ? e.h : e.s * .5) * .35);
    for (const h of H) for (const k of K) for (const a of [-q, 0, q]) for (const b of e.r ? [0] : [-q, 0, q]) { if (h === 1 && k === 1 && !a && !b) continue; e[tx ? 'h' : 's'] = k0[tx ? 'h' : 's'] * h; if (tx) e.k = Math.min(1.7, Math.max(.6, (k0.k ?? 1) * k)); e[ax[0]] = (k0[ax[0]] || 0) + a; if (e.r && k0.y && Math.abs(k0.y) > 3) e.y = k0.y; if (b) e[ax[1]] = (k0[ax[1]] || 0) + b; else if (k0[ax[1]] !== undefined) e[ax[1]] = k0[ax[1]];
      const l = loss(sp, t); if (l < best * .998) { best = l; win = { ...e } } }
    Object.assign(e, win || k0);
  }
  return best;
};
// a stroke in the letter's own colour is weight, not a keyline
const tidy = sp => { const w = e => { if (e.t === 'text' || e.t === 'vtext') { const thin = [...(e.lines || [])].sort((a, b) => a[1] - b[1])[0], same = thin && thin[0] === e.fill ? [thin] : []; if (same.length) { e.lines = e.lines.filter(l => l !== thin); e.wt = same[0][1] / e.h; if (e.f === 'ar4') { e.f = 'ar'; e.wt = 0 } if (e.f === 'ti4') { e.f = 'ti'; e.wt = 0 } } } (e.of || []).forEach(w) }; sp.parts.forEach(w); return sp };
const round = o => { for (const k in o) { if (typeof o[k] === 'number') o[k] = Math.round(o[k] * 1e4) / 1e4 === (o[k] | 0) ? o[k] | 0 : +(Math.abs(o[k]) < 2 ? o[k].toFixed(3) : o[k].toFixed(2)); else if (o[k] && typeof o[k] === 'object') round(o[k]) } return o };

// the arm has a few distinct characters; start from each and keep whichever settles lowest
const TIPS = [null, { ta: 42, tr: 110, sh: -14, kl: .35, kc: .5, sb: .1, cr: 0 }, { ta: 40, tr: 101, sh: 24, kl: .35, kc: .5, sb: .08, cr: 0 }, { ta: 42, tr: 112, sh: 6, kl: .3, kc: .3, sb: .12, cr: 5 }, { ta: 37, tr: 98, sh: -22, kl: .3, kc: .7, sb: .02, cr: 1 }];
const starts = (sp, t, P) => {
  const xs = []; const w = (e, a) => { if (e.t === 'cross' && !e.lock) xs.push(e); (e.of || []).forEach(w) }; sp.parts.forEach(e => w(e)); let win = null; const v0 = [...sp.v], keep = cl(sp);
  for (const tip of xs.length ? TIPS : [null]) for (const z of tip || sp.lockV ? [1] : [1, .9, 1.12]) {
    Object.assign(sp, cl(keep)); sp.v[2] = v0[2] * z; const X = []; const w2 = e => { if (e.t === 'cross' && !e.lock) X.push(e); (e.of || []).forEach(w2) }; sp.parts.forEach(w2); if (tip) X.forEach(e => Object.assign(e, tip));
    const b = search(sp, P().filter(p => p.g === 0), t, 6); if (!win || b < win.b) win = { b, sp: cl(sp) };
  }
  Object.assign(sp, win.sp); return search(sp, P().filter(p => p.g === 0), t, 3);
};

const fit = async (i, from) => {
  const it = ITEMS[i], base = tidy({ ...cl(SPECS[i]), W: it.W, H: it.H }), sp = cl(from || base), t1 = await target(it, 72), t2 = await target(it, 132), t3 = await target(it, 224);
  const P = () => collect(sp, base), raw = loss(sp, t3); let b; const thin = JSON.stringify(sp).match(/"t":"cross"[^}]*"ink"/);
  if (sp.fine) { // the layout was measured, so no restarts, no font trials, no big moves
    b = search(sp, P(), t2, 7, loss(sp, t2)); b = recolour(sp, t2, b); let ps = P(); ps.forEach(p => { p.st *= .4 }); b = search(sp, ps, t3, 3, loss(sp, t3)); recolour(sp, t3, b); round(sp); return { sp, raw, score: loss(sp, t3) };
  }
  if (!from) {
    b = starts(sp, thin ? t2 : t1, P); if (thin) b = loss(sp, t1); b = search(sp, P().filter(p => p.g <= 1), t1, 6); b = recolour(sp, t1, loss(sp, t1)); b = search(sp, P().filter(p => !((p.o.t === 'text' || p.o.t === 'vtext') && p.o.h * 72 / sp.v[2] < 3)), t1, 8); b = nudge(sp, t2, loss(sp, t2));
    b = faces(sp, t2, loss(sp, t2));
  }
  b = recolour(sp, t2, loss(sp, t2)); let ps = P(); ps.forEach(p => { p.s0 = p.st *= .6 }); b = search(sp, ps, t2, from ? 10 : 9); b = faces(sp, t2, b); b = recolour(sp, t2, b);
  ps = P(); ps.forEach(p => { p.st *= .25; p.s0 *= .4 }); b = search(sp, ps, t3, 4, loss(sp, t3)); recolour(sp, t3, b); round(sp);
  return { sp, raw, score: loss(sp, t3) };
};

/* ── polish: start from a solved spec, offer it the extra freedoms (keylines that keep a point, separate side and bottom arms), keep each only if it pays ── */
const ARMK = ['ta', 'tr', 'sh', 'kl', 'kc', 'wa', 'wi', 'sb'], allX = sp => { const o = []; const w = e => { if (e.t === 'cross' && !e.lock) o.push(e); (e.of || []).forEach(w) }; sp.parts.forEach(w); return o };
// put the matched faces on (src/faces.json, from tools/pick-fonts.py): width, spacing, size and place come from the same match
const FACES = fs.existsSync(new URL('../src/faces.json', import.meta.url)) ? JSON.parse(fs.readFileSync(new URL('../src/faces.json', import.meta.url))) : {};
const wear = (sp, i) => { const list = []; const w = e => { if (e.hide) return; if (e.t === 'text' || e.t === 'vtext') list.push(e); (e.of || []).forEach(w) }; sp.parts.forEach(w);
  for (const [n, m] of Object.entries(FACES[i] || {})) { const e = list[n], h = e.h, q = h / 32; e.f = m.f; e.wt = 0; e.face = 1; if (!m.p) continue; const [k, s, x, hs, v] = m.p; if (e.env) continue;
    e.h = h * hs; e.k = k / hs; if (e.t === 'vtext') { e.x = (e.x || 0) + x * q; e.y = (e.y || 0) + v * q; continue } e.sp = s / (32 * hs); delete e.fw;
    if (e.r) { const a = (e.a || 0) * Math.PI / 180, low = e.up ?? Math.cos(a) < -.2; e.a = (e.a || 0) + (low ? -1 : 1) * x * q / e.r * 180 / Math.PI; e.r += (low ? 1 : -1) * v * q } else { const t = (e.rot || 0) * Math.PI / 180; e.x = (e.x || 0) + x * q * Math.cos(t) - v * q * Math.sin(t); e.y = (e.y || 0) + x * q * Math.sin(t) + v * q * Math.cos(t) } } };
/* the kit was redrawn after the first solve: drop the old cluster settings, then let each hydrant, ladder and helmet try its variants */
const A = 'LPAT', CL = { 10: { aa: 48, pa: -90 }, 95: { aa: 48, pa: -90 }, 100: { aa: 48, pa: -90 }, 147: { aa: 48, pa: -90 }, 86: { v: 'LPA', la: 45, pa: 0, aa: -48 }, 87: { aa: 48, v: 'LTA' }, 99: { v: 'LPT', la: 45, pa: -45 }, 57: { v: 'S' }, 63: { v: 'S' }, 70: { v: 'S' }, 119: { v: 'S' }, 127: { v: 'VPB' }, 15: { v: A }, 175: { v: A }, 184: { v: A }, 80: { v: A } };
const renew = (sp, i) => { const w = e => { if (e.t === 'use' && e.n === 'scramble') { for (const k of ['la', 'pa', 'aa', 'af', 'tk', 'na', 'hx', 'hy', 'hs', 'rot', 'k']) delete e[k]; Object.assign(e, { v: A, la: -45, pa: 45, aa: -90, x: 0, y: 0, k: 1, hs: .8 }, CL[i]) } if (e.t === 'use' && e.n === 'axes' && e.hd) { e.hd *= .95; e.ht ??= 1 } if (e.t === 'use' && e.n === 'flagCA') { e.c ??= R0; e.ls ??= .8; e.ly ??= 0; e.bar ??= 50; if (e.in) e.ls *= .75 } if (e.t === 'use' && e.n === 'flagBC') { e.ss = Math.min(e.ss || 1, 1.2); e.jack ??= 40; e.sy ??= 52; delete e.crown } (e.of || []).forEach(w) }; sp.parts.forEach(w) };
const R0 = '#d8202a', VAR = { hydrant: [{ v: 'a' }, { v: 'b', sd: -1 }, { v: 'b', sd: 1 }, { v: 'c' }, { v: 'c', flip: 1 }, { v: 'd' }], ladderpike: [[-12, 18, 1], [12, -18, -1], [-12, 18, -1], [12, -18, 1], [-12, 4, 1], [12, -4, -1], [-6, 28, 1], [6, -28, -1], [3, -25, 1], [-3, 25, -1]].map(([lr, pr, hk]) => ({ lr, pr, hk })), helmet: [{}, { flip: 1 }, { n: 'leather' }, { n: 'leather', flip: 1 }] };
const variants = (sp, base, t) => { const L = []; const w = e => { if (e.t === 'use' && VAR[e.n] && !e.lock) L.push(e); (e.of || []).forEach(w) }; sp.parts.forEach(w); let b = loss(sp, t);
  for (const e of L) { const k0 = { ...e }; let win = null; for (const v of VAR[e.n]) { for (const k in e) delete e[k]; Object.assign(e, k0, v); const ps = collect(sp, base).filter(p => p.o === e); ps.forEach(p => { p.st *= .8 }); const l = search(sp, ps, t, 5); if (l < b) { b = l; win = { ...e } } } for (const k in e) delete e[k]; Object.assign(e, win || k0) } return b };
const polish = async (i, from) => {
  const it = ITEMS[i], was = cl(from), sp = cl(from), t2 = await target(it, 150), t3 = await target(it, 224), t4 = await target(it, 340), raw = loss(was, t3), touched = !!EDITS[i]; if (!args.includes('--edit')) { wear(sp, i); renew(sp, i) } if (touched) { (await import(`../src/edits/${i}.js`)).default(sp); sp.parts = sp.parts.filter(e => e && !e.hide) }
  const base = cl(sp); if (sp.fine) sp.fine = .8; const P = f => collect(sp, base).filter(f), small = (ps, q) => { ps.forEach(p => { p.st *= q; p.s0 *= q * .7 }); return ps };
  let b = variants(sp, base, t2);
  if (!sp.fine) for (let x = 0; x < allX(sp).length; x++) {
    const attempt = (set, gain, own) => { const keep = cl(sp), e = allX(sp)[x]; if (set(e) === false) return; const ps = collect(sp, base).filter(p => own(p, e)); small(ps, .7); const l = search(sp, ps, t2, 7); if (l < b * (1 - gain)) b = l; else { for (const k in sp) delete sp[k]; Object.assign(sp, keep) } };
    const mine = (p, e) => p.o === e || p.o === e.side || p.o === e.bot || (e.lines || []).includes(p.o);
    for (const cr of [0, 1]) if (allX(sp)[x].lines?.length && !(allX(sp)[x].pt > 0)) attempt(e => { e.pt = .6; if (!cr) e.cr = Math.min(e.cr || 0, .5) }, .004, mine);
    for (const [dt, sh, kc] of [[0, 14, .5], [2, 24, .45], [4, 4, .4], [6, -10, .4]]) attempt(e => { for (const a of [e, e.side, e.bot]) if (a) { if (a.tr) a.tr = Math.min(132, a.tr + dt); a.sh = sh; a.kl = .35; a.kc = kc; a.cr = 0 } if (e.lines?.length) e.pt = .85 }, .002, mine);
    attempt(e => { if (e.side) return false; e.side = Object.fromEntries(ARMK.filter(k => e[k] !== undefined).map(k => [k, e[k]])) }, .012, mine);
    attempt(e => { if (e.bot) return false; e.bot = Object.fromEntries(ARMK.filter(k => e[k] !== undefined).map(k => [k, e[k]])) }, .015, mine);
  }
  b = search(sp, small(P(() => 1), .4), t2, 5, b);
  if (!sp.fine) { if (!FACES[i]) { b = nudge(sp, t3, loss(sp, t3)); b = faces(sp, t3, b) } } b = recolour(sp, t3, loss(sp, t3));
  b = search(sp, small(P(() => 1), .25), t3, 4, b); search(sp, small(P(() => 1), .12), t4, 3); round(sp);
  if (sp.fine) sp.fine = true; const s3 = loss(sp, t3); return !touched && (args.includes('--edit') || !FACES[i]) && s3 >= raw ? { sp: was, raw, score: raw } : { sp, raw, score: s3 };
};

if (process.send) { process.on('message', async ({ i, from, pol }) => { const t = Date.now(); try { const r = await (pol ? polish : fit)(i, from); process.send({ i, ...r, ms: Date.now() - t }) } catch (e) { process.send({ i, err: e.stack }) } }) }
else {
  const ids = !args[0] || args[0] === 'all' || args[0].startsWith('--') ? ITEMS.map((_, i) => i) : args[0].split(',').flatMap(s => { const [a, b] = s.split('-').map(Number); return b ? Array.from({ length: b - a + 1 }, (_, k) => a + k) : [a] });
  const pol = args.includes('--polish') ? JSON.parse(fs.readFileSync(new URL(args.includes('--edit') ? '../src/pass3.json' : '../src/pass2.json', import.meta.url))) : null, WORK = args.includes('--edit'), db = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT)) : {}, cont = args.includes('--from'); let q = [...ids], done = 0; const t0 = Date.now(), log = [];
  await Promise.all(Array.from({ length: NW }, () => new Promise(res => { const c = fork(process.argv[1], args); const next = () => { if (!q.length) { c.kill(); return res() } const i = q.shift(); const f = db[ITEMS[i].key]; c.send({ i, pol: !!pol, from: pol ? pol[ITEMS[i].key].spec : cont && f ? f.spec : null }) };
    c.on('message', m => { if (m.err) console.log(m.i, 'ERR', m.err); else { db[ITEMS[m.i].key] = { i: m.i, raw: +m.raw.toFixed(4), score: +m.score.toFixed(4), spec: m.sp }; log.push(m); WORK ? fs.writeFileSync(new URL(`../work/${m.i}.json`, import.meta.url), JSON.stringify(db[ITEMS[m.i].key])) : fs.writeFileSync(OUT, JSON.stringify(db)) } done++; if (done % 10 === 0 || ids.length < 12) console.log(done + '/' + ids.length, ((Date.now() - t0) / 1000 | 0) + 's', m.err ? '' : `#${m.i} ${m.raw.toFixed(3)}→${m.score.toFixed(3)} ${m.ms / 1000 | 0}s`); next() }); next() })));
  const s = log.map(m => m.score).sort((a, b) => a - b); console.log('median', s[s.length >> 1], 'worst', log.sort((a, b) => b.score - a.score).slice(0, 25).map(m => `${m.i}:${m.score.toFixed(3)}`).join(' '));
}
