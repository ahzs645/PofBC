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

test('a ministry seen answering for a body on one date places it that year, and no other', () => {
  const at = (year, id) => governmentIn(year).nodes.find((node) => node.id === id)
  const answered = (node) => node.evidence.filter((entry) => entry.claim.startsWith('Answered to')).map((entry) => entry.claim)
  // The Civil Service Commission: a period to 1947, then the Public Accounts year by year.
  assert.equal(at(1960, 'civil-service-commission').group, 'department-of-the-provincial-secretary-1872')
  assert.equal(at(1960, 'civil-service-commission').inferredGroup, false)
  assert.deepEqual(answered(at(1960, 'civil-service-commission')), ['Answered to the Department of the Provincial Secretary (observed 1960)'])
  // The Liquor Distribution Branch is seen under the Solicitor General in 2005 and not in 2004, so
  // 2004 says nothing: the gap is not filled from either side.
  assert.deepEqual(answered(at(2005, 'liquor-distribution-branch')), ['Answered to the Ministry of Public Safety and Solicitor General (observed 2005-03-31)'])
  assert.equal(at(2004, 'liquor-distribution-branch').inferredGroup, true)
  assert.deepEqual(answered(at(2004, 'liquor-distribution-branch')), [])
})

test('an observation is not a period: it has one date and a source, and is held apart from the periods', () => {
  const observed = HISTORICAL_BODIES.flatMap((body) => (body.responsibleObserved ?? []).map((row) => [body, row]))
  assert.ok(observed.length > 100)
  for (const [body, [ministry, on, source, locator]] of observed) {
    assert.match(on, /^\d{4}(-\d{2}){0,2}$/, `${body.id} ${ministry}`)
    assert.ok(HISTORY_SOURCES[source] && locator, `${body.id} ${ministry} ${on}`)
    assert.ok(!body.established || on >= String(body.established).slice(0, on.length), `${body.id} is seen before it began: ${on}`)
  }
})
