// Run  node tools/overlap.mjs <ids|all> --json work/overlap.json  first, so the scores are current.
// --unpack does the reverse: fills work/ from src/fitted.json.
// Put the corrected emblems (work/<id>.json) into src/fitted.json, and keep only the typefaces that are used.   node tools/merge.mjs
import fs from 'fs'; import { ITEMS } from './lib.mjs';
const at = p => new URL('../' + p, import.meta.url), F = JSON.parse(fs.readFileSync(at('src/fitted.json'))), T = JSON.parse(fs.readFileSync(at('src/fonts.json'))), used = new Set(['ar', 'ar4']), lost = [];
if (process.argv.includes('--unpack')) { fs.mkdirSync(at('work/'), { recursive: true }); ITEMS.forEach((it, i) => fs.writeFileSync(at(`work/${i}.json`), JSON.stringify(F[it.key]))); console.log('work/ filled from src/fitted.json'); process.exit() }
ITEMS.forEach((it, i) => { const f = at(`work/${i}.json`); if (fs.existsSync(f)) F[it.key] = JSON.parse(fs.readFileSync(f)); JSON.stringify(F[it.key].spec, (k, v) => { if (k === 'f' && typeof v === 'string') { T[v] ? used.add(v) : lost.push(`${i}: ${v}`) } return v }) });
JSON.stringify(JSON.parse(fs.readFileSync(at('src/pass3.json'))), (k, v) => { if (k === 'f' && typeof v === 'string' && T[v]) used.add(v); return v }); // the shared-arm versions keep their faces too
const o = at('work/overlap.json'); if (fs.existsSync(o)) { const R = JSON.parse(fs.readFileSync(o)); ITEMS.forEach((it, i) => { if (R[i]) F[it.key].score = R[i].miss }) } // share of the picture that clearly differs
fs.writeFileSync(at('src/fitted.json'), JSON.stringify(F)); console.log(ITEMS.length, 'emblems merged,', used.size, 'of', Object.keys(T).length, 'faces used', lost.length ? 'MISSING ' + lost.join(', ') : ''); if (lost.length) process.exitCode = 1;
if (process.argv.includes('--prune')) { fs.writeFileSync(at('src/fonts.json'), JSON.stringify(Object.fromEntries(Object.entries(T).filter(([k]) => used.has(k))))); console.log((fs.statSync(at('src/fonts.json')).size / 1e6).toFixed(1), 'MB of faces') }
