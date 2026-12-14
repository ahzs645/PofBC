import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { GALLERY_COLLECTIONS, entriesOf, findGalleryEntry } from './collections.js'
import { COLLECTED_DISPLAY } from './collectedDisplay.js'
import drawings from './rasterReconstructions.json' with { type: 'json' }
import options from './vectorOptions.json' with { type: 'json' }

const read = (file) => readFileSync(new URL(`../../public/${file}`, import.meta.url))

test('raster reconstructions keep the published design, source versions and default artwork', () => {
  const entries = GALLERY_COLLECTIONS.flatMap(entriesOf)
  const versions = entries.flatMap((entry) => entry.versions ?? [])
  const additions = versions.filter((v) => v.evidenceType === 'raster-reconstruction')
  assert.equal(additions.length, Object.keys(drawings).length)
  for (const drawing of additions) {
    const entry = findGalleryEntry(drawing.id)
    assert.ok(entry.versions.includes(drawing))
    assert.equal(entry.asset.id, drawing.variantOf)
    assert.equal(entry.asset.isVector, false)
    assert.ok(!entry.asset.reconstruction)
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

test('each reconstructed download and its two previews use self-contained outlines', () => {
  for (const [id, record] of Object.entries(drawings)) {
    const display = COLLECTED_DISPLAY[`redrawn-${id}`]
    assert.equal(createHash('sha256').update(read(record.file)).digest('hex'), record.sha256)
    for (const file of new Set([record.file, display.light.file, display.dark.file])) {
      const svg = read(file).toString()
      assert.match(svg, /<path\b/, file)
      assert.doesNotMatch(svg, /<(?:\w+:)?(?:image|text|script|foreignObject)\b|\bhref\s*=|data:image/i, file)
    }
  }
})
