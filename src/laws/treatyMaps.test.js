import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { byKey, withWording } from './laws.js'
import { readerPlace } from './directory.js'
import { passage } from './passage.js'
import { agreements, findMaps, mapAt, mapForFile, mapPassage, mapsPage, mapSubjects, mapTopic, treatyMaps } from './treatyMaps.js'

const route = to => readerPlace(new URLSearchParams(to))

test('each treaty map points at the same figure in the printed agreement and the reader', () => {
  const file = name => readFileSync(new URL('../../public/laws/' + name, import.meta.url))
  const pages = new Set()
  const checked = new Set()
  for (const [key] of agreements) {
    const law = byKey.get(key)
    const data = JSON.parse(file(law.shard + '.json')).laws[key]
    const text = JSON.parse(gunzipSync(file('reading-' + law.shard + '.json.gz'))).laws[key]
    for (const row of withWording(data, text, law)) {
      const local = treatyMaps.filter(item => item.key === key && item.site === row.site)
      if (!local.length) continue
      pages.add([key, row.site].join('/'))
      const active = passage(law, row)
      for (const item of local) {
        const { block, heading, id, url } = item
        assert.match(url, /^https:\/\/www\.bclaws\.gov\.bc\.ca\/civix\/document\/id\/complete\/statreg\/[\w.-]+\.(?:gif|jpg)$/)
        assert.ok(!checked.has(id))
        checked.add(id)
        assert.equal(mapForFile(url), item)
        assert.equal(mapAt(key, row.site, String(block)), item)
        for (const entry of [row.entry, active]) {
          const line = entry[1][block - 1]
          assert.equal(line[3], 'centertext')
          assert.equal(line[2][1][0], 'figure')
          assert.equal(line[2][1][2], url)
          if (heading) {
            assert.ok(heading < block && block - heading <= 3)
            assert.ok(['lefttext', 'centertext'].includes(entry[1][heading - 1][3]))
          } else assert.equal(url.split('/').at(-1), '99002_map-of-nisgaa-lands.jpg')
        }
      }
    }
  }
  assert.equal(pages.size, 61)
  assert.equal(checked.size, 323)
  assert.equal(treatyMaps.length, checked.size)
})

test('each map round trip restores the selected row, agreement, subject and search', () => {
  for (const item of treatyMaps) {
    const query = item.number || item.title
    const selection = [query, item.key, item.subject]
    assert.ok(findMaps(...selection).includes(item), item.name)
    const forward = route(mapPassage(item, ...selection))
    assert.equal(forward.panel, 'sections')
    assert.equal(forward.law.key, item.key)
    assert.equal(forward.section, item.site)
    assert.equal(forward.line, String(item.block))
    assert.deepEqual(forward.returnTo, mapsPage(...selection, item.id))
  }
  const first = mapPassage(treatyMaps[0])
  assert.equal(route({ ...first, lawLine: '04' }).returnTo, null)
  assert.equal(route({ ...first, law: '96318', section: 'body:12' }).returnTo, null)
  assert.equal(route({ ...first, lawFrom: 'unrecognised' }).returnTo, null)
  assert.deepEqual(route({ ...first, lawPlace: 'other', lawKind: 'other' }).returnTo,
    mapsPage('', treatyMaps[0].key, '', treatyMaps[0].id))
})

test('maps can be found by plain spelling, agreement, place, exact plan and sheet reference', () => {
  assert.deepEqual([...agreements.keys()].map(key => findMaps('', key).length), [171, 83, 22, 47])
  assert.equal(mapSubjects.length, 8)
  assert.equal(mapSubjects.flatMap(subject => findMaps('', '', subject)).length, 323)
  for (const item of treatyMaps) {
    assert.ok(findMaps(item.name).includes(item), item.name)
    assert.ok(findMaps(item.place, item.key).includes(item), item.place)
  }
  assert.equal(findMaps('nisgaa').length, 83)
  assert.deepEqual(findMaps('Nisga a'), findMaps('Nisg̱a’a'))
  assert.deepEqual(findMaps('Maa Nulth'), findMaps('Maanulth'))
  assert.deepEqual(findMaps('Tla-Amin'), findMaps('Tla’amin'))
  assert.equal(findMaps('Tsawwassen').length, 22)
  assert.equal(findMaps('Appendix A').length, 40)
  assert.equal(findMaps('Appendix N', '07043').length, 2)
  assert.deepEqual(findMaps('N2'), findMaps('Appendix N-2'))
  assert.deepEqual(findMaps('Appendix C‑1‑2').map(item => item.appendix), ['C-1-2'])
  assert.deepEqual(findMaps('C-1-2'), findMaps('Appendix C‑1‑2'))
  assert.deepEqual(findMaps('Map C-1-1'), findMaps('Appendix C-1-1'))
  for (const key of agreements.keys()) {
    assert.deepEqual(findMaps(byKey.get(key).title), findMaps('', key))
  }
  assert.equal(findMaps('Huuayaht').length, 27)
  assert.equal(findMaps('Kayukth').length, 45)
  assert.equal(findMaps('Chektles7eth').length, 45)
  assert.deepEqual(findMaps('Appendix E-1').map(item => item.appendix), ['E-1-1', 'E-1-2'])
  assert.equal(findMaps('103P.026')[0].number, 'Map Sheet 25')
  assert.deepEqual(findMaps('103P.026'), findMaps('Nisgaa sheet 25'))
  assert.deepEqual(findMaps('sheet 01').map(item => item.number), ['Map Sheet 1'])
  assert.deepEqual(findMaps('B-4 Plan 8').map(item => item.number), ['Plan 8'])
  assert.deepEqual(findMaps('B4 Plan 8b').map(item => item.title), ['Section 78'])
  assert.deepEqual(findMaps('maps of Barkley Sound').map(item => item.appendix), ['N-2', 'Q-2', 'R-2'])
  assert.equal(findMaps('Barkley Sound', '07043', 'Fishing and shellfish').length, 1)
  assert.equal(findMaps('Kyuquot', '99002').length, 0)
  assert.deepEqual(mapTopic('Treaty maps'), mapsPage())
  assert.deepEqual(mapTopic('Bear Glacier'), mapsPage('Bear Glacier'))
  assert.equal(mapTopic('form'), null)
})
