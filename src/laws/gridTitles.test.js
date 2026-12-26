import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { byKey, plainWords, withWording } from './laws.js'
import { readerCitations, readerPlace, statusText } from './directory.js'
import { scheduleEntry, mentionLink } from './scheduleLinks.js'
import { insuranceEntry } from './insurance.js'
import { passage } from './passage.js'
import { gridCitations, gridEntry } from './gridTitles.js'
import titles from './gridTitles.json' with { type: 'json' }

const read = file => readFileSync(new URL('../../public/laws/' + file, import.meta.url))
const indexes = new Map()
function index(key) {
  const { shard } = byKey.get(key)
  if (!indexes.has(shard)) indexes.set(shard, JSON.parse(read(shard + '.json')).laws)
  return indexes.get(shard)[key]
}

let selected, book
function words(key, site) {
  const law = byKey.get(key)
  if (selected !== law.shard) {
    selected = law.shard
    book = JSON.parse(gunzipSync(read('reading-' + selected + '.json.gz'))).laws
  }
  const row = withWording(index(key), book[key], law).find(r => r.site === site)
  const original = row.supplement ? scheduleEntry(law, row) : insuranceEntry(law, row)
  const before = JSON.stringify(row.entry)
  const shown = passage(law, row)
  assert.equal(JSON.stringify(row.entry), before)
  return { original, shown }
}

const cell = (entry, line, row, column) => entry[1][line - 1][2].rows[row - 1][column - 1][4]
function links(value, tag = 'law') {
  if (!Array.isArray(value)) return []
  return value.flatMap(item => typeof item === 'string' ? [] : item[0] === tag ? [item] : links(item[1], tag))
}

test('the finished reader keeps the exact printed titles and gives each Act one return location', () => {
  assert.equal(titles.length, 140)
  assert.equal(gridCitations.length, 129)
  const visited = new Set(), locations = new Set(), notices = new Set()
  for (const entries of Map.groupBy(titles, ([key, site]) => key + '/' + site).values()) {
    const [key, site] = entries[0]
    const { original, shown } = words(key, site)
    for (const [, , line, row, column, token, target, label] of entries) {
      const id = [key, site, line, row, column, token].join('/')
      assert.ok(!visited.has(id), id)
      visited.add(id)
      const printed = cell(original, line, row, column)
      const marked = cell(shown, line, row, column)
      assert.equal(plainWords(marked), plainWords(printed))
      assert.ok(plainWords(marked).includes(label), id)
      assert.equal(marked[token - 1][0], 'doc')
      const title = target === '56059' ? 'Greater Vancouver Sewerage and Drainage District Act' : byKey.get(target).title
      assert.deepEqual(links([marked[token - 1]]), [['law', title, target]], id)
      if (!byKey.get(target).count) {
        assert.ok(statusText(byKey.get(target)))
        assert.ok(byKey.get(target).status.annual)
        notices.add(target)
      }
      locations.add([key, site, target].join('/'))
    }
  }
  assert.equal(notices.size, 19)
  for (const [key, site, target] of gridCitations) {
    assert.notEqual(key, target)
    assert.ok(locations.delete([key, site, target].join('/')))
    const out = readerCitations(byKey.get(key), index(key))
    const back = readerCitations(byKey.get(target), index(target), true)
    assert.equal(out.filter(([s, t]) => s === site && t === target).length, 1)
    assert.equal(back.filter(([k, s]) => k === key && s === site).length, 1)
    const place = readerPlace(new URLSearchParams(mentionLink(key, site, target)))
    assert.deepEqual([place.law.key, place.section, place.selection], [key, site, 'law:' + target])
  }
  assert.equal(locations.size, 0)
})

test('change tables follow the original cited edition, including former titles and reused chapter numbers', () => {
  // Local Government Act revision schedule, RSBC 2015, c. 1, pp. 449–466.
  // Section 52 amends the 2015 Liquor Control and Licensing Act at s. 40.
  const revision = words('r15001', 'sch2:amendments').shown
  const destination = (entry, line, row) => links(cell(entry, line, row, 3))[0]?.[2]
  for (const [row, target] of [
    [13, '97021_01a'], [15, '56059'], [16, '24022_01'], [22, '15019'],
    [24, '96323b'], [33, '08036a'], [48, 'vanch'], [49, '96483_01a']
  ]) assert.equal(destination(revision, 3, row), target)
  const societies = words('15018', 'body:amendments').shown
  assert.equal(destination(societies, 3, 1), '96433')
  assert.equal(destination(societies, 5, 19), '02014')
  assert.equal(destination(societies, 5, 26), '12001')
  assert.equal(destination(societies, 5, 51), '96433')
  const workers = words('19001', 'sch3:').shown
  assert.equal(destination(workers, 3, 1), undefined)
  assert.equal(destination(workers, 8, 7), '96144')
  assert.equal(destination(workers, 8, 12), '96402')
})

test('parallel leasing columns, paired titles and existing federal and BC links remain separate', () => {
  const leasing = words('67_98', 'body:4').shown
  assert.equal(gridCitations.filter(([k]) => k === '67_98').length, 11)
  for (const column of [2, 4]) {
    for (const [row, target] of [[4, '96225rep'], [5, '96341rep'], [8, '96472rep'], [9, '96323tc']]) {
      assert.equal(links(cell(leasing, 2, row, column))[0][2], target)
    }
  }
  assert.equal(links(cell(leasing, 2, 10, 2))[0][2], '02057')
  assert.equal(links(cell(leasing, 2, 10, 4))[0][2], '03026')
  const taxes = words('12035', 'body:51').shown
  assert.deepEqual(links(cell(taxes, 13, 4, 2)).map(x => x[2]), ['10005', '96431'])
  assert.equal(links(cell(taxes, 13, 6, 2), 'canada')[0][2], 'E-15')
})

test('changed or already linked names and shifted clause numbers are left alone', () => {
  const key = 'r15001', site = 'sch2:amendments'
  const run = (value, section) => {
    const input = ['', [null, null, [0, '', { rows: [[[1, 1, '', '', section], [], [1, 1, '', '', value]]] }, 'table']]]
    return cell(gridEntry(key, site, input), 3, 1, 3)
  }
  const label = [' ', ' ', ['doc', 'Assessment Act']]
  const existing = [' ', ' ', ['doc', [['law', 'Assessment Act', '96020']]]]
  assert.deepEqual(links(run(label, '1')), [['law', 'Assessment Act', '96020']])
  assert.equal(run(existing, '1'), existing)
  assert.equal(run(label, '2'), label)
  assert.deepEqual(links(run([' ', ' ', ['doc', 'Assessment Amendment Act']], '1')), [])
})
