import { PATH, I, circ, sym, word } from '../edits/_kit.js';
export default sp => {
  const p = sp.parts;
  // side arms: black, white, black, red, redrawn from measured edges (the arms of the coat in the hub stay as they were)
  const side = [
    'M0 -100.8C12 -100.6 24 -97.2 33 -95C44 -92.3 52 -90.9 62.6 -89.8C66.4 -89.2 68 -86.3 67.9 -83.7C67.8 -81.7 66.7 -80.3 65.1 -78.6L51.3 -62.3L0 -50',
    'M0 -97.4C12 -97.2 23 -94 32 -91.9C43 -89.3 50 -88.2 59.7 -87C63.9 -86.6 66 -84.2 63.4 -81.2L42.2 -56.6L38.3 -59.75L0 -50',
    'M0 -93.2C12 -93 22 -89.9 29 -88C38 -85.6 46 -84.2 57.8 -83L38.4 -59.5L0 -50',
    'M0 -89.2C9 -89.1 16 -87.1 26 -84.5C34 -82.3 40 -80.7 49.3 -79.4L34.9 -61.7L0 -50'];
  side.forEach((d, i) => { p[2 + 4 * i].d = p[4 + 4 * i].d = sym(d); p[3 + 4 * i].y = .5 });
  [[17, 71.4, 71.8, .1], [18, 67.2, 67.6, 0], [19, 48.9, 49.3, .15], [20, 44.3, 44.6, 0]].forEach(([i, r, ry, y]) => Object.assign(p[i], { r, ry, y }));
  p[2].y = .4; p[5].rot = -1.25; p[6].y = .3; p[7].y = p[11].y = .4; p[3].y = .6; p[7].rot = 178.8;
  // fuller shoulders: both sides of the bottom arm, the left side of the top arm
  const lift = (d, q, xs) => xs.reduce((a, [x, y]) => a.replaceAll(`${x} ${y}`, `${x} ${(y - q).toFixed(2)}`), d), S1 = [['22.39', -97.48], ['32.33', -94.84], ['42.27', -92.39]], S2 = [['20.34', -95.33], ['29.28', -92.91], ['40.21', -89.84]], left = a => a.map(([x, y]) => ['-' + x, y]);
  p[3].d = lift(p[3].d, .5, S1); p[7].d = lift(p[7].d, .5, S2); p[1].d = lift(p[1].d, .8, left(S1)); p[5].d = lift(p[5].d, .5, left(S2));
  const t = word(sp, 'PORT HARDY'), b = word(sp, 'FIRE RESCUE'), face = { f: 'archivo-black-400', k: .9, h: 12.6, sp: .182 };
  p.splice(p.indexOf(t), 1, { ...t, ...face, s: 'PORT', a: -44.4, sp: .278, r: 58.6, h: 12.7, x: 1.2, y: -.4 }, { ...t, ...face, s: 'HARDY', a: 36, sp: .289, r: 58.7, h: 12.6, x: -.5, y: -.3 });
  p.splice(p.indexOf(b), 1, { ...b, ...face, s: 'FIRE', a: 227.8, sp: .133, r: 58.33, x: .3, h: 12.9 }, { ...b, ...face, s: 'RESCUE', a: 150.1, sp: .155, r: 58.55, h: 12.6 });
  const dots = p.find(e => e.d && e.d.startsWith('M-61 0A2.6')); dots.d = circ(-58.2, -.1, 2.5) + circ(57.5, -.1, 2.5);
  // hydrant and ladder on the side arms, drawn again from measured points
  const B = '#030203', S = '#ffffff', h = p.findIndex(e => e.t === 'path' && e.d.startsWith('M-81.6 -10.6H'));
  p.splice(h, 8,
    PATH('M-78 -11.8H-76.9V-10.2H-73.9V13.4H-81.2V.8H-84.6V-1.4L-85.3 -1.8L-84.6 -2.4V-4.6H-81.2V-10.2H-78Z', S, { lines: [[B, .75]], join: 'miter' }), PATH('M-83.5 13.4H-72.7V15H-83.5Z', S, { lines: [[B, .4]] }),
    I('M-80.4 -7V12.6M-79.3 -5V12.6M-74.4 -7V12.6', '#e4e0e0', .5),
    I('M-81.6 -7.8H-73.6M-81.6 13H-73.6', B, 1.1), I('M-77.6 -7.4V13M-76 -7.4V13', B, .42), I('M-82.9 -4.8V1', B, 1.05), I('M-81.2 -5.2V.9', S, .3),
    PATH(circ(-77.6, -1.8, 3.6, 3.4), S, { ink: [B, .72] }), PATH(circ(-77.6, -1.7, .95), S, { ink: [B, .8] }),
    I('M74.6 -19.8L75.4 16.4M81.1 -19.8L81.6 16.4', S, 1.2), I('M74.6 -16.2L81.2 -16.5M74.6 -11.3H81.2M74.8 -6.4H81.2M74.8 -1.4H81.4M75 3.5H81.4M75 8.4L81.6 8.1M75.2 13.1H81.6', S, 1.5),
    I('M74.4 -7.6L86.2 11.5', B, .85), PATH('M71.7 -11L74.6 -7.6L74.3 -6.8L72.8 -6.1L72.5 -8.4Z', S));
};
