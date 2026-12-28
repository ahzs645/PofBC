import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { armorialExamples, armorialLinks, armsLinkForMark, galleryLinksForArms, indexedInArms } from '../site/armorialLinks.js'
import { holderById, provinceStoryEntries } from '../arms/armsData.js'
import { artworkFamilies, artworkReview, relatedArtwork } from './artworkRelationships.js'
import { collectionById, entriesOf, findGalleryEntry } from './collections.js'
import { movedGalleryPlace } from './movedGalleryPlaces.js'
import { comparisonFor } from './comparisonSources.js'
import { UNSETTLED_LOGOS, logoKeyOf } from './logoFamilies.js'
import impressions from '../../artwork/shared/energy-impressions.json' with { type: 'json' }
import { websiteWordmark } from '../../artwork/shared/website-wordmark.mjs'
import sourceArms from '../../research/identity/arms-variants-2026-11-14/catalogue.json' with { type: 'json' }
import studies from '../../research/identity/arms-review-2026-12-27/imagegen/manifest.json' with { type: 'json' }
import reviews from '../../research/identity/arms-review-2026-12-27/studies.json' with { type: 'json' }
import museum from '../../research/identity/arms-review-2026-12-27/museum.json' with { type: 'json' }

const read = path => readFileSync(new URL('../../' + path, import.meta.url))
const sha = bytes => createHash('sha256').update(bytes).digest('hex')

test('study sheets keep the cited inputs, prompt and review separate from the published artwork', () => {
  assert.deepEqual(Object.keys(studies).sort(), Object.keys(reviews).sort())
  for (const [id, { prompt, originals, study }] of Object.entries(studies)) {
    assert.ok(prompt.trim() && reviews[id].trim() && originals.length, id)
    assert.equal(study.file, 'research/identity/arms-review-2026-12-27/imagegen/' + id + '.png')
    const sheet = read(study.file)
    assert.equal(sha(sheet), study.sha256, id)
    assert.deepEqual([sheet.readUInt32BE(16), sheet.readUInt32BE(20)], [study.width, study.height], id)
    for (const input of originals) {
      assert.notEqual(input.sha256, study.sha256, id)
      assert.equal(sha(read(input.file)), input.sha256, input.file)
    }
  }
  for (const print of museum) {
    const crop = read('research/identity/arms-review-2026-12-27/' + print.file)
    assert.equal(sha(crop), print.sha256, print.file)
    assert.deepEqual([crop.readUInt32BE(16), crop.readUInt32BE(20)], print.rect.slice(2), print.file)
  }
})

test('the black website wordmark retains all 19 lettering paths of the shipping guide', () => {
  const id = 'source-expanded-bc-cannabis-wholesale-website-logo'
  const entry = findGalleryEntry(id)
  const svg = read('public/' + entry.asset.file).toString()
  assert.equal(svg, websiteWordmark())
  assert.equal(sha(svg), entry.asset.sha256)
  assert.equal(comparisonFor(entry).original.id, id)
  assert.equal(entry.asset.reconstruction, false)
})

function checkPlace({ view, logos, mark }) {
  assert.equal(view, 'gallery')
  const collection = collectionById(logos)
  assert.ok(collection, logos)
  assert.ok(entriesOf(collection).some(entry => entry.id === mark), logos + ' / ' + mark)
}

test('the arms and gallery links open the relevant card in both directions', () => {
  const story = provinceStoryEntries()
  for (const row of armorialLinks) {
    const { arms: { holder, specimen }, gallery } = row
    checkPlace(gallery)
    const cards = holder === 'british-columbia' ? story : holderById(holder).artwork
    assert.ok(cards.some(card => card.id === specimen), specimen)
    assert.ok(galleryLinksForArms(specimen).includes(row))
    assert.equal(armsLinkForMark(gallery.mark), row)
  }
  for (const { to } of armorialExamples.flatMap(group => group.links)) {
    checkPlace(to)
    assert.ok(indexedInArms(to.mark))
    assert.equal(armsLinkForMark(to.mark), undefined)
  }
})

test('the Energy Commission seal keeps No. 33 inside its own inscription', () => {
  const id = 'energy-commission-seal'
  const entry = findGalleryEntry(id)
  const link = armsLinkForMark(id)
  const master = provinceStoryEntries().find(card => card.number === 33)
  assert.equal(link.arms.specimen, master.id)
  assert.ok(link.shared)
  const svg = readFileSync(new URL('../../public/' + entry.asset.file, import.meta.url), 'utf8')
  const source = sourceArms.entries.find(file => file.id === master.id)
  const original = readFileSync(new URL('../../research/identity/arms-variants-2026-11-14/' + source.imagePath, import.meta.url), 'utf8')
  const paths = xml => [...xml.matchAll(/<path\b[^>]*\bd="([^"]+)"/g)].map(m => m[1])
  const drawing = paths(original)
  assert.ok(drawing.length > 100)
  assert.deepEqual(paths(svg.split('<g aria-label="BRITISH COLUMBIA"')[0]), drawing)
  const letters = [...svg.matchAll(/id="(?:british|energy)-\d+-([A-Z])"/g)].map(m => m[1]).join('')
  assert.equal(letters, 'BRITISHCOLUMBIAENERGYCOMMISSION')
  assert.ok(entry.asset.references.some(({ url }) => url.endsWith('/70421')))
  assert.ok(svg.includes('data-specimen="' + master.id + '"'))
  assert.equal(comparisonFor(entry).original.id, id)
  for (const year of [1973, 1974, 1975]) {
    const proof = impressions.find(v => v.id === id + '-' + year)
    assert.equal(proof.variantOf, id)
    assert.equal(proof.page, 2)
    const report = entry.versions.find(v => v.id === proof.id)
    assert.ok(report, proof.id)
    assert.equal(report.sha256, proof.sha256)
    assert.equal(sha(read('public/' + report.file)), proof.sha256, proof.id)
    assert.deepEqual(report.comparisonFrame, proof.comparisonFrame)
    const pair = comparisonFor(entry, report)
    assert.equal(pair.original, report)
    assert.equal(pair.drawing, entry.asset)
    assert.deepEqual(pair.frame.slice(0, 2), [465, 465])
    assert.ok(pair.frame.every(Number.isFinite))
  }
})

test('all related artwork links lead to a distinct member and respect moved collections', () => {
  for (const { members, part } of artworkFamilies) {
    assert.ok(members.length > 1, part)
    assert.equal(new Set(members.map(m => m.to.mark)).size, members.length, part)
    for (const { to } of members) {
      checkPlace(to)
      const matches = relatedArtwork(to.mark).filter(row => row.part === part)
      assert.equal(matches.length, 1, part)
      assert.deepEqual(matches[0].links, members.filter(item => item.to.mark !== to.mark)
        .map(({ title, to }) => ({ title, to: movedGalleryPlace(to) ?? to })))
    }
  }
})

test('look-alikes have a visible comparison and retain separate catalogue records', () => {
  for (const { entries } of UNSETTLED_LOGOS) {
    assert.equal(new Set(entries.map(id => logoKeyOf(findGalleryEntry(id)))).size, entries.length)
    for (const id of entries) {
      assert.ok(artworkReview(id)?.length, id)
      for (const other of entries.filter(mark => mark !== id)) {
        const family = artworkFamilies.find(group => [id, other].every(mark =>
          group.members.some(member => member.to.mark === mark)))
        assert.ok(family, id + ' → ' + other)
      }
    }
  }
})
