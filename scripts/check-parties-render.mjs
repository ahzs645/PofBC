// Render the Parties view's pages on the server. This verifies data and links, not browser interaction or layout.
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
  const { PartiesView } = await server.ssrLoadModule('/src/parties/PartiesView.jsx')
  const { PARTY_DISPLAY } = await server.ssrLoadModule('/src/parties/partyDisplay.js')
  const preview = (asset) => PARTY_DISPLAY[asset.vector?.file]?.light ?? asset.vector?.file ?? asset.preview
  const { PARTIES } = await server.ssrLoadModule('/src/parties/parties.js')
  const render = (params) => {
    globalThis.location = new URL(`https://example.test/PofBC/?${new URLSearchParams({ view: 'parties', ...params })}`)
    return renderToStaticMarkup(React.createElement(PartiesView))
  }
  const checkImages = (html, label) => {
    assert.ok(!html.includes('src="undefined"'), label)
    for (const [, src] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
      assert.ok(src.startsWith('/PofBC/'), `${label}: base path ${src}`)
      assert.ok(existsSync(resolve(root, 'public', src.slice('/PofBC/'.length))), `${label}: ${src}`)
    }
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/PofBC\/parties\/[^"]+)"/g)) {
      assert.ok(existsSync(resolve(root, 'public', href.slice('/PofBC/'.length))), `${label}: ${href}`)
    }
  }
  const directory = render({})
  checkImages(directory, 'directory')
  assert.doesNotMatch(directory, /class="parties__preview[^"]*" data-ground=/)
  for (const { logo } of PARTIES) {
    if (logo) assert.ok(directory.includes(`src="/PofBC/${preview(logo)}"`), logo.id)
  }
  assert.equal((directory.match(/class="gallery__collection"/g) ?? []).length, PARTIES.filter((party) => party.files).length)
  assert.ok(directory.indexOf('Search party logos') < directory.indexOf('Explore party lineages'))
  assert.equal((render({ 'party-scope': 'all' }).match(/class="gallery__collection"/g) ?? []).length, PARTIES.length)
  for (const party of PARTIES) {
    const html = render({ party: party.id })
    for (const section of ['logos', 'history', 'gaps', 'sources']) assert.ok(html.includes(`id="party-${section}"`), `${party.id}: ${section}`)
    assert.equal((html.match(/class="gallery__collection"/g) ?? []).length, party.designs.length, party.id)
    checkImages(html, party.id)
    for (const design of party.designs) {
      const detail = render({ party: party.id, 'party-design': design.id })
      assert.ok(detail.includes('class="parties__design"'), design.id)
      assert.ok(detail.includes(`href="/PofBC/${design.representative.file}"`), design.id)
      if (design.representative.vector) assert.ok(detail.includes(`src="/PofBC/${preview(design.representative)}"`), design.id)
      checkImages(detail, design.id)
      for (const asset of design.assets) {
        const variant = render({ party: party.id, 'party-design': design.id, 'party-file': asset.id })
        for (const file of [asset.file, asset.vector?.file, ...asset.companions].filter(Boolean)) {
          assert.ok(variant.includes(`href="/PofBC/${file}"`), asset.id)
        }
        assert.ok(variant.includes(`src="/PofBC/${preview(asset)}"`), asset.id)
      }
    }
  }
  assert.match(render({ party: 'bc-green', 'party-design': 'missing' }), /Design not found/)
  assert.match(render({ party: 'does-not-exist' }), /Party not found/)
  assert.match(render({ 'party-query': 'not-a-party-xyz' }), /No matching parties/)
  console.log(`Rendered the directory, ${PARTIES.length} party pages and all design and specimen pages. Image and download paths checked at /PofBC/.`)
} finally {
  if (previousLocation === undefined) delete globalThis.location
  else globalThis.location = previousLocation
  await server.close()
}
