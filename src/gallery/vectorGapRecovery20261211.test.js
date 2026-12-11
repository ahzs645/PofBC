import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import recovery from './vectorGapRecovery20261211.json' with { type: 'json' }
import { RECOVERY_PACKAGES } from './vectorRecovery.js'
import { ALL_COLLECTED_BODIES } from './collectedBodies.js'
import { COLLECTED_BODIES } from './collectedData.js'
import { RECOVERED_IDENTITY_BODIES } from './recoveredIdentityData.js'
import { REGIONAL_DISTRICT_BODIES } from './regionalDistricts.js'
import { collectionById, collectionOfNode, entriesOfNode, findGalleryEntry } from './collections.js'
import { identitySubjectById } from './identityCoverage.js'
import { parseSpecimenDate } from './collectedCollections.js'
import { policeRecordById } from '../police/catalogue.js'

const root = new URL('../../', import.meta.url)
const records = Object.entries(recovery.additions).flatMap(([owner, assets]) => assets.map(asset => ({ owner, asset })))
const bodies = new Map(ALL_COLLECTED_BODIES.map(body => [body.id, body]))
const versionsOf = entry => entry.versions ?? [entry.asset]
const fileBytes = asset => readFileSync(new URL(`public/${asset.file}`, root))
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
const hashPattern = /^[a-f0-9]{64}$/

test('every gap-recovery file matches its source record and checksum', () => {
  assert.ok(records.length > 0)
  assert.ok(RECOVERY_PACKAGES.includes(recovery), 'the reviewed package is integrated')
  assert.equal(new Set(records.map(({ asset }) => asset.id)).size, records.length, 'acquisition IDs are unique')
  for (const { asset } of records) {
    assert.match(asset.file, /^identity-[a-z0-9._/-]+\.svg$/, asset.id)
    assert.ok(!asset.file.split('/').includes('..'), `${asset.id}: file stays within public artwork`)
    assert.equal(asset.format, 'svg', asset.id)
    assert.equal(asset.isVector, true, asset.id)
    assert.equal(asset.containsRaster, false, asset.id)
    assert.equal(asset.reconstruction, false, asset.id)
    assert.match(asset.sha256, hashPattern, asset.id)
    const bytes = fileBytes(asset)
    assert.equal(bytes.length, asset.bytes, `${asset.id}: byte count`)
    assert.equal(sha256(bytes), asset.sha256, `${asset.id}: checksum`)
    for (const key of ['publisher', 'sourceLocator', 'fidelityNote', 'evidenceType', 'dateNote']) {
      assert.ok(typeof asset[key] === 'string' && asset[key].trim(), `${asset.id}: ${key}`)
    }
    for (const key of ['sourceUrl', 'sourcePage', ...(asset.resolvedSourceUrl ? ['resolvedSourceUrl'] : [])]) {
      assert.equal(new URL(asset[key]).protocol, 'https:', `${asset.id}: ${key}`)
    }
    assert.match(asset.observedDate, /^\d{4}-\d{2}-\d{2}$/, `${asset.id}: observation date`)
    for (const sourceHash of [asset.sourceSha256, asset.extraction?.sourceSha256].filter(value => value !== undefined)) {
      assert.match(sourceHash, hashPattern, `${asset.id}: source checksum`)
    }
    if (asset.sourceSha256 && asset.extraction?.sourceSha256) {
      assert.equal(asset.sourceSha256, asset.extraction.sourceSha256, `${asset.id}: source checksum agrees`)
    }
    if (asset.evidenceType === 'native-pdf-vector-extraction') {
      const extraction = asset.extraction
      assert.ok(extraction?.method, `${asset.id}: native-path extraction method`)
      assert.match(extraction.sourceSha256 ?? asset.sourceSha256, hashPattern, `${asset.id}: original PDF checksum`)
      const page = extraction.page ?? extraction.pdfPage
      assert.ok(Number.isInteger(page) && page > 0, `${asset.id}: physical PDF page`)
      assert.equal(extraction.pdfBounds?.length, 4, `${asset.id}: extraction bounds`)
      assert.ok(extraction.pdfBounds.every(Number.isFinite), `${asset.id}: numeric extraction bounds`)
      assert.ok(extraction.pdfBounds[2] > extraction.pdfBounds[0] && extraction.pdfBounds[3] > extraction.pdfBounds[1], `${asset.id}: nonempty extraction bounds`)
    }
  }
})

test('gap-recovery SVGs contain native paths without bitmaps, live text or external resources', () => {
  for (const { asset } of records) {
    const svg = fileBytes(asset).toString('utf8')
    assert.match(svg, /<(?:\w+:)?svg\b[^>]*\bviewBox\s*=/i, asset.id)
    assert.match(svg, /<(?:\w+:)?path\b[^>]*\bd\s*=\s*['"][^'"]+['"]/i, `${asset.id}: drawn path geometry`)
    assert.doesNotMatch(svg, /<(?:\w+:)?(?:image|feImage|text|tspan|textPath|script|foreignObject)\b|\son[a-z]+\s*=/i, `${asset.id}: no raster, live type or active content`)
    assert.doesNotMatch(svg, /data:image\/|@font-face|@import|<!ENTITY\b/i, `${asset.id}: no embedded raster or external dependency`)
    const ids = new Set([...svg.matchAll(/\bid\s*=\s*['"]([^'"]+)['"]/g)].map(match => match[1]))
    const references = [
      ...[...svg.matchAll(/\b(?:href|src)\s*=\s*['"]([^'"]+)['"]/g)].map(match => match[1]),
      ...[...svg.matchAll(/url\(\s*['"]?([^)'"\s]+)['"]?\s*\)/g)].map(match => match[1])
    ]
    for (const reference of references) {
      assert.ok(reference.startsWith('#'), `${asset.id}: external reference ${reference}`)
      assert.ok(ids.has(reference.slice(1)), `${asset.id}: missing local definition ${reference}`)
    }
    const recordedPaths = asset.nativeGeometry?.paths ?? asset.extraction?.nativePaintPaths
    if (recordedPaths !== undefined) {
      // Clip definitions also use <path>; the recorded figure describes painted paths.
      const paths = [...svg.matchAll(/<(?:\w+:)?path\b/gi)].length
      assert.ok(paths >= recordedPaths && recordedPaths > 0, `${asset.id}: recorded geometry is present`)
    }
  }
})

test('every recovered asset is reachable under its own subject and establishes native-vector coverage', () => {
  assert.equal(bodies.size, ALL_COLLECTED_BODIES.length, 'body IDs remain unique')
  for (const { owner, asset } of records) {
    const body = bodies.get(owner)
    assert.ok(body, `${owner}: collected body`)
    assert.equal(body.assets.filter(candidate => candidate.id === asset.id).length, 1, asset.id)
    const entry = findGalleryEntry(asset.id)
    assert.ok(entry, `${asset.id}: direct asset link`)
    assert.equal(entry.owner, owner, asset.id)
    const collection = collectionOfNode(owner)
    assert.ok(collection, `${owner}: collection`)
    assert.ok(entriesOfNode(collection, owner).includes(entry), `${asset.id}: collection reachability`)
    const held = versionsOf(entry).find(candidate => candidate.id === asset.id)
    assert.ok(held, `${asset.id}: selectable source version`)
    assert.equal(held.file, asset.file, `${asset.id}: downloads the recorded source file`)
    assert.equal(held.isVector, true, asset.id)
    assert.equal(held.reconstruction, false, asset.id)
    assert.ok(['published_vector', 'original_supplied', 'extracted_from_official_vector'].includes(entry.identity.provenance), `${asset.id}: native provenance`)
    if (asset.variantOf) {
      const design = body.assets.find(candidate => candidate.id === asset.variantOf)
      assert.ok(design, `${asset.id}: same-owner design`)
      assert.equal(design.variantOf, undefined, `${asset.id}: no variant chain`)
      assert.equal(findGalleryEntry(asset.variantOf), entry, `${asset.id}: existing design link`)
    } else {
      assert.equal(entry.id, asset.id, `${asset.id}: distinct artwork retains its own entry`)
    }
  }
  for (const owner of Object.keys(recovery.additions)) {
    const subject = identitySubjectById(owner)
    assert.ok(subject, `${owner}: registered subject`)
    assert.equal(subject.state, 'native-vector', owner)
    assert.ok(subject.entries.every(entry => entry.owner === owner), `${owner}: no other subject's artwork fills this gap`)
  }
  for (const body of recovery.newBodies ?? []) {
    assert.equal(ALL_COLLECTED_BODIES.filter(candidate => candidate.id === body.id).length, 1, body.id)
    assert.ok(Object.hasOwn(recovery.additions, body.id), `${body.id}: new collection has acquired artwork`)
  }
})

test('the recovery preserves earlier files and IDs while selecting matched native variants', () => {
  const prior = [
    ...[...COLLECTED_BODIES, ...RECOVERED_IDENTITY_BODIES, ...REGIONAL_DISTRICT_BODIES]
      .flatMap(body => (body.assets ?? []).map(asset => ({ owner: body.id, asset }))),
    ...RECOVERY_PACKAGES.filter(pack => pack !== recovery)
      .flatMap(pack => Object.entries(pack.additions ?? {}).flatMap(([owner, assets]) => assets.map(asset => ({ owner, asset }))))
  ].filter(({ owner }) => Object.hasOwn(recovery.additions, owner))
  assert.ok(prior.length > 0, 'earlier holdings provide preservation fixtures')
  for (const { owner, asset: original } of prior) {
    const entry = findGalleryEntry(original.id)
    assert.ok(entry, `${original.id}: earlier URL still resolves`)
    assert.equal(entry.owner, owner, original.id)
    const retained = versionsOf(entry).find(asset => asset.id === original.id)
    assert.ok(retained, `${original.id}: earlier file remains selectable`)
    for (const key of ['id', 'file', 'format', 'sha256', 'bytes', 'isVector']) {
      assert.equal(retained[key], original[key], `${original.id}: preserved ${key}`)
    }
    assert.equal(Boolean(retained.reconstruction), Boolean(original.reconstruction), `${original.id}: provenance remains distinct`)
    if (original.sha256) assert.equal(sha256(fileBytes(retained)), original.sha256, `${original.id}: retained source bytes`)
  }
  for (const [designId, patch] of Object.entries(recovery.assetPatches ?? {})) {
    if (!patch.preferredVector) continue
    const entry = findGalleryEntry(designId)
    assert.equal(entry.id, designId, `${designId}: design ID preserved`)
    assert.equal(entry.asset.id, patch.preferredVector, `${designId}: matched native version leads`)
    assert.equal(findGalleryEntry(patch.preferredVector), entry, `${designId}: version link resolves to design`)
    assert.ok(versionsOf(entry).some(asset => asset.id === designId && !asset.isVector && !asset.reconstruction), `${designId}: published raster remains available`)
  }
})

test('the police badge and wordmark stay distinct and website observations do not become adoption dates', () => {
  const crest = findGalleryEntry('new-westminster-police-official-crest-vector')
  const wordmark = findGalleryEntry('new-westminster-police-official-white-wordmark')
  assert.notEqual(crest, wordmark, 'the wordmark is not a version of the badge')
  assert.equal(crest.asset.darkBackground, false)
  assert.equal(wordmark.asset.darkBackground, true, 'the published white wordmark remains white')
  for (const entry of [crest, wordmark]) {
    assert.equal(entry.identity.provenance, 'published_vector')
    assert.equal(parseSpecimenDate(entry.asset.specimenDate ?? entry.asset.sourceDate), null)
    assert.equal(entry.identity.applicability.kind, 'unknown')
    assert.equal(entry.years, 'Logo dates unestablished')
  }
})

test('police directory artwork links reach their new collections and preserve earlier links', () => {
  for (const id of ['new-westminster-police', 'saanich-police', 'vancouver-police', 'metro-vancouver-transit-police', 'sub-independent-investigations-office']) {
    const record = policeRecordById(id)
    assert.ok(record, id)
    assert.equal(record.artwork.galleryCollection, `collected-${id}`, id)
    const collection = collectionById(record.artwork.galleryCollection)
    assert.ok(collection, `${id}: directory link resolves`)
    assert.ok(entriesOfNode(collection, id).length > 0, `${id}: linked artwork has the service's owner`)
    if (id !== 'sub-independent-investigations-office') assert.equal(record.artwork.armsHolder, id, `${id}: heraldic link retained`)
  }
})
