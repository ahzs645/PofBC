// Render the real lazy view with Vite's JSX/CSS handling. The whole publication
// build also needs macOS Helvetica and unrelated submodules; this focused check
// exercises the new view, all its evidence links and case-filtered inspections.
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { COURT_BODIES, COURT_ROUTES, COURT_SCENARIOS, SOURCES } from '../src/courts/courtsData.js'

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' }[char]))
const hasLink = (html, href) => html.includes(`href="${escapeHtml(href)}"`)
const server = await createServer({
  configFile: false, plugins: [react()],
  server: { middlewareMode: true, watch: null, ws: false }, appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] }
})
const previousLocation = Object.getOwnPropertyDescriptor(globalThis, 'location')
try {
  const { VIEW_LOADERS } = await server.ssrLoadModule('/src/site/viewLoaders.js')
  const { CourtsView } = await VIEW_LOADERS.courts()
  const render = (query = '') => {
    const url = new URL(`https://example.invalid/PofBC/?view=courts&${query}`)
    Object.defineProperty(globalThis, 'location', { configurable: true, value: { href: url.href, search: url.search } })
    return renderToStaticMarkup(createElement(CourtsView))
  }
  for (const body of COURT_BODIES) {
    const html = render(`court=${body.id}`)
    assert.ok(html.includes('id="court-detail-title"'), `${body.id}: missing body detail`)
    assert.ok(html.includes(escapeHtml(body.label)), `${body.id}: missing body label`)
    assert.ok(!html.includes('Court or route not found'), body.id)
    for (const sourceId of body.sourceIds) assert.ok(hasLink(html, SOURCES[sourceId].url), `${body.id}: missing source ${sourceId}`)
    if (body.relatedBodyId) {
      assert.ok(hasLink(html, `?view=government&node=${body.relatedBodyId}`), `${body.id}: government link`)
      assert.ok(!html.includes(`mode=related&amp;node=${body.relatedBodyId}`), `${body.id}: must let government routing choose graph vs related catalogue`)
    }
  }
  for (const route of COURT_ROUTES) {
    const html = render(`courtRoute=${route.id}`)
    assert.ok(html.includes('id="court-detail-title"'), route.id)
    assert.ok(html.includes(escapeHtml(route.label)), route.id)
    for (const condition of route.conditions) assert.ok(html.includes(escapeHtml(condition)), `${route.id}: lost condition`)
    for (const sourceId of route.sourceIds) assert.ok(hasLink(html, SOURCES[sourceId].url), `${route.id}: missing source ${sourceId}`)
  }
  for (const scenario of COURT_SCENARIOS) {
    const html = render(`courtScenario=${scenario.id}&courtMode=list`)
    assert.ok(html.includes(escapeHtml(scenario.summary)), `${scenario.id}: missing summary`)
    if (scenario.stopNote) assert.ok(html.includes(escapeHtml(scenario.stopNote)), `${scenario.id}: missing endpoint qualification`)
    for (const id of scenario.routeIds) {
      const route = COURT_ROUTES.find((entry) => entry.id === id)
      assert.ok(html.includes(escapeHtml(route.label)), `${scenario.id}: missing route ${id}`)
    }
  }
  const small = render('courtScenario=small-claims&court=bc-supreme&courtMode=list')
  assert.ok(small.includes('No onward route is included'), 'inspecting BCSC preserves the small-claims endpoint')
  assert.ok(!small.includes('Eligible civil / family appeal'), 'body inspection must not add an unrelated civil appeal')
  assert.ok(!small.includes('Usually requires leave'), 'a small-claims scenario does not infer an SCC path')
  const smallRoute = render('courtScenario=small-claims&courtRoute=pc-bcsc-small-claims')
  assert.ok(!smallRoute.includes('Other routes between these bodies'), 'same-endpoint sibling links respect the selected case')
  assert.ok(render('court=missing-body').includes('Court or route not found'))
  assert.ok(render('courtRoute=missing-route').includes('Court or route not found'))
  assert.ok(render('courtQ=unfindable-zzzzzz').includes('No bodies match'))
  const escaped = render('courtQ=%3Cscript%3Ealert%281%29%3C%2Fscript%3E')
  assert.ok(!escaped.includes('<script>alert(1)</script>'))
  delete globalThis.location
  assert.ok(renderToStaticMarkup(createElement(CourtsView)).includes('Courts &amp; tribunals'))
  console.log(`Courts view rendered ${COURT_BODIES.length} body links, ${COURT_ROUTES.length} route links and ${COURT_SCENARIOS.length} scenarios. Conditions, evidence, case-filtered body inspection, empty states and escaped query text passed.`)
} finally {
  if (previousLocation) Object.defineProperty(globalThis, 'location', previousLocation)
  else delete globalThis.location
  await server.close()
}
