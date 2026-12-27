import { PATH, H, box } from './_kit.js';

/* 196 West Fraser: gold ring shaded separately above and below, hose end and nozzle redrawn */
export default sp => { const P = sp.parts, K = '#020201', pale = '#fbe6b0', brass = { g: ['#a87820', '#f3c25a', '#fffdf5', '#e8a428', '#b07c1e', '#8a5c14'], a: 180 };
  P[5].fill = '#e0a02c'; P[5].id = 'ring';
  P[4].fill = { g: ['#a87820', '#d1952a', '#f6b536', '#fffaf0', '#f0c987', '#c08a2c', '#a87820'], a: 90 };
  P.splice(6, 0, PATH(box(-62, -62, 62, 0), { g: ['#dc9d2b', '#f4b133', '#fffdf8', '#f3d9a8', '#d99f35', '#a87820', '#a87820'], a: 90 }, { in: 'ring' }), PATH(box(-62, 0, 62, 62), { g: ['#d2962a', '#b07f26', '#e3a12d', '#f6b233', '#fffdf8', '#f2d49b', '#d2982f', '#a87820'], a: 90 }, { in: 'ring' }));
  const i = P.findIndex(e => e.t === 'path' && /^M-74 -38/.test(e.d));
  P[i] = PATH('M-74.4 -37.4H-61C-58 -30 -50 -6 -44.6 10L-30 -28C-26 -40.6 -14 -40.6 -9.4 -28L4 9.4L15 -26C17.6 -34.6 21 -37.4 28 -37.6H43.6V-25.6H27.4L24.4 -14C23.6 -8 26 -6 29.6 -7C33 -9 37 -12.4 42 -11.4C48 -9.6 52 -7 59.6 -9.8C57 -5.6 52 -4 47 -4.4C43 -5 40 -8 37 -5.4C34.6 -2.4 36.6 .6 40.6 -.8C45 -2.6 50 -4 54 -3C56 -2.4 57 -1.4 58.2 -.8C54 .6 49 -1 45 1.4C41 4.4 36 6.4 31 3.8C27 1 23.6 -.6 20.4 1.6C18 4 17 9 15 15L13 21C9.6 30.4 -1 30.4 -4.6 21L-20 -19L-35.4 21C-39 31 -50 30.4 -53.6 20Z', K, { lines: [['#eab34a', .85]] });
  P[i + 1] = PATH('M48 -35.4L68.6 -33.8V-28.6L48 -26.8Z', brass, { lines: [[K, 1.7], [pale, 2.3]] });
  P.push(PATH('M43.8 -39H46.8Q48.2 -39 48.2 -37.6V-25.4Q48.2 -24 46.8 -24H43.8Q42.4 -24 42.4 -25.4V-37.6Q42.4 -39 43.8 -39ZM69.6 -37.8H71.6Q72.6 -37.8 72.6 -36.8V-26.2Q72.6 -25.2 71.6 -25.2H69.6Q68.6 -25.2 68.6 -26.2V-36.8Q68.6 -37.8 69.6 -37.8Z', brass, { lines: [[K, 1.7], [pale, 2.3]] }));
  const ray = P.find(e => e.ink && e.ink[0] === '#f8dcdc'); ray.ink = ['#fdf0f0', .95]; P.find(e => e.t === 'disc' && e.r < 45).fill = { g: ['#b6b0ad', '#b4aeac', '#aca7a5', '#858383'], r: 1 };
  sp.fine = true };
