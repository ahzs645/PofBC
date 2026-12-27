import { I, PATH, G, H, circ } from './_kit.js';
import { flat } from './95.js';

/* 147 Qualicum Beach: the drawn cross and the clip art of emblem 95 in colour */
export default sp => { const q = sp.parts[4], Y = '#fbf81f', R = '#fc0203', o = q.of; q.x = -.3; q.y = -3.6;
  const arm = 'M21.8 -24.5L36.2 -38.9C38.2 -41.2 38 -44.2 34 -44.5C29.6 -44.7 27 -45 22.6 -47.4C14 -52.2 8 -57.2 0 -57.2S-14 -52.2 -22.6 -47.4C-27 -45 -29.6 -44.7 -34 -44.5C-38 -44.2 -38.2 -41.2 -36.2 -38.9L-21.8 -24.5',
    u = (n, k) => ({ ...o.find(e => e.n === n), ...k });
  const flag = o.find(e => e.n === 'flagCA'), life = o.find(e => e.n === 'life'), yr = o.find(e => e.s === '1947');
  Object.assign(flag, { x: -.2, y: -42.6, s: 14.6, fw: 84 }); Object.assign(life, { x: 43.6, y: 0, s: 20.6, k: .95 }); Object.assign(yr, { x: 1, y: 42.6, h: 9.5, fill: '#fbf872' });
  Object.assign(q, { s: 1, of: [...[0, 90, 180, 270].map(rot => PATH(arm, null, { ink: [Y, 2.5], rot })), H(30.7, '#020101', null, { ink: [Y, 2.5] }), G(.5, -1.2, .405, flat({ k: '#120505', bg: '#120505', ladder: '#ffffff', pike: '#ffffff', handle: '#a40c0d', head: '#bfbfbf', headInk: '#ffffff', horn: '#bfbfbf', hornInk: '#ffffff', hat: R, rib: '#3a0405', hatEdge: null, collar: '#ffffff', lw: 2.6, w: 1.5 })), flag,
    PATH('M-49.4 9C-45 9.4 -39 9.6 -36.4 6C-34.6 3.4 -35 -.4 -36 -3.4C-36.8 -1.8 -37.4 -1.2 -38.2 -1.4C-36.6 -5 -37.4 -9 -39.4 -8.4C-37.6 -6 -39.6 -3.8 -40.6 -4.4C-41.2 -6 -39.6 -9 -42.8 -13.8C-42 -10 -44.4 -8.8 -45 -6.4C-45.6 -4 -45 -2.4 -45.8 -1.6C-47.2 -2 -46.8 -4.2 -47.2 -5C-49.6 -3.4 -48.4 -.4 -49.4 1.2C-50.2 1.4 -50.8 .4 -50.8 -.4C-53 4 -52.8 8.6 -49.4 9Z', R), life, yr] }) };
