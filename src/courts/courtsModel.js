import { COURT_BODIES, COURT_ROUTES, COURT_SCENARIOS, REVIEWED_AT, SOURCES } from './courtsData.js'
import { COURTS_PLACE_KEYS } from './courtsPlaceKeys.js'

export { COURTS_PLACE_KEYS } from './courtsPlaceKeys.js'

export const ROUTE_TYPE_LABELS = {
  appeal: 'Appeal',
  'statutory-appeal': 'Statutory appeal',
  'judicial-review': 'Judicial review',
  'internal-review': 'Internal review / reconsideration',
  'administrative-review': 'Independent administrative review',
  'stated-case': 'Stated case on a question of law'
}

const bodies = new Map(COURT_BODIES.map((body) => [body.id, body]))
const routes = new Map(COURT_ROUTES.map((route) => [route.id, route]))
const scenarios = new Map(COURT_SCENARIOS.map((scenario) => [scenario.id, scenario]))
const scopes = new Set(['bc', 'federal', 'all'])
const text = (value) => String(value ?? '').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
const inScope = (body, scope) => scope === 'all' || body.jurisdiction === 'canada' || body.jurisdiction === scope

/** Search the directory without manufacturing a route between its matching bodies. */
export const getFilteredBodies = ({ scope = 'bc', query = '' } = {}) => {
  const selectedScope = scopes.has(scope) ? scope : 'bc'
  const terms = text(query).trim().split(/\s+/).filter(Boolean)
  return COURT_BODIES.filter((body) => {
    if (!inScope(body, selectedScope)) return false
    const haystack = text([body.label, body.shortLabel, body.kind, body.summary, ...(body.topics ?? []), ...(body.aliases ?? [])].join(' '))
    return terms.every((term) => haystack.includes(term))
  })
}

const graphFromRoutes = (selectedRoutes, nodeIds = []) => {
  const ids = new Set(nodeIds)
  for (const route of selectedRoutes) { ids.add(route.from); ids.add(route.to) }
  return { nodes: COURT_BODIES.filter((body) => ids.has(body.id)), routes: selectedRoutes }
}

/**
 * Case examples are authored edge lists. Never use reachability or a shortest-path
 * algorithm here: a BCSC small-claims appeal cannot continue along the general
 * civil BCSC → BCCA edge, although both institutions have other appeal routes.
 */
export const getScenarioGraph = (id = 'overview', { scope = 'all' } = {}) => {
  if (id === 'all') {
    const nodes = getFilteredBodies({ scope })
    const ids = new Set(nodes.map((node) => node.id))
    return {
      nodes,
      routes: COURT_ROUTES.filter((route) => ids.has(route.from) && ids.has(route.to)),
      scenario: {
        id: 'all', label: 'All documented routes',
        summary: 'Institutional connections with different conditions. Connected arrows are not necessarily a valid route for the same case.'
      }
    }
  }
  const scenario = scenarios.get(id) ?? scenarios.get('overview')
  if (!scenario) return { nodes: [], routes: [], scenario: null }
  return {
    ...graphFromRoutes(scenario.routeIds.map((routeId) => routes.get(routeId)).filter(Boolean), scenario.nodeIds),
    scenario
  }
}

/** One-hop institutional context, never an inferred end-to-end case route. */
export const getBodyGraph = (bodyId) => {
  if (!bodies.has(bodyId)) return { nodes: [], routes: [] }
  return graphFromRoutes(COURT_ROUTES.filter((route) => route.from === bodyId || route.to === bodyId), [bodyId])
}

export const readCourtsPlace = (search = globalThis.location?.search ?? '') => {
  const params = new URLSearchParams(search)
  const requestedScenario = params.get('courtScenario')
  const scenario = requestedScenario === 'all' || scenarios.has(requestedScenario) ? requestedScenario : 'overview'
  let bodyId = (params.get('court') ?? '').slice(0, 160)
  let routeId = (params.get('courtRoute') ?? '').slice(0, 160)

  // A copied URL must not bypass the same case filter used by graph clicks.
  // Keep unknown IDs for an honest not-found state, but clear known unrelated IDs.
  if (!['overview', 'all'].includes(scenario)) {
    const graph = getScenarioGraph(scenario)
    if (bodies.has(bodyId) && !graph.nodes.some((body) => body.id === bodyId)) bodyId = ''
    if (routes.has(routeId) && !graph.routes.some((route) => route.id === routeId)) routeId = ''
  }
  const explicitScope = params.get('courtScope')
  let scope = scopes.has(explicitScope) ? explicitScope : 'bc'
  if (!scopes.has(explicitScope)) {
    const selection = bodies.get(bodyId) ?? bodies.get(routes.get(routeId)?.from)
    const scenarioBodies = scenarios.get(scenario)?.nodeIds?.map((id) => bodies.get(id)).filter(Boolean) ?? []
    if (selection?.jurisdiction === 'federal' || scenarioBodies.some((body) => body.jurisdiction === 'federal')) scope = 'federal'
  }
  return {
    scope, scenario, query: (params.get('courtQ') ?? '').slice(0, 300), bodyId, routeId,
    mode: params.get('courtMode') === 'list' ? 'list' : 'graph'
  }
}

/** Preserve the deployment subpath and unrelated URL state; omit default court values. */
export const courtsPlaceUrl = (place = {}, baseHref = globalThis.location?.href ?? 'https://example.invalid/PofBC/') => {
  const url = new URL(baseHref, 'https://example.invalid/')
  for (const key of COURTS_PLACE_KEYS) url.searchParams.delete(key)
  url.searchParams.set('view', 'courts')
  if (place.bodyId) url.searchParams.set('court', place.bodyId)
  if (place.routeId) url.searchParams.set('courtRoute', place.routeId)
  if (place.scenario && place.scenario !== 'overview') url.searchParams.set('courtScenario', place.scenario)
  if (place.scope && place.scope !== 'bc') url.searchParams.set('courtScope', place.scope)
  if (place.query) url.searchParams.set('courtQ', place.query)
  if (place.mode === 'list') url.searchParams.set('courtMode', 'list')
  return url.href
}

/** Export the displayed graph with its evidence and the same legal qualifications. */
export const makeCourtsExport = ({ nodes = [], routes: visibleRoutes = [] } = {}) => {
  const ids = new Set(nodes.map((node) => node.id))
  const includedRoutes = visibleRoutes.filter((route) => ids.has(route.from) && ids.has(route.to))
  const sourceIds = new Set([...nodes, ...includedRoutes].flatMap((item) => item.sourceIds ?? []))
  return {
    title: 'PofBC — Courts and tribunals', schemaVersion: 1, reviewedAt: REVIEWED_AT,
    scope: 'Selected documented routes; not a complete inventory of every jurisdiction or remedy.',
    routeSemantics: 'Arrows describe separate conditional routes. Connected arrows must not be treated as an automatic sequence for the same case.',
    notice: 'Educational information. The decision type, governing law and current court or tribunal rules determine available steps.',
    nodes, routes: includedRoutes,
    sources: [...sourceIds].map((id) => SOURCES[id]).filter(Boolean)
  }
}
