import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { Resvg } from '@resvg/resvg-js'
import { COLLECTIONS_ON_SHELF, entriesOf, findGalleryEntry } from './collections.js'
import { renderReconstructionSvg } from './renderSupplied.js'
import { onPage, tileArt } from './tileArt.js'
import { EVENTS } from '../events/events.js'
import { loadInitiative } from '../initiatives/initiatives.js'
import { gallerySections } from './gallerySearch.js'
import { identitySubjectById } from './identityCoverage.js'

for (const [shelf, id, folder, versions] of [
  ['events', 'bc-centenary-1958', 'bc-centenary-1958', ['black', 'gold', 'colour']],
  ['initiatives', 'bc-handle-with-care', 'handle-with-care', ['stacked', 'horizontal']]
]) {
  const entry = findGalleryEntry(id)

  test(`${id} opens as one mark on the ${shelf} shelf with a cover for either theme`, () => {
    const collection = COLLECTIONS_ON_SHELF(shelf).find((each) => each.id === id)
    assert.deepEqual(entriesOf(collection), [entry])
    assert.equal(collection.cover, entry.id)
    assert.equal(entry.identity.provenance, 'reconstructed')
    assert.deepEqual(entry.variants.map((variant) => variant.id), versions)
    assert.ok(onPage(entry))
    assert.match(tileArt(entry, 'light'), /fill="#000000"/)
    assert.match(tileArt(entry, 'dark'), /fill="#ffffff"/)
  })

  test(`${id} downloads the standalone drawings without bitmap, type or external dependencies`, () => {
    for (const variant of entry.variants) {
      const title = `${entry.label} — ${variant.label}`
      const { svg } = renderReconstructionSvg(variant, { title })
      const file = new URL(`../../artwork/${shelf}/${folder}/${id}-${variant.id}.svg`, import.meta.url)
      assert.equal(readFileSync(file, 'utf8').trim(), svg, 'Refresh with node scripts/build-gallery-reconstructions.mjs')
      assert.match(svg, /<path /)
      assert.doesNotMatch(svg, /<(?:image|text|script|style|foreignObject|use)\b|href=|currentColor|url\(/i)
      const { width, height, pixels } = new Resvg(svg, { fitTo: { mode: 'width', value: 400 } }).render()
      assert.equal(width, 400)
      assert.ok(height > 0 && pixels.some((value, i) => i % 4 === 3 && value > 0), title)
      assert.equal(pixels[3], 0, 'The top left corner should be clear')
    }
  })
}

test('the centenary prints have distinct lettering and the undated emblem keeps its colours', () => {
  const [black, gold, colour] = findGalleryEntry('bc-centenary-1958').variants
  for (const print of [black, gold]) {
    for (const part of ['initials', '1858', '1958']) assert.ok(print.body.includes(`data-part="${part}"`))
  }
  assert.match(black.body, /data-part="centenary"/)
  assert.doesNotMatch(gold.body, /data-part="centenary"/)
  assert.match(gold.body, /data-part="waves"/)
  assert.doesNotMatch(colour.body, /data-part="(?:initials|1858|1958|centenary)"/)
  assert.equal(renderReconstructionSvg(colour, { ink: 'red' }).svg, renderReconstructionSvg(colour).svg)
})

test('one ink changes both outlines and solids, with independent paper and margins', () => {
  const gold = findGalleryEntry('bc-centenary-1958').variants[1]
  const { svg, view } = renderReconstructionSvg(gold, { ink: '#123', background: '#fff', clearSpace: 0.25, width: 800 })
  assert.match(svg, /fill="#112233"/)
  assert.match(svg, /stroke="#112233"/)
  assert.doesNotMatch(svg, /#b37b14/)
  assert.match(svg, /<rect [^>]*fill="#fff"/)
  assert.equal(view.height, 1.5 * gold.viewBox[3])
  assert.match(svg, /width="800"/)
  assert.doesNotMatch(renderReconstructionSvg(gold, { ink: '"><script/>' }).svg, /<script/)
})

test('the Centenary in Events opens the same registered reconstruction as the Logos card', () => {
  const event = EVENTS.find(({ id }) => id === 'bc-centenary-1958')
  const [events] = gallerySections('events')
  assert.ok(events.collections.some(({ id }) => id === event.id))
  assert.equal(identitySubjectById(event.id).state, 'reconstruction')
  assert.equal(event.artwork.gallery.mark, event.id)
  assert.equal(event.place.event, event.id)
  assert.match(readFileSync(new URL(event.artwork.pdf), 'latin1'), /^%PDF/)
  const [black] = findGalleryEntry(event.id).variants
  assert.equal(readFileSync(new URL(event.artwork.svg), 'utf8').trim(),
    renderReconstructionSvg(black, { title: event.title + ' — Black' }).svg)
})

test('Handle with care has two sourced initiative records and the same SVGs in Logos', async () => {
  const detail = await loadInitiative('bc-handle-with-care')
  const { records } = detail.sections.find(({ id }) => id === 'marks')
  assert.equal(identitySubjectById(detail.id).state, 'reconstruction')
  assert.deepEqual(records.map(({ id }) => id), ['stacked', 'horizontal'])
  assert.ok(detail.relatedLinks.some(({ to }) => to.view === 'gallery' && to.mark === detail.id))
  for (const { image } of records) {
    assert.equal(image.evidenceType, 'vector-reconstruction')
    assert.ok(detail.sources.some(({ id }) => id === image.sourceId))
    assert.equal(readFileSync(new URL('../../public/' + image.file, import.meta.url), 'utf8'),
      readFileSync(new URL('../../artwork/' + image.file, import.meta.url), 'utf8'))
  }
})
