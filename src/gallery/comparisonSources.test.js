import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { collectionById, findGalleryEntry } from './collections.js'
import { comparisonFor } from './comparisonSources.js'
import earlier from './comparisonSources.json' with { type: 'json' }
import frames from './reconstructionFrames.json' with { type: 'json' }
import drawings from './rasterReconstructions.json' with { type: 'json' }
import recreated from './recreatedLogos.json' with { type: 'json' }

test('both versions lead to the same source comparison on a measured canvas', () => {
  const pairs = [
    ...Object.entries(earlier),
    ...Object.entries(drawings).map(([entry, { sourceId }]) => ['redrawn-' + entry, { entry, source: sourceId }])
  ]
  const used = new Set()
  for (const [key, record] of pairs) {
    const entry = findGalleryEntry(record.entry)
    const version = entry.versions.find(item => item.id === key)
    assert.ok(version, key)
    const pair = comparisonFor(entry, version)
    assert.equal(pair?.drawing, version, key)
    if (record.reference) {
      assert.ok(pair.original.url, key)
    } else {
      assert.equal(pair.original.id, record.source, key)
      assert.equal(comparisonFor(entry, pair.original)?.drawing, version, key)
    }
    if (record.sourceSha256) {
      const path = pair.original.url ?? '../../public/' + pair.original.file
      const original = readFileSync(new URL(path, import.meta.url))
      assert.equal(createHash('sha256').update(original).digest('hex'), record.sourceSha256, key)
    }
    const { frame, crop } = frames[pair.frameId] ?? {}
    assert.ok([6, 8].includes(frame?.length) && frame.every(Number.isFinite), key)
    const [w, h, x, y, width, height] = frame
    assert.ok([w, h, width, height].every(n => n > 0), key)
    assert.ok(x < w && y < h && x + width > 0 && y + height > 0, key)
    if (crop) {
      const [left, top, cw, ch] = crop.rect
      assert.ok(cw > 0 && ch > 0 && left >= 0 && top >= 0, key)
      assert.ok(left + cw <= crop.width && top + ch <= crop.height, key)
    }
    used.add(pair.frameId)
  }
  assert.deepEqual([...used].sort(), Object.keys(frames).sort())
})

test('a recreation borrows paths from the master and compares with the published layout', () => {
  for (const [id, { vector, comparison }] of Object.entries(recreated)) {
    const entry = findGalleryEntry(id)
    const drawing = entry.versions.find(item => item.id === 'recreated-' + id)
    assert.equal(drawing.derivedFrom, vector)
    assert.equal(comparisonFor(entry, drawing)?.original.id, comparison.source)
  }
})

test('a different version never displays a comparison for its neighbour', () => {
  const entry = findGalleryEntry('c2t2-wave')
  const navy = entry.versions.find(item => item.id === 'c2t2-2002-navy')
  assert.ok(navy)
  assert.equal(comparisonFor(entry, navy), undefined)
  assert.equal(comparisonFor(entry, entry.versions.find(item => item.id === 'c2t2-wave')).drawing.id, 'redrawn-c2t2-wave')
})

test('the protective hands stay in the 1968 era when their reconstruction opens first', () => {
  const era = collectionById('worksafebc').eras.find(item => item.id === 'wcb-1968')
  const entry = era.entries.find(item => item.id === 'wcb-1968-hands')
  assert.equal(entry?.asset.id, 'redrawn-wcb-1968-hands')
  assert.equal(findGalleryEntry('wcb-1969-calendar'), entry)
  assert.equal(comparisonFor(entry, entry.asset).original.id, 'wcb-1968-hands')
})
