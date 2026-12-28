import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import records from './publicationArtwork.json' with { type: 'json' }
import { publicationDesigns } from './publicationArtwork.js'
import { identitySubjectById } from './identityCoverage.js'
import { collectionById, findGalleryEntry } from './collections.js'
import { tileArt } from './tileArt.js'
import { gallerySections } from './gallerySearch.js'

const file = path => readFileSync(new URL('../../public/' + path, import.meta.url))

test('the archive opens the actual designs in each owner’s collection, retaining earlier holdings', () => {
  const indexed = new Set(gallerySections('').flatMap(s => s.collections.map(c => c.id)))
  assert.equal(new Set(records.map(record => record.id)).size, 23)
  assert.equal(new Set(publicationDesigns).size, 31)
  assert.deepEqual(publicationDesigns.slice(0, 4), [
    'fisheries-renewal-colour', 'cnc-broad-monogram', 'ppsec-tree', 'pctia-tree'
  ])
  assert.equal(collectionById('collected-college-of-new-caledonia').cover, 'recovered-official-college-of-new-caledonia-vector')
  const found = []
  for (const record of records) {
    const subject = identitySubjectById(record.id)
    const collection = collectionById('collected-' + record.id)
    assert.ok(subject.hasArtwork && indexed.has(collection.id), record.id)
    for (const asset of record.assets) {
      const id = asset.variantOf ?? asset.id
      const entry = findGalleryEntry(id)
      assert.ok(collection.entries.includes(entry) && subject.entries.includes(entry), id)
      const original = (entry.versions ?? [entry.asset]).find(v => v.id === asset.id)
      assert.equal(original.file, asset.file)
      assert.ok(asset.sourceUrl.startsWith('https://') && asset.publisher && asset.sourceLocator, asset.id)
      assert.equal(asset.adoption, undefined)
      assert.equal(createHash('sha256').update(file(asset.file)).digest('hex'), asset.sha256, asset.id)
      if (asset.isVector) assert.doesNotMatch(file(asset.file).toString(), /<image\b|data:image/i)
      if (!asset.variantOf) found.push(asset.id)
    }
  }
  assert.deepEqual(found.sort(), [...publicationDesigns].sort())
})

test('preliminary drawings stay paired with the published images and cannot displace a source vector', () => {
  let preliminary = 0
  const replaced = []
  for (const id of publicationDesigns) {
    const entry = findGalleryEntry(id)
    const { asset } = entry
    assert.ok(asset.isVector && !asset.containsRaster, id)
    if (asset.reconstruction) {
      if (asset.preliminary) {
        preliminary++
        assert.equal(asset.versionLabel, 'Preliminary drawing')
      } else {
        assert.equal(id, 'energy-commission-seal')
        assert.equal(asset.versionLabel, 'SVG reconstruction')
        assert.match(asset.notes, /No\. 33/)
      }
      assert.ok(entry.versions.some(v => v.id === asset.derivedFrom && !v.isVector), id)
      assert.ok(!entry.versions.some(v => v.isVector && !v.reconstruction), id)
      const bytes = file(asset.file)
      assert.equal(createHash('sha256').update(bytes).digest('hex'), asset.sha256)
      assert.match(bytes.toString(), /<path\b/)
      assert.doesNotMatch(bytes.toString(), /<image\b|<text\b|data:image|<script\b/i)
    } else {
      assert.ok(!asset.preliminary, id)
      if (entry.versions?.some(v => v.preliminary)) replaced.push(id)
    }
    for (const theme of ['light', 'dark']) {
      const path = tileArt(entry, theme, { cover: true }).match(/src="\/?([^"]+\.svg)"/)?.[1]
      assert.ok(path && file(path).length, id + ' ' + theme)
    }
  }
  const published = {
    'agriculture-classroom-book': 'agriculture-classroom-book-annual-report',
    'agriculture-council-landscape': 'agriculture-council-landscape-farmer-id',
    'c2t2-wave': 'c2t2-2002-navy',
    'childrens-commission-figures': 'childrens-commission-figures-blue',
    'fisheries-renewal-black': 'fisheries-renewal-black-1998',
    'hctf-foundation-horizontal': 'hctf-2022-horizontal',
    'hctf-foundation-stacked': 'hctf-2023-stacked-white',
    'multicultural-council-outline': 'multicultural-council-outline-2008',
    'wali-mosaic': 'wali-mosaic-inspection',
    'wcat-upright': 'wcat-upright-reverse'
  }
  assert.deepEqual(replaced.sort(), Object.keys(published).sort())
  assert.equal(preliminary, 7)
  for (const [id, master] of Object.entries(published)) {
    const { asset, versions } = findGalleryEntry(id)
    assert.equal(asset.id, master)
    assert.equal(asset.variantOf, id)
    assert.ok(versions.some(v => v.id === id && !v.isVector), id)
    assert.ok(versions.some(v => v.id === 'redrawn-' + id && v.preliminary), id)
  }
  for (const [id, extra] of [['hctf-foundation-horizontal', 'plan'], ['hctf-foundation-stacked', 'quality-waters']]) {
    assert.ok(findGalleryEntry(id).versions.some(v => v.id === id + '-' + extra && v.isVector && !v.reconstruction))
  }
  assert.equal(findGalleryEntry('bccat-initials').asset.id, 'bccat-initials-vector')
  assert.notEqual(findGalleryEntry('ppsec-tree').asset.sha256, findGalleryEntry('pctia-tree').asset.sha256)
})
