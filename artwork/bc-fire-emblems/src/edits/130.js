import { all, G, H, L, T, PATH, W, box } from './_kit.js';

/* 130 Parksville: white frame leaning two degrees, pointed triangles in the gaps, plain ribbon, block letters with a drop shadow */
const K = '#19151b', R = '#ed2027', Y = '#fff200', o = (w = 2.5) => ({ ink: [K, w] }), lk = { lock: ['x', 'y', 's'] };
const half = [[0, -106.8], [14, -106.8], [26, -104], [38, -100], [48, -97.4], [58, -97.4], [65, -97], [72, -96.4], [73.6, -91.6], [69.6, -86.8], [60.6, -75.4], [50.4, -64], [41, -53], [45.4, -49.6], [49, -45.6], [52.3, -41.4], [64, -51], [76, -61], [87, -70.4], [92, -74.4], [97.4, -71.6], [97.4, -64], [97.4, -52], [100.4, -39], [103, -28], [105.4, -18], [106, -8], [106, 0]];
const ring = [half, half.map(([x, y]) => [x, -y]).reverse(), half.map(([x, y]) => [-x, -y]), half.map(([x, y]) => [-x, y]).reverse()].flatMap((q, i) => i ? q.slice(1) : q);
const d = `M${ring[0].join(' ')}` + Array.from({ length: (ring.length - 1) / 3 }, (_, i) => `C${ring.slice(3 * i + 1, 3 * i + 4).map(p => p.join(' ')).join(' ')}`).join('') + 'Z';
export default sp => all(sp, [.498, .501, 335.58], [
  G(0, 0, 1, [PATH('M61.4 -59.4L43 -53L52.8 -42.4Z', Y, { ...o(), mir: 4 }), PATH(d, W, o()),
    ...[1, -1].map(s => PATH(`M0 ${-98 * s}C16 ${-98 * s} 28 ${-94.4 * s} 40 ${-91.6 * s}C48 ${-90 * s} 54 ${-89.6 * s} 60.6 ${-89.6 * s}L32.8 ${-56.8 * s}A66 66 0 0 ${s > 0 ? 0 : 1} -32.8 ${-56.8 * s}L-60.6 ${-89.6 * s}C-54 ${-89.6 * s} -48 ${-90 * s} -40 ${-91.6 * s}C-28 ${-94.4 * s} -16 ${-98 * s} 0 ${-98 * s}Z`, R, { ...o(), join: 'miter' })), PATH('M88.8 -61.4L56.8 -34A66 66 0 0 1 56.8 34L88.8 61.4C89.4 44 97.6 26 97.6 0S89.4 -44 88.8 -61.4Z', R, { ...o(), mir: 2, join: 'miter' })], -2.2),
  H(58.4, R, null, { y: -2.4, nohub: 1, ink: [K, 2.5] }),
  PATH('M-161.6 -29.6H-116V14.4H-160L-148 -8Z', Y, { ...o(), mir: 2, join: 'miter' }), PATH(box(-128.4, -18.4, 128.4, 20.4), Y, { ...o(), join: 'miter' }),
  T('CITY OF', 80.2, -1.2, 15.4, 'ancizar-sans-900', W, { k: .65 }), T('PARKSVILLE', 83.1, 178.2, 13.2, 'paytone-one-400', W, { k: .6, sp: .02, up: true }),
  L('FIRE', -59.6, 0, 18.6, 'URWBookman-Demi', Y, { k: 1.3, sp: .1, lines: [[K, .8]], sh: [K, 3, 2.8, 1.2] }), L('DEPT.', 56, 0, 18.6, 'URWBookman-Demi', Y, { k: 1.3, sp: .1, lines: [[K, .8]], sh: [K, 3, 2.8, 1.2] })]);
