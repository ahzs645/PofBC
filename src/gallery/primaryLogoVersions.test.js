import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { findGalleryEntry } from './collections.js'
import { COLLECTED_DISPLAY } from './collectedDisplay.js'
import drawings from './rasterReconstructions.json' with { type: 'json' }
import reviewed from './primaryLogoVersions.json' with { type: 'json' }
import { RECOVERY_PACKAGES } from './vectorRecovery.js'
import { RECOVERED_IDENTITY_BODIES } from './recoveredIdentityData.js'

const readPublic = (file) => readFileSync(new URL(`../../public/${file}`, import.meta.url))

test('primary-logo variants preserve the gallery design IDs, published sources, and provenance', () => {
  for (const [id, record] of Object.entries(reviewed)) {
    const entry = findGalleryEntry(id)
    const variant = record.asset
    // A lead whose vector was later extracted and held keeps its raster as a version, upgraded
    // only by that held file (vectorRecovery.js), never by the lead's link.
    const held = RECOVERY_PACKAGES.flatMap((pack) => Object.values(pack.additions ?? {}).flat())
      .find((asset) => asset.id === entry.asset.id && asset.variantOf === id)
    if (!variant && held) {
      assert.equal(entry.id, id)
      assert.ok(entry.versions.some((source) => source.id === id && source.isVector === false), id)
      assert.equal(entry.identity.provenance, 'extracted_from_official_vector')
      for (const source of record.alsoSeen) assert.ok(entry.versions.find((source) => source.id === id).alsoSeen.includes(source))
      continue
    }
    if (!variant) {
      const published = entry.versions?.find((asset) => asset.id === id) ?? entry.asset
      assert.equal(published.id, id)
      // A citation-only record can describe an existing publisher SVG (e.g. Ashcroft).
      // Compare with the published source asset, not the citation or the displayed result.
      const original = RECOVERED_IDENTITY_BODIES.flatMap((body) => body.assets).find((asset) => asset.id === id)
      if (original) assert.equal(published.file, original.file, id)
      if (drawings[id]) {
        assert.deepEqual(entry.versions.map((v) => v.id), [`redrawn-${id}`, id])
        assert.equal(entry.asset.reconstruction, true)
        assert.equal(entry.identity.provenance, 'reconstructed')
      } else {
        assert.equal(entry.versions, undefined)
        assert.equal(entry.identity.provenance, original?.isVector ? 'published_vector' : 'published_raster', id)
      }
      for (const source of record.alsoSeen) assert.ok(published.alsoSeen.includes(source))
      continue
    }
    assert.equal(entry.id, id)
    assert.ok(entry.versions.some((source) => source.id === id && source.sourcePage && source.isVector === false))
    assert.equal(findGalleryEntry(variant.id), entry)
    if (id === 'source-expanded-bc-cannabis-wholesale-website-logo') {
      assert.equal(entry.asset.id, 'bc-cannabis-wholesale-guide-web-margins')
      assert.equal(entry.identity.provenance, 'extracted_from_official_vector')
      assert.equal(variant.id, 'bc-cannabis-wholesale-2022-green-vector')
      assert.ok(entry.versions.some(v => v.id === 'redrawn-' + id && v.reconstruction))
      assert.equal(entry.versions.find(v => v.id === id).preferredVector, entry.asset.id)
      continue
    }
    assert.equal(entry.asset.id, record.preferred ?? (drawings[id] ? 'redrawn-' + id : id))
    if (record.preferred) {
      assert.equal(entry.identity.provenance, 'third_party_reconstruction')
      assert.equal(variant.reconstruction, true)
    } else {
      assert.equal(entry.identity.provenance, drawings[id] ? 'reconstructed' : 'published_raster')
      if (drawings[id]) assert.equal(entry.asset.derivedFrom, drawings[id].sourceId)
      if (variant.reconstruction) {
        assert.equal(variant.provenance, 'third_party_reconstruction')
        assert.equal(variant.derivedFrom, id)
      } else {
        assert.equal(variant.evidenceType, 'native-pdf-vector-extraction')
        assert.match(variant.sourcePage, /#page=2$/)
      }
    }
  }
})

test('source and generated display SVGs are self-contained vector geometry', () => {
  for (const { asset } of Object.values(reviewed).filter(({ asset }) => asset)) {
    const source = readPublic(asset.file)
    assert.equal(source.length, asset.bytes)
    assert.equal(createHash('sha256').update(source).digest('hex'), asset.sha256)
    const display = COLLECTED_DISPLAY[asset.id]
    assert.ok(display, asset.id)
    for (const file of [asset.file, display.light.file, display.dark.file]) {
      const svg = readPublic(file).toString()
      assert.match(svg, /<svg\b[^>]+viewBox=/)
      assert.match(svg, /<(?:path|circle)\b/)
      assert.doesNotMatch(svg, /<(?:image|feImage|text|script|foreignObject)\b|\son\w+\s*=|data:image\//i)
    }
  }
})

test('official PDF leads link to their verified page without upgrading a raster', () => {
  // Vancouver's guide is now held as extracted paths (vancouverVisualStandards.test.js); its link stays.
  const vancouver = findGalleryEntry('source-recovered-municipal-vancouver-website-logo')
  assert.equal(vancouver.asset.id, 'vancouver-emblem-2006-colour')
  assert.match(vancouver.brandGuidelines.url, /#page=5$/)
  assert.match(findGalleryEntry('rd-thompson-nicola-horizontal').brandGuidelines.url, /#page=5$/)
  assert.match(findGalleryEntry('sd79-full-colour-landscape-2022').brandGuidelines.url, /#page=11$/)
})

test('Richmond’s held heron design uses the 2008 council vote and current wayfinding reference', () => {
  const richmond = findGalleryEntry('municipal-richmond-strategic-plan-highlights')
  assert.equal(richmond.identity.applicability.kind, 'documented_adoption')
  assert.equal(richmond.years, 'Adopted 9 June 2008')
  assert.match(richmond.identity.applicability.note, /excluding the proposed Soar Beyond slogan/)
  assert.match(richmond.brandGuidelines.url, /#page=68$/)
  assert.equal(findGalleryEntry('source-municipal-richmond-website-logo'), richmond)
})
