import { SPECS, ITEMS, E } from './lib.mjs'; let bad = 0; const miss = [];
ITEMS.forEach((it, i) => { const s = SPECS[i]; if (!s) return miss.push(i); try { const v = E.render({ ...s, W: it.W, H: it.H }, { bg: 1 }); if (/NaN|undefined/.test(v)) console.log(i, it.key, 'NaN', v.match(/.{60}(NaN|undefined).{20}/)?.[0]) } catch (e) { bad++; console.log(i, it.key, e.message) } });
console.log(ITEMS.length, 'items; missing', miss.join(), 'bad', bad);
