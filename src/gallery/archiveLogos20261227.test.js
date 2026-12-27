// The logos found in the Legislative Library's archive (research/identity/archive-logos-2026-12-27).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import register from '../../research/identity/archive-logos-2026-12-27/source-register.json' with { type: 'json' }
import extraction from '../../research/identity/archive-logos-2026-12-27/extraction.json' with { type: 'json' }
import recovery from './archiveLogos20261227.json' with { type: 'json' }
import { allCollectedAssets } from './collectedBodies.js'
import { COLLECTED_DISPLAY } from './collectedDisplay.js'
import { collectionById, entriesOf, findGalleryEntry } from './collections.js'
import { identitySubjectById } from './identityCoverage.js'
import { familyOf, applicationOf } from './logoFamilies.js'
import { indexedCollections, logoChanges } from './galleryModes.js'

const root = new URL('../../', import.meta.url)
const records = [...register.assets, ...Object.values(recovery.additions).flat()]
const held = new Map(allCollectedAssets().map((asset) => [asset.id, asset]))

test('every file is held as extracted, and says what it is', () => {
  assert.deepEqual(records.map(({ id }) => id).sort(), Object.keys(extraction).sort())
  for (const record of records) {
    const bytes = readFileSync(new URL(`public/${record.file}`, root))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), record.sha256, record.id)
    assert.equal(record.sha256, extraction[record.id].sha256, record.id)
    assert.ok(held.has(record.id), `${record.id} is in the gallery`)
    assert.equal(record.reconstruction, false, record.id)
    assert.match(record.sourceUrl, /^https:\/\/digitalcollectionsrepository\.llbc\.leg\.bc\.ca\//, record.id)
    if (!record.isVector) {
      assert.equal(record.format, 'png', record.id)
      continue
    }
    assert.doesNotMatch(bytes.toString('utf8'), /<(?:image|text|foreignObject|script)\b/i, `${record.id} is pure vector`)
    assert.ok(COLLECTED_DISPLAY[record.id]?.light && COLLECTED_DISPLAY[record.id].dark, `${record.id} has display copies`)
  }
})

test('the vectors lead the designs they match, and the files they replace stay selectable', () => {
  for (const [design, vector] of [
    ['c2t2-wave', 'c2t2-2002-navy'], ['hctf-foundation-horizontal', 'hctf-2022-horizontal'],
    ['hctf-foundation-stacked', 'hctf-2023-stacked-white'], ['historical-source-provincial-capital-2014-grey', 'pcc-2012-blue']
  ]) {
    const entry = findGalleryEntry(design)
    assert.equal(entry.asset.id, vector)
    assert.ok(entry.versions.some(({ id }) => id === design) && entry.versions.some(({ id }) => id === `redrawn-${design}`), design)
  }
  const first = (id, era) => collectionById(id).eras.find((each) => each.id === era).entries[0].id
  assert.equal(first('worksafebc', 'wcb-1983'), 'wcb-1999-colour')
  assert.equal(first('icbc', 'icbc-square-sans'), 'icbc-1999-square-sans')
  assert.equal(first('bclc', 'bclc-legacy'), 'bclc-2008-sun-colour')
})

test('only the Pension Corporation’s board decision is an adoption', () => {
  assert.deepEqual(records.filter(({ adoption }) => adoption).map(({ id }) => id), ['bcpc-2000-signature-black'])
  assert.equal(findGalleryEntry('bcpc-2004-05-signature-green').years, 'Adopted 1 April 2000')
  // The board gives only a year for the hands, so the picture it reprints carries no date of use.
  const hands = findGalleryEntry('wcb-1968-hands')
  assert.equal(hands.asset.useDate, null)
  assert.equal(hands.identity.applicability.kind, 'dated_specimen')
})

test('marks that are not a body’s own logo say so', () => {
  const pork = findGalleryEntry('bc-pork-2019')
  assert.equal(pork.markRole, 'industry')
  assert.equal(identitySubjectById('bc-hog-marketing-commission').state, 'artwork-missing', 'an industry brand is not the commission’s own artwork')
  assert.equal(applicationOf({ id: 'mcc-2001-cover-signature' }).kind, 'report cover')
  assert.ok(entriesOf(collectionById('collected-millennium-line')).some(({ id }) => id === 'millennium-line-2005-rtp2000'))
  // Indigenous artwork is shown as published: a bitmap, with no display copy or redraw.
  const district = findGalleryEntry('shishalh-government-district-2024')
  assert.ok(district.versions.every((asset) => !asset.isVector && !asset.reconstruction && !COLLECTED_DISPLAY[asset.id]))
})

test('BC Rail’s stepped name is one logo in three typefaces', () => {
  const families = ['bcrc-2024-letterhead', 'bcrc-2024-cover-rebuilt', 'bcrc-website-wordmark-rebuilt'].map((id) => familyOf({ id })?.id)
  assert.deepEqual(new Set(families), new Set(['bcrc-stepped-name']))
  const years = logoChanges(indexedCollections()).filter(({ collection }) => collection.id === 'collected-bc-railway-company').map(({ year }) => year)
  assert.ok(!years.includes(2024))
})
