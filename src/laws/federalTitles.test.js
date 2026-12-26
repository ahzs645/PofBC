import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { canonical, findDocuments, readerPlace } from './directory.js'
import { byKey, federalActs, laws, plainWords } from './laws.js'
import { canadianMentions, correctedEntry } from './titleCorrections.js'
import { insuranceEntry } from './insurance.js'
import { scheduleEntry } from './scheduleLinks.js'
import { sectionEntry } from './sectionLinks.js'
import { formEntry } from './formLinks.js'
import { pointEntry } from './drivingPoints.js'
import { codeSites } from './criminalCode.js'
import federal from './federal.json' with { type: 'json' }
import titles from './federalTitles.json' with { type: 'json' }

// The Supreme Court Act already had a BC title correction at this location.
const occurrences = [...titles.mentions, ['96135', 'body:1', 1, 0, 0, 162, 'S-26', 'Supreme Court Act']]
const sameTitle = text => text.toUpperCase().replaceAll('’', "'")
const result = query => findDocuments(query, 'Federal').map(law => law.key)

test('new Canadian chapters have paired titles, exact destinations and reciprocal searches', () => {
  assert.equal(federalActs.size, 179)
  assert.equal(Object.keys(titles.acts).length, 16)
  for (const [id, info] of Object.entries(titles.acts)) {
    assert.equal(federal.acts[id], undefined)
    const act = federalActs.get(id)
    assert.deepEqual([act.en, act.fr], [info.en[0], info.fr[0]])
    assert.equal(act.source, 'https://laws-lois.justice.gc.ca/eng/acts/' + id + '/index.html')
    assert.ok(act.enFile.endsWith('/eng/acts/' + id + '.xml'))
    assert.ok(act.frFile.endsWith('/fra/lois/' + id + '.xml'))
  }
  for (const law of laws) {
    const shown = canadianMentions(law)
    assert.equal(shown, law.canada)
    assert.equal(shown.length, new Set(shown.map(([site, id]) => site + '/' + id)).size)
    for (const [site, id, n] of federal.bc[law.key] || []) {
      if (law.key === '274_2010' || law.key === '506_2004') continue
      assert.ok(shown.some(([s, d, count]) => site === s && id === d && n === count))
    }
  }
  const expected = new Map()
  for (const [key, site, , , , , id, title] of occurrences) {
    assert.equal(sameTitle(title), sameTitle(federalActs.get(id).en))
    const place = readerPlace(new URLSearchParams({ law: key, section: site }))
    assert.equal(place.law.key, canonical(key))
    assert.equal(place.section, site)
    if (id === 'C-46') assert.ok(!codeSites(place.law)?.[site])
    assert.ok(!place.law.reviewed.some(r => r[0] === site && r[3] === id))
    if (!expected.has(id)) expected.set(id, new Set())
    expected.get(id).add(place.law.key)
  }
  assert.equal(expected.size, 74)
  for (const [id, laws] of expected) {
    const { en, fr } = federalActs.get(id)
    for (const query of [id, en, fr]) {
      const shown = result(query)
      assert.equal(shown.length, new Set(shown).size)
      for (const law of laws) assert.ok(shown.includes(law), law + ' / ' + query)
    }
  }
})

let shard, book
function read(key, site) {
  const law = byKey.get(key)
  if (shard !== law.shard) {
    shard = law.shard
    const url = new URL('../../public/laws/reading-' + shard + '.json.gz', import.meta.url)
    book = JSON.parse(gunzipSync(readFileSync(url))).laws
  }
  const row = { site, entry: book[key][site] }
  const original = law.supplements?.[site] ? scheduleEntry(law, row) : insuranceEntry(law, row)
  const corrected = correctedEntry(key, site, original)
  const sections = sectionEntry(key, site, corrected)
  const shown = pointEntry(key, site, formEntry(key, site, sections))
  return { original, shown }
}

// Measure offsets independently after all other section and form links.
function collect(value, found, start = 0) {
  if (typeof value === 'string') return
  for (const token of value) {
    if (token[0] === 'canada') {
      found.push([start, token[2], plainWords(token[1])])
      if (Array.isArray(token[1])) {
        for (const item of token[1]) assert.ok(typeof item === 'string' || ['doc', 'em'].includes(item[0]))
      }
    } else if (['doc', 'em', 'strong', 'desc'].includes(token[0])) collect(token[1], found, start)
    start += plainWords([token]).length
  }
}

test('every added link preserves the wording and resolves the exact occurrence in the finished reader', () => {
  assert.equal(occurrences.length, 299)
  const groups = Map.groupBy(occurrences, ([key]) => byKey.get(key).shard)
  const locations = new Map()
  let total = 0
  for (const rows of groups.values()) {
    const byPlace = Map.groupBy(rows, ([k, s]) => k + '/' + s)
    for (const entries of byPlace.values()) {
      const [key, site] = entries[0]
      const { original, shown } = read(key, site)
      for (const set of Map.groupBy(entries, row => row.slice(2, 5).join('/')).values()) {
        const [, , line, row, cell] = set[0]
        const value = entry => {
          const body = entry[1][line - 1][2]
          return row ? body.rows[row - 1][cell - 1][4] : body
        }
        const displayed = value(shown)
        assert.equal(plainWords(displayed), plainWords(value(original)))
        const links = []
        collect(displayed, links)
        assert.deepEqual(links, set.map(r => r.slice(5, 8)), [key, site, line, row, cell].join('/'))
        total += links.length
      }
      for (const [id, values] of Map.groupBy(entries, r => r[6])) {
        const unique = canadianMentions(byKey.get(key)).filter(([s, d]) => s === site && d === id)
        assert.deepEqual(unique, [[site, id, values.length]])
        locations.set([canonical(key), site, id].join('/'), values.length)
      }
    }
  }
  assert.deepEqual([total, locations.size], [299, 199])
  const all = laws.flatMap(canadianMentions)
  assert.deepEqual([all.length, all.reduce((sum, row) => sum + row[2], 0)], [1706, 2452])
})

test('wrong chapters stay out of both lists and neighbouring links keep their own destinations', () => {
  for (const [key, site, old, id] of [
    ['274_2010', 'body:7.1', 'N-7', 'C-15.1'], ['506_2004', 'body:2.12', 'R-4.2', 'E-21']
  ]) {
    assert.deepEqual(federal.bc[key], [[site, old, 1]])
    assert.deepEqual(canadianMentions(byKey.get(key)), [[site, id, 1]])
    const act = federalActs.get(old)
    for (const term of [old, act.en, act.fr]) assert.ok(!result(term).includes(key))
  }
  const energy = read('274_2010', 'body:7.1').shown[1]
  assert.equal(energy[3][2][1][0], 'choices')
  assert.equal(energy[3][2][1][2], 'Environmental Assessment Act')
  const expropriation = read('506_2004', 'body:2.12').shown[1]
  assert.equal(expropriation[1][2][1][2], '96125')
  assert.equal(expropriation[2][2][1][2], 'E-21')
  const tax = read('99002', 'sch18:').shown[1]
  for (const line of [32, 58]) {
    const text = tax[line - 1][2]
    assert.equal(text[3][2], 'I-3.3')
    assert.deepEqual(text[5], ['doc', 'Income Tax Act'])
    assert.match(text[6], /^ \(British Columbia\)/)
  }
  const birds = read('190_84', 'body:1').shown[1][25][2]
  assert.deepEqual(birds[3][1], [['doc', 'Migratory Birds Convention Act'], ', 1994'])
  const pensions = read('14017', 'body:3').shown[1][3][2].rows[7][0][4]
  assert.deepEqual(pensions[1][1], [['doc', 'Pension Benefits Standards Act,'], ' 1985'])
})

test('a changed jurisdiction or an existing link blocks insertion', () => {
  const key = '506_2004', site = 'body:2.12'
  const { original, shown } = read(key, site)
  const [before, title] = original[1][2][2]
  for (const value of [
    [before, title, ' (British Columbia).'],
    [before, ['doc', 'Expropriation Regulation'], ' (Canada).'],
    [before, ['law', [title], '96125'], ' (Canada).'],
    [before, ['doc', [['law', [title], '96125']]], ' (Canada).']
  ]) {
    const changed = ['', [[], [], [0, '', value]]]
    assert.equal(correctedEntry(key, site, changed), changed)
  }
  assert.deepEqual(correctedEntry(key, site, shown), shown)
})
