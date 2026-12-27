// Render the actual pages and integration components. This verifies data and links, not browser interaction or visual layout.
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
  const { SchoolDistrictsView } = await server.ssrLoadModule('/src/schools/SchoolDistrictsView.jsx')
  const { SCHOOL_DISTRICTS, CURRENT_DISTRICTS, primaryDistrictDesign, primaryDistrictLogo } = await server.ssrLoadModule('/src/schools/districts.js')
  const { CollectedMarkView } = await server.ssrLoadModule('/src/gallery/CollectedMarkView.jsx')
  const { COLLECTED_COLLECTIONS, collectedEntriesOf } = await server.ssrLoadModule('/src/gallery/collectedCollections.js')
  const { collectedDisplay } = await server.ssrLoadModule('/src/gallery/tileArt.js')
  const render = (params) => {
    globalThis.location = new URL(`https://example.test/PofBC/?${new URLSearchParams({ view: 'school-districts', ...params })}`)
    return renderToStaticMarkup(React.createElement(SchoolDistrictsView))
  }
  assert.equal((render({}).match(/class="schools__card"/g) ?? []).length, 36, 'the first page of the list')
  // As the list stands once "Show more" has opened all of it.
  globalThis.history = { state: { directoryLimit: Infinity } }
  const directory = render({})
  assert.equal((directory.match(/class="schools__card"/g) ?? []).length, 60)
  for (const district of SCHOOL_DISTRICTS) {
    const html = render({ district: district.id })
    for (const section of ['connections', 'history', 'logos', 'sources']) assert.ok(html.includes(`id="district-${section}"`), `${district.id}: ${section}`)
    assert.ok(!html.includes('src="undefined"'), district.id)
    for (const [, src] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
      assert.ok(src.startsWith('/PofBC/'), `${district.id}: base path ${src}`)
      assert.ok(existsSync(resolve(root, 'public', src.slice('/PofBC/'.length))), `${district.id}: ${src}`)
    }
    if (district.current) {
      const destination = district.number === 93 ? 'body%3A3&amp;lawTab=sections' : `body%3A5&amp;lawDistrict=${district.number}`
      assert.ok(html.includes(`href="?view=laws&amp;law=213_99&amp;section=${destination}"`), `${district.id}: francophone regulation`)
      assert.ok(html.includes(`employer=${district.employerSlug}`), district.id)
      assert.ok(html.includes(`logos=collected-${district.id}`), district.id)
      const collection = COLLECTED_COLLECTIONS.find(({ id }) => id === `collected-${district.id}`)
      assert.equal(collection.cover, primaryDistrictDesign(district).id)
      const cover = collection.entries.find(({ id }) => id === collection.cover)
      const published = primaryDistrictLogo(district)
      assert.equal(cover.asset.format, 'svg', district.id)
      if (cover.asset.reconstruction) {
        assert.equal(cover.asset.variantOf, published.id, district.id)
        assert.ok(cover.versions.some(({ file }) => file === published.file), district.id)
      } else {
        assert.equal(cover.asset.id, published.id, district.id)
      }
      assert.ok(html.includes(`src="/PofBC/${primaryDistrictLogo(district).file}"`), district.id)
    }
    for (const entry of collectedEntriesOf(district.id)) {
      const mark = renderToStaticMarkup(React.createElement(CollectedMarkView, { entry }))
      assert.ok(mark.includes(`href="/PofBC/${entry.asset.file}" download`), entry.id)
      if (entry.asset.darkBackground && !collectedDisplay(entry.asset)) assert.ok(mark.includes('data-dark="true"'), entry.id)
    }
  }
  for (const number of [33, 48, 53]) {
    const entry = collectedEntriesOf(`school-district-${number}`).find(({ versions }) =>
      versions?.some(({ reconstruction }) => reconstruction))
    const asset = entry?.versions.find(({ reconstruction }) => reconstruction)
    assert.ok(asset, `SD${number}: reconstruction is selectable`)
    globalThis.location = new URL(`https://example.test/PofBC/?view=gallery&logos=collected-school-district-${number}&mark=${asset.id}`)
    const mark = renderToStaticMarkup(React.createElement(CollectedMarkView, { entry }))
    assert.ok(mark.includes(`href="/PofBC/${asset.file}" download`), asset.id)
    assert.match(mark, /SVG · Reconstruction/)
  }
  assert.match(render({ district: 'school-district-70' }), /Institutional origin/)
  assert.match(render({ district: 'school-district-93' }), /Sources give different dates/)
  const formerList = render({ 'school-scope': 'historical' })
  assert.doesNotMatch(formerList, /SDnull|SDundefined|school-district-null/)
  assert.match(formerList, /Divided between Arrow Lakes and Nelson on 1 September 1970/)
  assert.match(formerList, /Divided between Cowichan and Nanaimo on 1 July 1972/)
  assert.match(directory, /district=school-district-27">SD27 · Williams Lake</)
  assert.match(directory, /district=school-district-70">SD70 · Alberni</)
  assert.equal((directory.match(/district=school-district-70">SD70 · Alberni</g) ?? []).length, 2)
  assert.match(directory, /Asset transfer approved 23 December 1963/)
  assert.match(directory, /district=school-district-71">SD71 · Courtenay</)
  const sarita = render({ district: 'former-school-district-sarita-river' })
  assert.match(sarita, /Transfer of assets approved/)
  assert.doesNotMatch(sarita, /district merged into it|<span>Abolished<|SDnull/)
  assert.match(render({ district: 'school-district-87' }), /district=former-school-district-mcdame-creek">McDame Creek</)
  assert.match(render({ district: 'former-school-district-89-shuswap' }), /district=former-school-district-20-salmon-arm">Salmon Arm</)
  assert.match(directory, /district=school-district-68">SD68 · Nanaimo</)
  const amai = render({ district: 'former-school-district-amai' })
  assert.match(amai, /district=school-district-84">Vancouver Island West</)
  assert.doesNotMatch(amai, /School District No\. <|employer=|lawDistrict=|SDnull/)
  assert.match(render({ district: 'school-district-84' }), /district=former-school-district-tahsis-river">Tahsis River</)
  const slocan = render({ district: 'former-school-district-8-slocan' })
  assert.match(slocan, /district=former-school-district-7-nelson">Nelson</)
  assert.match(slocan, /district=school-district-10">Arrow Lakes</)
  assert.match(slocan, /Assets and liabilities transferred on 1 January 1971/)
  const ladysmith = render({ district: 'former-school-district-67-ladysmith' })
  assert.match(ladysmith, /district=former-school-district-65-cowichan">Cowichan</)
  assert.match(ladysmith, /district=school-district-68">Nanaimo</)
  assert.match(ladysmith, /Assets and liabilities transferred on 1 January 1973/)
  for (const split of [slocan, ladysmith]) {
    assert.equal((split.match(/Received part of this district/g) ?? []).length, 2)
    assert.doesNotMatch(split, /This district merged into it|employer=|lawDistrict=/)
  }

  const terrace = render({ district: 'former-school-district-88-terrace' })
  assert.match(directory, /district=former-school-district-88-terrace">SD88 · Skeena-Cassiar</)
  assert.match(terrace, /district=school-district-82/)
  assert.match(render({ district: 'school-district-82' }), /district=former-school-district-88-terrace">Terrace</)
  for (const [number, name] of [[51, 'portland-canal'], [53, 'terrace']]) {
    const id = `former-school-district-${number}-${name}`
    assert.ok(terrace.includes(`district=${id}`))
    const predecessor = render({ district: id })
    assert.match(predecessor, /district=former-school-district-88-terrace">Skeena-Cassiar</)
    assert.doesNotMatch(predecessor, /employer=|lawDistrict=/)
    assert.ok(!render({ district: `school-district-${number}` }).includes(`district=${id}`))
  }

  assert.match(render({ district: 'school-district-57' }), /district=former-school-district-58-mcbride/)
  assert.match(render({ district: 'former-school-district-58-mcbride' }), /district=school-district-57/)
  assert.doesNotMatch(render({ district: 'school-district-58' }), /district=former-school-district-58-mcbride/)
  assert.match(render({ district: 'does-not-exist' }), /District not found/)
  assert.match(render({ 'school-query': 'not-a-district-xyz' }), /No matching districts/)
  console.log(`Rendered ${SCHOOL_DISTRICTS.length} district details, ${CURRENT_DISTRICTS.length} current gallery collections, directory and empty states. Asset paths and connected links checked at /PofBC/.`)
} finally {
  if (previousLocation === undefined) delete globalThis.location
  else globalThis.location = previousLocation
  await server.close()
}
