import { all, I, PATH, H, RECT, box } from './_kit.js';

/* 112 Nanaimo: straight-sided arms with a white and a dark edge, oval hub, the Bastion redrawn */
const R = '#ed1c24', D = '#1c1818', W = '#ffffff', G = '#9c9c9c', E = '#565656';
export default sp => { const top = 'M0 -93L56.5 -76L31 -49L0 -40L-31 -49L-56.5 -76Z', side = 'M91.5 -1.5L76 -35L50 -13L40 -1.5L50 11L76 32.5Z', ln = { lines: [[D, 2.4], [W, 7.6], [E, 9]], join: 'miter' };
  all(sp, [.508, .501, 207.37], [PATH('M57.6 -45H39L50.6 -26.4Z', W, { mir: 4, lines: [[E, 1.8]] }), PATH(top, R, ln), PATH(top, R, { rot: 180, lock: ['rot'], ...ln }), PATH(side, R, { mir: 2, ...ln }),
    H(51.4, D, null, { ry: 59.4, nohub: 1 }), H(50.2, W, null, { ry: 58.2, nohub: 1 }), H(46.6, E, null, { ry: 53.8, nohub: 1 }), H(44.4, W, null, { ry: 51.6 }),
    I('M0 -51V-39', '#b0b0b0', 1.6), PATH('M.6 -47L4 -46L9.6 -46.4V-41.4L4 -41L.6 -42Z', G),
    PATH('M-46 10.6C-39 11 -34 14 -32 20L-28.6 24.6L-24 18L-18 13V50H-46Z', '#b4b4b4', { in: 'hub', ink: [E, 2.2] }), PATH('M46 15L42 20L32 23.4L27 18L19 13V50H46Z', '#b4b4b4', { in: 'hub', ink: [E, 2.2] }), PATH('M-44 27H-19V30H-44ZM20 26.6H44V29.6H20ZM-38 34H-19V38H-34Z', '#dedede', { in: 'hub' }),
    PATH('M-19 6H20V38H-19Z', W, { ink: [E, 2.4] }), I('M-9 4V36M9.6 4V36', E, 2.6), I('M12.6 6V34', '#bdbdbd', 1.4), I('M-16 6H-10M11 6H18M-16 9.4H-10M12 9.4H18', G, 1.6),
    PATH('M-14 -27L-27.4 -17L-28 -12L-25.4 -5L-20 1L-12 4H12L20 1L25.4 -5L28 -12L27.4 -17L14 -27Z', '#a6a6a6'), I('M-27.6 -17L-26.4 -9M27.6 -17L26.4 -9', D, 4), I('M-25 -7L-21.6 -.4M25 -7L21.6 -.4', E, 3), I('M-22 -17L-12 -14M-20 -9L-12 -12M-24 -13L-14 -18M22 -17L12 -14M20 -9L12 -12M24 -13L14 -18', '#5c5c5c', 1.4),
    PATH('M0 -38L15 -25H-15Z', W), I('M-29 -15.6L0 -38.6L29 -15.6', D, 3.8), PATH('M-13 -23H13V-18H-13Z', '#d2d2d2', { ink: [E, 2.6] }), I('M-16 -27L-10 -18M16 -27L10 -18', E, 1.8),
    PATH('M-10 -15.4H10.4V-8.6H-10Z', W, { ink: [E, 1.6] }), RECT(0, -12, 5.6, 4.4, D), I('M-12 -6.6H12', G, 2.2), PATH('M-10 -4.8H-2V-1.2H-10ZM2.4 -4.8H10V-1.2H2.4ZM-20 -4.6L-13 -3.8V.4L-19 .8ZM20 -4.6L13 -3.8V.4L19 .8Z', W, { ink: [E, .9] }), I('M-13 1.2H13', E, 1.8),
    RECT(.4, 6.6, 5.6, 5.8, D), RECT(.6, 25.6, 5.8, 14.4, D),
    PATH('M-25 45L-15 35.4L-11 36L-13 48ZM25 45L15 35.4L11 36L13 48Z', W, { ink: [G, 1.4] }), PATH('M-12.6 33.4H12.6L15.6 41C15.6 46.6 9 50 0 50S-15.6 46.6 -15.6 41Z', '#ababab'), I('M-12.4 40.4H12.4M-14 45.6C-6 47.6 6 47.6 14 45.6', '#cfcfcf', 1.6)]) };
