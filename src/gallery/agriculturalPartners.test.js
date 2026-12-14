import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { AGRICULTURAL_PARTNER_BODIES } from './agriculturalPartners.js'
import { COLLECTIONS_ON_SHELF, findGalleryEntry } from './collections.js'
import { IDENTITY_COVERAGE, INVERSE_RELATION_LABELS, relationsOf } from './identityCoverage.js'
import { tileArt } from './tileArt.js'

test('program delivery partners keep independent owners, and related organizations retain evidence leads', () => {
  const subjects = IDENTITY_COVERAGE.filter((subject) => subject.family === 'agricultural-partners')
  assert.equal(subjects.length, 9)
  const holdings = subjects.filter((subject) => subject.hasArtwork)
  assert.equal(holdings.length, 6)
  for (const subject of holdings) {
    assert.equal(subject.graphNode, null)
    assert.equal(subject.collections.length, 1)
    assert.ok(COLLECTIONS_ON_SHELF('partners').includes(subject.collections[0]))
    assert.ok(subject.entries.every((entry) => entry.owner === subject.id))
    assert.ok(subject.entries.some((entry) => (entry.versions ?? [entry.asset]).some((version) => !version.isVector)))
  }
  for (const id of ['iaf-field-monogram', 'ardcorp-field-furrows']) {
    const cover = findGalleryEntry(id)
    assert.equal(cover.asset.format, 'svg')
    for (const theme of ['light', 'dark']) {
      assert.match(tileArt(cover, theme, { cover: true }), /src="[^"]+\.svg"/)
    }
  }
  assert.ok(subjects.filter((subject) => !subject.hasArtwork).every((subject) => subject.state === 'source-located'))
  assert.equal(holdings[0].collections[0].cover, 'iaf-field-monogram')
  const handover = relationsOf(holdings[0]).incoming.find((relation) => relation.type === 'transferred-operations-to')
  assert.equal(handover.subject, holdings[1].id)
  assert.equal(INVERSE_RELATION_LABELS[handover.type], 'Received operations from')
  const bcVqa = holdings.find(({ id }) => id === 'bc-vqa')
  assert.equal(bcVqa.collections[0].cover, 'bc-vqa-glass')
  const glass = findGalleryEntry('bc-vqa-glass')
  assert.equal(glass.asset.id, 'redrawn-bc-vqa-glass')
  assert.equal(glass.asset.reconstruction, true)
  assert.deepEqual(glass.versions.map(({ id }) => id), ['redrawn-bc-vqa-glass', 'bc-vqa-glass', 'bc-vqa-glass-monochrome-2019'])
  assert.equal(findGalleryEntry('bc-vqa-glass-monochrome-2019'), glass)
  assert.equal(glass.label, 'BC VQA wineglass and expanded name')
  assert.equal(relationsOf(bcVqa).outgoing.find(({ type }) => type === 'operated-by').target.id, 'british-columbia-wine-authority')
  const anniversary = findGalleryEntry('bc-vqa-30th-colour')
  assert.equal(anniversary.markRole, 'commemorative')
  assert.deepEqual(anniversary.versions.map(({ id }) => id), ['bc-vqa-30th-colour', 'bc-vqa-30th-white'])
})

test('source artwork keeps its recorded digest and distinct raster and vector formats', () => {
  const assets = AGRICULTURAL_PARTNER_BODIES.flatMap((body) => body.assets)
  for (const asset of assets) {
    const bytes = readFileSync(new URL('../../public/' + asset.file, import.meta.url))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), asset.sha256, asset.id)
    if (asset.isVector) {
      assert.equal(asset.format, 'svg')
      assert.doesNotMatch(bytes.toString(), /<(image|text)\b/i, asset.id)
    } else if (asset.format === 'webp') {
      assert.equal(bytes.subarray(8, 12).toString(), 'WEBP', asset.id)
    } else {
      assert.equal(asset.format, 'png')
      assert.equal(bytes.subarray(1, 4).toString(), 'PNG', asset.id)
    }
  }
})
