import assert from 'node:assert/strict'
import { test } from 'node:test'
import { COLLECTING } from '../gallery/collectingData.js'
import { IDENTITY_SUBJECTS } from '../gallery/identitySubjects.js'
import { withOrganizationLinks } from './organizationLinks.js'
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
    for (const link of [record.website, record.reference, record.careersSearch]) {
      if (link) assert.ok(isWebUrl(link.url), id)
    }
    if (typeof record.careers === 'string') {
      assert.ok(isWebUrl(directory.recruitment[record.careers]?.url), id)
    } else if (record.careers) {
      assert.ok(isWebUrl(record.careers.url), id)
      assert.ok(['direct', 'specialized'].includes(record.careers.kind), id)
    }
  }
})

test('the current Crown and affiliated gallery records have organization links under their own IDs', () => {
  const crowns = COLLECTING.filter((body) => body.current && body.kind === 'crown-corporation')
  const affiliates = IDENTITY_SUBJECTS.filter((subject) => subject.family === 'affiliated-organizations' && subject.current !== false)
  assert.ok(crowns.length && affiliates.length)
  for (const subject of [...crowns, ...affiliates]) {
    assert.ok(withOrganizationLinks({ id: subject.id }).officialUrl, subject.id)
  }

  const charity = withOrganizationLinks({ id: 'bc-cancer-foundation' })
  const healthService = withOrganizationLinks({ id: 'sub-bc-cancer' })
  assert.equal(new URL(charity.careers.url).hostname, 'bccancerfoundation.com')
  assert.notEqual(charity.careers.url, healthService.careers.url)
  const historicalFerry = withOrganizationLinks({ id: 'bc-ferry-corporation' })
  assert.equal(historicalFerry.careers, null)
  assert.equal(historicalFerry.galleryStatus, 'historical')
  assert.ok(historicalFerry.reference?.url)
})

test('Gallery links distinguish employer careers, job searches, and historical sources', () => {
  const princeGeorge = withOrganizationLinks({ id: 'municipality-prince-george' })
  assert.match(princeGeorge.careers.url, /^https:\/\/www\.princegeorge\.ca\//)
  assert.equal(princeGeorge.galleryStatus, 'current')

  const alertBay = withOrganizationLinks({ id: 'municipality-alert-bay' })
  const search = new URL(alertBay.careersSearch.url)
  assert.equal(search.hostname, 'www.civicinfo.bc.ca')
  assert.match(search.searchParams.get('company'), /Alert Bay/)

  const route = withOrganizationLinks({ id: 'expo-line' })
  assert.equal(route.careers.kind, 'shared')
  assert.equal(route.careers.url, withOrganizationLinks({ id: 'british-columbia-rapid-transit-company' }).careers.url)
})
