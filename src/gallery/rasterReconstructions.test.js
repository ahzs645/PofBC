import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { GALLERY_COLLECTIONS, entriesOf, findGalleryEntry } from './collections.js'
import { collectedDetailPreview, defaultCollectedAsset, tileArt } from './tileArt.js'
import { COLLECTED_DISPLAY } from './collectedDisplay.js'
import drawings from './rasterReconstructions.json' with { type: 'json' }
import options from './vectorOptions.json' with { type: 'json' }

const read = (file) => readFileSync(new URL(`../../public/${file}`, import.meta.url))

test('reviewed reconstructions open first on cards and detail pages while retaining published originals', () => {
  const entries = GALLERY_COLLECTIONS.flatMap(entriesOf)
  const versions = entries.flatMap((entry) => entry.versions ?? [])
  const additions = versions.filter((v) => v.evidenceType === 'raster-reconstruction')
  assert.equal(additions.length, Object.keys(drawings).length)
  for (const drawing of additions) {
    const entry = findGalleryEntry(drawing.id)
    assert.equal(entry, findGalleryEntry(entry.id))
    const original = entry.versions.find((v) => v.id === drawing.variantOf)
    // A design may name another reconstruction to open first; this drawing is then a further version.
    const leads = original.preferredReconstruction === drawing.id
    assert.equal(entry.asset.id, original.preferredReconstruction)
    assert.equal(entry.asset.reconstruction, true)
    assert.equal(entry.versions[0], entry.asset)
    assert.ok(entry.versions.includes(drawing))
    assert.equal(entry.identity.provenance, 'reconstructed')
    assert.ok(original?.versionLabel && !original.isVector && !original.reconstruction, drawing.id)
    assert.equal(findGalleryEntry(original.id), entry)
    for (const theme of leads ? ['light', 'dark'] : []) {
      const shown = theme === 'dark' && drawing.darkVariant
        ? entry.versions.find((version) => version.id === original.darkVariant)
        : drawing
      assert.equal(defaultCollectedAsset(entry, theme), shown)
      const { file } = COLLECTED_DISPLAY[drawing.id][theme]
      const preview = collectedDetailPreview(drawing, theme)
      assert.equal(preview.file, file)
      assert.equal(preview.ground, undefined, drawing.id)
      assert.equal(collectedDetailPreview(drawing, theme, true).ground, undefined, drawing.id)
      for (const cover of [false, true]) {
        const html = tileArt(entry, theme, { cover })
        assert.ok(html.includes(COLLECTED_DISPLAY[shown.id][theme].file), drawing.id)
        assert.doesNotMatch(html, /data-plate/, drawing.id)
      }
    }
    const source = entry.versions.find((v) => v.id === drawing.derivedFrom)
    assert.ok(source && !source.isVector && !source.reconstruction, drawing.id)
    assert.equal(drawing.reconstruction, true)
    assert.equal(drawing.isVector, true)
    assert.equal(drawing.containsRaster, false)
    assert.equal(drawing.sourceUrl, source.sourceUrl)
    assert.ok(!options[source.id], 'an earlier vector study already covers this source')
    assert.ok(!['bc-housing', 'bc-railway-company'].includes(entry.owner))
  }
})

// The preview may change ink and framing. It must never introduce a background shape.
const shapes = (svg) => svg.match(/<(?:rect|path|circle|ellipse|line|polyline|polygon)\b/g)

test('each reconstructed download and its two previews use self-contained outlines', () => {
  for (const [id, record] of Object.entries(drawings)) {
    const display = COLLECTED_DISPLAY[`redrawn-${id}`]
    const source = read(record.file)
    assert.equal(createHash('sha256').update(source).digest('hex'), record.sha256)
    assert.equal(display[record.darkBackground ? 'dark' : 'light'].recoloured, false, id)
    const originalShapes = shapes(source.toString())
    for (const file of new Set([record.file, display.light.file, display.dark.file])) {
      const svg = read(file).toString()
      assert.deepEqual(shapes(svg), originalShapes, file)
      assert.match(svg, /<path\b/, file)
      assert.doesNotMatch(svg, /<(?:\w+:)?(?:image|text|script|foreignObject)\b|\bhref\s*=|data:image/i, file)
    }
  }
})
