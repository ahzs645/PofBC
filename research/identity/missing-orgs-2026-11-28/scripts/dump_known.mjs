// Run from the PofBC root: node <this> <out.json>. Read-only: imports the repo's modules and dumps every name it knows.
import fs from 'node:fs'
const root = process.cwd()
const imp = (p) => import(root + p)
const { IDENTITY_COVERAGE } = await imp('/src/gallery/identityCoverage.js')
const { GALLERY_COLLECTIONS } = await imp('/src/gallery/collections.js')
const { RELATED_BODIES } = await imp('/src/government/relatedBodies.js')
const H = await imp('/src/government/historyData.js')
const { CURRENT_BODIES } = await imp('/src/government/currentData.js')
const out = []
const add = (name, source, id, extra = {}) => { if (typeof name === 'string' && name.trim().length > 1) out.push({ name: name.trim(), source, id, ...extra }) }
const KEYS = ['name', 'shortName', 'label', 'fullName', 'officialName', 'formerName', 'legalName']
const LISTS = ['aliases', 'names', 'formerNames', 'otherNames']
const harvest = (rec, source, id, extra) => {
  for (const k of KEYS) add(rec[k], source, id, extra)
  for (const k of LISTS) for (const v of rec[k] ?? []) add(typeof v === 'string' ? v : v?.name, source, id, extra)
}
for (const s of IDENTITY_COVERAGE) harvest(s, 'gallery-subject', s.id, { hasArtwork: s.hasArtwork, current: s.current ?? null, from: s.from ?? null, kind: s.kind, graphNode: s.graphNode ?? null })
for (const c of GALLERY_COLLECTIONS) { const g = { hasArtwork: true, graphNodes: c.graphNodes ?? (c.graphNode ? [c.graphNode] : []) }; harvest(c, 'gallery-collection', c.id, g); add(c.body, 'gallery-collection-body', c.id, g); for (const m of String(c.body ?? '').matchAll(/formerly (?:the )?([^·,;]+?)(?:,? then |\s*·|,|;|$)/g)) add(m[1], 'gallery-collection-body', c.id, g) }
for (const b of RELATED_BODIES) harvest(b, 'related-body', b.id)
for (const key of ['HISTORICAL_BODIES', 'SUB_AGENCIES', 'LOCAL_BODIES']) for (const b of H[key] ?? []) harvest(b, 'graph:' + key, b.id)
for (const b of CURRENT_BODIES ?? []) harvest(b, 'graph:CURRENT_BODIES', b.id)
// Ministries: walk MINISTERS for ministry/portfolio names.
const walk = (v, depth = 0) => { if (depth > 6 || !v) return; if (Array.isArray(v)) v.forEach((x) => walk(x, depth + 1)); else if (typeof v === 'object') { for (const [k, x] of Object.entries(v)) { if (/^(ministry|portfolio|title|office|name)$/i.test(k) && typeof x === 'string' && /Ministry|Minister|Department|Office|Secretary/i.test(x)) add(x, 'graph:MINISTERS', null); else walk(x, depth + 1) } } }
walk(H.MINISTERS)
for (const id of Object.keys(H.MINISTERS)) add(id.replace(/-\d{4}$/, '').replace(/-/g, ' '), 'graph:MINISTRY', id)
const { MINISTRIES } = await imp('/src/ministries/ministries.js')
for (const m of MINISTRIES) add(typeof m === 'string' ? m : m.name ?? m.label, 'graph:MINISTRY', null)
fs.writeFileSync(process.argv[2], JSON.stringify(out))
const by = {}; for (const r of out) by[r.source] = (by[r.source] ?? 0) + 1
console.log(out.length, by)
