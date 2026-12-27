// Render the directory and every department page. This verifies data and links, not browser interaction or visual layout.
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const server = await createServer({ root, configFile: false, plugins: [react()], base: '/PofBC/',
  optimizeDeps: { noDiscovery: true, entries: [] }, server: { middlewareMode: true, watch: null, ws: false }, appType: 'custom' })
const previousLocation = globalThis.location
try {
  const { FireDepartmentsView } = await server.ssrLoadModule('/src/fire/FireDepartmentsView.jsx')
  const { FIRE_DEPARTMENTS, FIRE_REGIONS, primaryFireLogo } = await server.ssrLoadModule('/src/fire/departments.js')
  const render = (params) => {
    globalThis.location = new URL(`https://example.test/PofBC/?${new URLSearchParams({ view: 'fire-departments', ...params })}`)
    return renderToStaticMarkup(React.createElement(FireDepartmentsView))
  }
  const cards = (html) => (html.match(/class="fire__card"/g) ?? []).length
  const served = (html, label) => {
    assert.ok(!html.includes('src="undefined"'), label)
    for (const [, src] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
      assert.ok(src.startsWith('/PofBC/'), `${label}: base path ${src}`)
      assert.ok(existsSync(resolve(root, 'public', src.slice('/PofBC/'.length))), `${label}: ${src}`)
    }
    for (const [, href] of html.matchAll(/href="([^"]+)" download/g)) {
      assert.ok(existsSync(resolve(root, 'public', href.slice('/PofBC/'.length))), `${label}: download ${href}`)
    }
  }
  assert.equal(cards(render({})), 36, 'the first page of the list')
  // As the list stands once "Show more" has opened all of it.
  globalThis.history = { state: { directoryLimit: Infinity } }
  const directory = render({})
  assert.equal(cards(directory), FIRE_DEPARTMENTS.length)
  served(directory, 'directory')
  const studio = '/PofBC/fire-departments/bc-fire-emblems-studio.html'
  assert.ok(directory.includes(`href="${studio}"`))
  for (const name of ['bc-fire-emblems-studio.html', 'bc-fire-emblems-svg.zip', 'emblem-specs.json']) {
    assert.ok(directory.includes(`href="/PofBC/fire-departments/${name}" download`), name)
  }
  const withEmblem = FIRE_DEPARTMENTS.filter((department) => department.logos.length).length
  assert.equal(cards(render({ 'fire-show': 'emblem' })), withEmblem)
  assert.equal(cards(render({ 'fire-show': 'open' })), FIRE_DEPARTMENTS.length - withEmblem)
  assert.equal(FIRE_REGIONS.reduce((sum, region) => sum + cards(render({ 'fire-region': region })), 0), FIRE_DEPARTMENTS.length)
  for (const department of FIRE_DEPARTMENTS) {
    const html = render({ fire: department.id })
    for (const section of ['emblems', 'halls', 'sources']) assert.ok(html.includes(`id="department-${section}"`), `${department.id}: ${section}`)
    served(html, department.id)
    assert.ok(html.includes('catalogue.data.gov.bc.ca/dataset/first-responders'), `${department.id}: roster source`)
    for (const emblem of department.logos) {
      assert.ok(html.includes(`id="fire-emblem-${emblem.id}"`), emblem.id)
      assert.ok(html.includes(`href="/PofBC/${emblem.file}" download`), emblem.id)
      if (emblem.reconstruction) {
        const { key, file } = emblem.reconstruction
        assert.ok(html.includes(`href="${studio}#${key}"`), key)
        assert.ok(html.includes(`href="/PofBC/${file}" download`), key)
      }
    }
    if (department.operatorCollection?.startsWith('collected-municipality-')) {
      assert.equal(html.split(`logos=${department.operatorCollection}"`).length - 1, 1, department.id)
    }
    const logo = primaryFireLogo(department)
    if (logo) {
      // A drawn emblem shows its display copy for the page (light when rendered without a theme).
      const primary = logo.isVector ? logo : logo.reconstruction ?? logo
      const image = `src="/PofBC/${primary.display?.light.file ?? logo.previewFile}"`
      assert.ok(html.includes(image), `${department.id}: preview`)
      assert.ok(directory.includes(image), `${department.id}: directory preview`)
    } else {
      assert.ok(html.includes('aria-label="Emblem not yet collected"'), `${department.id}: empty plate`)
    }
    for (const hall of department.halls) assert.ok(html.includes(`>${hall.name.replace(/&/g, '&amp;').replace(/'/g, '&#x27;')}<`), `${department.id}: ${hall.name}`)
  }
  assert.ok(render({ fire: 'not-a-department' }).includes('Fire department not found'))
  assert.ok(render({ 'fire-query': 'zzzz-no-such-place' }).includes('No matching departments'))
  console.log(`Rendered the directory and ${FIRE_DEPARTMENTS.length} department pages; ${withEmblem} show an emblem.`)
} finally {
  globalThis.location = previousLocation
  delete globalThis.history
  await server.close()
}
