// Flatten every word out of the published art into a straight strip of ink, ready for tools/match-fonts.py.
//   node tools/strips.mjs <specs.json> <outdir>
import fs from 'fs'; import sharp from 'sharp'; import { Resvg } from '@resvg/resvg-js'; import { ITEMS, E, BASE } from './lib.mjs';
const [, , from, out] = process.argv, DB = JSON.parse(fs.readFileSync(from)), FJ = JSON.parse(fs.readFileSync(new URL('../src/fonts.json', import.meta.url))); fs.mkdirSync(out, { recursive: true });
const CAP = 32, PAD = 10, ROWS = CAP + 2 * PAD, MX = 26, RAD = Math.PI / 180, rgb = h => { h = h.slice(1); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)) };
const colour = f => typeof f === 'string' ? (f[0] === '#' ? rgb(f) : null) : f?.g ? f.g.map(rgb).reduce((a, c, _, l) => a.map((v, i) => v + c[i] / l.length), [0, 0, 0]) : null;
const width = e => { const F = FJ[e.f || 'ar'] || FJ.ar, S = e.h / F.cap; let q = 0; const c = [...e.s]; c.forEach((ch, i) => { const g = F.g[ch] || FJ.ar.g[ch] || [300]; q += g[0] + (i < c.length - 1 ? F.k[ch + c[i + 1]] || 0 : 0) }); const sp = (e.sp || 0) * e.h * (c.length - 1), k = e.fw ? (e.fw - sp) / (q * S) : e.k || 1; return { W: q * S * k + sp, k } };
const place = e => { // (u,v) in emblem units, v up from the middle of the letters -> point
  const x = e.x || 0, y = e.y || 0;
  if (e.env) { const { W } = width(e); return (u, v) => { const t = 2 * u / W, q = v / e.h + .5, T = e.tm + (e.te - e.tm) * t * t, B = e.bm + (e.be - e.bm) * t * t + (e.bt || 0) * t; return [x + u + (e.lean || 0) * t * q, B + (T - B) * q] } }
  if (!e.r) { const t = (e.rot || 0) * RAD, c = Math.cos(t), s = Math.sin(t); return (u, v) => { u += (e.it || 0) * v; return [x + u * c + v * s, y + u * s - v * c] } }
  const a = e.a || 0, low = e.up ?? Math.cos(a * RAD) < -.2, d = low ? -1 : 1; return (u, v) => { const th = (a + d * u / e.r / RAD) * RAD, r = e.r + d * v; return [x + r * Math.sin(th) * (e.ex || 1), y - r * Math.cos(th)] } };
const index = [], bufs = []; let off = 0;
for (const [i, it] of ITEMS.entries()) {
  const sp = DB[it.key].spec, m = Math.max(it.W, it.H), z = it.format === 'svg' ? 1400 / m : Math.min(1, 1600 / m), w = Math.round(it.W * z), h = Math.round(it.H * z);
  const raw = await sharp(it.file, { density: it.format === 'svg' ? 72 * z : 72, limitInputPixels: 1e9 }).resize(w, h, { fit: 'fill' }).ensureAlpha().raw().toBuffer();
  const list = []; const walk = (e, tf) => { if (e.hide) return; if (e.t === 'text' || e.t === 'vtext') list.push([e, tf]); if (e.of) { const a = (e.rot || 0) * RAD, s = e.s || 1, c = Math.cos(a), n = Math.sin(a); e.of.forEach(q => walk(q, p => tf([(e.x || 0) + s * (p[0] * c - p[1] * n), (e.y || 0) + s * (p[0] * n + p[1] * c)]))) } }; sp.parts.forEach(e => walk(e, p => p)); if (!list.length) continue;
  const S0 = sp.v[2], L = Math.max(sp.W, sp.H), px = p => [(sp.v[0] * sp.W + p[0] * L / S0) * w / sp.W, (sp.v[1] * sp.H + p[1] * L / S0) * h / sp.H];
  const at = (B, p, o) => { let [x, y] = p; x = Math.min(w - 1.001, Math.max(0, x - .5)); y = Math.min(h - 1.001, Math.max(0, y - .5)); const X = x | 0, Y = y | 0, fx = x - X, fy = y - Y; for (let k = 0; k < 3; k++) o[k] = 0; for (const [a, b, q] of [[X, Y, (1 - fx) * (1 - fy)], [X + 1, Y, fx * (1 - fy)], [X, Y + 1, (1 - fx) * fy], [X + 1, Y + 1, fx * fy]]) { const j = (Math.min(b, h - 1) * w + Math.min(a, w - 1)) * 4, al = B[j + 3] / 255; for (let k = 0; k < 3; k++) o[k] += q * (B === raw ? B[j + k] * al + BASE[k] * (1 - al) : B[j + k] + BASE[k] * (1 - al)) } return o };
  for (const [n, [e, tf]] of list.entries()) {
    const fill = colour(e.fill); if (!fill) continue; e.hide = 1; const keep = JSON.stringify(sp, (k, v) => Array.isArray(v) ? v.filter(q => !(q && q.hide)) : v); delete e.hide;
    const bg = new Resvg(E.render(JSON.parse(keep), { bg: true }), { fitTo: { mode: 'width', value: w }, font: { loadSystemFonts: false } }).render(); const B = bg.pixels, same = bg.height >= h;
    const others = (e.lines || []).map(l => colour(l[0])).filter(c => c && c.some((v, k) => Math.abs(v - fill[k]) > 40)), c = [0, 0, 0], b = [0, 0, 0];
    const cells = e.t === 'vtext' ? [...e.s].map((ch, j, l) => { const N = l.length, t = N > 1 ? 2 * j / (N - 1) - 1 : 0; return { ch, f: place({ x: (e.x || 0) + (e.bow || 0) * (1 - t * t), y: (e.y || 0) + (j - (N - 1) / 2) * (e.p || 1.25) * e.h, rot: (e.fan || 0) * t }) } }) : null;
    const { W, k } = width(e), u1 = e.h / CAP, cw = cells ? Math.round(CAP * 1.5 * (e.k || 1)) : 0, cols = cells ? cw * cells.length : Math.min(1600, Math.round(W / u1) + 2 * MX), A = Buffer.alloc(cols * ROWS), f = cells ? null : place(e);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < cols; x++) { const v = (PAD + CAP / 2 - y - .5) * u1, p = px(tf(cells ? cells[x / cw | 0].f((x % cw + .5 - cw / 2) * u1, v) : f((x + .5 - cols / 2) * u1, v))); at(raw, p, c); let a = 1; const O = others.length ? others.map(q => q) : []; if (same) O.push(at(B, p, b)); else O.push([255, 255, 255]);
      for (const o of O) { let t = 0, q = 0; for (let j = 0; j < 3; j++) { t += (c[j] - o[j]) * (fill[j] - o[j]); q += (fill[j] - o[j]) ** 2 } if (q > 900) a = Math.min(a, t / q) } A[y * cols + x] = Math.max(0, Math.min(1, a)) * 255 }
    const p0 = px(tf([0, 0])), p1 = px(tf([1, 0])); bufs.push(A); index.push({ i, n, s: e.s, f: e.f || 'ar', v: cells ? 1 : 0, k, sp: e.sp || 0, cw, cols, W: W / u1, off, res: +(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) * e.h).toFixed(1) }); off += A.length;
  }
}
fs.writeFileSync(out + '/strips.bin', Buffer.concat(bufs)); fs.writeFileSync(out + '/strips.json', JSON.stringify({ CAP, PAD, ROWS, index })); console.log(index.length, 'words', off, 'median cap px', index.map(q => q.res).sort((a, b) => a - b)[index.length >> 1]);
