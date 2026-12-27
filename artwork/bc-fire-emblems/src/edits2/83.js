import { word, H, I, PATH } from '../edits/_kit.js';

/* 83 Kaslo, second round: word gaps of the lower line, the full stop, and the small tools that were drawn wrongly */
const K = '#040203', S = '#dcdcdc', INK = '#1c1a1b', W = '#f4f4f4';
export default sp => { const p = sp.parts, at = d => p.findIndex(e => e.d && e.d.startsWith(d)), v = word(sp, 'VOLUNTEER FIRE DEPARTMENT'), dept = word(sp, 'DEPT.');
  // the three words set one by one: angles counted from the foot of the ring
  p.splice(p.indexOf(v), 1, ...[['VOLUNTEER', 86.4, 20.3], ['FIRE', 16.5, -7.7], ['DEPARTMENT', -11.6, -85.4]].map(([s, a, b]) => ({ ...v, s, a: 180 + (a + b) / 2, fw: (a - b) * Math.PI / 180 * v.r })));
  Object.assign(dept, { s: 'DEPT', a: 179.8 }); p.splice(p.indexOf(dept) + 1, 0, H(1.35, '#ffffff', null, { x: 22.9, y: 44.8, nohub: 1 }));
  // short ladders with both rails, axe head with its spike
  p[at('M-14.4 -17.4')] = I('M-14 -17.4L-4 -6.6M-18.4 -13L-9.4 -5M-12.4 -15.8L-16.6 -11.4M-8.6 -11.4L-13 -8M-4.6 -7.4L-7.6 -5', S, 1.25); p[at('M5.4 9.6')] = I('M4.8 9.8L13.4 18.4M12.4 10.4L17.2 15.2M10.2 15L14.4 12', S, 1.4);
  p[at('M-20.6 -7.6')] = PATH('M-20.6 -7.6L-18.8 -1.6L-18.5 3L-17.8 8.6C-19.6 8.1 -21.2 8.2 -23 8.8L-21.9 3L-22 -1.6ZM-17.4 .2H-9.6V2.2H-17.4ZM14 1.6L22.6 2.2L22.2 4.8L18 4.4L13.6 3Z', S); p[at('M-22.6 6.4')] = I('M-22.4 6.2H-18.2', '#6f6f6f', .7);
  // hook pole running on behind the tall ladder
  const h = at('M-49.6 -15.6'), l = at('M-43 -20.4'), pole = p[h]; pole.d = 'M-49.4 -15.4L-44.6 -6.4L-40 4.6L-37 14.6'; p.splice(h, 1); p.splice(l, 0, pole);
  // hydrant: lighter lines, ring round the outlet
  const b = at('M37.8 -11.4'); p[b] = I('M37.8 -11.2H48M38 5.6H48M37 8.2H48.8M40.4 -9.8V4.8M45.6 -9.8V4.8', INK, 1); Object.assign(p[b + 1], { r: 3, ink: [INK, 1.4] }); p.splice(b + 2, 0, H(1, '#4a4a4a', null, { x: 43, y: -3.6, nohub: 1 })) };
