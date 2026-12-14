import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { findGalleryEntry } from './collections.js'
import records from './documentedLogoSources.json' with { type: 'json' }

test('historical and alternate PDF links attach at stable design IDs and retain original artwork', () => {
  for (const [id, sources] of Object.entries(records)) {
    const entry = findGalleryEntry(id)
    assert.equal(entry.id, id)
    assert.deepEqual(entry.documentedLogoSources, sources)
    assert.ok(!sources.some((source) => source.file || source.adoption))
    assert.equal(new Set(sources.map((source) => source.url)).size, sources.length)
    for (const { label, format, note, url } of sources) {
      assert.ok(label && note)
      assert.match(format, /^(Native PDF vectors?|PDF bitmap|Mixed PDF artwork)$/)
      assert.equal(new URL(url).protocol, 'https:')
      assert.match(new URL(url).hash, /^#page=[1-9]\d*$/)
    }
  }
  assert.equal(findGalleryEntry('tota-stacked-white'), findGalleryEntry('tota-stacked-current'))
  const bowen = findGalleryEntry('source-recovered-municipal-bowen-island-website-logo')
  const held = bowen.documentedLogoSources.filter((source) => source.downloadFile)
  assert.equal(held.length, 1)
  assert.equal(held[0].relation, 'Historical colour variant')
  assert.equal(held[0].format, 'Native PDF vector')
  const svg = readFileSync(new URL(`../../public/${held[0].downloadFile}`, import.meta.url), 'utf8')
  assert.equal([...svg.matchAll(/<path\b/g)].length, 26)
  assert.doesNotMatch(svg, /<(?:image|text|script|foreignObject)\b/i)
  assert.equal(bowen.asset.id, 'municipal-bowen-island-brand-standards-2017-horizontal')
  const kent = findGalleryEntry('source-recovered-municipal-kent-website-logo')
  assert.equal(kent.asset.id, 'kent-agassiz-white-ocp-2025')
  assert.ok(kent.versions.some((version) => version.id === kent.id && version.file.endsWith('.png') && !version.isVector))
})

test('Lake Country connects source comparisons without calling mixed artwork a vector', () => {
  const entry = findGalleryEntry('source-recovered-municipal-lake-country-website-logo')
  assert.equal(entry.asset.reconstruction, true)
  const original = entry.versions.find((v) => v.id === entry.id)
  assert.equal(original.format, 'png')
  assert.equal(original.isVector, false)
  assert.deepEqual(entry.documentedLogoSources.map(({ format }) => format), [
    'Mixed PDF artwork', 'Mixed PDF artwork', 'PDF bitmap', 'PDF bitmap',
  ])
  assert.ok(entry.documentedLogoSources.some(({ note, url }) =>
    note.includes('1,585 × 762') && url.endsWith('#page=238')))
})
