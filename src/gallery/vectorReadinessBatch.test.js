import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import batch from './vectorReadinessBatch.json' with { type: 'json' }
import acquisitions from '../../research/identity/vector-readiness-2026-11-28/acquisitions.json' with { type: 'json' }
import { ALL_COLLECTED_BODIES } from './collectedBodies.js'
import { ASI_COLLECTION } from './advancedSystemsInstitute.js'
import { TOURISM_PARTNER_BODIES } from './tourismPartners.js'
import { adoptionOf } from './collectedCollections.js'
import { collectionOfNode, entriesOfNode, findGalleryEntry } from './collections.js'
import { identitySubjectById } from './identityCoverage.js'
import { defaultCollectedAsset } from './tileArt.js'

const root = new URL('../../', import.meta.url)
const foundationId = 'pacific-public-health-foundation'
const records = Object.entries(batch.additions).flatMap(([owner, assets]) => assets.map(asset => ({ owner, asset })))
const versionsOf = entry => entry.versions ?? [entry.asset]
const fileBytes = asset => readFileSync(new URL(`public/${asset.file}`, root))
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const expectedIds = [
  'bccdc-foundation-dotted-native-2019', 'pphf-mosaic-colour-official', 'pphf-mosaic-white-official',
  '4vi-2023-native-reverse', 'asi-letterhead-component-reconstruction', 'asi-press-square-component-reconstruction'
].sort()

test('the old and new Foundation identities resolve to one charity, separate from the BCCDC service', () => {
  const foundation = identitySubjectById(foundationId)
  const bccdc = identitySubjectById('sub-bc-centre-for-disease-control')
  assert.ok(foundation && bccdc)
  assert.notEqual(foundation.id, bccdc.id)
  assert.equal(ALL_COLLECTED_BODIES.filter(body => body.id === foundationId).length, 1)
  const collection = collectionOfNode(foundationId)
  const former = findGalleryEntry('bccdc-foundation-dotted-native-2019')
  const current = findGalleryEntry('pphf-mosaic-colour-official')
  assert.equal(former.owner, foundationId)
  assert.equal(current.owner, foundationId)
  const entries = entriesOfNode(collection, foundationId)
  assert.ok(entries.includes(former) && entries.includes(current), 'both branding periods belong to the same collection')
  assert.equal(collection.cover, current.id, 'the historical dotted mark must not replace the current cover')
  assert.equal(current.asset.role, 'current')
  assert.ok(!bccdc.entries.some(entry => [former.id, current.id].includes(entry.id)), 'Foundation artwork must not become BCCDC service artwork')
  assert.ok(foundation.aliases.includes('BCCDC Foundation for Public Health'))
})

test('the current mark displays the 2024 announcement while the former mark remains a 2019 sighting', () => {
  const current = findGalleryEntry('pphf-mosaic-colour-official')
  const former = findGalleryEntry('bccdc-foundation-dotted-native-2019')
  assert.equal(current.years, 'Announced 8 January 2024')
  for (const asset of versionsOf(current)) {
    const event = adoptionOf(asset)
    assert.equal(event.date, '2024-01-08')
    assert.equal(event.verb, 'Announced')
    assert.match(event.source.url, /introducing-pacific-public-health-foundation/)
    assert.match(asset.sourceUrl, /\/2023\/11\//, 'the fixture exercises the misleading upload-directory date')
  }
  assert.equal(adoptionOf(former.asset), undefined)
  assert.equal(former.years, 'Seen 2019')
  assert.equal(former.identity.applicability.kind, 'dated_specimen')
})

test('all six acquired files agree with the independent acquisition manifest and are reachable downloadable versions', () => {
  const manifest = new Map(acquisitions.assets.map(record => [record.asset.id, record]))
  assert.deepEqual(records.map(({ asset }) => asset.id).sort(), expectedIds)
  assert.deepEqual([...manifest.keys()].sort(), expectedIds)
  for (const { owner, asset } of records) {
    const recorded = manifest.get(asset.id)
    assert.equal(recorded.subjectId, owner, asset.id)
    assert.equal(recorded.asset.file, asset.file, asset.id)
    const bytes = fileBytes(asset)
    assert.equal(bytes.length, recorded.asset.bytes, asset.id)
    assert.equal(digest(bytes), recorded.asset.sha256, asset.id)
    assert.equal(asset.sha256, recorded.asset.sha256, asset.id)
    assert.deepEqual(asset.adoption, recorded.asset.adoption, `${asset.id}: date provenance remains in sync`)
    const entry = findGalleryEntry(asset.id)
    assert.ok(entry, `${asset.id}: direct variant link resolves`)
    assert.equal(entry.owner, owner, asset.id)
    assert.ok(entriesOfNode(collectionOfNode(owner), owner).includes(entry), `${asset.id}: reachable from owner collection`)
    const selectable = versionsOf(entry).find(version => version.id === asset.id)
    assert.ok(selectable, asset.id)
    assert.equal(selectable.file, asset.file, `${asset.id}: the selected version downloads its own source file`)
    if (asset.variantOf) assert.equal(findGalleryEntry(asset.variantOf), entry, asset.id)
  }
})

test('4VI uses its published reverse on dark and both ASI layouts open on their matched reconstructions', () => {
  const priorBodies = [ASI_COLLECTION, ...TOURISM_PARTNER_BODIES]
  for (const id of ['4vi-2022', 'asi-letterhead', 'asi-press-square']) {
    const original = priorBodies.flatMap(body => body.assets ?? []).find(asset => asset.id === id)
    assert.ok(original, `${id}: original fixture`)
    const entry = findGalleryEntry(id)
    assert.equal(entry.id, id)
    const asiVector = `${id}-component-reconstruction`
    assert.equal(defaultCollectedAsset(entry, 'light').id, id === '4vi-2022' ? 'redrawn-4vi-2022' : asiVector)
    assert.equal(defaultCollectedAsset(entry, 'dark').id, id === '4vi-2022' ? '4vi-2023-native-reverse' : asiVector)
    const retained = versionsOf(entry).find(asset => asset.id === id)
    assert.equal(retained.file, original.file, id)
    assert.equal(retained.sha256, original.sha256, id)
    assert.equal(digest(fileBytes(retained)), original.sha256, id)
    assert.equal(retained.isVector, false, `${id}: the published raster is still labelled raster`)
    assert.notEqual(retained.reconstruction, true, `${id}: original evidence must remain distinguished from its reconstruction`)
  }
  assert.equal(findGalleryEntry('4vi-2022').label, '4VI four waves signature', 'the mark title identifies 4VI, not the source publisher')
})

test('ASI reconstructions preserve the eight source contours and remain explicitly reconstructed versions', () => {
  const paths = svg => [...svg.matchAll(/<(?:\w+:)?path\b[^>]*\sd=(['"])(.*?)\1/gs)].map(match => match[2])
  const native = readFileSync(new URL('public/identity-collected/advanced-systems-institute-of-bc/exchange-square-2000.svg', root), 'utf8')
  const nativePaths = paths(native)
  assert.equal(nativePaths.length, 8)
  for (const { asset } of records.filter(({ owner }) => owner === ASI_COLLECTION.id)) {
    assert.equal(asset.reconstruction, true)
    assert.equal(asset.provenance, 'reconstructed')
    assert.match(asset.versionLabel, /Reconstruction/)
    const svg = fileBytes(asset).toString('utf8')
    assert.deepEqual(paths(svg), nativePaths, `${asset.id}: no substituted font or retraced contour may replace native d strings`)
    const matrices = [...svg.matchAll(/transform="matrix\(([^)]+)\)"/g)].map(match => match[1].split(',').map(Number))
    assert.equal(matrices.length, 8)
    for (const matrix of matrices) assert.equal(matrix[0], -matrix[3], `${asset.id}: uniform scales retain native proportions`)
  }
})

test('the new SVGs require neither raster content, external resources nor live fonts', () => {
  for (const { asset } of records) {
    const svg = fileBytes(asset).toString('utf8')
    assert.match(svg, /<svg\b/, asset.id)
    assert.doesNotMatch(svg, /<(?:\w+:)?(?:image|feImage|text|tspan|textPath|script|foreignObject)\b/i, asset.id)
    assert.doesNotMatch(svg, /\bfont-family\s*[:=]|@font-face|data:image\//i, asset.id)
    for (const match of svg.matchAll(/(?:href|xlink:href)\s*=\s*['"]([^'"]+)['"]/g)) assert.ok(match[1].startsWith('#'), `${asset.id}: external href`)
    const ids = new Set([...svg.matchAll(/\bid=['"]([^'"]+)['"]/g)].map(match => match[1]))
    for (const match of svg.matchAll(/url\(\s*['"]?([^)'"\s]+)['"]?\s*\)/g)) {
      assert.ok(match[1].startsWith('#'), `${asset.id}: external CSS resource`)
      assert.ok(ids.has(match[1].slice(1)), `${asset.id}: missing clip or paint definition ${match[1]}`)
    }
  }
})
