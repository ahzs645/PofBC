// Run from the PofBC root: node <this> <out.json>. Read-only. One row per gallery subject with artwork:
// whether it is active, when it began (subject, then graph), and the earliest year any held entry shows.
import fs from 'node:fs'
const imp = (p) => import(process.cwd() + p)
const { IDENTITY_COVERAGE } = await imp('/src/gallery/identityCoverage.js')
const { RELATED_BODIES } = await imp('/src/government/relatedBodies.js')
const H = await imp('/src/government/historyData.js')
const { CURRENT_BODIES } = await imp('/src/government/currentData.js')
const graph = new Map()
for (const b of [...(H.HISTORICAL_BODIES ?? []), ...(H.SUB_AGENCIES ?? []), ...(H.LOCAL_BODIES ?? []), ...(CURRENT_BODIES ?? []), ...RELATED_BODIES]) {
  const prev = graph.get(b.id) ?? {}
  graph.set(b.id, { established: prev.established ?? b.established ?? b.firstSeen ?? b.from ?? null, ended: prev.ended ?? b.ended ?? b.to ?? null, current: CURRENT_BODIES.some((c) => c.id === b.id) || prev.current })
}
const yearsIn = (v) => (JSON.stringify(v ?? null).match(/\b(1[89]\d\d|20[0-2]\d)\b/g) ?? []).map(Number)
const rows = []
for (const s of IDENTITY_COVERAGE) {
  if (!s.hasArtwork) continue
  const g = graph.get(s.graphNode ?? s.id) ?? graph.get(s.id) ?? {}
  const dated = s.entries.flatMap((e) => [e.years, e.asset?.sourceDate, e.asset?.specimenDate, e.asset?.adoption?.date, e.asset?.alsoSeen?.map((a) => a.date),
    (e.versions ?? []).map((v) => [v.sourceDate, v.specimenDate, v.alsoSeen?.map((a) => a.date), v.asset?.sourceDate])])
  const ys = yearsIn(dated.map((d) => typeof d === 'string' ? d.replace(/observed \d{4}-\d\d-\d\d|Undated web asset.*$/g, '') : d))
  const presentText = s.entries.some((e) => /present/.test(e.years ?? ''))
  const ended = s.to ?? g.ended ?? null
  const active = s.current === true || (s.current !== false && !ended && (presentText || g.current || s.current === undefined))
  rows.push({ id: s.id, label: s.label, name: s.name, kind: s.kind, family: s.family, active, ended, from: s.from ?? null,
    established: g.established ?? null, earliestHeld: ys.length ? Math.min(...ys) : null, entries: s.entries.length,
    collections: s.collections.map((c) => c.id), aliases: s.aliases ?? [] })
}
fs.writeFileSync(process.argv[2], JSON.stringify(rows))
console.log(rows.length, 'with artwork;', rows.filter((r) => r.active).length, 'active;', rows.filter((r) => r.earliestHeld == null).length, 'undated')
