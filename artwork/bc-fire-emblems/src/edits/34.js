import { all, L } from './_kit.js';

/* 34 Comox: three words set letter by letter, each fitted to its measured width */
const S = '#dcdcdc', R = '#b40000';
const row = (y, h, c, ls) => ls.map(([s, a, b]) => L(s, (a + b) / 2, y, h, 'URWBookman-Light', c, { fw: b - a, wt: 0 }));
export default sp => all(sp, [.496, .494, 215.07], [
  ...row(-57.8, 33.8, S, [['C', -95, -62.6], ['O', -58, -23.6], ['M', -19.4, 21.6], ['O', 27, 61], ['X', 64, 99.4]]),
  ...row(1.7, 33.8, R, [['F', -56.6, -27.6], ['I', -25, -12.2], ['R', -8, 25.2], ['E', 28, 60]]),
  ...row(61.8, 33.8, S, [['R', -104, -71], ['E', -68, -36], ['S', -32.6, -4.6], ['C', 0, 32.4], ['U', 36, 71], ['E', 75, 107]])]);
