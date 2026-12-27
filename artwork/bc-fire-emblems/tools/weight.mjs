// Lettering check: for every word, how much ink the published art has compared with ours (1 = same weight, <1 = ours is too bold), and how well the letter shapes overlap.
//   node tools/weight.mjs <ids|all> [--all-words]
import fs from 'fs'; import { Resvg } from '@resvg/resvg-js'; import { ITEMS, E, source } from './lib.mjs';
const ids = process.argv[2] === 'all' ? ITEMS.map((_, i) => i) : process.argv[2].split(',').map(Number), full = process.argv.includes('--all-words'), rows = [];
const px = (sp, w) => { const r = new Resvg(E.render(sp, { bg: true }), { fitTo: { mode: 'width', value: w }, font: { loadSystemFonts: false } }).render(), p = r.pixels, o = new Float32Array(r.width * r.height * 3); for (let i = 0; i < r.width * r.height; i++) for (let k = 0; k < 3; k++) o[i * 3 + k] = p[i * 4 + k] + [138, 169, 170][k] * (1 - p[i * 4 + 3] / 255); return o };
for (const i of ids) { const f = new URL(`../work/${i}.json`, import.meta.url), sp = JSON.parse(fs.readFileSync(f)).spec, { w, h, d } = await source(ITEMS[i], Math.min(600, Math.max(ITEMS[i].W, 200)));
  const words = []; const walk = e => { if (e.t === 'text' || e.t === 'vtext') words.push(e); (e.of || []).forEach(walk) }; sp.parts.forEach(walk);
  for (const e of words) { if (!/^#[0-9a-f]{6}$/i.test(e.fill || '')) continue; const fill = e.fill, F = [1, 3, 5].map(k => parseInt(e.fill.slice(k, k + 2), 16)), A = px(sp, w); e.fill = '#ff00fe'; const M = px(sp, w); e.fill = fill;
    // background seen by the letter: its innermost outline if it has one, else the picture without the word
    const line = (e.lines || [])[0]; const str = e.s; e.s = ' '; const B = px(sp, w); e.s = str;
    let a = 0, b = 0, lo = 0, n = 0; const L = line && /^#[0-9a-f]{6}$/i.test(line[0]) ? [1, 3, 5].map(k => parseInt(line[0].slice(k, k + 2), 16)) : null, m = new Uint8Array(w * h);
    for (let j = 0; j < w * h && j * 3 < M.length; j++) if (Math.abs(M[j * 3] - A[j * 3]) + Math.abs(M[j * 3 + 1] - A[j * 3 + 1]) + Math.abs(M[j * 3 + 2] - A[j * 3 + 2]) > 60) m[j] = 1;
    const R = 2, near = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (m[y * w + x]) for (let p = -R; p <= R; p++) for (let q = -R; q <= R; q++) { const X = x + p, Y = y + q; if (X >= 0 && Y >= 0 && X < w && Y < h) near[Y * w + X] = 1 }
    for (let j = 0; j < w * h; j++) if (near[j]) { const G = L || [B[j * 3], B[j * 3 + 1], B[j * 3 + 2]], v = F.map((c, k) => c - G[k]), N = v.reduce((s, c) => s + c * c, 0); if (N < 6000) continue; const c = q => Math.max(0, Math.min(1, v.reduce((s, z, k) => s + z * (q[j * 3 + k] - G[k]), 0) / N)), p = c(d), o = c(A); a += p; b += o; lo += Math.min(p, o); n++ }
    if (n > 40 && b > 15) rows.push({ i, s: e.s, f: e.f, r: a / b, o: lo / (a + b - lo) }) } }
const bad = full ? rows : rows.filter(r => r.r < .82 || r.r > 1.22 || r.o < .55); bad.sort((a, b) => a.r - b.r).forEach(r => console.log(`${r.i} "${r.s}" ${r.f}  ink ${r.r.toFixed(2)}  overlap ${r.o.toFixed(2)}`));
const q = (k, p) => rows.map(r => r[k]).sort((a, b) => a - b)[rows.length * p | 0].toFixed(2); console.log(rows.length, 'words; ink median', q('r', .5), '10%', q('r', .1), '90%', q('r', .9), '| overlap median', q('o', .5), '10%', q('o', .1));
