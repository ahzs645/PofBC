import { all, H, I, PATH, T } from './_kit.js';
import { arms, ARM, light } from './185.js';

/* 186 Ucluelet Volunteer Fire Brigade: same frame and lighthouse as 185, stronger colours, one black outline */
const S = 'piazzolla-900', w = '#ffffff';
export default sp => all(sp, [.503, .506, 245.72], [
  PATH(arms(ARM), '#ee0705', { lines: [['#fbe07c', 3.4], ['#080808', 8]] }), H(57.6, '#0533a0', [['#fad97c', 4.2]]), ...light({ b: '#e4ea1e', b2: '#66640c', r: ['#5e1a1e', '#d8402c'], w: '#8c9dbb' }), H(57.8, null, null, { nohub: 1, ink: ['#40380c', 1.2] }),
  T('UCLUELET', 83.4, 0, 12.6, S, w, { k: .95, sp: .01, sh: ['#a01008', .8, .8] }), T('VOLUNTEER', 69.6, -.6, 10.6, S, w, { k: .8, sp: .05, sh: ['#a01008', .7, .7] }), T('FIRE', 71, 180, 9.6, S, w, { k: .95, sp: .08, sh: ['#a01008', .6, .6] }), T('BRIGADE', 82.6, 180, 10.2, S, w, { k: .86, sp: .08, sh: ['#a01008', .6, .6] }),
  I('M-79.6 -21L-75.4 17M-70.4 -22L-67 14', '#8f0a08', 2.4), I('M-79 -17L-69 -18M-78 -10L-69 -11M-77.4 -3L-68.4 -4M-76.6 4L-67.6 3M-75.8 11L-67 10', '#8f0a08', 2), PATH('M-71 -24L-66.4 -22L-66 -15L-69 -14Z', '#7a0c0a'),
  PATH('M76 -16C78 -17.6 81 -17.6 83 -16C85.4 -13 86 -10 86 -7L87.6 -3L86 1V13L87 16H71V13L72.4 9V1L70.6 -3L72.6 -7C72.6 -11 74 -14 76 -16Z', '#b50907'), I('M72 -7H86.4M74 -12C76 -17 83 -17 85 -12M72 14.6H87M73 1.6V13M85.6 1.6V13', '#6e0a0a', 1.8), H(3.6, null, null, { x: 79.4, y: -2, nohub: 1, ink: ['#6e0a0a', 1.4] })]);
