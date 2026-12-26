// Index the collections from their own IDs. Do not bundle the court, ministry,
// government graph and First Nations databases into every visit to Laws.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { COURT_BODIES, COURT_ROUTES, SOURCES } from '../src/courts/courtsData.js'
import { NATIONS } from '../src/nations/nations.js'
import { INSTRUMENTS } from '../src/government/instruments.js'
import { governmentIn } from '../src/government/snapshot.js'
import { ministersOfAct, AMR_LISTINGS } from '../src/government/amr.js'
import { amrToLean, courtToLean, instrumentToLean, relatedPlaces, treatyActs } from '../src/laws/recordLinks.js'
import catalogue from '../src/laws/catalogue.generated.json' with { type: 'json' }

const records = {}
const titles = new Map(catalogue.laws)
function connect(key, label, to, type, sites = []) {
  assert(titles.has(key) && label, key)
  const list = (records[key] ??= { links: [] }).links
  list.push({ label, to, type, sites })
}

for (const [instrument, key] of Object.entries(instrumentToLean)) {
  const row = INSTRUMENTS.find(i => i.id === instrument)
  connect(key, row.title, { view: 'government', instrument }, 'Government records')
}
for (const [id, { key, sections, bodies, routes }] of Object.entries(courtToLean)) {
  assert.equal(SOURCES[id].id, id)
  for (const [items, field, ids] of [[COURT_BODIES, 'court', bodies], [COURT_ROUTES, 'courtRoute', routes]]) {
    const targets = items.filter(row => row.sourceIds?.includes(id))
    assert.deepEqual(new Set(targets.map(t => t.id)), new Set(ids))
    for (const row of targets) connect(key, row.label, { view: 'courts', [field]: row.id }, 'Courts and tribunals', sections)
  }
}
for (const [key, nations] of Object.entries(treatyActs)) {
  for (const nation of nations) {
    const row = NATIONS.find(n => n.id === nation)
    assert(row?.treaty)
    connect(key, row.name, { view: 'first-nations', nation }, 'First Nations', ['body:3'])
  }
}
for (const [key, section, label, to] of relatedPlaces)
  connect(key, label, to, 'In the collections', ['body:' + section])

// Only offer an episode if the ministry can actually be selected in a
// diagram from a year in which this assignment was listed.
const names = new Map()
for (let year = 2015; year <= 2026; year++) {
  names.set(year, new Set(governmentIn(year).nodes.map(n => n.id)))
}
function reachable(run) {
  const { first, last } = run.seenIn
  const parts = run.episodes?.length ? run.episodes : [{ episodeId: run.episodeId, firstListing: first, lastListing: last }]
  const links = []
  for (const { episodeId, firstListing, lastListing } of parts) {
    const start = Number(firstListing.slice(0, 4))
    const end = lastListing === 'current' ? 2026 : Number(lastListing.slice(0, 4))
    for (let year = end; year >= start; year--) {
      if (names.get(year)?.has(episodeId)) {
        links.push([episodeId, year])
        break
      }
    }
  }
  return links
}
assert.equal(AMR_LISTINGS.length, 48)
for (const [statregId, key] of Object.entries(amrToLean)) {
  const listed = ministersOfAct(statregId)
  assert(titles.has(key) && listed.length && !records[key]?.archive, key)
  const r = records[key] ??= { links: [] }
  r.archive = { statregId, episodes: listed.map(reachable) }
}
const out = new URL('../src/laws/records.generated.json', import.meta.url)
const result = JSON.stringify(records) + '\n'
if (process.argv.includes('--check')) assert.ok(readFileSync(out, 'utf8') === result, 'Rebuild the Laws record links.')
else writeFileSync(out, result)
console.log(Object.keys(records).length, 'linked laws,', Object.values(records).flatMap(r => r.links).length, 'direct records,', Object.values(records).flatMap(r => r.archive?.episodes ?? []).length, 'archived listings')
