import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HISTORICAL_BODIES, HISTORY_SOURCES } from './historyData.js'
import { governmentIn } from './snapshot.js'

const responsibility = id => HISTORICAL_BODIES.find(body => body.id === id).responsible

test('BC Hydro and BCLC use the effective date of Order 233/2013', () => {
  const { nodes } = governmentIn(2013)
  for (const [id, ministry] of [['bc-hydro', 'Ministry of Energy and Mines'], ['bclc', 'Ministry of Finance']]) {
    const periods = responsibility(id)
    const previous = periods.find(([, from]) => from === '2012-09-05')
    const next = periods.find(([name, , to]) => name === ministry && to === '2017-07-18')
    assert.equal(previous[2], '2013-06-10', id)
    assert.equal(next[1], previous[2], id)
    const entries = nodes.find(node => node.id === id).evidence
    const entry = entries.find(item => item.source.url.endsWith('/0233_2013'))
    assert.ok(entry.claim.includes(ministry + ' from 2013-06-10'), id)
  }
})

test('the operative November 2020 order supports the responsibility periods', () => {
  for (const { id, responsible } of HISTORICAL_BODIES) {
    for (const [, , , source, , note] of responsible) {
      assert.doesNotMatch(HISTORY_SOURCES[source] ?? '', /\/0595_2020(?:#|$)/, id)
      assert.doesNotMatch(note ?? '', /\b595\/2020\b/, id)
    }
  }
  const periods = responsibility('columbia-power')
  const before = periods.find(([, , to]) => to === '2020-11-26')
  const after = periods.find(([, from]) => from === '2020-11-26')
  for (const row of [before, after]) assert.ok(HISTORY_SOURCES[row[3]].endsWith('/0602_2020'))
  assert.match(before[0], /Children and Family Development/)
  assert.match(after[0], /Forests, Lands, Natural Resource Operations and Rural Development/)
})
