// Exercise the actual lazy view with Vite's JSX/CSS handling, without needing the unrelated
// macOS font and vendor build pipelines used by the full publication site.
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { POLICE_RECORDS } from '../src/police/catalogue.js'

const server = await createServer({
  configFile: false, plugins: [react()],
  server: { middlewareMode: true }, appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] }
})
const previousLocation = Object.getOwnPropertyDescriptor(globalThis, 'location')
try {
  const { PoliceView } = await server.ssrLoadModule('/src/police/PoliceView.jsx')
  const render = (query) => {
    const url = new URL(`https://example.invalid/PofBC/?view=police&${query}`)
    Object.defineProperty(globalThis, 'location', { configurable: true, value: { href: url.href, search: url.search } })
    return renderToStaticMarkup(createElement(PoliceView))
  }
  for (const record of POLICE_RECORDS) {
    const html = render(`police=${encodeURIComponent(record.id)}`)
    assert.ok(html.includes('id="police-detail-title"'), record.id)
    assert.ok(!html.includes('Service not found'), record.id)
    assert.ok(html.includes('Sources'), record.id)
  }
  assert.equal((render('police-category=municipal').match(/class="police__record"/g) ?? []).length, 12)
  assert.equal((render('').match(/class="police__record"/g) ?? []).length, 30)
  assert.ok(render('police=unknown').includes('Service not found'))
  assert.ok(render('police-query=zzzznonexistent').includes('No services match'))
  assert.ok(render('police=stlatlimx-tribal-police').includes('00017'))
  assert.ok(render('police=surrey-police').includes('2027'))
  assert.ok(render('police=rcmp-fort-nelson').includes('police=rcmp-northern-rockies'))
  assert.ok(render('police=sub-independent-investigations-office').includes('logos=collected-sub-independent-investigations-office'))
  delete globalThis.location
  assert.ok(renderToStaticMarkup(createElement(PoliceView)).includes('Police in British Columbia'))
  console.log(`Police view rendered all ${POLICE_RECORDS.length} records; filters, referrals, reserve identifiers and empty states passed.`)
} finally {
  if (previousLocation) Object.defineProperty(globalThis, 'location', previousLocation)
  else delete globalThis.location
  await server.close()
}
