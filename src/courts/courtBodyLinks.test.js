import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { COURT_BODIES } from './courtsData.js'
import { GOVERNMENT_TO_COURT, governmentIdForCourt, courtPlaceForGovernmentBody } from './courtBodyLinks.js'

test('every court/government cross-link resolves to existing records in both views', () => {
  const { organizations } = JSON.parse(readFileSync(new URL('../government/organizationLinks.json', import.meta.url), 'utf8'))
  const courts = new Map(COURT_BODIES.map((body) => [body.id, body]))
  for (const [governmentId, courtId] of Object.entries(GOVERNMENT_TO_COURT)) {
    assert.ok(organizations[governmentId], `${governmentId}: unknown government record`)
    assert.ok(courts.has(courtId), `${courtId}: unknown court/tribunal`)
    assert.equal(courts.get(courtId).relatedBodyId, governmentId)
    assert.equal(governmentIdForCourt(courtId), governmentId)
    assert.deepEqual(courtPlaceForGovernmentBody(governmentId), { view: 'courts', court: courtId })
  }
  assert.equal(courtPlaceForGovernmentBody('not-a-body'), null)
  assert.equal(governmentIdForCourt('supreme-canada'), undefined, 'national court must not be linked to a provincial ministry')
})
