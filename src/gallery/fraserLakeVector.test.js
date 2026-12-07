import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { findGalleryEntry } from './collections.js'

test('Fraser Lake prefers the published vector without changing the design or losing the website PNG', () => {
  const designId = 'source-recovered-municipal-fraser-lake-website-logo'
  const entry = findGalleryEntry(designId)
  const asset = entry.asset
  assert.equal(entry.id, designId)
  assert.equal(entry.identity.provenance, 'extracted_from_official_vector')
  assert.equal(asset.id, 'fraser-lake-letterhead-2026-horizontal-vector')
  assert.equal(findGalleryEntry(asset.id), entry)
  assert.equal(asset.sourcePage, 'https://www.fraserlake.ca/media/620#page=1')
  assert.equal(asset.reconstruction, false)
  assert.ok(entry.versions.some((version) => version.id === designId && !version.isVector))

  const svg = readFileSync(new URL(`../../public/${asset.file}`, import.meta.url))
  assert.equal(createHash('sha256').update(svg).digest('hex'), asset.sha256)
  assert.equal(svg.length, asset.bytes)
  assert.equal(svg.toString().match(/<path\b/g)?.length, 13)
  assert.doesNotMatch(svg.toString(), /<(?:image|text|use|script|foreignObject)\b|data:image/i)
})
