// Exercise the real lazy view without a browser. Supply directory and detail data in place of
// the worker, just as useGrants does after loading the files.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import react from '@vitejs/plugin-react'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { catalogue, grantId, portalUrl, SOURCE } from '../src/grants/grants.js'

const load = name => JSON.parse(gunzipSync(readFileSync(new URL('../public/grants/' + name + '.json.gzip', import.meta.url))))
const index = catalogue(load('index'))
const server = await createServer({
  configFile: false, plugins: [react()],
  server: { middlewareMode: true, watch: null, ws: false }, appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] }
})
try {
  const { VIEW_LOADERS } = await server.ssrLoadModule('/src/site/viewLoaders.js')
  const { GrantsView, GrantDirectory } = await VIEW_LOADERS.grants()
  const { GrantRecord, money } = await server.ssrLoadModule('/src/grants/GrantRecord.jsx')
  const render = (component, props) => renderToStaticMarkup(createElement(component, props))
  const directory = (filters, query = '') => {
    const { results, counts } = index.search(filters, query)
    const total = results.length
    return render(GrantDirectory, {
      filters, query, state: { result: { total, counts }, page: { total, shown: results.slice(0, 36) } }
    })
  }
  const record = id => {
    const { row, sameName, sameNumber } = index.find(id)
    const detail = load(row.department)[row.ref]
    return render(GrantRecord, { row, detail, sameName, sameNumber, back: { view: 'grants' } })
  }

  assert.match(render(GrantsView), /Searching disclosures/)
  globalThis.location = new URL('https://example.invalid/PofBC/?view=grants&grant-body=missing')
  assert.match(render(GrantsView), /Federal disclosure not found/)
  globalThis.location = new URL('https://example.invalid/PofBC/?view=grants&grant=unknown')
  assert.match(render(GrantsView), /Loading the federal disclosure/)
  delete globalThis.location

  const home = directory({})
  assert.match(home, /102,891 references/)
  assert.match(home, /Show more disclosures/)
  assert.match(home, /Future at capture/)
  assert.match(home, /2020, 22,301 references/)
  assert.match(home, /Sources and scope/)
  assert.match(home, /Download CSV/)
  assert.equal((home.match(/data-grant=/g) ?? []).length, 36)
  const example = index.find('aafc-aac:235-2021-2022-Q4-00107').row
  const search = directory({ year: '2022' }, example.ref)
  assert.match(search, /1 reference</)
  assert.match(search, /2 CanOpener records/)
  assert.ok(search.includes('grant=' + encodeURIComponent(grantId(example))))
  assert.doesNotMatch(search, /Show more disclosures/)
  assert.match(directory({ body: 'employer:bc-hydro' }), /BC Hydro and Power Authority/)
  const empty = directory({}, '<script>alert(1)</script>')
  assert.match(empty, /No disclosures match/)
  assert.ok(!empty.includes('<script>'))

  const html = record(grantId(example))
  assert.ok(html.includes(portalUrl(example) + '?amendments'))
  assert.ok(html.includes(SOURCE.licence) && html.includes(SOURCE.dataset))
  assert.match(html, /29 November 2023/)
  assert.match(html, /31 March 2025/)
  assert.match(html, /\$120,000,000/)
  assert.doesNotMatch(html, /\$240,000,000/)
  assert.match(html, /34 references under this recipient name/)
  assert.match(html, /This history combines 2 CanOpener records/)
  assert.match(html, /Copy citation/)
  assert.match(html, /Download JSON/)
  assert.match(record('hc-sc:271-2025-2026-Q3-00064'), /3 references with this agreement number/)
  const paired = record('pacifican:GC-WD-DEO-2021-2022-Q2-106')
  assert.match(paired, /record\/wd-deo%2CGC-WD-DEO-2021-2022-Q2-106%2Ccurrent/)
  assert.match(paired, /record\/pacifican%2CGC-WD-DEO-2021-2022-Q2-106%2Ccurrent/)
  assert.match(record(grantId(index.search({ body: 'employer:bc-hydro' }, '').results[0])),
    /view=government&amp;mode=money&amp;node=bc-hydro/)
  assert.match(money(-12345), /^-\$123\.45$/)
  for (const [body, link] of [
    ['employer:bc-hydro', 'salaries&amp;employer=bc-hydro'],
    ['nation:adams-lake', 'first-nations&amp;nation=adams-lake']
  ]) {
    const { results } = index.search({ body }, '')
    assert.ok(record(grantId(results[0])).includes('?view=' + link), body)
  }
  console.log('Federal grants directory, missing and empty states, citations, versions and linked profiles rendered.')
} finally {
  await server.close()
}
