import { PATH, word } from '../edits/_kit.js';
const K = '#050505', tr = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, '$2 $1'); // tr = the same curve on the side arm
export default sp => {
  const p = sp.parts, inner = 'M.3 -93C-22 -93 -35 -84.8 -59 -83.2L-43 -63.4L.3 -60Z', rim = 'M.3 -98.9C-22 -98.9 -34 -89.2 -63 -88.5C-66.6 -88.2 -67.6 -84.6 -65 -81.4L-44.7 -56.6';
  p[0] = PATH(inner + tr(inner), K, { mir: 4, join: 'miter' });
  Object.assign(p[1], { ta: 32.75, tr: 94, sh: 11.5, kl: .75, kc: .28, wa: 30.7, wi: 74.8, sb: 0, cr: 0, top: .893, ax: 1, ay: 1, side: {} });
  p[2] = PATH(rim + tr(rim), null, { ink: [K, 3.6], mir: 4 });
  const t = word(sp, 'TOWNSHIP OF LANGLEY'); p.splice(p.indexOf(t), 1, { ...t, s: 'TOWNSHIP OF', a: -40.65, x: -.25, y: -.1, k: .927, sp: .009 }, { ...t, s: 'LANGLEY', a: 57.3, x: .45, y: .7, k: .929, sp: .031 });
  Object.assign(word(sp, 'FIRE DEPARTMENT'), { a: 179.55, r: 64.9 });
  p[5].r = 54.8; p[6].r = 52.65; Object.assign(word(sp, 'Protecting Life'), { a: -.343, r: 46.27, k: .967 });
};
