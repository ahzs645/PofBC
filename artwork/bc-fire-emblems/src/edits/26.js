import { sym, I, PATH, box } from './_kit.js';

/* 26 Chilliwack: flat banner with separate swallow-tailed ends, and blue wedges between the arms */
export default sp => { const p = sp.parts, B = '#062a69', R = '#97021c'; sp.lockV = 0;
  sp.parts = [p[0], p[1], PATH('M35 -45L52.6 -51L45 -34.6L41 -39.6ZM35 47L52.6 53L45 36.6L41 41.6Z', B, { mir: 2 }),
    PATH(box(-124, -21, 122.6, 29.4), R), PATH(box(-121.4, -16.6, 120.6, 24.4), B),
    PATH('M-152.6 -26.8H-121.6L-124 -20.4V18.6H-152.6L-144 -4ZM121.6 -26.4H153L144.6 -4L153 19.6H124V-18Z', B), ...p.slice(3)] };
