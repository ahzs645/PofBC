import assert from 'node:assert/strict'
import { test } from 'node:test'
import directory from './organizationLinks.json' with { type: 'json' }
import { governmentIn, PRESENT_YEAR } from './snapshot.js'
import { RELATED_BODIES, relatedBodyById } from './relatedBodies.js'

test('current ministry records use ministry landing pages and the public service careers route', () => {
  const now = governmentIn(PRESENT_YEAR).nodes
  const ministries = now.filter((node) => node.kind === 'ministry')
  assert.ok(ministries.length > 0)
  for (const ministry of ministries) {
    assert.match(ministry.officialUrl, /\/ministries-organizations\/ministries\//)
    assert.equal(ministry.careers.kind, 'shared')
    assert.equal(ministry.careers.url, directory.recruitment['bc-public-service'].url)
  }
  assert.equal(now.find((node) => node.id === 'northern-health').careers.kind, 'direct')
  assert.ok(governmentIn(PRESENT_YEAR - 1).nodes.every((node) => !node.careers))
})

test('the related bodies directory has a recruiting route for each current school district', () => {
  const districts = RELATED_BODIES.filter((body) => body.schoolDistrict)
  assert.ok(districts.length > 0)
  for (const district of districts) {
    assert.equal(district.careers?.kind, 'direct', district.id)
  }
  assert.equal(relatedBodyById('forrex').careers, undefined)
})

test('organization link records have valid web destinations and shared recruiters', () => {
  const isWebUrl = (value) => ['http:', 'https:'].includes(new URL(value).protocol)
  for (const [id, record] of Object.entries(directory.organizations)) {
    if (record.website) assert.ok(isWebUrl(record.website.url), id)
    if (typeof record.careers === 'string') {
      assert.ok(isWebUrl(directory.recruitment[record.careers]?.url), id)
    } else if (record.careers) {
      assert.ok(isWebUrl(record.careers.url), id)
      assert.ok(['direct', 'specialized'].includes(record.careers.kind), id)
    }
  }
})
