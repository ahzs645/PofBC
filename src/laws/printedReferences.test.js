import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { byKey, filterSections, indexHeadings, paragraphAt, withWording } from './laws.js'
import { readerPlace, visibleHeadings } from './directory.js'
import { searchHeadings, sectionQuery, subsectionQuery } from './headings.js'

function read(file) {
  const bytes = readFileSync(new URL('../../public/laws/' + file, import.meta.url))
  return JSON.parse(file.endsWith('.gz') ? gunzipSync(bytes) : bytes)
}
const index = indexHeadings(visibleHeadings(read('reading-headings.json.gz').headings))
const rowsFor = key => {
  const law = byKey.get(key)
  return withWording(read(law.shard + '.json').laws[key], read('reading-' + law.shard + '.json.gz').laws[key], law)
}
const sites = (rows, value) => filterSections(rows, value).map(row => row.site)
const hits = query => searchHeadings(index, query).map(item => [item.key, item.site])

test('a printed S is part of a section number in Table 2 and stays attached when following the heading', () => {
  const rows = rowsFor('65_2004')
  const fee = rows.find(row => row.site === 'sch1:4.4')
  for (const [query, line] of [
    ['S4.4(c)(iii)', 10], ['65/2004 s4.4 (C) (IV).', 11],
    ['Business Corporations Regulation, subsection S4.4(c)(iii)', 10], ['Table 2 · s. S4.4(c)(iv)', 11]
  ]) {
    assert.ok(sectionQuery(query))
    assert.deepEqual(hits(query), [['65_2004', 'sch2:S4.4']], query)
    const path = subsectionQuery(query)
    const [selected] = filterSections(rows, path)
    assert.equal(selected.site, 'sch2:S4.4')
    assert.equal(paragraphAt(selected, path).index, line)
    assert.equal(paragraphAt(fee, path), null)
  }
  const place = readerPlace('law=65_2004a&section=sch2%3AS4.4')
  assert.deepEqual([place.law.key, place.section], ['65_2004', 'sch2:S4.4'])
  for (const value of ['4.4', 'S. 4.4', 's 4.4', '§4.4']) assert.deepEqual(sites(rows, value), ['sch1:4.4'])
  assert.deepEqual(hits('65/2004 P1'), [['65_2004', 'sch3:P1']])
  assert.deepEqual(hits('Motor Vehicle Act s150(1)'), [['96318', 'body:150']])
})

test('a qualified printed label narrows the scope without choosing a part for a bare number', () => {
  const civil = rowsFor('24001')
  assert.deepEqual(sites(civil, 'section 4'), ['body:4~1', 'body:4~2'])
  assert.deepEqual(sites(civil, 'Part 2 · s. 4(1)'), ['body:4~1'])
  assert.deepEqual(hits('Civil Forfeiture Act Part 9 · s. 4'), [['24001', 'body:4~2']])
  const pay = rowsFor('371_93')
  assert.deepEqual(sites(pay, 's. 1'), ['body:1', 'sch1:1'])
  for (const query of ['Schedule 1 · s. 6(2)(a)', 'Sch. 1, section 6 (2) (A)']) {
    assert.deepEqual(sites(pay, query), ['sch1:6'])
    assert.ok(paragraphAt(filterSections(pay, query)[0], query).index >= 0)
  }
  const treaty = 'Schedule 1 · Article 2 · para. 1(a)'
  assert.deepEqual(hits(treaty), [['02029', 'sch1:1.~1']])
  assert.equal(subsectionQuery(treaty), '1(a)')
  assert.deepEqual(sites(rowsFor('02029'), treaty), ['sch1:1.~1'])
})

test('rule dashes, ranges, letters and section punctuation match whole printed labels', () => {
  assert.deepEqual(sites([{ site: 'body:96' }], '9.6'), [])
  assert.deepEqual(sites([{ site: 'body:9.6' }], '96'), [])
  assert.deepEqual(sites(rowsFor('101_2004'), 'B.2.2'), ['sch1:B.2.2'])
  const rules = rowsFor('168_2009')
  assert.deepEqual(sites(rules, 'RULE 7‑1'), ['body:7-1'])
  assert.deepEqual(sites(rules, 'section 7-1'), [])
  const schedule = rowsFor('409_97')
  assert.deepEqual(sites(schedule, 'A(a)'), ['sch1:A'])
  assert.equal(paragraphAt(filterSections(schedule, 'a(a)')[0], 'a(a)').index, 1)
  assert.deepEqual(sites(schedule, 'F–G'), ['sch1:F-G'])
  assert.deepEqual(sites(rowsFor('447_83'), 's. 93 and 94'), ['body:93 and 94'])
  const alias = rowsFor('36_2016')
  assert.deepEqual(sites(alias, 'Schedule A · s. 1'), ['sch1:1'])
  assert.deepEqual(sites(alias, 'Schedule A.1'), ['sch1:1'])
  const traffic = rowsFor('26_58')
  assert.deepEqual(sites(traffic, 'Schedule · s. 2'), ['sch3:2'])
  assert.deepEqual(sites(traffic, 'Schedule 2'), ['sch5:', 'sch8:', 'sch13:', 'sch16:'])
})
