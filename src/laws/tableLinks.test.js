import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { canonical, readerPlace } from './directory.js'
import { byKey } from './laws.js'
import { tablePosition, tablesAt } from './tableLinks.js'
import connections from './tableConnections.json' with { type: 'json' }

function verifyRoute(links, key, site, line, label) {
  const found = links.find(entry => entry.to.law === key && entry.to.section === site && (entry.to.lawLine ?? null) === line)
  assert.equal(found?.label, label)
  const place = readerPlace(new URLSearchParams(found.to))
  assert.deepEqual([place.law.key, place.section, place.line], [key, site, line])
}
test('every table reference opens in both directions, including links between grids', () => {
  const pages = new Set()
  const addresses = new Map()
  function record(key, site, line, isTable) {
    assert.equal(canonical(key), key)
    const part = byKey.get(key).shard
    const position = tablePosition(key, site, line)
    if (line === null) {
      assert.equal(position, null)
      assert.ok(site.startsWith('sch'))
      return
    }
    assert.ok(position)
    if (!addresses.has(part)) addresses.set(part, [])
    addresses.get(part).push({ key, site, position, isTable })
    pages.add(key + '/' + site)
  }
  for (const [k, s, a, paragraph, t, u, b, caption, kind] of connections) {
    const { tables, figures } = tablesAt(k, s, a)
    verifyRoute(kind && kind !== 'table' ? figures : tables, t, u, b, caption)
    verifyRoute(tablesAt(t, u, b).references, k, s, a, paragraph)
    record(k, s, a, false)
    record(t, u, b, !kind || (kind === 'table' && t === '26_58'))
  }
  for (const [part, rows] of addresses) {
    const path = new URL('../../public/laws/reading-' + part + '.json.gz', import.meta.url)
    const { laws } = JSON.parse(gunzipSync(readFileSync(path)))
    for (const { key, site, position, isTable } of rows) {
      const { block, row, cell } = position
      const item = laws[key][site][1][block - 1]
      assert.ok(item)
      if (row || isTable) assert.equal(item[3], 'table')
      if (row) assert.ok(item[2].rows[row - 1][cell - 1][4].length)
    }
  }
  assert.equal(connections.length, 564)
  assert.ok(pages.size > 375)
})
test('a paragraph names specific factors or a range of tables', () => {
  const factors = tablesAt('296_97', 'body:8.34').tables
  assert.equal(factors.length, 3)
  assert.equal(new Set(factors.map(row => row.label)).size, 3)
  const { limited, tables } = tablesAt('296_97', 'body:8.34', '19')
  assert.ok(limited)
  assert.equal(tables.length, 1)
  assert.match(tables[0].label, / · 25$/)
  assert.equal(tables[0].to.lawLine, '1.8.2')
  const signals = tablesAt('296_97', 'body:26.34', '10').tables
  assert.deepEqual(signals.map(row => row.to.section), Array.from({ length: 7 }, (_, i) => 'body:table-26-' + (i + 1)))
})

test('distinguish the list of management zones, map and separate illustrations', () => {
  const zones = tablesAt('278_2001', 'body:5')
  assert.deepEqual(zones.tables.map(row => row.to.section), ['body:part-a1'])
  assert.deepEqual(zones.figures.map(row => row.to.section), ['body:part-a2'])
  assert.equal(tablesAt('21_2012', 'body:13', '2').figures[0].to.section, 'sch2:diagram')
  assert.equal(tablesAt('21_2012', 'sch1:diagram').references.length, 2)
})

test('links distinguish fuel rows, and do not infer an address from a similar heading', () => {
  const [gas] = tablesAt('96317', 'body:4').tables
  const [oil] = tablesAt('96317', 'body:10').tables
  assert.equal(gas.to.law, '08040')
  assert.notEqual(gas.to.lawLine, oil.to.lawLine)
  assert.match(gas.label, /Gasoline/)
  assert.match(oil.label, /Light Fuel Oil/)
  for (const line of [null, '0', '2.0.2', '2.004.2', '2.999.1', '1+1', '-10']) {
    assert.equal(tablePosition('08040', 'sch1:table', line), null)
  }
  assert.equal(tablePosition('447_83', 'body:88', '16'), null)
  assert.equal(tablePosition('296_97', 'body:26.61', '4'), null)
})
test('individual signs identify the right cell while whole schedules keep their full scope', () => {
  const lookup = (site, line) => tablesAt('26_58', site, line)
  const stop = lookup('body:23.13', '5').figures[0].to
  assert.equal(stop.lawLine, '3.1.2')
  assert.equal(stop.section, 'sch7:')
  const rules = lookup(stop.section, stop.lawLine).references
  assert.ok(rules.some(item => item.to.section === 'body:23.13' && item.to.lawLine === '5'))
  assert.ok(!rules.some(item => item.to.section === 'body:42.02'))
  assert.equal(lookup('sch7:', '13.7.1').references.length, 0)
  assert.equal(lookup('body:42.02', '19').figures[0].to.lawLine, '13.1.2')
  assert.deepEqual(lookup('body:19.08').figures[0].to, {
    view: 'laws', law: '26_58', section: 'sch5:', lawTab: 'sections'
  })
  assert.equal(lookup('sch5:').references[0].to.section, 'body:19.08')
})
