import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { byKey } from './laws.js'
import { readerPlace } from './directory.js'
import { codeLocation, codeLinks } from './criminalCode.js'
import { drivingPoints, fullTable, offences, pointCounts, pointEntry, pointPosition, pointsHere, pointsPage, pointsTopic } from './drivingPoints.js'

test('driving points keep each item, description and point count together', () => {
  const { law: key, section: site } = fullTable
  const law = byKey.get(key)
  const path = new URL('../../public/laws/reading-' + law.shard + '.json.gz', import.meta.url)
  const table = JSON.parse(gunzipSync(readFileSync(path))).laws[key][site]
  const linked = pointEntry(key, site, table)
  assert.equal(new Set(offences.map(row => row.address)).size, 204)
  assert.deepEqual(pointCounts.map(count => drivingPoints('', count).length), [73, 70, 2, 4, 55])
  const totals = { provincial: 0, federal: 0, other: 0 }
  for (const row of offences) {
    const { line, section, returnTo } = readerPlace(new URLSearchParams({
      ...row.to, lawFrom: 'points', lawQuery: row.printed, lawPoints: String(row.points)
    }))
    assert.equal(section, site)
    assert.deepEqual(returnTo, pointsPage(row.printed, String(row.points)))
    assert.equal(pointsHere(key, site, line).selected, row)
    assert.deepEqual(pointPosition(key, site, line), { block: row.block, row: row.row, cell: 4 })
    const cells = linked[1][row.block - 1][2].rows[row.row - 1]
// Keep the wording in the table. A shortcut must land on the same provision.
    assert.equal(cells[3][4].join('').replace(/\s+/g, ' ').trim(), row.offence)
    const cell = cells[1][4][0]
    if (row.entry) {
      totals.provincial++
      assert.equal(cell[0], 'sectionref')
      assert.equal(cell[1].replace(/\s+/g, ''), 'Section' + row.printed)
      assert.deepEqual(cell[2], row.entry)
      const { law: target, section, line } = readerPlace(new URLSearchParams(row.entry))
      assert.equal(target.key, row.key)
      assert.ok(pointsHere(target.key, section, line).rows.includes(row))
      if (line) assert.equal(pointPosition(target.key, section, line).block, Number(line))
    } else if (row.lawCode) {
      totals.federal++
      const { block, row: position } = codeLocation(law, site, row.lawCode)
      assert.deepEqual([block, position], [row.block, row.row])
      assert.ok(codeLinks(row.lawCode).en.includes('/C-46/'))
    } else {
      totals.other++
      assert.equal(typeof cell, 'string')
    }
  }
  assert.deepEqual(totals, { provincial: 150, federal: 19, other: 35 })
  assert.match(pointsHere(key, site, '8.4.4').selected.note, /^Item 3 does not apply/)
})
test('topic and driving searches recognize plain language and printed references', () => {
  assert.deepEqual(pointsTopic('demerit points'), pointsPage())
  assert.deepEqual(pointsTopic('4 points'), pointsPage('', '4'))
  assert.deepEqual(pointsTopic('points for speeding'), pointsPage('speeding'))
  assert.equal(pointsTopic('viewpoints'), null)
  assert.equal(drivingPoints('s. 147(1)', '')[0].offence, 'Speed in school zone')
  assert.deepEqual(drivingPoints('cell phone', '4').map(r => r.printed), ['214.2(1)', '214.2(2)'])
  assert.deepEqual(drivingPoints('school zone', '2'), [])
  assert.deepEqual(drivingPoints('stop sign', '3').map(row => row.address), ['8.59.4'])
  assert.ok(drivingPoints('speeding', '3').length > 5)
})
