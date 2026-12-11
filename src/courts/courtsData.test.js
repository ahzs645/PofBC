import test from 'node:test'
import assert from 'node:assert/strict'
import { COURT_BODIES, COURT_ROUTES, COURT_SCENARIOS, REVIEWED_AT, SOURCES } from './courtsData.js'
import { CORE_SOURCES } from './courtCoreData.js'
import { TRIBUNAL_SOURCES } from './tribunalData.js'
import { getScenarioGraph } from './courtsModel.js'

const bodies = new Map(COURT_BODIES.map((body) => [body.id, body]))
const routes = new Map(COURT_ROUTES.map((route) => [route.id, route]))
const scenarios = new Map(COURT_SCENARIOS.map((scenario) => [scenario.id, scenario]))
const types = new Set(['appeal', 'statutory-appeal', 'judicial-review', 'internal-review', 'administrative-review', 'stated-case'])
const prose = (item) => [item.label, item.summary, ...(item.conditions ?? []), item.stopNote].filter(Boolean).join(' ')
const sorted = (values) => [...values].sort()
const nonempty = (value, message) => assert.ok(typeof value === 'string' && value.trim().length > 0, message)

const assertSources = (item) => {
  assert.ok(Array.isArray(item.sourceIds) && item.sourceIds.length > 0, `${item.id}: evidence is required`)
  assert.equal(new Set(item.sourceIds).size, item.sourceIds.length, `${item.id}: duplicate citations`)
  for (const sourceId of item.sourceIds) assert.ok(SOURCES[sourceId], `${item.id}: missing source ${sourceId}`)
}

test('court and tribunal modules cannot silently overwrite IDs or source records', () => {
  for (const [name, records] of [['bodies', COURT_BODIES], ['routes', COURT_ROUTES], ['scenarios', COURT_SCENARIOS]]) {
    assert.ok(records.length > 0, `${name}: catalogue must not be empty`)
    assert.equal(new Set(records.map((record) => record.id)).size, records.length, `${name}: duplicate IDs`)
    for (const record of records) assert.match(record.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${name}: stable URL-safe ID`)
  }
  for (const id of Object.keys(CORE_SOURCES)) assert.ok(!Object.hasOwn(TRIBUNAL_SOURCES, id), `source collision: ${id}`)
  assert.deepEqual(sorted(Object.keys(SOURCES)), sorted([...Object.keys(CORE_SOURCES), ...Object.keys(TRIBUNAL_SOURCES)]))
})

test('every source has identifiable provenance, a public HTTPS URL and a valid checked date', () => {
  assert.match(REVIEWED_AT, /^\d{4}-\d{2}-\d{2}$/)
  for (const [id, source] of Object.entries(SOURCES)) {
    assert.equal(source.id, id, `${id}: key and record ID disagree`)
    nonempty(source.title, `${id}: title`)
    nonempty(source.publisher, `${id}: publisher`)
    const url = new URL(source.url)
    assert.equal(url.protocol, 'https:', `${id}: source URL must use HTTPS`)
    assert.equal(url.username, '', `${id}: source URL must not contain credentials`)
    assert.equal(url.password, '', `${id}: source URL must not contain credentials`)
    assert.match(source.checkedAt, /^\d{4}-\d{2}-\d{2}$/, `${id}: checked date`)
    assert.equal(new Date(source.checkedAt).toISOString().slice(0, 10), source.checkedAt, `${id}: calendar date`)
    assert.ok(source.checkedAt <= REVIEWED_AT, `${id}: checked date is later than catalogue review date`)
  }
})

test('institutions retain labels, jurisdiction and evidence independently of their routes', () => {
  for (const body of COURT_BODIES) {
    nonempty(body.label, `${body.id}: label`)
    nonempty(body.shortLabel, `${body.id}: short label`)
    nonempty(body.summary, `${body.id}: summary`)
    assert.ok(['bc', 'federal', 'canada'].includes(body.jurisdiction), `${body.id}: jurisdiction`)
    assert.ok(Array.isArray(body.topics), `${body.id}: searchable topics`)
    assert.equal(new URL(body.website).protocol, 'https:', `${body.id}: institutional website`)
    assertSources(body)
  }
  for (const id of ['bc-provincial', 'bc-supreme', 'bc-appeal', 'supreme-canada']) {
    assert.equal(bodies.get(id)?.kind, 'court', `${id}: court must not become an administrative tribunal`)
  }
})

test('every route is typed, qualified, evidenced and attached to declared institutions', () => {
  for (const route of COURT_ROUTES) {
    assert.ok(bodies.has(route.from), `${route.id}: unknown origin ${route.from}`)
    assert.ok(bodies.has(route.to), `${route.id}: unknown destination ${route.to}`)
    assert.ok(types.has(route.type), `${route.id}: unrecognized relationship type ${route.type}`)
    if (route.from === route.to) assert.equal(route.type, 'internal-review', `${route.id}: only an internal review may loop on an institution`)
    nonempty(route.label, `${route.id}: label`)
    nonempty(route.summary, `${route.id}: explanation`)
    assert.ok(Array.isArray(route.conditions) && route.conditions.length > 0, `${route.id}: conditions must be visible`)
    for (const condition of route.conditions) nonempty(condition, `${route.id}: empty condition`)
    assertSources(route)
  }
})

test('case examples use explicit routes and cannot pick up other edges between the same institutions', () => {
  for (const scenario of COURT_SCENARIOS) {
    nonempty(scenario.label, `${scenario.id}: label`)
    nonempty(scenario.summary, `${scenario.id}: explanation`)
    assert.ok(Array.isArray(scenario.nodeIds) && scenario.nodeIds.length > 0, `${scenario.id}: explicit institutions`)
    assert.ok(Array.isArray(scenario.routeIds) && scenario.routeIds.length > 0, `${scenario.id}: explicit routes`)
    assert.equal(new Set(scenario.nodeIds).size, scenario.nodeIds.length, `${scenario.id}: duplicate institutions`)
    assert.equal(new Set(scenario.routeIds).size, scenario.routeIds.length, `${scenario.id}: duplicate routes`)
    for (const id of scenario.nodeIds) assert.ok(bodies.has(id), `${scenario.id}: missing institution ${id}`)
    for (const id of scenario.routeIds) {
      const route = routes.get(id)
      assert.ok(route, `${scenario.id}: missing route ${id}`)
      assert.ok(scenario.nodeIds.includes(route.from), `${scenario.id}: origin omitted for ${id}`)
      assert.ok(scenario.nodeIds.includes(route.to), `${scenario.id}: destination omitted for ${id}`)
    }
    const graph = getScenarioGraph(scenario.id)
    assert.deepEqual(sorted(graph.routes.map((route) => route.id)), sorted(scenario.routeIds), `${scenario.id}: inferred or dropped route`)
    assert.deepEqual(sorted(graph.nodes.map((body) => body.id)), sorted(scenario.nodeIds), `${scenario.id}: inferred or dropped institution`)
  }
})

test('small-claims statutory appeals stop at BCSC rather than joining the general BCCA edge', () => {
  const scenario = scenarios.get('small-claims')
  assert.deepEqual(sorted(scenario.nodeIds), sorted(['bc-provincial', 'bc-supreme']))
  assert.deepEqual(scenario.routeIds, ['pc-bcsc-small-claims'])
  const route = routes.get('pc-bcsc-small-claims')
  assert.equal(route.from, 'bc-provincial')
  assert.equal(route.to, 'bc-supreme')
  assert.match(prose(route), /after a trial/i)
  assert.match(prose(route), /section 13.*bars.*appeal/i)
  assert.match(scenario.stopNote, /bars.*BCCA/i)
  assert.ok(route.sourceIds.includes('core-small-claims-act'))
  assert.match(prose(routes.get('bcsc-bcca-civil')), /excludes.*small-claims/i)
})

test('the adult indictable example goes directly from Provincial Court to BCCA', () => {
  const scenario = scenarios.get('indictable-criminal')
  assert.ok(!scenario.nodeIds.includes('bc-supreme'))
  assert.deepEqual(scenario.routeIds, ['pc-bcca-indictable', 'bcca-scc'])
  const route = routes.get('pc-bcca-indictable')
  assert.equal(route.from, 'bc-provincial')
  assert.equal(route.to, 'bc-appeal')
  assert.match(prose(route), /leave/i)
  assert.ok(route.sourceIds.includes('core-criminal-indictable'))
})

test('summary-conviction second appeals preserve both leave and law-alone restrictions', () => {
  const scenario = scenarios.get('summary-criminal')
  assert.ok(scenario.routeIds.includes('bcsc-bcca-summary'))
  assert.ok(!scenario.routeIds.includes('bcsc-bcca-civil'))
  assert.ok(!scenario.routeIds.includes('bcsc-bcca-criminal'))
  const route = routes.get('bcsc-bcca-summary')
  assert.equal(route.from, 'bc-supreme')
  assert.equal(route.to, 'bc-appeal')
  assert.match(prose(route), /leave.*required/i)
  assert.match(prose(route), /question of law alone/i)
  assert.ok(route.sourceIds.includes('core-criminal-summary'))
})

test('youth finding-of-guilt examples retain a separate SCC permission requirement', () => {
  const route = routes.get('bcca-scc-youth')
  assert.equal(route.from, 'bc-appeal')
  assert.equal(route.to, 'supreme-canada')
  assert.match(prose(route), /leave.*required/i)
  assert.match(prose(route), /37\(10\)/)
  assert.ok(route.sourceIds.includes('core-youth-appeals'))
  for (const id of ['youth-indictable', 'youth-summary']) {
    assert.ok(scenarios.get(id).routeIds.includes(route.id), `${id}: youth SCC condition missing`)
    assert.ok(!scenarios.get(id).routeIds.includes('bcca-scc'), `${id}: adult exception must not replace youth route`)
  }
})

test('family interim exclusion and child-protection second appeals remain separate rules', () => {
  const family = routes.get('pc-bcsc-family')
  assert.match(prose(family), /section 233/i)
  assert.match(prose(family), /excludes interim/i)
  assert.ok(family.sourceIds.includes('core-family-law-act'))
  const child = routes.get('bcsc-bcca-child-protection')
  assert.match(prose(child), /section 82/i)
  assert.match(prose(child), /leave.*required/i)
  assert.match(prose(child), /question of law/i)
  assert.ok(child.sourceIds.includes('core-child-protection-act'))
  assert.ok(scenarios.get('child-protection').routeIds.includes(child.id))
  assert.ok(!scenarios.get('child-protection').routeIds.includes('bcsc-bcca-civil'))
  assert.ok(!scenarios.get('family').routeIds.includes(child.id))
})

test('current CRT challenges use BCSC judicial review without reviving the repealed Provincial Court route', () => {
  const route = routes.get('crt-bcsc-review')
  assert.equal(route.from, 'crt')
  assert.equal(route.to, 'bc-supreme')
  assert.equal(route.type, 'judicial-review')
  assert.match(prose(route), /July 1, 2022/)
  assert.ok(route.sourceIds.includes('trib-crt-change'))
  assert.ok(!COURT_ROUTES.some((candidate) => candidate.from === 'crt' && candidate.to === 'bc-provincial'))
  const scenario = scenarios.get('crt-decision')
  assert.deepEqual(scenario.routeIds, [route.id])
  assert.ok(!scenario.nodeIds.includes('bc-provincial'))
})

test('forestry, property assessment and farm-practices examples retain their own further-appeal leave gates', () => {
  for (const [scenarioId, routeId, sourceId] of [
    ['forestry-statutory-appeal', 'bcsc-bcca-fac', 'trib-frpa'],
    ['property-assessment', 'bcsc-bcca-paab', 'trib-assessment-act'],
    ['farm-practices', 'bcsc-bcca-firb', 'trib-farm-act'],
  ]) {
    const route = routes.get(routeId)
    assert.equal(route.from, 'bc-supreme')
    assert.equal(route.to, 'bc-appeal')
    assert.equal(route.type, 'statutory-appeal')
    assert.match(prose(route), /leave/i)
    assert.match(prose(route), /required|requires|must grant/i)
    assert.ok(route.sourceIds.includes(sourceId), `${routeId}: cite the special statute`)
    const scenario = scenarios.get(scenarioId)
    assert.ok(scenario.routeIds.includes(routeId), `${scenarioId}: special leave gate missing`)
    assert.ok(!scenario.routeIds.includes('bcsc-bcca-civil'), `${scenarioId}: general edge bypasses the special statute`)
  }
  assert.equal(routes.get('fac-bcsc-appeal').type, 'statutory-appeal')
  assert.equal(routes.get('fac-bcsc-review').type, 'judicial-review')
  assert.match(prose(routes.get('fac-bcsc-appeal')), /law or jurisdiction/i)
  assert.equal(routes.get('paab-bcsc-stated-case').type, 'stated-case')
  assert.equal(routes.get('paab-bcsc-review').type, 'judicial-review')
  assert.match(prose(routes.get('paab-bcsc-stated-case')), /question of law alone/i)
  assert.match(prose(routes.get('bcsc-bcca-paab')), /65\(9\)/)
  const panelReview = routes.get('assessment-panel-review')
  assert.equal(panelReview.type, 'administrative-review', 'An independent panel complaint is administrative review, distinct from an internal review or a statutory appeal')
  assert.match(prose(panelReview), /complaint/i)
  assert.match(prose(panelReview), /independent of BC Assessment/i)
})

test('criminal Review Board dispositions and civil mental-health detention reviews have different destinations', () => {
  const criminal = routes.get('bcrb-bcca-appeal')
  const detention = routes.get('mhrb-bcsc-review')
  assert.equal(criminal.from, 'bc-review-board')
  assert.equal(criminal.to, 'bc-appeal')
  assert.equal(criminal.type, 'statutory-appeal')
  assert.equal(detention.from, 'mental-health-review')
  assert.equal(detention.to, 'bc-supreme')
  assert.equal(detention.type, 'judicial-review')
  assert.ok(!scenarios.get('criminal-review-board').nodeIds.includes('bc-supreme'))
  assert.ok(!scenarios.get('mental-health-detention').nodeIds.includes('bc-review-board'))
})

test('section 28 federal labour review bypasses the Federal Court and remains judicial review', () => {
  const route = routes.get('cirb-federal-appeal-review')
  assert.equal(route.from, 'canada-industrial-relations')
  assert.equal(route.to, 'federal-appeal')
  assert.equal(route.type, 'judicial-review')
  assert.ok(route.sourceIds.includes('trib-federal-direct'))
  assert.ok(!scenarios.get('federal-labour-review').nodeIds.includes('federal-court'))
})

test('immigration review cannot use a generic Federal Court appeal to evade the certified-question restriction', () => {
  const scenario = scenarios.get('immigration-review')
  const review = routes.get('irb-federal-review')
  assert.equal(review.type, 'judicial-review')
  assert.match(prose(review), /leave/i)
  assert.ok(scenario.routeIds.includes('federal-immigration-appeal'))
  assert.ok(!scenario.routeIds.includes('federal-court-appeal'))
  const appeal = routes.get('federal-immigration-appeal')
  assert.match(prose(appeal), /certif/i)
  assert.match(prose(appeal), /serious question of general importance/i)
  assert.match(prose(appeal), /does not permit an appeal from refusal of leave/i)
  assert.ok(appeal.sourceIds.includes('trib-irpa'))
})
