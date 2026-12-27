import { all, sym, H, I, PATH } from './_kit.js';

/* 48 Mackenzie: layered hills, V-ended red arms, gold finger marks between them */
export default sp => { const K = '#1a1718', Y = '#fbb116', W = '#ffffff', p = sp.parts, t = s => p.find(e => e.s === s), g = p[4];
  const arm = 'M-20.2 -51.8L0 -44L20.6 -51.8L13 -31H-13Z', fin = 'M14.2 -34.6L18.6 -40.2C19.6 -41.6 20.8 -41 22 -40.2L25.4 -36.8L20 -31M25.2 -36.6C26.4 -39 28.4 -39.4 30.2 -38.2L33.4 -34L25.4 -26M33.2 -33.8C36.6 -32.6 38.8 -29.6 38 -27.8L30 -20M36 -25.4L40.2 -21.6C41 -20.4 40.6 -19 39.6 -18.4L33.8 -15.4';
  g.of = g.of.slice(2); const br = Object.assign(t('BRITISH COLUMBIA'), { f: 'rethink-sans-800', h: 4.9, sp: .42, k: .86, x: 0, fw: 91 });
  all(sp, sp.v, [PATH(sym('M0 -93C36 -92.4 68 -83 93.2 -67.8C94.6 -40 91 -22 84.2 0C72 34 43 72 0 94'), K, { lines: [[Y, 6.1]], join: 'miter' }),
    PATH('M-45 -65.6V-71.4C-38 -76 -32 -75.6 -28 -74.6C-20 -72 -14 -68 -7 -65.6ZM-30.4 -76.4C-26 -79.6 -20 -80.4 -12 -77.4C2 -75.4 10 -72 24.6 -65.6H-5.6C-14 -69 -20 -74.6 -30.4 -76.4ZM20 -68.6C23 -70 24 -69 26 -68L34.6 -65.6H28Z', W), t('MACKENZIE'), br,
    ...[0, 90, 180, 270].map(r => PATH(arm, '#e5001a', { rot: r, y: 17.8 })), I(fin, Y, 1.05, { mir: 2, y: 18.8 }), I(fin, Y, 1.05, { mir: 2, rot: 180, y: 18 }), g]) };
