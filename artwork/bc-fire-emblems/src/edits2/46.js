import { sym, L, PATH } from '../edits/_kit.js';

/* 46 Hope, second round: slimmer lower shield, axe heads with one grey halo behind all their pieces, FIRE and DEPT. fan out letter by letter as in the original (their feet follow the shield) */
export default sp => {
  const p = sp.parts, G = '#cdcdcd';
  p[0].d = sym('M0 -93L49.8 -93C58 -81.6 72 -72 88.6 -66C93.6 -52 95.4 -36 93.8 -22C89.8 8 72.6 39 49.8 61.6C31.4 80 12.6 94.6 0 94.6');
  const head = [3, 4, 5, 6, 7, 8].map(i => p[i]), halo = head.map(e => ({ ...e, lines: [[G, 3.1]], join: 'miter' }));
  halo.forEach(e => e.fill = G); halo[2].join = halo[5].join = 'round'; head.forEach(e => delete e.lines); p[9].join = p[10].join = 'miter'; p[9].lines = [[G, 3.1]]; p[10].lines = [[G, 3.1]];
  p[0].ink[1] = 5.8; Object.assign(p[1], { y: -73.96 }); Object.assign(p[2], { x: .3, y: -55.92 });
  const fan = t => t.map(([c, x, y, rot, h, k]) => L(c, x, y, h, 'archivo-black-400', '#040404', { rot, k }));
  const fire = fan([['F', -58.9, 22.8, 54.9, 15.7, .959], ['I', -52.1, 31.8, 51.9, 15.7, .979], ['R', -44, 41.8, 48.1, 15.8, .985], ['E', -33.1, 53, 43.6, 16, .945]]);
  const dept = fan([['D', 26.2, 59.7, -41.6, 15.8, .974], ['E', 38, 48.5, -47.2, 15.9, 1], ['P', 47.9, 37.1, -50.8, 15.6, .989], ['T', 58.3, 24.3, -55.1, 15.9, .959]]), dot = PATH('M66.6 17.4L71 20.6L67.6 24.2L63.2 21Z', '#040404');
  sp.parts = [p[0], p[1], p[2], ...halo, ...head, ...p.slice(9, 16), ...fire, ...dept, dot];
};
