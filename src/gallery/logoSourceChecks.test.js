import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { findGalleryEntry } from './collections.js'
import { COLLECTED_DISPLAY } from './collectedDisplay.js'
import { defaultCollectedAsset } from './tileArt.js'
import sources from './logoSources.json' with { type: 'json' }
import checks from '../../research/identity/logo-review-2026-12-13/logoSourceChecks.json' with { type: 'json' }

const read = (path) => readFileSync(new URL(`../../public/${path}`, import.meta.url))
const hash = (file) => createHash('sha256').update(read(file)).digest('hex')
const trail = 'source-recovered-municipal-trail-website-logo'

test('all 73 checks stay attached to the reviewed designs, including alternative and unavailable sources', () => {
  const reviews = Object.entries(checks)
  assert.equal(reviews.length, 16)
  assert.equal(reviews.flatMap(([, record]) => record.findings).length, 73)
  const csv = readFileSync(new URL('../../research/identity/logo-review-2026-12-13/BC-16-source-checks.csv', import.meta.url), 'utf8')
  assert.equal(csv.trim().split(/\r?\n/).length, 74)
  assert.deepEqual(reviews.map(([, review]) => review.page).sort((a, b) => a - b), Array.from({ length: 16 }, (_, i) => i + 3))
  let editable = 0
  for (const [id, { proof, page, findings }] of reviews) {
    const entry = findGalleryEntry(id)
    assert.equal(entry.id, id)
    assert.equal(new Set(findings.map((finding) => finding.url)).size, findings.length)
    for (const { url, finding, relation, file, sha256 } of findings) {
      assert.equal(new URL(url).protocol, 'https:')
      assert.ok(relation && finding)
      assert.ok(csv.split(/\r?\n/).some((line) => line.startsWith(`${proof},${page},`) && line.includes(url) && line.includes(finding.replaceAll('"', '""'))), url)
      if (file) assert.equal(hash(file), sha256, file)
    }
    if (id === trail) continue
    const drawing = entry.versions.find((asset) => asset.evidenceType === 'raster-reconstruction')
    assert.ok(drawing?.reconstruction, id)
    assert.equal(entry.asset, drawing)
    for (const { file } of drawing.downloads ?? []) {
      const data = read(file)
      if (file.endsWith('.zip')) {
        assert.equal(data.readUInt32LE(0), 0x04034b50)
        assert.ok(data.includes('.ttf') && data.includes('.svg'))
        editable++
      } else assert.match(data.toString(), /<path\b/)
    }
  }
  assert.equal(editable, 8)
})

test('the gallery cites published artwork without exposing the internal comparison notes', () => {
  assert.deepEqual(Object.keys(sources), Object.keys(checks))
  for (const [id, { findings }] of Object.entries(checks)) {
    const published = findings.filter(({ relation }) => !['Unavailable', 'Source search', 'Font comparison'].includes(relation))
    assert.deepEqual(sources[id], published.map(({ finding, sha256, ...citation }) => citation))
  }
})

test('Trail uses the two verified PDF colourways and keeps its original website image selectable', () => {
  const entry = findGalleryEntry(trail)
  assert.equal(entry.id, trail)
  assert.equal(entry.identity.provenance, 'extracted_from_official_vector')
  assert.equal(defaultCollectedAsset(entry, 'light').id, 'trail-explore-web')
  assert.equal(defaultCollectedAsset(entry, 'dark').id, 'trail-explore-reversed')
  assert.ok(entry.versions.some((asset) => asset.id === trail && asset.format === 'png'))
  const variants = entry.versions.filter((asset) => asset.isVector)
  assert.equal(variants.length, 3)
  assert.equal(variants.filter((asset) => asset.evidenceType === 'native-pdf-vector-extraction').length, 2)
  for (const asset of variants) {
    assert.equal(findGalleryEntry(asset.id), entry)
    assert.equal(asset.variantOf, trail)
    assert.equal(asset.reconstruction, false)
    assert.equal(hash(asset.file), asset.sha256)
    assert.equal(new URL(asset.sourcePage).hash, `#page=${asset.extraction.pdfPage}`)
    for (const file of [asset.file, ...['light', 'dark'].map((theme) => COLLECTED_DISPLAY[asset.id][theme].file)]) {
      const svg = read(file).toString()
      assert.equal([...svg.matchAll(/<path\b/g)].length, 7)
      assert.doesNotMatch(svg, /<(?:image|text|foreignObject|script)\b|data:image/i)
    }
  }
})
