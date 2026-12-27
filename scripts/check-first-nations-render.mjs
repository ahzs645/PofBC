// Render the directory and every Nation's page. This verifies data and links, not browser interaction or visual layout.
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
  const { FirstNationsView } = await server.ssrLoadModule('/src/nations/FirstNationsView.jsx')
  const { NATIONS, nationPreview, primaryNationLogo } = await server.ssrLoadModule('/src/nations/nations.js')
  const render = (params) => {
    globalThis.location = new URL(`https://example.test/PofBC/?${new URLSearchParams({ view: 'first-nations', ...params })}`)
    return renderToStaticMarkup(React.createElement(FirstNationsView))
  }
  const cards = (html) => (html.match(/class="nations__card"/g) ?? []).length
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
  assert.equal(cards(directory), NATIONS.length)
  served(directory, 'directory')
  const withLogo = NATIONS.filter((nation) => nation.logos.length).length
  assert.equal(cards(render({ 'nation-show': 'logo' })), withLogo)
  assert.equal(cards(render({ 'nation-show': 'open' })), NATIONS.length - withLogo)
  for (const nation of NATIONS) {
    const html = render({ nation: nation.id })
    for (const section of ['logos', 'about', 'sources']) assert.ok(html.includes(`id="nation-${section}"`), `${nation.id}: ${section}`)
    assert.equal(html.includes('id="nation-acknowledgement"'), nation.acknowledgement.length > 0, `${nation.id}: acknowledgement`)
    served(html, nation.id)
    const logo = primaryNationLogo(nation)
    if (logo) {
      assert.ok(html.includes(`src="/PofBC/${nationPreview(logo)}"`), `${nation.id}: preview`)
      assert.ok(html.includes(`href="/PofBC/${logo.file}" download`), `${nation.id}: download`)
      for (const item of nation.logos) {
        assert.ok(html.includes(`href="/PofBC/${item.file}" download`), item.id)
        if (item.reconstruction) {
          assert.ok(html.includes(`src="/PofBC/${item.reconstruction.file}"`), item.id)
          assert.ok(html.includes(`href="/PofBC/${item.reconstruction.file}" download`), item.id)
          assert.ok(html.includes('Preliminary reconstruction'), item.id)
          for (const part of item.reconstruction.shared ?? []) {
            assert.ok(html.includes(`id="logo-${part.source}"`), item.id)
            for (const id of [item.id, part.source]) assert.ok(html.includes(`href="#logo-${id}"`), item.id)
          }
        }
      }
      assert.ok(html.includes('Ask the Nation before using it.'), `${nation.id}: whose logo it is`)
    } else {
      assert.ok(html.includes('Artwork not yet collected'), `${nation.id}: empty plate`)
    }
  }
  assert.ok(render({ nation: 'not-a-nation' }).includes('First Nation not found'))
  assert.ok(render({ 'nation-query': 'zzzz-no-such-nation' }).includes('No matching First Nations'))
  console.log(`Rendered the directory and ${NATIONS.length} Nations' pages; ${withLogo} show artwork.`)
} finally {
  globalThis.location = previousLocation
  delete globalThis.history
  await server.close()
}
