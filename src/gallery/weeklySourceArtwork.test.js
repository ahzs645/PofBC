import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { collectionById, entriesOf, findGalleryEntry } from './collections.js'
import { collectedDisplay, tileArt } from './tileArt.js'
import { identitySubjectById } from './identityCoverage.js'

const assets = {
  'source-recovered-municipal-midway-website-logo': ['midway-council-agenda-dark-vector', 'midway-council-agenda-white-reconstruction'],
  'source-recovered-municipal-telkwa-website-logo': ['telkwa-2014-profile-black-vector', 'telkwa-2022-guide-white-vector'],
  'vector-bcib-2025-tagline-reversed-source-vector': ['bcib-2025-tagline-colour-source-vector'],
}
const file = (path) => readFileSync(new URL(`../../public/${path}`, import.meta.url))
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex')

function checkSource(asset, reconstruction = false) {
  assert.equal(asset.format, 'svg')
  assert.equal(asset.isVector, true)
  assert.equal(asset.reconstruction, reconstruction)
  assert.match(asset.sourcePage, /^https:\/\/.+#page=\d+$/)
  const bits = file(asset.file)
  assert.equal(bits.length, asset.bytes)
  assert.equal(sha(bits), asset.sha256)
  assert.doesNotMatch(bits.toString(), /<(image|text|script)\b/)
  for (const theme of ['light', 'dark']) {
    const preview = collectedDisplay(asset, theme)
    assert.ok(preview?.aspect > 0, `missing ${theme} preview for ${asset.id}`)
    assert.match(file(preview.file).toString(), /<svg\b/)
  }
}

test('new source vectors are selectable on the original design URLs and have both theme previews', () => {
  for (const [id, versions] of Object.entries(assets)) {
    const entry = findGalleryEntry(id)
    assert.ok(entry.versions.some((version) => version.id === id))
    for (const variant of versions) {
      const version = entry.versions.find(({ id: seen }) => variant === seen)
      assert.equal(version.variantOf, id)
      checkSource(version, variant.endsWith('-reconstruction'))
    }
  }
  const telkwa = findGalleryEntry('source-recovered-municipal-telkwa-website-logo')
  assert.equal(telkwa.asset.id, 'telkwa-2014-profile-black-vector')
  assert.match(tileArt(telkwa, 'dark'), /telkwa-2022-guide-white-vector/)
  const midway = findGalleryEntry('source-recovered-municipal-midway-website-logo')
  assert.equal(midway.asset.id, 'midway-council-agenda-white-reconstruction')
  assert.equal(midway.versions.find(v => v.id === midway.id).format, 'png')
  const altered = midway.versions.find(({ reconstruction }) => reconstruction)
  assert.match(altered.versionLabel, /colour reconstruction/)
  assert.match(altered.colourReferenceUrl, /^https:\/\/midwaybc\.ca\//)
})

test('the 1995 Fund artwork has its own historical collection, not the Foundation’s current identity', () => {
  const body = collectionById('collected-habitat-conservation-trust-fund')
  const entries = entriesOf(body)
  assert.equal(entries.length, 1)
  assert.equal(entries[0].asset.role, 'historical')
  assert.equal(entries[0].asset.specimenDate, '1995-03')
  checkSource(entries[0].asset)
})

test('source-linked checks do not convert raster specimens or assert new adoption dates', () => {
  for (const [id, href] of [
    ['source-recovered-municipal-osoyoos-website-logo', /15023/],
    ['source-recovered-municipal-invermere-website-logo', /budget-booklet/],
  ]) {
    const entry = findGalleryEntry(id)
    const original = entry.versions.find((v) => v.id === id)
    assert.equal(original.isVector, false, id)
    assert.ok(original.alsoSeen.some(({ source }) => href.test(source)))
    assert.equal(entry.asset.reconstruction, true)
    assert.notEqual(entry.identity.applicability.kind, 'documented_adoption')
  }
})

test('the added register records distinguish original vectors from print images', () => {
  const board = identitySubjectById('passenger-transportation-board')
  assert.equal(board.state, 'native-vector')
  assert.equal(board.entries.length, 2)
  const current = board.entries.find((x) => x.id === 'ptb-current-colour-vector')
  const former = board.entries.find((x) => x.id === 'ptb-passenger-2014-15-vector')
  assert.ok(current && former)
  checkSource(current.asset)
  checkSource(former.asset)

  const mfa = identitySubjectById('municipal-finance-authority')
  assert.equal(mfa.entries.length, 2)
  const ribbon = mfa.entries.find((x) => x.id === 'mfabc-current-ribbon-raster')
  assert.equal(ribbon.asset.reconstruction && ribbon.asset.isVector, true)
  assert.equal(ribbon.asset.derivedFrom, ribbon.id)
  assert.equal(ribbon.versions.find((file) => file.id === ribbon.id).isVector, false)
  checkSource(mfa.entries.find((x) => x.id === 'mfabc-2010-script-vector').asset)
  for (const id of ['merit-commissioner', 'health-quality-bc']) {
    const subject = identitySubjectById(id)
    assert.equal(subject.state, 'native-vector')
    assert.equal(subject.entries.length, 1)
  }
  const trust = identitySubjectById('habitat-conservation-trust-foundation')
  // Its reports' vectors were found later (research/identity/archive-logos-2026-12-27).
  assert.equal(trust.state, 'native-vector')
  assert.equal(trust.entries.length, 2)
  for (const { id, asset, versions } of trust.entries) {
    assert.equal(asset.isVector, true)
    assert.equal(asset.reconstruction, false)
    assert.equal(asset.variantOf, id)
    assert.ok(versions.some(item => item.id === id && !item.isVector))
    assert.ok(versions.some(item => item.reconstruction && item.derivedFrom === id))
  }
})

test('Osoyoos keeps its current raster and adds the larger earlier print as a version', () => {
  const id = 'source-recovered-municipal-osoyoos-website-logo'
  const entry = findGalleryEntry(id)
  assert.equal(entry.asset.id, `redrawn-${id}`)
  assert.ok(entry.versions.some((v) => v.id === id && !v.isVector))
  const print = entry.versions.find((x) => x.id === 'osoyoos-2008-report-original-raster')
  assert.equal(print.isVector, false)
  assert.deepEqual(print.dimensions, { width: 1800, height: 531 })
  assert.equal(sha(file(print.file)), print.sha256)
})
