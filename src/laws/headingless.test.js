import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { byKey, filterSections, indexHeadings, paragraphAt, resolveSection, withWording } from './laws.js'
import { canonical, displayTitle, readerPlace, visibleHeadings } from './directory.js'
import { searchHeadings, sectionQuery, subsectionQuery } from './headings.js'

function read(file) {
  const bytes = readFileSync(new URL('../../public/laws/' + file, import.meta.url))
  return JSON.parse(file.endsWith('.gz') ? gunzipSync(bytes) : bytes)
}

const { headings, numbered } = read('reading-headings.json.gz')
const index = indexHeadings(visibleHeadings(headings), numbered)
const locations = query => searchHeadings(index, query).map(row => [row.key, row.site])

test('sections without headings have unique printed locations and open at the corresponding menu item', () => {
  assert.equal(numbered.length, 310)
  assert.equal(new Set(numbered.map(([key]) => key)).size, 43)
  assert.equal(new Set(index.map(row => row.key + '/' + row.site)).size, index.length)
  assert.equal(new Set(index.map(row => displayTitle(row.law) + ' · ' + row.label)).size, index.length)
  assert.ok(headings.every(([, , heading]) => heading))
  const items = index.filter(row => !row.heading)
  assert.deepEqual(items.map(({ key, site }) => [key, site]), numbered)
  let file, outlines, text, key, rows
  for (const item of items) {
    const { law, site, label } = item
    assert.equal(canonical(law.key), law.key)
    if (file !== law.shard) {
      file = law.shard
      outlines = read(file + '.json').laws
      text = read('reading-' + file + '.json.gz').laws
    }
    if (key !== law.key) {
      key = law.key
      rows = withWording(outlines[key], text[key], byKey.get(key))
    }
    const place = readerPlace(new URLSearchParams({ law: key, section: site, lawTab: 'sections' }))
    assert.deepEqual(resolveSection(place.law, rows, place.section), { site, missing: false })
    const row = filterSections(rows, label).find(option => option.site === site)
    assert.ok(Array.isArray(row?.entry[1]) && !row.entry[0], key + '/' + site)
    const query = (law.printed || law.title) + ' ' + label
    assert.ok(sectionQuery(query), query)
    assert.equal(searchHeadings([item], query)[0], item, query)
  }
})

test('number searches keep each scope and preserve lettered and grouped provisions', () => {
  for (const query of ['93/2013 5 and 6', '101/2004 B.2.2', '409/97 A(a)', 'BC Reg 371/93 3'])
    assert.ok(sectionQuery(query), query)
  for (const query of ['93/2013', '409/97 2004', 'BC Reg 371/93']) assert.ok(!sectionQuery(query), query)
  assert.deepEqual(locations('276/84 s. 1'), [['276_84', 'body:1'], ['276_84', 'sch1:1']])
  assert.deepEqual(locations('409/97 section A(a)'), [['409_97', 'sch1:A']])
  assert.deepEqual(locations('101/2004 s. B.2.2'), [['101_2004', 'sch1:B.2.2']])
  assert.deepEqual(locations('168/2009 Rule 21-4 and Rule 21-5'), [['168_2009', 'body:21-4 and Rule 21-5']])
  assert.deepEqual(locations('93/2013 5 and 6'), [['93_2013', 'sch4:5 and 6']])
  const law = byKey.get('409_97')
  const site = 'sch1:A'
  const entry = read('reading-' + law.shard + '.json.gz').laws[law.key][site]
  assert.equal(paragraphAt({ site, entry }, subsectionQuery('409/97 Schedule A · s. A(a)')).index, 1)
})
