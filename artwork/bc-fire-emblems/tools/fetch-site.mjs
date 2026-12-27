// Downloads the published catalogue and artwork into site/ so the solver has something to compare against.
import fs from 'fs'; import path from 'path';
const base = 'https://projects.ahmadjalil.com/PofBC/fire-departments/'; fs.mkdirSync('site/art', { recursive: true });
const get = async u => { const r = await fetch(u); if (!r.ok) throw Error(r.status + ' ' + u); return Buffer.from(await r.arrayBuffer()) };
const raw = await get(base + 'catalogue.json'); fs.writeFileSync('site/cat.json', raw);
const files = JSON.parse(raw).departments.flatMap(d => d.logos.map(l => path.basename(l.file)));
for (let i = 0; i < files.length; i += 6) await Promise.all(files.slice(i, i + 6).map(async f => fs.writeFileSync('site/art/' + f, await get(base + 'logos/' + encodeURIComponent(f)))));
console.log(files.length + ' files');
