import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { byKey, sectionList } from './laws.js'
import { canonical, readerPlace } from './directory.js'
import indexes from './historyIndexes.json' with { type: 'json' }
import { affectedLaw, changeCaption, hasIndexes, indexesFor, nearbyChanges, rowId } from './historyLinks.js'

const places = new Map()
for (const part of new Set([...byKey.values()].map(law => law.shard))) {
  const path = new URL('../../public/laws/' + part + '.json', import.meta.url)
  for (const [key, data] of Object.entries(JSON.parse(readFileSync(path)).laws)) {
    places.set(key, new Set(sectionList(data, byKey.get(key)).map(row => row.site)))
  }
}

function visit(to, key, id) {
  const query = new URLSearchParams(Object.entries(to).filter(([, value]) => value != null))
  const place = readerPlace(query)
  assert.equal(place.law.key, key)
  assert.equal(place.history, id)
  assert.equal(canonical(key), key)
  assert.ok(hasIndexes(place.law))
  assert.equal(place.panel, places.get(key)?.size ? 'references' : 'sections', key)
}

test('every linked title has a route back to the same historical row', () => {
  const pairs = new Set()
  let rows = 0
  let links = 0
  let schedules = 0
  let blanks = 0
  for (const [key, lists] of Object.entries(indexes)) {
    assert.deepEqual(indexesFor(key).lists, lists)
    assert.equal(lists.length, new Set(lists.map(changeCaption)).size)
    for (const { number, previous, next, rows: lines } of lists) {
      const site = previous || next
      if (site) {
        assert.ok(places.get(key).has(site), key + ' ' + site)
        const link = nearbyChanges(key, site).lists.find(item => item.table.number === number)
        visit(link.to, key, rowId(key, number))
      }
      // Exact table numbers are independent of the order of linked titles.
      lines.forEach(([section, names, type], i) => {
        if (type) return
        rows++
        if (!section) blanks++
        for (const [name, target, schedule] of names) {
          if (!target) continue
          const to = affectedLaw(key, number, i + 1, target, schedule)
          const id = rowId(key, number, i + 1)
          const back = schedule ? nearbyChanges(key, schedule).schedules : indexesFor(target).mentions
          const reverse = back.filter(item => item.id === id)
          assert.equal(reverse.length, 1)
          assert.equal(reverse[0].name, name)
          assert.equal(reverse[0].section, section)
          visit(reverse[0].to, key, id)
          if (schedule) {
            schedules++
            assert.equal(target, key)
            assert.equal(to.section, schedule)
            assert.ok(places.get(key).has(schedule))
          } else {
            visit(to, target, id)
            links++
            assert.notEqual(key, target)
            pairs.add(key + '/' + target)
          }
        }
      })
    }
  }
  assert.equal(rows, 1469)
  assert.equal(blanks, 32)
  assert.equal(links, 1308)
  assert.equal(pairs.size, 1291)
  assert.equal(schedules, 5)
})

test('one section names four different records, including three regulations', () => {
  const [section, names] = indexesFor('16019').lists[0].rows[1]
  assert.equal(section, '56')
  assert.deepEqual(names.map(row => row[1]), ['96144', '263_2012', '123_94', '179_78'])
  assert.deepEqual(indexesFor('toString'), { lists: [], mentions: [] })
})
