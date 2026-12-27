import { I, PATH, H, W } from '../edits/_kit.js';

/* 112 Nanaimo: arms with their own outer edge, closed gutter pieces, and the Bastion drawn as an eight-sided blockhouse seen corner-on: front face, two slanting side faces, overhanging upper storey, hipped roof */
const R = '#ed1c24', D = '#1c1818', E = '#424040', S = '#393535', G = '#a2a2a2', M = '#7c7c7c', LG = '#cfcfcf', mt = { join: 'miter' };
const edge = { ...mt, ink: [E, 2.3] }, red = { ...mt, lines: [[D, 2.5]] };
export default sp => { sp.parts = [
  PATH('M33 -45H59.6L51 -23L45 -20Z', W, { mir: 2, ink: [E, 2.3] }), PATH('M33 44.8L60.4 47.6L51 23L45 20Z', W, { mir: 2, ink: [E, 2.3] }),
  PATH('M0 -100.2L71.2 -79.4L71 -76.2L38 -44.4L0 -40L-38 -44.4L-71 -76.2L-71.2 -79.4Z', W, edge), PATH('M0 101L69.6 79.4L69.2 75.8L38 46L0 40L-38 46L-69.2 75.8L-69.6 79.2Z', W, edge),
  PATH('M101 -1L82 -47.6L78 -48.4L50 -21.6V20L76.4 44.4L80.4 45Z', W, { mir: 2, ...edge }),
  PATH('M0 -92.6L56.6 -75.6L30.5 -49L0 -40L-30.5 -49L-56.6 -75.6Z', R, red), PATH('M0 91.6L57 73.8L30.5 48.6L0 40L-30.5 48.6L-57 73.8Z', R, red), PATH('M91.8 -1.6L76.6 -34L51 -12L44 -1V9L51 9L76.6 31.2Z', R, { mir: 2, ...red }),
  H(52.4, D, null, { ry: 60.9, nohub: 1 }), H(50.6, W, null, { ry: 58.5, nohub: 1 }), H(46.8, '#454545', null, { ry: 53, nohub: 1 }), H(44.4, W, null, { ry: 50.5 }),
  I('M.2 -50V-40', '#a4a4a4', 1.5), PATH('M.8 -47.4C4 -48.4 6 -44.4 9.6 -46V-41C6 -39.4 4 -42.4 .8 -42.6Z', '#949494'),
  // hills, water
  PATH('M-46 11.6C-39 12 -35.6 15 -33 20L-28.4 26L-23 20L-17 15V50H-46Z', G, { in: 'hub', ink: [S, 2.2] }), PATH('M46 17L40 21.6L33 24.6L27 21L19 16V50H46Z', G, { in: 'hub', ink: [S, 2.2] }),
  PATH('M-40 27.4H-18V30H-38.4ZM20 27.4H40.6L39 30H20ZM-35 33.6H-18V38H-31ZM20 33.6H36L32 38H20Z', LG, { in: 'hub' }),
  // lower storey
  PATH('M-17.6 3L-8.4 1V35L-17.6 36.4ZM20 3L10.6 1V35L20 36.4Z', W, { ink: [S, 2.4] }), PATH('M-16.4 9.6H-9.6M12 9.6H18.8', null, { ink: [S, 1.8] }), PATH('M-16.4 5H-9.8V7.4H-16.4ZM12 5H18.6V7.4H12Z', LG),
  PATH('M-8.4 0H10.6V35H-8.4Z', W, { ink: [S, 2.3] }), I('M8 2.4V34', '#b4b4b4', 2), PATH('M-1.6 3.8H3.4V10H-1.6ZM-1.8 18.2H4.2V34H-1.8Z', '#0e0b0b'),
  // step and wing walls
  PATH('M-11 35L-18.6 36.8L-25 43.6L-15.6 47.6L-9 45ZM13 35L20.6 36.8L27 43.6L17.6 47.6L11 45Z', W, { in: 'hub', ink: [M, 1.1] }), PATH('M-10 33.4H12.4L16 41C16.4 47 9 50 1.2 50S-14.6 47 -14 41Z', G), PATH('M-13.6 39.4H15.6L16 42H-14Z', '#8e8e8e'), I('M-11 46.4C-4 48 7 48 13 46.4', '#c6c6c6', 1.8),
  // upper storey: side faces, their struts, front face
  PATH('M-26 -14L-12 -20V0L-17.6 3.4L-24 -.6ZM26.8 -14L13 -20V0L18.6 3.4L24.8 -.6Z', '#c4c4c4', { ink: [S, 2.4] }),
  PATH('M-19.6 -.2L-13.4 -3.8V-.6L-17.4 2ZM20.6 -.2L14.4 -3.8V-.6L18.4 2ZM21.4 -8L24.6 -10.4L24 -4.6L21 -3Z', W, { ink: [W, 1] }), I('M-23.4 -12.6L-14 -7M-23.6 -7L-13.4 -14.6M-22.6 -4.6L-13.4 -5.4M15 -7L22 -12.6M14.6 -14L21.4 -6.4', M, 1.9),
  PATH('M-11.4 -17H12.4V.6H-11.4Z', '#b0b0b0', { ink: [S, 2.4] }), PATH('M-10.2 -14.8H11.2V-10C6 -8.8 -5 -8.8 -10.2 -10Z', W), PATH('M-3.6 -13H4V-9.4C2 -8.8 -1.6 -8.8 -3.6 -9.4Z', '#0e0b0b'), I('M-10.6 -6H11.6M.3 -6V0', S, 1.8), PATH('M-9.8 -4.2H-1.8V-1H-9.8ZM2.4 -4.2H10.8V-1H2.4Z', W),
  // roof
  PATH('M.2 -39.4L-11.4 -28.6L-29 -16L-28 -11.6L-12 -18.6H13L28.8 -11.6L29.6 -16L12 -28.6Z', '#b8b8b8', { ink: [S, 2.2] }), PATH('M.2 -38L10.2 -28.6V-24H-9.8V-28.6Z', W), I('M-10.4 -28L-13.4 -17M11 -28L14.2 -17', S, 2.4), I('M-17.4 -23L-20.6 -16.4M18 -23L21.4 -16.4', M, 1.7),
  I('M-12 -23H12.8M-13 -17H14', S, 2.1), PATH('M-11.2 -21.6H12L12.8 -18.4H-12Z', '#dcdcdc'), I('M-28 -12L-28.6 -15.8L-11.4 -28.4L.2 -39.2L12 -28.4L29.2 -15.8L28.6 -12', D, 3.1)] };
