import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { bcLawsUrl, indexHeadings } from './laws.js'
import { searchHeadings } from './headings.js'

const file = new URL('../../public/laws/reading-headings.json.gz', import.meta.url)
const index = indexHeadings(JSON.parse(gunzipSync(readFileSync(file))).headings)
const search = query => searchHeadings(index, query)
const locations = query => search(query).map(item => [item.key, item.site])

test('plain decimals match the printed section number exactly, even in a schedule', () => {
  const expected = index.filter(item => item.site.endsWith(':9.6'))
  assert.ok(expected.some(item => item.key === '96436'))
  assert.deepEqual(search('9.6'), expected)
  assert.deepEqual(search('s.9.6'), expected)
  assert.deepEqual(search('section 9.6(2)'), expected)
  assert.deepEqual(locations('Special Accounts 9.6'), [['96436', 'body:9.6']])
  assert.deepEqual(locations('9.6 park enhancement'), [['96436', 'body:9.6']])
})

test('a law by name and a section number resolve in either order', () => {
  for (const query of ['Motor Vehicle Act 150', 'Motor Vehicle Act, s. 150', 'section 150 of the Motor Vehicle Act']) {
    assert.deepEqual(locations(query), [['96318', 'body:150']], query)
  }
  assert.deepEqual(locations('School Act section 166.12'), [['96412', 'body:166.12']])
  assert.deepEqual(locations('Vancouver Charter 305'), [['vanch', 'body:305.']])
  assert.deepEqual(locations('Vancouver Charter s. 279AA.'), [['vanch', 'body:279AA.']])
  assert.deepEqual(locations('Insurance (Vehicle) Regulation s. 93 and 94'), [['447_83', 'body:93 and 94']])
  assert.deepEqual(search('Park Act 38'), [])
})

test('printed schedule, rule and regulation numbers keep their own scope', () => {
  for (const query of ['Financial Information Regulation Schedule 1 s. 6', '371/93 remuneration', 'B.C. Reg. 371/93, Sch. 1, section 6(2)(b)']) {
    assert.deepEqual(locations(query), [['371_93', 'sch1:6']], query)
  }
  assert.deepEqual(locations('B.C. Reg. 14/2004 section 66'), [['14_2004', 'body:66']])
  assert.deepEqual(locations('Supreme Court Civil Rules Rule 1–2'), [['168_2009', 'body:1-2']])
  assert.deepEqual(search('Supreme Court Civil Rules section 1-2'), [])
  const schedules = search('Schedule A.1')
  assert.deepEqual(schedules, index.filter(item => item.label === 'Schedule A.1' || item.label.startsWith('Schedule A.1 · ')))
  assert.deepEqual(schedules.filter(item => item.label === 'Schedule A.1').map(item => [item.key, item.site]),
    [['69_82', 'sch2:'], ['125_90', 'sch2:']])
  assert.equal(new Set(search('127/2008').map(item => item.key)).size, 5)
})

test('ordinary words preserve heading ranking, visible titles and the original result objects', () => {
  assert.equal(search('   '), index)
  assert.equal(search('Park')[0].heading, 'Park')
  assert.equal(search('Driver on right')[0], index.find(item => item.key === '96318' && item.site === 'body:150'))
  assert.deepEqual(search('Miscellaneous Registrations Act, 1992'), index.filter(item => item.key === '96312'))
  assert.deepEqual(search('Treaty 8 Planning and Mitigation Regulation'), index.filter(item => item.key === '146_2023'))
  assert.deepEqual(locations('Parents under 19 years of age'), [['96005', 'body:15']])
  assert.deepEqual(search('vanch'), [])
  assert.deepEqual(search('body:150'), [])
  assert.deepEqual(search('sch1'), [])
})

test('printed table numbers find schedules and body tables without inventing a publisher section', () => {
  const query = '296/97 Table '
  assert.deepEqual(locations(query + '3-1'), [['296_97', 'sch1:table-3-1']])
  assert.deepEqual(locations(query + '26-7'), [['296_97', 'body:table-26-7']])
  assert.deepEqual(locations(query + '26-8'), [['296_97', 'body:table-26-8']])
  const [match] = search(query + '4-1')
  assert.equal(match.site, 'body:table-4-1')
  assert.equal(new URL(bcLawsUrl(match.law, {}, match.site)).hash, '')
})
