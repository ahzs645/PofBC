import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { headers, hydroSamples, objects, variantGroups } from './designSpecimens.js'
import { collectionById, findGalleryEntry } from './collections.js'
import { TIMELINES } from './timelines.js'
import { findBook } from '../guides/guides.js'

test('the comparison presents each registered image once, with a source and the recorded bytes', () => {
  const rows = readFileSync(new URL('../../research/identity/design-history.tsv', import.meta.url), 'utf8')
    .trim().split('\n').slice(1).map((row) => row.split('\t'))
  const variants = variantGroups.flatMap((group) => group.items)
  assert.equal(variants.length, 41)
  const items = [...hydroSamples, ...headers, ...objects, ...variants]
  assert.equal(items.length, new Set(items.map((item) => item.file)).size)
  assert.deepEqual(items.map((item) => item.file).sort(), rows.map(([file]) => file).sort())
  for (const item of items) {
    const [file, digest, origin] = rows.find(([file]) => file === item.file)
    assert.match(item.source.url, /^https:\/\//)
    assert.ok(origin)
    const bytes = readFileSync(new URL('../../public/design-history/' + file, import.meta.url))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, file)
  }
  for (const item of variants) assert.equal(item.reverse, /[-_]rev[_.]/.test(item.file), item.file)
})

test('history links lead to marks, generator identities and reconstructed manual pages', () => {
  const hydro = collectionById('bc-hydro').eras
  const province = TIMELINES['bc-mark'].eras
  for (const era of [...hydro, ...province]) {
    assert.ok(era.sources.length)
    if (era.guide) assert.ok(findBook(era.guide.guide).pages.some((page) => page.id === era.guide.page))
    if (era.generator) assert.ok(['historical', 'flag', 'crest', 'current'].includes(era.generator.era))
    else assert.ok(findGalleryEntry(era.entries?.[0].id ?? era.marks[0]))
  }
  const current = hydro.at(-1)
  assert.equal(current.identity.applicability.kind, 'dated_specimen')
  assert.equal(current.sources[0], hydroSamples.at(-1).source)
  assert.match(current.sources[0].url, /20151121/)
  assert.equal(province.at(-1).sources.includes(headers[1].source), true)
})

test('all three drawings reproduce from source, at catalogue size, without fonts or raster layers', async () => {
  const { drawObject } = await import('../../scripts/build-design-objects.mjs')
  const { PIN_RECORDS } = await import('../pins/catalogue.js')
  const sizes = { 'cm347.jpg': [41, 25], 'cm165.jpg': [75, 75], 'cm351.jpg': [11, 14] }
  assert.equal(objects.length, 3)
  for (const item of objects) {
    const svg = readFileSync(new URL('../../public/' + item.art, import.meta.url), 'utf8')
    const [width, height] = sizes[item.file]
    assert.equal(svg, drawObject(item), item.art)
    assert.match(svg, new RegExp('width="' + width + 'mm" height="' + height + 'mm"'))
    assert.match(svg, /Vector reconstruction/)
    assert.ok(svg.includes(item.source.url))
    assert.doesNotMatch(svg, /<(image|text|foreignObject)\b|data:|NaN|Infinity/)
    if (item.file === 'cm347.jpg') continue
    const { file, photo, construction } = PIN_RECORDS[item.pin]
    assert.equal(file, item.art)
    assert.equal(photo, 'design-history/' + item.file)
    assert.equal(construction.fittingStatus, 'generic')
    assert.equal(construction.widthMm ?? construction.diameterMm, width)
    if (construction.kind === 'enamel-pin') assert.ok(svg.includes(construction.face.outline.d))
  }
})
