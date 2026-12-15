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
