// Measuring sheet: the published art under a grid in spec units, so shapes can be authored by reading coordinates.
//   node tools/grid.mjs out.png px 'id:ox,oy,u[,x0,y0,x1,y1]' ...   (optional crop in units)
import sharp from 'sharp'; import { ITEMS, SPECS } from './lib.mjs';
const [out, px, ...q] = process.argv.slice(2), P = +px, tiles = [];
for (const s of q) {
  const [id, r] = s.split(':'), it = ITEMS[id], n = r ? r.split(',').map(Number) : SPECS[id].v, [ox, oy, u] = n, m = Math.max(it.W, it.H), W = u * it.W / m, H = u * it.H / m;
  const [x0, y0, x1, y1] = n.length > 3 ? n.slice(3) : [-ox * W, -oy * H, (1 - ox) * W, (1 - oy) * H], k = P / Math.max(x1 - x0, y1 - y0), w = Math.round((x1 - x0) * k), h = Math.round((y1 - y0) * k);
  const full = await sharp(it.file, { density: it.format === 'svg' ? 300 : 72 }).resize(Math.round(W * k), Math.round(H * k), { fit: 'fill' }).flatten({ background: '#8aa9aa' }).png().toBuffer();
  const img = await sharp(full).extend({ top: 400, bottom: 400, left: 400, right: 400, background: '#555' }).png().toBuffer();
  const c = await sharp(img).extract({ left: Math.round((x0 + ox * W) * k) + 400, top: Math.round((y0 + oy * H) * k) + 400, width: w, height: h }).png().toBuffer();
  const st = (x1 - x0) > 130 ? 10 : (x1 - x0) > 50 ? 5 : 2; let g = '';
  for (let x = Math.ceil(x0 / st) * st; x <= x1; x += st) { const M = x % (st * 2) === 0; g += `<path d="M${(x - x0) * k} 0V${h}" stroke="${x === 0 ? '#f0f' : '#0cf'}" stroke-width="${x === 0 ? 1.6 : M ? .9 : .4}"/>`; if (M) g += `<text x="${(x - x0) * k + 1}" y="10" font-size="11" stroke="#fff" stroke-width="3" paint-order="stroke">${x}</text>` }
  for (let y = Math.ceil(y0 / st) * st; y <= y1; y += st) { const M = y % (st * 2) === 0; g += `<path d="M0 ${(y - y0) * k}H${w}" stroke="${y === 0 ? '#f0f' : '#0cf'}" stroke-width="${y === 0 ? 1.6 : M ? .9 : .4}"/>`; if (M) g += `<text x="1" y="${(y - y0) * k - 1}" font-size="11" stroke="#fff" stroke-width="3" paint-order="stroke">${y}</text>` }
  tiles.push({ b: await sharp(c).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" font-family="sans-serif">${g}</svg>`) }]).png().toBuffer(), w, h, id });
}
const cols = Math.min(2, tiles.length); let y = 0; const comp = []; let maxW = 0;
for (let i = 0; i < tiles.length; i += cols) { const r = tiles.slice(i, i + cols); let x = 0; for (const t of r) { comp.push({ input: t.b, left: x, top: y }); x += t.w + 10 } maxW = Math.max(maxW, x); y += Math.max(...r.map(t => t.h)) + 10 }
await sharp({ create: { width: maxW, height: y, channels: 3, background: '#333' } }).composite(comp).png().toFile(out);
