import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { holderById } from '../arms/armsData.js'
import { collectionById, entriesOf } from '../gallery/collections.js'
import { policeRecordById } from '../police/catalogue.js'
import { FLAGS, filterFlags, flagById, relatedFlags } from './catalogue.js'
import { families, familyOf, groupFlags } from './relationships.js'
import backlinks from './backlinks.json' with { type: 'json' }

test('each group has a stable cover and every variant keeps its own address and sources', () => {
  const seen = new Set()
  const groups = groupFlags([...FLAGS].reverse())
  for (const family of families) {
    const ids = family.designs.map(([id]) => id)
    assert.equal(groups.find(g => g.family === family).cover.id, ids[0])
    for (const id of ids) {
      assert.ok(!seen.has(id), id)
      seen.add(id)
      const flag = flagById(id)
      assert.equal(flag.id, id)
      assert.ok(flag.sources.length)
      assert.deepEqual(flag.variants, ids)
      assert.equal(familyOf(id), family)
      assert.ok(!relatedFlags(flag).some(other => ids.includes(other.id)))
    }
  }
  assert.equal(groups.length, FLAGS.length - seen.size + families.length)
})

test('searching for a single variant opens it directly while keeping the switcher', () => {
  const hits = query => groupFlags(filterFlags(FLAGS, { query }))
  assert.equal(hits('BC Ferries').find(group => group.family?.title === 'BC Ferries').cover.id, 'bc-ferries-geometric-dogwood')
  const [pride] = hits('Pride')
  assert.equal(pride.cover.id, 'ffcb-franco-columbian-pride')
  assert.equal(pride.family, null)
  assert.equal(pride.cover.variants[0], 'commons-flag-of-the-franco-colombiens')
  for (const flag of FLAGS) {
    for (const other of relatedFlags(flag)) assert.ok(relatedFlags(other).includes(flag), flag.id)
  }
})

test('every cross-collection link returns to the same flag and resolves its exact logo when specified', () => {
  const lookup = { gallery: collectionById, arms: holderById, police: policeRecordById }
  for (const [key, links] of Object.entries(backlinks)) {
    const [view, id] = key.split('/')
    const target = lookup[view](id)
    assert.ok(target, key)
    for (const link of links) {
      const flag = flagById(link.id)
      assert.equal(link.file, flag.artwork.file)
      if (link.mark) assert.ok(entriesOf(target).some(entry => entry.id === link.mark), link.mark)
    }
  }
})

test('the municipal arch and letterforms and the pin emblems are shared as actual paths', () => {
  const read = file => readFileSync(new URL('../../public/' + file, import.meta.url), 'utf8')
  const rupert = flagById('commons-flag-of-prince-rupert-british-columbia')
  assert.equal(rupert.artwork.elements.length, 2)
  for (const { file } of rupert.artwork.elements) {
    const paths = [...read(file).matchAll(/<path d="([^"]+)"/g)].map(match => match[1])
    const used = paths.filter(d => read(rupert.artwork.file).includes(d))
    assert.ok(used.length, file)
  }
  assert.equal(backlinks['gallery/collected-municipality-prince-rupert'].length, 2)
  for (const [id, pin, part] of [
    ['commons-quesnel-flag', 'quesnel', 'Gold pan'],
    ['spirit-of-bc-campaign-flag', 'spirit', 'Spirit'],
    ['spirit-of-bc-community-committees-flag', 'spirit', 'Spirit']
  ]) {
    const { artwork } = flagById(id)
    assert.ok(artwork.elements.some(element => element.file === 'pins/svg/' + pin + '.svg'))
    const drawing = read(artwork.file)
    assert.ok(drawing.includes('data-part="' + part + '"'))
    assert.ok(!drawing.includes('die-' + pin))
  }
})
