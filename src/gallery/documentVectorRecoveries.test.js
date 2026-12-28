import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { collectionById, findGalleryEntry } from './collections.js'
import { collectedDisplay } from './tileArt.js'
import recoveries from './documentVectorRecoveries.json' with { type: 'json' }

test('matching publication vectors are the defaults on the original gallery links', () => {
  for (const [design, preferred] of [
    ['source-recovered-municipal-new-westminster-website-logo', 'new-westminster-tugboat'],
    ['rd-north-okanagan-round-crest', 'north-okanagan-round-crest'],
    ['fishing-bc-appendix-2024', 'fishing-bc-2024-process-black']
  ]) {
    const entry = findGalleryEntry(design)
    assert.equal(entry.asset.id, preferred)
    assert.equal(entry.versions[0].id, preferred)
    assert.ok(entry.versions.some(version => version.id === design && !version.isVector))
  }
  const newWestminster = findGalleryEntry('new-westminster-tugboat')
  const websiteSource = newWestminster.versions.find(version => version.id === newWestminster.id)
  assert.ok(websiteSource.alsoSeen.some(({ source }) => source.includes('NW_logo_primary-2C')))
  assert.equal(findGalleryEntry('fishing-bc-2019-black').id, 'fishing-bc-appendix-2024')
})

test('alternate artwork remains accessible without displacing the current designs', () => {
  assert.equal(findGalleryEntry('sunshine-coast-tourism-white').asset.id, 'redrawn-sunshine-coast-signature')
  assert.equal(findGalleryEntry('qualicum-beach-earlier-two-line').id, 'qualicum-beach-earlier-two-line')
  assert.equal(collectionById('collected-municipality-qualicum-beach').cover, 'source-recovered-municipal-qualicum-beach-website-logo')
  assert.equal(collectionById('collected-regional-district-north-okanagan').cover, 'rd-north-okanagan-website')
})

test('all six source downloads contain vector paths and have both theme previews', () => {
  for (const artwork of Object.values(recoveries.additions).flat()) {
    const source = readFileSync(new URL('../../public/' + artwork.file, import.meta.url))
    assert.equal(createHash('sha256').update(source).digest('hex'), artwork.sha256)
    assert.match(source.toString(), /<path\b/)
    assert.doesNotMatch(source.toString(), /<image\b/)
    for (const theme of ['light', 'dark']) {
      const display = collectedDisplay(artwork, theme)
      assert.ok(display?.file, artwork.id + ' ' + theme)
      assert.ok(readFileSync(new URL('../../public/' + display.file, import.meta.url)).length)
    }
  }
})
