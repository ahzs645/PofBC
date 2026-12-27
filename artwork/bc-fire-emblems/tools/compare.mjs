// node tools/compare.mjs out.png fitted|raw start count [cols]
import { SPECS, ITEMS, E, BASE } from './lib.mjs'; import fs from 'fs'; import sharp from 'sharp'; import { Resvg } from '@resvg/resvg-js';
const [, , out, mode, a, ...rest] = process.argv; if (a.includes(',')) rest.unshift(0); const [n, cols = 5, cell = 190] = rest; const C = +cols, S = +cell;
const ids = a.includes(',') ? a.split(',').map(Number) : [...Array(+n)].map((_, i) => +a + i).filter(i => i < ITEMS.length);
const F = mode === 'fitted' ? JSON.parse(fs.readFileSync('src/fitted.json')) : null; const comp = [];
for (const [j, i] of ids.entries()) { const it = ITEMS[i], sp = F?.[it.key]?.spec || { ...SPECS[i], W: it.W, H: it.H }, x = (j % C) * (2 * S + 8), y = (j / C | 0) * (S + 16);
  const src = await sharp(it.file, { density: it.format === 'svg' ? 300 : 72 }).resize(S, S, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const our = await sharp(new Resvg(E.render(sp, { bg: true }), { fitTo: { mode: it.W >= it.H ? 'width' : 'height', value: S }, font: { loadSystemFonts: false } }).render().asPng()).resize(S, S, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const lab = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="14"><text x="2" y="12" font-size="12" font-family="Arial" font-weight="bold">${i}</text></svg>`);
  comp.push({ input: src, left: x, top: y }, { input: our, left: x + S, top: y }, { input: lab, left: x, top: y + S }) }
await sharp({ create: { width: C * (2 * S + 8), height: Math.ceil(ids.length / C) * (S + 16), channels: 3, background: { r: BASE[0], g: BASE[1], b: BASE[2] } } }).composite(comp).png().toFile(out);
