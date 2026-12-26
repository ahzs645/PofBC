// Keep the law view independent of the large government and historical map bundles.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { HISTORICAL_BODIES } from '../src/government/historyData.js'
import { EVENTS } from '../src/government/events.js'
import { governmentIn } from '../src/government/snapshot.js'
import { AREAS, governmentHealthId } from '../src/health/healthStoryData.js'
import { CABINET } from '../src/government/cabinet2026.js'

const areas = new Map(AREAS.filter(a => a.organization?.bodyId).map(a => [governmentHealthId(a.organization.bodyId), a]))
const day = '2001-12-12'
const governments = new Map([1997, 2000, 2001, 2026].map(year =>
  [year, new Map(governmentIn(year).nodes.map(node => [node.id, node.name]))]))
const regions = [
  ['interior-health', 'Interior'], ['fraser-health', 'Fraser'], ['vancouver-coastal-health', 'Vancouver Coastal'],
  ['island-health', 'Vancouver Island'], ['northern-health', 'Northern']
].map(([id, name]) => {
  const event = EVENTS.find(e => e.subject === id && e.type === 'amalgamation' && e.date.start === day)
  const former = HISTORICAL_BODIES.filter(b => b.became === id && b.ended === day)
  assert.deepEqual(new Set(former.map(b => b.id)), new Set(event.related))
  assert.ok(governments.get(2001).has(id))
  const members = former.map(body => {
    const area = areas.get(body.id)
    assert.ok(area?.organization?.bodyId === body.id && governments.get(1997).has(body.id) && governments.get(2000).has(body.id))
    return { id: body.id, name: body.name, area: area.id, layer: area.framework }
  })
  const code = areas.get(id).id
  assert.equal(areas.get(id).framework, 'authorities-2001')
  return { id, name, code, members }
})
assert.equal(regions.flatMap(r => r.members).length, 44)

// Short codes are stable links. Portfolio names follow Appendix A of
// OIC 421/2026. The deputy premier holds Social Development.
const continuations = [
  ['PREM', 1, 'Premier'], ['AF', 3, 'Agriculture'], ['AG', 4, 'Attorney General'],
  ['CFD', 6, 'Children and Family Development'], ['CITZ', 7, 'Citizens’ Services and Technology'],
  ['JEG', 9, 'Economic Development and Tourism'], ['ECC', 15, 'Education and Child Care'],
  ['ECS', 16, 'Energy, Mines and Petroleum Resources'], ['ENV', 18, 'Environment'],
  ['FIN', 21, 'Finance'], ['FOR', 23, 'Forests'], ['HLTH', 26, 'Health'],
  ['IRR', 27, 'Indigenous Relations and Reconciliation'], ['HMA', 28, 'Local Government, Housing, Sport and Culture'],
  ['PSFS', 33, 'Post-Secondary Education and Labour'], ['PSSG', 35, 'Public Safety and Solicitor General'],
  ['SDPR', 39, 'Social Development and Deputy Premier'], ['TT', 40, 'Transportation and Infrastructure'],
  ['WLRS', 42, 'Water, Land and Natural Resource Operations']
]
const portfolios = continuations.map(([code, clause, title]) => {
  const ministry = code === 'PREM' ? 'Premier' : 'Ministry of ' + (code === 'SDPR' ? 'Social Development' : title)
  if (code !== 'PREM') assert.ok(CABINET[ministry], ministry)
  const node = code === 'PREM' ? 'premier' : [...governments.get(2026)].find(([, name]) => name === ministry)?.[0]
  assert.ok(node, ministry)
  return { title, code, clause, ministry, node }
})
const out = new URL('../src/laws/connections.generated.json', import.meta.url)
const content = JSON.stringify({ regions, portfolios }, null, 2) + '\n'
if (process.argv.includes('--check')) assert.equal(readFileSync(out, 'utf8'), content)
else writeFileSync(out, content)
