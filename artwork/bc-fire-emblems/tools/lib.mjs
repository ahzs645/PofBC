import fs from 'fs'; import path from 'path'; import sharp from 'sharp'; import { Resvg } from '@resvg/resvg-js';
import { fileURLToPath } from 'node:url';
import * as E from '../src/engine.js'; import { SPECS } from '../src/dsl.js'; import '../src/specs-a.js'; import '../src/specs-b.js'; import '../src/specs-c.js';
E.setFonts(JSON.parse(fs.readFileSync(new URL('../src/fonts.json', import.meta.url))));
export { E, SPECS };
// Use the checked-in department catalogue. An explicitly supplied SITE can still point to a
// standalone snapshot from tools/fetch-site.mjs. The numeric edit files belong to the ORIGINAL
// catalogue order, even if a department is renamed or a new emblem is collected later.
const snapshot = process.env.SITE;
const base = snapshot || fileURLToPath(new URL('../../../public/fire-departments/', import.meta.url));
const cat = JSON.parse(fs.readFileSync(path.join(base, snapshot ? 'cat.json' : 'catalogue.json')));
const logos = new Map(cat.departments.flatMap(d => d.logos.map(l => {
  const { name: key, base: file } = path.parse(l.file);
  return [key, {
    key, dept: d.name, place: d.communities?.[0] || '', file: path.join(base, snapshot ? 'art' : 'logos', file),
    W: l.width, H: l.height, kind: l.kindLabel, format: l.format, src: l.sourcePage
  }];
})));
const fitted = JSON.parse(fs.readFileSync(new URL('../src/fitted.json', import.meta.url)));
export const ITEMS = Object.entries(fitted).sort(([, a], [, b]) => a.i - b.i).map(([key, row], i) => {
  if (row.i !== i || !logos.has(key)) throw Error('Missing or misnumbered fire emblem: ' + key);
  return logos.get(key);
});
export const BASE = [138, 169, 170]; // neutral backdrop used only for comparing transparent artwork
// Enlarging is done here because sharp moves an enlarged picture by half an output pixel. Catmull-Rom, centres kept.
export const enlarge = (b, W, H, w, h, C) => { const ax = (N, n) => Array.from({ length: n }, (_, i) => { const x = (i + .5) * N / n - .5, f = Math.floor(x), t = x - f; return [[-1, ((-t + 2) * t - 1) * t / 2], [0, ((3 * t - 5) * t * t + 2) / 2], [1, ((-3 * t + 4) * t + 1) * t / 2], [2, (t - 1) * t * t / 2]].map(([o, k]) => [Math.min(N - 1, Math.max(0, f + o)), k]) }), X = ax(W, w), Y = ax(H, h), m = new Float32Array(w * H * C), o = Buffer.alloc(w * h * C);
  for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) for (let c = 0; c < C; c++) { let v = 0; for (const [q, k] of X[x]) v += b[(y * W + q) * C + c] * k; m[(y * w + x) * C + c] = v } for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < C; c++) { let v = 0; for (const [q, k] of Y[y]) v += m[(q * w + x) * C + c] * k; o[(y * w + x) * C + c] = Math.max(0, Math.min(255, Math.round(v))) } return o };
export const source = async (it, size) => { const m = Math.max(it.W, it.H), w = Math.max(1, Math.round(size * it.W / m)), h = Math.max(1, Math.round(size * it.H / m)); if (it.format !== 'svg' && size > m) { const { data, info } = await sharp(it.file).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); const q = Float32Array.from(data); for (let i = 0; i < q.length; i += 4) for (let k = 0; k < 3; k++) q[i + k] = q[i + k] * q[i + 3] / 255 + BASE[k] * (1 - q[i + 3] / 255); for (let i = 3; i < q.length; i += 4) q[i] = 255; return { w, h, d: over(enlarge(q, info.width, info.height, w, h, 4)) } } const b = await sharp(it.file, { density: it.format === 'svg' ? 72 * size / m * 2 : 72 }).resize(w, h, { fit: 'fill' }).ensureAlpha().raw().toBuffer(); return { w, h, d: over(b) } };
const over = b => { const o = new Float32Array(b.length / 4 * 3); for (let i = 0, j = 0; i < b.length; i += 4, j += 3) { const a = b[i + 3] / 255; for (let k = 0; k < 3; k++) o[j + k] = b[i + k] * a + BASE[k] * (1 - a) } return o };
export const raster = (spec, w, h) => { const svg = E.render(spec, { bg: true }); const r = new Resvg(svg, { fitTo: { mode: 'width', value: w }, font: { loadSystemFonts: false }, shapeRendering: 2 }).render(); const px = r.pixels; const o = new Float32Array(w * h * 3), n = Math.min(h, r.height); for (let i = 0, j = 0; j < w * n * 3; i += 4, j += 3) { const a = px[i + 3] / 255; for (let k = 0; k < 3; k++) o[j + k] = px[i + k] + BASE[k] * (1 - a) } return o };
