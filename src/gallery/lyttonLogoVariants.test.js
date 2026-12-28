import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { findGalleryEntry } from './collections.js'
import { COLLECTED_DISPLAY } from './collectedDisplay.js'

test('Lytton keeps the website logo and offers two separately labelled SVG variants', () => {
  const id = 'source-recovered-municipal-lytton-website-logo'
  const entry = findGalleryEntry(id)
  assert.equal(entry.asset.id, 'lytton-communications-blue-and-brown')
  assert.equal(entry.versions.find(v => v.id === id).format, 'png')
  const expected = [
    ['lytton-communications-white-on-blue', 'native-pdf-vector-extraction', 16],
    ['lytton-communications-blue-and-brown', 'publication-colours-on-source-vector', 15]
  ]
  for (const [variantId, evidenceType, paths] of expected) {
    assert.equal(findGalleryEntry(variantId), entry)
    const asset = entry.versions.find(({ id }) => id === variantId)
    assert.equal(asset.evidenceType, evidenceType)
    assert.equal(asset.variantOf, id)
    const file = (path) => readFileSync(new URL(`../../public/${path}`, import.meta.url), 'utf8')
    const svg = file(asset.file)
    assert.equal(createHash('sha256').update(svg).digest('hex'), asset.sha256)
    assert.equal(svg.match(/<path\b/g)?.length, paths)
    assert.doesNotMatch(svg, /<(image|text|script|foreignObject)\b|\b(?:href|on\w+)\s*=/i)
    for (const theme of ['light', 'dark']) {
      assert.match(file(COLLECTED_DISPLAY[variantId][theme].file), /<path\b/)
    }
  }
  assert.match(entry.versions.find(({ id }) => id === expected[1][0]).versionLabel, /adaptation/)
})
