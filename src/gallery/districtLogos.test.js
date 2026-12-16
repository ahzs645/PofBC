import { test } from 'node:test'
import assert from 'node:assert/strict'
import { districtLogos } from './districtLogos.js'
import { collectionById, entriesOf } from './collections.js'
import { COLLECTED_DISPLAY } from './collectedDisplay.js'
import { SCHOOL_DISTRICTS } from '../schools/districts.js'

const withLogos = SCHOOL_DISTRICTS.filter((district) => district.assets.length)

test('every district with logos is drawn from its gallery collection, cover first', () => {
  for (const district of withLogos) {
    const drawn = districtLogos(district.id)
    assert.ok(drawn, `${district.id} has no gallery collection`)
    const collection = collectionById(drawn.collection)
    assert.equal(drawn.entries.length, entriesOf(collection).length, district.id)
    if (collection.cover) assert.equal(drawn.entries[0].id, collection.cover, district.id)
  }
})

test('the School districts view shows the gallery’s artwork, not the raw published file', () => {
  const covers = { 'Source vector': 0, Reconstruction: 0, 'Published image': 0 }
  for (const district of withLogos) {
    const { entries } = districtLogos(district.id)
    covers[entries[0].kind] += 1
    for (const entry of entries) {
      // A design the gallery holds a display copy for is drawn from that copy, never the raw file.
      if (COLLECTED_DISPLAY[entry.asset.id]) assert.match(entry.html, /identity-display\//, `${district.id}: ${entry.id}`)
    }
  }
  assert.equal(covers['Published image'], 0)
})

test('every archived school design has a standalone vector and an unbacked preview on both themes', () => {
  for (const district of withLogos) {
    for (const theme of ['light', 'dark']) {
      const { entries } = districtLogos(district.id, theme)
      for (const { id, asset, html, ground, preview, label } of entries) {
        assert.ok(label, id)
        assert.equal(asset.format, 'svg', id)
        assert.equal(asset.isVector, true, id)
        assert.ok(!asset.containsRaster, id)
        assert.equal(ground, 'page', id)
        assert.ok(preview && html.includes(preview), id)
        assert.doesNotMatch(html, /data-plate/, id)
      }
    }
  }
})

test('a dark page gets the dark display copy where one is drawn for it', () => {
  const dark = districtLogos('school-district-19', 'dark').entries[0]
  assert.equal(dark.kind, 'Reconstruction')
  assert.match(dark.html, /\.dark\.svg/)
  assert.match(districtLogos('school-district-19', 'light').entries[0].html, /\.light\.svg/)
})
