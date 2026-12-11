import { test } from 'node:test'
import assert from 'node:assert/strict'
import { COURT_BODIES, COURT_ROUTES, COURT_SCENARIOS, SOURCES } from './courtsData.js'
import {
  getFilteredBodies, getScenarioGraph, getBodyGraph, readCourtsPlace,
  courtsPlaceUrl, makeCourtsExport, COURTS_PLACE_KEYS
} from './courtsModel.js'

test('directory scope separates BC and federal institutions while retaining the national court', () => {
  const bc = getFilteredBodies()
  const federal = getFilteredBodies({ scope: 'federal' })
  assert.ok(bc.some((body) => body.id === 'bc-provincial'))
  assert.ok(!bc.some((body) => body.id === 'federal-court'))
  assert.ok(federal.some((body) => body.id === 'federal-court'))
  assert.ok(!federal.some((body) => body.id === 'bc-provincial'))
  for (const list of [bc, federal]) assert.ok(list.some((body) => body.id === 'supreme-canada'))
  assert.equal(getFilteredBodies({ scope: 'all' }).length, COURT_BODIES.length)
  assert.deepEqual(getFilteredBodies({ scope: 'invalid' }), bc)
})

test('search matches all query terms case-insensitively and does not change scope', () => {
  assert.ok(getFilteredBodies({ query: 'PROVINCIAL criminal' }).some((body) => body.id === 'bc-provincial'))
  assert.deepEqual(getFilteredBodies({ query: 'unfindable-zzzzzz' }), [])
  assert.deepEqual(getFilteredBodies({ query: 'Federal Court', scope: 'bc' }), [])
  assert.ok(getFilteredBodies({ query: 'Federal Court', scope: 'federal' }).some((body) => body.id === 'federal-court'))
  assert.deepEqual(getFilteredBodies({ query: 'BCFIRB' }).map((body) => body.id), ['farm-industry'])
  assert.deepEqual(getFilteredBodies({ query: 'BCHRT' }).map((body) => body.id), ['bc-human-rights'])
  assert.deepEqual(new Set(getFilteredBodies({ query: 'BCSC' }).map((body) => body.id)), new Set(['bc-supreme', 'bc-securities']), 'the ambiguous abbreviation retains both institutions')
})

test('institution focus shows only directly connected routes, without an inferred onward journey', () => {
  const graph = getBodyGraph('bc-provincial')
  assert.ok(graph.nodes.some((node) => node.id === 'bc-appeal'))
  assert.ok(!graph.nodes.some((node) => node.id === 'supreme-canada'))
  assert.ok(graph.routes.every((route) => route.from === 'bc-provincial' || route.to === 'bc-provincial'))
  assert.deepEqual(getBodyGraph('missing-body'), { nodes: [], routes: [] })
})

test('all-routes scope never leaves dangling federal edges in a BC-only graph', () => {
  for (const scope of ['bc', 'federal', 'all']) {
    const graph = getScenarioGraph('all', { scope })
    const ids = new Set(graph.nodes.map((node) => node.id))
    assert.ok(graph.routes.every((route) => ids.has(route.from) && ids.has(route.to)))
    if (scope !== 'all') assert.ok(graph.nodes.every((node) => node.jurisdiction === scope || node.jurisdiction === 'canada'))
  }
})

test('a case scenario contains exactly its authored routes rather than the induced institutional graph', () => {
  for (const scenario of COURT_SCENARIOS) {
    const graph = getScenarioGraph(scenario.id)
    assert.deepEqual(graph.routes.map((route) => route.id), scenario.routeIds)
    const ids = new Set(graph.nodes.map((node) => node.id))
    assert.ok(graph.routes.every((route) => ids.has(route.from) && ids.has(route.to)), scenario.id)
  }
  assert.equal(getScenarioGraph('missing-scenario').scenario.id, 'overview')
})

test('URL defaults and malformed filter values remain usable; missing records remain identifiable', () => {
  assert.deepEqual(readCourtsPlace(''), { scope: 'bc', scenario: 'overview', query: '', bodyId: '', routeId: '', mode: 'graph' })
  const state = readCourtsPlace('?courtScope=invalid&courtScenario=invalid&courtMode=invalid&court=missing&courtRoute=missing')
  assert.equal(state.scope, 'bc')
  assert.equal(state.scenario, 'overview')
  assert.equal(state.mode, 'graph')
  assert.equal(state.bodyId, 'missing')
  assert.equal(state.routeId, 'missing')
})

test('a shared small-claims URL cannot introduce an unrelated onward Court of Appeal edge', () => {
  const state = readCourtsPlace('?courtScenario=small-claims&court=bc-supreme&courtRoute=bcsc-bcca-civil')
  assert.equal(state.bodyId, 'bc-supreme', 'inspection of the destination court stays available')
  assert.equal(state.routeId, '', 'the unrelated onward route cannot bypass the case filter')
  assert.equal(state.scenario, 'small-claims')
  assert.equal(readCourtsPlace('?courtScenario=small-claims&court=bc-appeal').bodyId, '')
  assert.equal(readCourtsPlace('?courtScenario=small-claims&courtRoute=pc-bcsc-small-claims').routeId, 'pc-bcsc-small-claims')
})

test('state serialization preserves deployment paths, copied search text and independent URL values', () => {
  const state = { scope: 'all', scenario: 'small-claims', bodyId: 'bc-supreme', routeId: 'pc-bcsc-small-claims', mode: 'list', query: 'claim & review / BC' }
  const url = new URL(courtsPlaceUrl(state, 'https://example.org/PofBC/?view=courts&court=old&courtRoute=old&theme=dark#source'))
  assert.equal(url.pathname, '/PofBC/')
  assert.equal(url.searchParams.get('view'), 'courts')
  assert.equal(url.searchParams.get('theme'), 'dark')
  assert.equal(url.hash, '#source')
  assert.deepEqual(readCourtsPlace(url.search), state)
  const reset = new URL(courtsPlaceUrl(readCourtsPlace(''), url.href))
  assert.ok(COURTS_PLACE_KEYS.every((key) => !reset.searchParams.has(key)))
  assert.equal(reset.searchParams.get('theme'), 'dark')
})

test('federal deep links open with a matching directory scope without requiring extra URL parameters', () => {
  assert.equal(readCourtsPlace('?court=federal-court').scope, 'federal')
  const scenario = COURT_SCENARIOS.find((entry) => entry.nodeIds.includes('federal-court') && !entry.nodeIds.includes('bc-provincial'))
  assert.ok(scenario, 'federal court context has an explicit example')
  assert.equal(readCourtsPlace(`?courtScenario=${scenario.id}`).scope, 'federal')
})

test('exports retain visible route qualifications and only their referenced evidence', () => {
  const graph = getScenarioGraph('small-claims')
  const payload = makeCourtsExport({ ...graph, routes: [...graph.routes, COURT_ROUTES.find((route) => route.id === 'bcca-scc')] })
  assert.deepEqual(payload.routes.map((route) => route.id), ['pc-bcsc-small-claims'])
  assert.deepEqual(payload.routes[0].conditions, graph.routes[0].conditions)
  const ids = new Set([...payload.nodes, ...payload.routes].flatMap((record) => record.sourceIds))
  assert.deepEqual(new Set(payload.sources.map((source) => source.id)), ids)
  assert.ok(payload.sources.every((source) => source.url === SOURCES[source.id].url))
  assert.match(payload.routeSemantics, /not.*automatic sequence/)
  assert.match(payload.notice, /Educational/)
})
