import { PATH, G } from '../edits/_kit.js';
/* 130 Parksville: corners of the frame tighter and its edges straight, inset panels moved in, ribbon remeasured,
   FIRE DEPT. drawn letter by letter (hairline slabs, thin bars, dropped block shadow) */
const Y = '#fff200', D = '#19151b';
// slab capitals; each is drawn around its own stem (stem 0 to 2.8), cap line -9.4, base line 10
const FF = `M-3.4 -9.3H14.2V-1.7H13.5C13.2 -5.2 12 -8.3 8.6 -8.4H2.8V-.4H6C7.4 -.6 8 -2.2 8.2 -4.4H9.1V4.6H8.2C8 2.4 7.4 .6 6 .4H2.8V8.4L6 9.1V10H-3.4V9.1L0 8.4V-7.8L-3.4 -8.4Z`;
const EE = `M-3.7 -9.3H15V-1.9H14.2C13.8 -5.4 12.4 -8.3 9 -8.4H2.8V-.4H6C7.4 -.6 8.2 -2.2 8.4 -4.4H9.3V4.6H8.4C8.2 2.4 7.4 .6 6 .4H2.8V9.1H9C12.4 9 13.8 6.4 14.4 2.8H15.2V10H-3.6V9.1L0 8.4V-7.8L-3.7 -8.4Z`;
const II = `M-3.6 -9.3H6.3V-8.4L2.8 -7.8V8.4L6.3 9.1V10H-3.6V9.1L0 8.4V-7.8L-3.6 -8.4Z`;
const RR = `M-3.2 -9.3H9C13 -9.3 15 -7.2 15 -4.6C15 -2 13 -.2 10.4 .3C12.6 1.2 12.7 3 12.8 5.4C12.9 7.8 13.2 9.2 14.4 9.2C15.6 9.2 16.6 8 17 6.2L17.8 6.5C17.4 9 16 10.6 13.8 10.6C11 10.6 10.2 8.8 10.1 6C10 2.6 9.8 .4 7 .4H2.8V8.4L6.4 9.1V10H-3.2V9.1L0 8.4V-7.8L-3.2 -8.4ZM2.8 -8.4V-.4H8C11 -.4 12.2 -2 12.2 -4.5C12.2 -7.2 10.8 -8.4 8 -8.4Z`;
const DD = `M-3.7 -9.3H8.4C14.6 -9.3 17.6 -5 17.6 .4C17.6 5.8 14.6 10 8.4 10H-3.7V9.1L0 8.4V-7.8L-3.7 -8.4ZM2.8 -8.4V9.1H7.4C12.6 9.1 14.6 5.6 14.6 .4C14.6 -4.8 12.6 -8.4 7.4 -8.4Z`;
const PP = `M-3.2 -9.3H9C13 -9.3 14.8 -7 14.8 -4.4C14.8 -1.6 13 .4 9 .4H2.8V8.4L6.4 9.1V10H-3.2V9.1L0 8.4V-7.8L-3.2 -8.4ZM2.8 -8.4V-.4H8C10.8 -.4 12 -2 12 -4.4C12 -7 10.8 -8.4 8 -8.4Z`;
const TT = `M-7.9 -9.3H10.3V-1.7H9.5C9 -5.4 7.6 -8.3 4.6 -8.4H2.8V8.4L7 9.1V10H-4.2V9.1L0 8.4V-8.4H-2.2C-5 -8.3 -6.4 -5.4 -7.1 -1.7H-7.9Z`;
const dot = `M-1.6 0A1.6 1.6 0 1 1 1.6 0A1.6 1.6 0 1 1 -1.6 0Z`;
const set = [[FF, -95.8], [II, -73], [RR, -59.8], [EE, -34.8], [DD, 11], [EE, 36.9], [PP, 60.8], [TT, 87.2], [dot, 101.2, 8.8]];
/** right half (M, L, C from top to bottom on the axis) plus the same half turned by 180 degrees */
const turn = d => d + d.slice(1).replace(/^\s*\S+ \S+?(?=C)/, '').replace(/-?\d*\.?\d+/g, n => -n) + 'Z';
export default sp => {
  const g = sp.parts[0], [wedge, frame, top, , side] = g.of;
  // the published frame is slightly skewed: it repeats after half a turn, not across the axis
  const half = p => [{ ...p, mir: 0 }, { ...p, mir: 0, rot: 180 }];
  sp.v = [.4982, .4999, 336.2]; g.x = -.75; g.rot = -1.98;
  frame.d = turn('M0 -106.7C9 -106.7 17 -105.5 25 -103.8C32 -102 38 -100.2 45 -98.6C49 -97.4 53 -96.7 57 -96.6L68.6 -96.4C73.6 -96.2 75.4 -91.6 72 -88.6L41.8 -51.7L53.6 -41.5L87.2 -70C92.4 -74.4 97.6 -71.4 97.4 -66.4C97 -57 98.6 -48 101 -38.2C104 -26 105.6 -14 105.6 0'
    + 'C105.4 16 103.2 30 100 43.8C98.6 49.6 96.6 58 96.6 66.4C96.8 72.4 91.4 75 85.6 70.2L51.5 41.8L41.4 53L70 90.6C73.6 94.6 71.8 98.2 66 98.2L52 98.5C46 98.5 42 99.8 36 101.6C24 105 13 106.7 0 106.7');
  const arc = 'A66.4 66.4 0 0 0', w = { ...wedge, join: 'miter' };
  const crown = { ...top, d: 'M0 -98.4C9 -98.4 17 -96.6 25 -94.8C34 -92.6 46 -89.4 61.2 -87.4L34.6 -56.5' + arc + ' -32.2 -58L-59.6 -90.8C-52 -91 -45 -91.4 -36 -93.4C-26 -96 -14 -98.4 0 -98.4Z' };
  const flank = { ...side, d: 'M89.6 -59.4L57.4 -34.8A66.4 66.4 0 0 1 56 35.2L87.7 60.4C87.9 54 89 48.6 90.2 43.6C93.6 30 97.6 16 98 0S94.8 -30 93.2 -37C91.4 -45 90 -53 89.6 -59.4Z' };
  g.of = [...half({ ...w, d: 'M59 -58.2L41.8 -51.7L53.6 -41.5Z' }), ...half({ ...w, d: 'M56.6 59.2L41.4 53L51.5 41.8Z' }), frame, ...half(crown), ...half(flank)];
  Object.assign(sp.parts[1], { x: .3, y: -2.1, r: 58 });
  Object.assign(sp.parts[5], { a: 178.1, r: 83.4 });
  const rb = { ink: [D, 2.2], join: 'miter' };
  const face = set.map(([d, x, y = 0]) => PATH(d, Y, { x, y })), dark = (dx, dy) => set.map(([d, x, y = 0]) => PATH(d, D, { x: x + dx, y: y + dy, ink: [D, 2.5], join: 'miter' }));
  sp.parts.splice(2, 2, PATH('M-160 -29H-116V14H-159.4L-149.2 -8Z', Y, rb), PATH('M160.8 -29H117V14H160.2L150 -8Z', Y, rb), PATH('M-128.1 -18.2H128V20.6H-128.1Z', Y, { ...rb, ink: [D, 2.35] }));
  sp.parts = sp.parts.filter(p => p.s !== 'FIRE' && p.s !== 'DEPT.');
  sp.parts.push(G(0, 0, 1, [...dark(2.6, 2.6), ...dark(0, 0), ...face]));
};
