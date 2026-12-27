import { all, sym, H, I, PATH, RECT } from './_kit.js';

/* 76 Hudson's Hope: arms and hub ring share one grey keyline */
export default sp => { const K = '#27221f', G = '#a9acac', R = '#b92622', Y = '#bdb730', p = sp.parts, t = s => p.find(e => e.s === s);
  const top = sym('M0 -92.4C16 -92.4 26 -85.6 40 -85.4C47 -85.4 52 -86.6 58.6 -86.6L33.6 -54.6C18 -62.6 8 -62.8 0 -62.8'), side = 'M79 -58.6C79 -42 82 -30 86 -16C88 -6 88 6 86 16C82 30 79 42 78.6 59.4L50 34L58 0L50.6 -33Z';
  const L = (lines, f) => [PATH(top, f, { lines }), PATH(top, f, { lines, rot: 180, y: -1.4, x: -.4 }), PATH(side, f, { lines: lines.map(([c, w]) => [c, w > 7 ? 8.4 : w]), mir: 2 })];
  all(sp, sp.v, [PATH('M50.6 -53.6L41 -49.4L45.6 -41.6Z', Y, { lines: [[K, 2.7]], join: 'miter', mir: 2 }), PATH('M49.8 52.4L41 48L45.4 40.8Z', Y, { lines: [[K, 2.7]], join: 'miter', mir: 2 }),
    ...L([[K, 7.4]]), H(61, G, [[K, 2.6]], { y: -.6 }), ...L([[G, 4.6]]), H(60.4, G, null, { y: -.6, nohub: 1 }), ...L([[K, 2.4]], R), H(54.2, '#c6cdce', [[K, 3.2]], { y: -.6 }),
    PATH('M-138.6 -27H-101V-21H-111V11H-138.6L-130 -8Z', Y, { lines: [[K, 2.6]], join: 'miter' }), PATH('M139 -27H102V-21H112V11.6H139L130 -8Z', Y, { lines: [[K, 2.6]], join: 'miter' }), I('M-113 -21L-99 -28M114 -21L100 -28', K, 2.6),
    RECT(.6, .4, 223.6, 38, Y, [[K, 2.6]], { join: 'miter' }), Object.assign(t("HUDSON'S"), { wt: .03, s: 'HUDSON’S' }), Object.assign(t('HOPE'), { wt: .03 }), Object.assign(t('FIRE RESCUE'), { lines: [[K, 1.9]], fill: '#cdd0d1' })]) };
