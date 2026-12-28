import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { badgeArms } from '../../artwork/shared/badge-arms.mjs'
import specs from '../../artwork/shared/badge-arms.json' with { type: 'json' }
import { fireDepartmentById } from '../fire/departments.js'
import { fireArtwork, fireEmblemsForArms, fireEmblemsForMark, linksForFireEmblem } from '../site/fireArtwork.js'
import { holderById } from '../arms/armsData.js'
import { POLICE_LOGOS } from '../police/artwork.js'
import { collectionById, entriesOf, findGalleryEntry } from './collections.js'
import { comparisonFor } from './comparisonSources.js'
import { collectedDetailPreview, tileArt } from './tileArt.js'

test('links from fire emblems identify the exact gallery mark, civic arms or police record', () => {
  const ids = new Set()
  for (const { emblem, links } of fireArtwork) {
    const { fire, specimen } = emblem.to
    assert.ok(!ids.has(specimen), specimen)
    ids.add(specimen)
    const logo = fireDepartmentById(fire)?.logos.find(file => file.id === specimen)
    assert.ok(logo, specimen)
    assert.equal(linksForFireEmblem(specimen), links)
    for (const { to } of links) {
      if (to.view === 'arms') {
        assert.ok(holderById(to.holder).artwork.some(a => a.id === to.specimen), to.specimen)
        assert.ok(fireEmblemsForArms(to.specimen).includes(emblem), to.specimen)
        continue
      }
      if (to.view === 'police') {
        assert.ok(POLICE_LOGOS.has(to.police), to.police)
        continue
      }
      assert.equal(to.view, 'gallery')
      assert.ok(entriesOf(collectionById(to.logos)).some(entry => entry.id === to.mark), to.mark)
      assert.ok(fireEmblemsForMark(to.mark).includes(emblem), to.mark)
    }
  }
  const crest = findGalleryEntry('district-of-port-hardy-crest')
  assert.ok(crest.asset.preliminary)
  const source = fireDepartmentById('port-hardy-fire-rescue').logos.find(item => item.id === 'port-hardy-fire-rescue-crest')
  assert.equal(comparisonFor(crest).original.publisher, 'District of Port Hardy')
  const badge = crest.versions.find(asset => asset.file === source.file)
  const fromBadge = comparisonFor(crest, badge)
  assert.equal(fromBadge.original.file, source.file)
  assert.equal(fromBadge.drawing, crest.asset)
  assert.deepEqual(fromBadge.crop.rect, [175, 184, 180, 162])
  assert.deepEqual(fromBadge.frame.slice(0, 2), [180, 162])
})

test('the isolated arms are the original vector selections on the badge canvas', () => {
  for (const spec of specs) {
    const { asset, svg } = badgeArms(spec)
    const entry = findGalleryEntry(spec.id)
    assert.equal(entry.asset.id, asset.id)
    assert.ok(entry.asset.isVector && !entry.asset.reconstruction && !entry.asset.containsRaster)
    assert.equal(entry.asset.sha256, asset.sha256)
    assert.equal(readFileSync(new URL('../../public/' + asset.file, import.meta.url), 'utf8'), svg)
    const pair = comparisonFor(entry)
    const source = fireEmblemsForMark(spec.id).find(item => item.to.specimen === spec.badge)
    assert.equal(pair.original.id, source.to.specimen)
    const badge = fireDepartmentById(source.to.fire).logos.find(item => item.id === spec.badge)
    assert.equal(pair.original.file, badge.file)
    assert.equal(badge.sha256, spec.sha256)
    assert.deepEqual(pair.crop, asset.badgeDetail.crop)
    const [left, top, width, height] = pair.crop.rect
    assert.ok(left >= 0 && top >= 0 && left + width <= pair.crop.width && top + height <= pair.crop.height)
    assert.deepEqual(pair.frame, [width, height, 0, 0, width, height])
    for (const theme of ['light', 'dark']) {
      const preview = collectedDetailPreview(entry.asset, theme)
      assert.ok(tileArt(entry, theme).includes(preview.file), spec.id)
      const copy = readFileSync(new URL('../../public/' + preview.file, import.meta.url), 'utf8')
      assert.equal(copy.slice(copy.indexOf('<g id="arms"')), svg.slice(svg.indexOf('<g id="arms"')))
      if (spec.ground) assert.ok(copy.includes('fill="' + spec.ground + '"'))
    }
  }
})
