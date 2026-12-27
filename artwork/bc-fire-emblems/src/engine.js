// BC fire emblem engine: spec (plain JSON) -> SVG string. No dependencies, no <text>, no raster.
// Units: a cross has radius 100, origin at its hub. Angles are degrees clockwise from 12 o'clock.
import { CHARGES } from './charges.js';
let FONTS = {};
export const setFonts = f => { FONTS = f };
export const fontKeys = () => Object.keys(FONTS);

const RAD = Math.PI / 180, n = v => { const r = Math.round(v * 100) / 100; return Object.is(r, -0) ? 0 : r };
const P = p => n(p[0]) + ' ' + n(p[1]);
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const polar = (r, a) => [r * Math.sin(a * RAD), -r * Math.cos(a * RAD)];

/* ───────── Bézier outline core: every closed shape is a ring of cubics with a radius at each joint ───────── */
const line = (a, b) => [a, lerp(a, b, 1 / 3), lerp(a, b, 2 / 3), b];
const split = (s, t) => {
  const [a, b, c, d] = s, ab = lerp(a, b, t), bc = lerp(b, c, t), cd = lerp(c, d, t), x = lerp(ab, bc, t), y = lerp(bc, cd, t), m = lerp(x, y, t);
  return [[a, ab, x, m], [m, y, cd, d]];
};
const segLen = s => Math.hypot(s[3][0] - s[0][0], s[3][1] - s[0][1]) * .5 + .5 * (Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]) + Math.hypot(s[2][0] - s[1][0], s[2][1] - s[1][1]) + Math.hypot(s[3][0] - s[2][0], s[3][1] - s[2][1]));
/** arc from a to b whose sagitta is `bulge` x chord (positive bows to the left of travel, i.e. outward on a clockwise outline) */
export const bulgeSeg = (a, b, bulge) => {
  if (Math.abs(bulge) < 1e-4) return line(a, b);
  const dx = b[0] - a[0], dy = b[1] - a[1], c = Math.hypot(dx, dy) || 1e-6, phi = 4 * Math.atan(2 * bulge), R = c / (2 * Math.sin(phi / 2)), L = 4 / 3 * Math.tan(phi / 4) * R;
  const u = [dx / c, dy / c], rot = (v, t) => [v[0] * Math.cos(t) - v[1] * Math.sin(t), v[0] * Math.sin(t) + v[1] * Math.cos(t)];
  const h1 = rot(u, -phi / 2), h2 = rot(u, phi / 2);
  return [a, [a[0] + h1[0] * L, a[1] + h1[1] * L], [b[0] - h2[0] * L, b[1] - h2[1] * L], b];
};
/** segs[i] ends at joint i, rounded by radii[i] */
export const outline = (segs, radii = []) => {
  const N = segs.length, cut = segs.map((s, i) => {
    const L = segLen(s) || 1e-6, r1 = radii[i] || 0, r0 = radii[(i + N - 1) % N] || 0;
    const t0 = Math.min(.48, r0 / L), t1 = Math.max(.52, 1 - r1 / L);
    let q = s; if (r1) q = split(q, t1)[0]; if (r0) q = split(q, r1 ? t0 / t1 : t0)[1]; return q;
  });
  let d = 'M' + P(cut[0][0]);
  cut.forEach((s, i) => { d += `C${P(s[1])} ${P(s[2])} ${P(s[3])}`; if (radii[i]) d += `Q${P(segs[i][3])} ${P(cut[(i + 1) % N][0])}` });
  return d + 'Z';
};

/* ───────── The shared cross ─────────
   One arm, repeated at 0/90/180/270. Its silhouette needs nine numbers:
   side:{…} / bot:{…} give the side or bottom arms their own values where an emblem is not four-fold.
   ta tip angle · tr tip radius · sh shoulder angle at the tip (negative dips = ogee, positive = plain arc) · kl shoulder reach
   kc crown breadth · wa waist angle · wi waist radius · sb side bend · cr tip rounding                                      */
export const CROSS = { ta: 39, tr: 98, sh: 5, kl: .35, kc: .45, wa: 33, wi: 45, sb: .08, cr: 0, ax: 1, ay: 1, top: 1 };
export const armPath = (o, k, off = 0) => { // off = mitred offset of the whole outline, for keylines that keep a point
  const a = { ...CROSS, ...o, ...(k % 2 ? o.side : k === 2 ? o.bot : null) }, T0 = polar(a.tr, a.ta), C = [0, -100 * a.top - off], W = polar(a.wi, a.wa), m = p => [-p[0], p[1]];
  const s = a.sh * RAD, q1 = [-Math.cos(s), -Math.sin(s)], wl = Math.hypot(W[0] - T0[0], W[1] - T0[1]) || 1, q2 = [q1[0] + (W[0] - T0[0]) / wl, q1[1] + (W[1] - T0[1]) / wl], ql = Math.hypot(...q2) || 1, mit = off * 2 / Math.max(.8, Math.sqrt(Math.max(0, 4 - ql * ql))), T = off ? [T0[0] - q2[0] / ql * mit, T0[1] - q2[1] / ql * mit] : T0, up = [T, [T[0] - Math.cos(s) * a.kl * T[0], T[1] - Math.sin(s) * a.kl * T[0]], [a.kc * T[0], C[1]], C]; // tip -> crown
  if (off) { const u = [(W[0] - T0[0]) / wl, (W[1] - T0[1]) / wl]; W[0] += u[1] * off; W[1] -= u[0] * off }
  const crownR = [C, up[2], up[1], T], side = bulgeSeg(T, W, -a.sb), sideL = bulgeSeg(m(W), m(T), -a.sb);
  const segs = [crownR, side, bulgeSeg(W, m(W), -Math.tan(a.wa * RAD / 2) / 2), sideL, [m(T), m(up[1]), m(up[2]), C]];
  const th = k * 90 * RAD, X = a.ax, Y = a.ay, rot = p => [X * (p[0] * Math.cos(th) - p[1] * Math.sin(th)), Y * (p[0] * Math.sin(th) + p[1] * Math.cos(th))];
  return outline(segs.map(q => q.map(rot)), [a.cr, 0, 0, a.cr, 0]);
};
const ARMS = { top: 0, right: 1, bottom: 2, left: 3 };

/* ───────── paint ───────── */
let defs, uid, tag = false, tagN = -1; const skip = e => (e.of || []).forEach(q => { tagN++; skip(q) });
const paint = f => {
  if (f == null) return 'none'; if (typeof f === 'string') return f;
  const id = 'g' + (++uid), st = f.g.map((c, i) => `<stop offset="${n(i / (f.g.length - 1))}" stop-color="${c}"/>`).join('');
  if (f.r) defs.push(`<radialGradient id="${id}">${st}</radialGradient>`);
  else { const p = polar(.5, f.a ?? 180); defs.push(`<linearGradient id="${id}" x1="${n(.5 - p[0])}" y1="${n(.5 - p[1])}" x2="${n(.5 + p[0])}" y2="${n(.5 + p[1])}">${st}</linearGradient>`) }
  return `url(#${id})`;
};
/** keylines: [[colour, distance outward], ...] painted widest first, then the fill, then an optional centred ink line */
const stack = (ds, e, join = e.join || 'round') => {
  if (!Array.isArray(ds)) ds = [ds]; let s = '';
  const all = ds.join('');
  for (const [c, w] of [...(e.lines || [])].sort((a, b) => b[1] - a[1])) if (w > 0) s += `<path d="${all}" fill="${paint(c)}" stroke="${typeof c === 'string' ? c : paint(c)}" stroke-width="${n(w * 2)}" stroke-linejoin="${join}" stroke-miterlimit="6"/>`;
  if (e.fill) s += Array.isArray(e.fill) ? ds.map((d, i) => e.fill[i] ? `<path d="${d}" fill="${paint(e.fill[i])}"/>` : '').join('') : `<path d="${all}" fill="${paint(e.fill)}"/>`;
  if (e.ink) s += `<path d="${all}" fill="none" stroke="${e.ink[0]}" stroke-width="${n(e.ink[1])}" stroke-linejoin="${join}"${e.cap ? ' stroke-linecap="round"' : ''}/>`;
  return s;
};
const ell = (x, y, rx, ry) => `M${n(x - rx)} ${n(y)}A${n(rx)} ${n(ry)} 0 1 1 ${n(x + rx)} ${n(y)}A${n(rx)} ${n(ry)} 0 1 1 ${n(x - rx)} ${n(y)}Z`;

/* ───────── curved coordinates: u runs along a line or arc, v is outward ───────── */
const curve = e => {
  const x = e.x || 0, y = e.y || 0;
  if (!e.r) { const t = (e.rot || 0) * RAD, c = Math.cos(t), s = Math.sin(t); return { f: (u, v) => [x + u * c + v * s, y + u * s - v * c], ang: () => (e.rot || 0), sw: () => null } }
  const a = e.a || 0, low = e.up ?? Math.cos(a * RAD) < -.2, dir = low ? -1 : 1, ex = e.ex || 1; // low arcs read left-to-right along the bottom
  return {
    f: (u, v) => { const p = polar(e.r + dir * v, a + dir * u / e.r / RAD); return [x + p[0] * ex, y + p[1]] },
    ang: u => a + dir * u / e.r / RAD + (low ? 180 : 0), sw: v => [e.r + dir * v, dir]
  };
};
const edge = (c, v, u1, u2) => { // continue along constant v
  const s = c.sw(v), q = c.f(u2, v); if (!s) return 'L' + P(q);
  return `A${n(s[0])} ${n(s[0])} 0 ${Math.abs(u2 - u1) / s[0] > Math.PI ? 1 : 0} ${(u2 > u1) === (s[1] > 0) ? 1 : 0} ${P(q)}`;
};

/* ───────── lettering ───────── */
const glyph = (d, f) => d.replace(/([MLQCZ])([^MLQCZ]*)/g, (_, c, a) => { if (!a) return c; const v = a.match(/-?\d+/g).map(Number); let s = c; for (let i = 0; i < v.length; i += 2) s += (i ? ' ' : '') + P(f(v[i], v[i + 1])); return s });
export const textPath = e => {
  const F = FONTS[e.f || 'ar'] || FONTS.ar, S = e.h / F.cap, sp = (e.sp || 0) * e.h, c = curve(e), adv = [];
  const chars = [...e.s]; let W = 0, k = e.k || 1;
  if (e.fw) { // fit the word to a width: solve the letter width instead of storing it
    let q = 0; chars.forEach((ch, i) => { const g = F.g[ch] || FONTS.ar.g[ch] || [300]; q += g[0] + (i < chars.length - 1 ? F.k[ch + chars[i + 1]] || 0 : 0) }); k = Math.max(.1, (e.fw - sp * (chars.length - 1)) / (q * S)) }
  chars.forEach((ch, i) => { const g = F.g[ch] || FONTS.ar.g[ch] || [300, '']; let w = g[0] * S * k + (i < chars.length - 1 ? sp + (F.k[ch + chars[i + 1]] || 0) * S * k : 0); adv.push([g, W, w]); W += w });
  const o = e.al === 'l' ? 0 : e.al === 'r' ? W : W / 2;
  if (e.env) return adv.map(([g, u]) => g[1] ? glyph(g[1], (X, Y) => { // shaped lettering: cap line and base line are each a parabola, te/be at the ends, tm/bm in the middle
    const a = u + X * S * k - o, t = 2 * a / W, q = -Y / F.cap, T = e.tm + (e.te - e.tm) * t * t + (e.tt || 0) * t, B = e.bm + (e.be - e.bm) * t * t + (e.bt || 0) * t; return [(e.x || 0) + a + (e.lean || 0) * t * q, B + (T - B) * q] }) : '').join('');
  return adv.map(([g, u, w]) => {
    if (!g[1]) return ''; const gw = g[0] * S * k, mid = u + gw / 2 - o, [px, py] = c.f(mid, 0), t = c.ang(mid) * RAD, C = Math.cos(t), Z = Math.sin(t);
    return glyph(g[1], (X, Y) => { const a = X * S * k - gw / 2, b = Y * S + e.h / 2 + (e.sk ? 0 : 0), aa = a - (e.it || 0) * (b - e.h / 2); return [px + aa * C - b * Z, py + aa * Z + b * C] });
  }).join('');
};
const stackText = e => { // letters stacked down an arm; bow shifts the middle letters sideways
  const L = [...e.s], N = L.length, p = e.p || 1.25; let d = '';
  L.forEach((ch, i) => { const t = N > 1 ? 2 * i / (N - 1) - 1 : 0; d += textPath({ s: ch, f: e.f, h: e.h, k: e.k, x: (e.x || 0) + (e.bow || 0) * (1 - t * t), y: (e.y || 0) + (i - (N - 1) / 2) * p * e.h, rot: (e.fan || 0) * t }) });
  return d;
};

/* ───────── elements ───────── */
const ropePath = e => { // twisted strands around an ellipse
  const N = e.n || 40, r1 = e.r - e.w / 2, r2 = e.r + e.w / 2, q = e.ry ? e.ry / e.r : 1, st = 360 / N, tw = e.tw ?? 1.1; let d = '';
  for (let i = 0; i < N; i++) { const a = i * st, f = (r, b) => { const p = polar(r, b); return [p[0] + (e.x || 0), p[1] * q + (e.y || 0)] }; d += `M${P(f(r1, a))}Q${P(f(r1 + e.w * .15, a + st * .9))} ${P(f(r2, a + st * tw))}L${P(f(r2, a + st * (tw + .62)))}Q${P(f(r2 - e.w * .15, a + st * .75))} ${P(f(r1, a + st * .62))}Z` }
  return d;
};
export const patchPath = e => { // right half profile, mirrored: [x, y, joint radius, bulge of the edge leaving the point]
  const X = e.x || 0, Y = e.y || 0, A = e.P, R = p => [p[0] + X, p[1] + Y], M = p => [X - p[0], p[1] + Y], segs = [], rad = [], L = A.length - 1, on = p => Math.abs(p[0]) < 1e-6;
  const add = (a, b, bulge, r) => { segs.push(bulgeSeg(a, b, bulge || 0)); rad.push(r || 0) };
  for (let i = 0; i < L; i++) add(R(A[i]), R(A[i + 1]), A[i][3], A[i + 1][2]);
  if (!on(A[L])) add(R(A[L]), M(A[L]), A[L][3], A[L][2]);
  for (let i = L; i > 0; i--) add(M(A[i]), M(A[i - 1]), A[i - 1][3], A[i - 1][2]);
  if (!on(A[0])) add(M(A[0]), R(A[0]), e.top || 0, A[0][2]);
  return outline(segs, rad);
};
const ribbonParts = e => { // band + folded tails, straight or on an arc
  const c = curve(e), h = e.h / 2, w = e.w / 2, T = e.tail ?? 16, dr = e.drop ?? e.h * .35, nt = e.notch ?? e.h * .3, ov = e.fold ?? e.h * .4, fl = e.flare || 0;
  const band = `M${P(c.f(-w, h))}${edge(c, h, -w, w)}L${P(c.f(w, -h))}${edge(c, -h, w, -w)}Z`, tails = [], folds = [];
  if (T) for (const s of [-1, 1]) {
    const a = s * (w - ov), b = s * (w + T);
    tails.push(`M${P(c.f(a, h - dr))}${edge(c, h - dr, a, b)}L${P(c.f(b - s * nt, -dr + fl))}L${P(c.f(b, -h - dr + fl))}${edge(c, -h - dr, b, a).replace(/^A.*/, m => m)}Z`);
    folds.push(`M${P(c.f(s * w, -h))}L${P(c.f(a, -h))}L${P(c.f(a, -h - dr))}Z`);
  }
  return { band, tails, folds };
};
const clipShape = (name, ctx) => {
  if (name === 'hub') return ctx.hub; if (name in ARMS) return armPath(ctx.cross || {}, ARMS[name]); if (name === 'cross') return ctx.crossD; return ctx.shapes[name];
};
/** wt = extra letter weight as a share of cap height, drawn as a stroke in the letter's own colour */
const weigh = e => { const w = (e.wt || 0) * e.h; return w ? { ...e, lines: [...(e.lines || []).map(([c, q]) => [c, q + w]), [e.fill, w]] } : e };
const EL = {
  cross(e, ctx) { ctx.cross = e; if (e.pt && e.lines) { const { lines, pt, ...r } = e; return [...lines].sort((a, b) => b[1] - a[1]).map(([c, w]) => stack([0, 1, 2, 3].map(k => armPath(e, k, pt * w)), { lines: [[c, (1 - pt) * w]], join: e.join })).join('') + EL.cross(r, ctx) }
     const fills = Array.isArray(e.fill) ? e.fill : [e.fill, e.fill, e.fill, e.fill]; const ds = [0, 1, 2, 3].map(k => armPath(e, k)); ctx.crossD = ds.join('') + (e.hub ? ell(0, 0, e.hub, e.hub) : '');
    let s = ''; if (e.hub) s += stack([...ds, ell(0, 0, e.hub * (e.ax || 1), e.hub * (e.ay || 1))], { ...e, fill: null, ink: null }), s += stack(ds, { ...e, lines: null, fill: fills }); else s = stack(ds, { ...e, fill: fills }); return s },
  disc(e, ctx) { const d = ell(e.x || 0, e.y || 0, e.r, e.ry || e.r); if (!e.nohub) ctx.hub = d; if (e.id) ctx.shapes[e.id] = d; return stack(d, e) },
  patch(e, ctx) { const d = patchPath(e); if (e.id) ctx.shapes[e.id] = d; return stack(d, e, e.join || 'round') },
  path(e, ctx) { if (e.id) ctx.shapes[e.id] = e.d; let s = stack(e.d, e); // mir 2 = left and right copies, 4 = all four quarters
    if (e.mir) s += `<g transform="scale(-1 1)">${s}</g>`; if (e.mir === 4) s += `<g transform="scale(1 -1)">${s}</g>`; return e.x || e.y || e.s || e.rot ? `<g transform="translate(${n(e.x || 0)} ${n(e.y || 0)})${e.rot ? ` rotate(${n(e.rot)})` : ''}${e.s ? ` scale(${n(e.s)})` : ''}">${s}</g>` : s },
  rect(e, ctx) { const r = e.rad || 0, x = (e.x || 0) - e.w / 2, y = (e.y || 0) - e.h / 2, d = `M${n(x + r)} ${n(y)}h${n(e.w - 2 * r)}a${r} ${r} 0 0 1 ${r} ${r}v${n(e.h - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${r}h${n(2 * r - e.w)}a${r} ${r} 0 0 1 ${-r} ${-r}v${n(2 * r - e.h)}a${r} ${r} 0 0 1 ${r} ${-r}Z`; if (e.id) ctx.shapes[e.id] = d; return stack(d, e) },
  text(e) { const d = textPath(e); let s = ''; e = weigh(e); if (e.sh) s += `<g transform="translate(${n(e.sh[1])} ${n(e.sh[2])})">${stack(d, { fill: e.sh[0], lines: e.sh[3] ? [[e.sh[0], e.sh[3]]] : null })}</g>`; return s + stack(d, e) },
  vtext(e) { return stack(stackText(e), weigh(e)) },
  rope(e) { const o = e.line || '#000'; return `<path d="${ell(e.x || 0, e.y || 0, e.r + e.w / 2, (e.ry || e.r) + e.w / 2)}${ell(e.x || 0, e.y || 0, e.r - e.w / 2, (e.ry || e.r) - e.w / 2)}" fill="${o}" fill-rule="evenodd" stroke="${o}" stroke-width="${n(e.lw ?? 1)}"/><path d="${ropePath(e)}" fill="${paint(e.fill)}"/>` },
  band(e) { // annular sector carrying a word across an arm
    const c = curve(e), h = e.h / 2, w = e.w / 2, tp = e.taper || 0; return stack(`M${P(c.f(-w - tp, h))}${edge(c, h, -w - tp, w + tp)}L${P(c.f(w, -h))}${edge(c, -h, w, -w)}Z`, e, e.join || 'miter') },
  ribbon(e) { const r = ribbonParts(e), o = { lines: e.lines, join: 'miter' }; return (r.tails.length ? stack(r.tails, { ...o, fill: [e.back || e.fill, e.back || e.fill] }) + stack(r.folds, { ...o, lines: (e.lines || []).slice(-1), fill: [e.shade || '#000', e.shade || '#000'] }) : '') + stack(r.band, { ...o, fill: e.fill }) },
  gutter(e) { // four identical marks on the diagonals: 'tri' wedges, 'bar' straps or 'joint' ribbed couplings
    let s = ''; const L = e.len || 14, w = e.w || 6; for (const a of e.at || [45, 135, 225, 315]) { let d, x = '';
      if (e.kind === 'tri') d = `M0 ${n(-e.r)}L${n(w)} ${n(-e.r - L)}L${n(-w)} ${n(-e.r - L)}Z`; else if (e.kind === 'spike') d = `M${n(-w)} ${n(-e.r)}L0 ${n(-e.r - L)}L${n(w)} ${n(-e.r)}Z`;
      else { d = `M${n(-w)} ${n(-e.r)}V${n(-e.r - L)}H${n(w)}V${n(-e.r)}Z`; if (e.kind === 'joint') for (let i = 1; i < 5; i++) x += `M${n(-w + 2 * w * i / 5)} ${n(-e.r)}V${n(-e.r - L)}` }
      s += `<g transform="rotate(${a})">${stack(d, e, 'miter')}${x ? `<path d="${x}" stroke="${e.rib || '#000'}" stroke-width="${n(w * .12)}" fill="none"/>` : ''}</g>` } return s },
  star(e) { let d = ''; for (let i = 0; i < e.n * 2; i++) d += (i ? 'L' : 'M') + P(polar(i % 2 ? e.r2 : e.r, i * 180 / e.n + (e.rot || 0)).map((v, j) => v + (j ? e.y || 0 : e.x || 0))); return stack(d + 'Z', e, 'miter') },
  rays(e) { let d = ''; for (let i = 0; i < e.n; i++) { const a = (e.a0 ?? 0) + i * (e.span ?? 360) / (e.span ? e.n - 1 || 1 : e.n), w = e.w || 1; const p = [polar(e.r1, a - w * .2), polar(e.r2, a - w), polar(e.r2, a + w), polar(e.r1, a + w * .2)].map(q => [q[0] + (e.x || 0), q[1] + (e.y || 0)]); d += 'M' + p.map(P).join('L') + 'Z' } return stack(d, e) },
  use(e, ctx) { return charge(e, ctx) },
  group(e, ctx) { const g = `<g transform="translate(${n(e.x || 0)} ${n(e.y || 0)}) rotate(${n(e.rot || 0)}) scale(${n(e.s || 1)})">`; const sub = { shapes: { ...ctx.shapes }, hub: ctx.hub, cross: ctx.cross, crossD: ctx.crossD }; return g + e.of.map(q => element(q, sub)).join('') + '</g>' },
};
/** place a library drawing: s = height in units, c/d/e.. = its colour slots, halo = keylines behind it */
const recs = (rs, halo, k = 1) => rs.map(r => {
  if (r.of) return `<g transform="${r.m}">${recs(r.of, halo, k * r.k)}</g>`;
  if (r.text) r = [textPath(r.text), r.fill];
  const [d, fill, st, w = 0] = r, sw = st ? w : 0;
  if (halo) return `<path d="${d}" fill="${fill ? halo[0] : 'none'}" stroke="${halo[0]}" stroke-width="${n(sw + 2 * halo[1] / k)}"/>`;
  return `<path d="${d}" fill="${fill ? paint(fill) : 'none'}"${sw ? ` stroke="${st}" stroke-width="${n(sw)}"` : ''}/>`;
}).join('');
const charge = e => {
  const f = CHARGES[e.n]; if (!f) throw Error('no charge ' + e.n);
  const s = (e.s || 30) / 100, rs = f(e), k4 = v => Math.round(v * 1e4) / 1e4;
  let body = ''; for (const h of [...(e.halo || [])].sort((a, b) => b[1] - a[1])) body += recs(rs, h, s); body += recs(rs);
  return `<g transform="translate(${n(e.x || 0)} ${n(e.y || 0)})${e.rot ? ` rotate(${n(e.rot)})` : ''} scale(${k4(s * (e.flip ? -1 : 1) * (e.k || 1))} ${k4(s)})" stroke-linejoin="round">${body}</g>`;
};
const element = (e, ctx) => {
  const at = tag ? ` data-i="${++tagN}"` : ''; // preorder index, so an editor can tell which part was clicked
  if (e.hide) { if (tag) skip(e); return '' } let s = (EL[e.t] || (() => { throw Error('no element ' + e.t) }))(e, ctx);
  if (e.in) { const id = 'c' + (++uid), d = e.in.split('+').map(k => clipShape(k, ctx)).join(''); defs.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`); s = `<g clip-path="url(#${id})">${s}</g>` }
  return tag ? `<g${at}>${s}</g>` : s;
};

/** spec: { W, H published pixel size · v:[ox, oy, u] origin as a fraction of the frame, units across the longer side · bg · parts } */
export const viewBox = sp => { const m = Math.max(sp.W, sp.H), [ox, oy, u] = sp.v, w = u * sp.W / m, h = u * sp.H / m; return [-ox * w, -oy * h, w, h] };
export const render = (sp, o = {}) => {
  defs = []; uid = o.uid || 0; tag = !!o.tag; tagN = -1; const b = o.box && sp.box || viewBox(sp), ctx = { shapes: {} };
  let body = ''; for (const e of sp.parts) { if (!e.cut || e.hide) { body += (o.pretty && body ? '\n' : '') + element(e, ctx); continue }
    // cut: this part is a real hole. Its outlines are drawn, then its fill (or, with cut:'ink', its line) is taken out of everything below it
    const g = tag, line = e.cut === 'ink'; if (!line) body += element({ ...e, ink: null }, ctx); const k = tagN; tag = false; const hole = element(line ? { ...e, lines: [], fill: 'none', ink: ['#000000', ...e.ink.slice(1)] } : { ...e, lines: [], halo: null, ink: null, fill: '#000000' }, ctx), id = 'h' + (++uid), [x, y, w, h] = b;
    defs.push(`<mask id="${id}" maskUnits="userSpaceOnUse" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"><path d="M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z" fill="#ffffff"/>${hole}</mask>`); body = `<g mask="url(#${id})">${body}</g>`; if (!line && e.ink) body += element({ ...e, lines: [], fill: 'none' }, ctx); tag = g; tagN = line && g ? k + 1 : k }
  const bg = sp.bg && (o.bg || sp.keepBg) ? `<path d="M${n(b[0])} ${n(b[1])}h${n(b[2])}v${n(b[3])}h${n(-b[2])}Z" fill="${paint(sp.bg)}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.map(n).join(' ')}"${o.size ? ` width="${o.size}"` : ''}>${o.title ? `<title>${o.title.replace(/[<&]/g, c => c === '<' ? '&lt;' : '&amp;')}</title>` : ''}${defs.length ? `<defs>${defs.join('')}</defs>` : ''}${bg}${body}</svg>`;
};
