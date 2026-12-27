import { PATH } from '../edits/_kit.js';
import { coldstream } from './30.js';

/* 31 Lavington hall: the Coldstream badge */
export default coldstream((K, G, P) => { const t = P.find(e => e.s === 'LAVINGTON' && e.fill === G); Object.assign(t, { h: 7.9, lines: [[K, 1]], lock: [] }); return [PATH('M-42 -70C-28 -79 -14 -82 0 -82S28 -79 41 -70L40 -64L28 -65.8L20 -68L13 -71.4L8 -73.6H-9L-18 -70L-26 -66.6L-41 -64.4Z', K), t] }, 0, 0);
