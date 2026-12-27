import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { lawRoute } from './lawRoute.js'
import { STORIES, storyLink, storyOf } from './lawStories.js'
import { byKey } from './laws.js'
import { isCurrent, readerPlace } from './directory.js'
import { districtSchedule, familyOrder, healthSchedule, topicChoice } from './discover.js'
import { connectedBodies, fundPlates, healthPair, lawsForBody, lawsForPlate, payLink, portfolioLink, portfolios, regions, roadPlates } from './links.js'
import { drivingPoints, fullTable, pointsPage, pointsRule } from './drivingPoints.js'
import { places, placesPage } from './places.js'
import { mapsPage } from './treatyMaps.js'
import { organizationPage } from './organizations.js'
import { courtToLean } from './recordLinks.js'
import { BODIES, whatGoverns } from './publicBodies.js'

const address = (to) => '?' + new URLSearchParams(Object.entries(to).filter(([, value]) => value !== null && value !== undefined && value !== ''))
const opens = (to, page, message) => {
  const route = lawRoute(typeof to === 'string' ? to : address(to))
  assert.equal(route.page, page, message ?? (typeof to === 'string' ? to : address(to)))
  return route
}

// The addresses the view wrote before it had a map. Each still opens the same thing.
test('an old address opens what it always opened', () => {
  for (const [search, page] of [
    ['?view=laws', 'map'],
    ['?view=laws&lawScope=laws', 'all'], ['?view=laws&lawScope=laws&lawKind=Act', 'all'], ['?view=laws&lawKind=Regulation', 'all'],
    ['?view=laws&lawScope=laws&lawQuery=477%2F2003', 'all'],
    ['?view=laws&lawScope=laws&lawKind=History', 'library'], ['?view=laws&lawScope=laws&lawKind=Federal&lawQuery=C-46', 'library'],
    ['?view=laws&lawScope=laws&lawKind=Constitution', 'library'], ['?view=laws&lawKind=Organizations', 'library'],
    ['?view=laws&lawScope=laws&lawKind=Records', 'library'], ['?view=laws&lawKind=Portfolio', 'library'],
    ['?view=laws&lawScope=sections', 'library'], ['?view=laws&lawScope=sections&lawKind=Forms', 'library'],
    ['?view=laws&lawScope=sections&lawKind=Text&lawQuery=wildlife+tree', 'library'], ['?view=laws&lawKind=Headings', 'library'],
    ['?view=laws&lawScope=ministries', 'library'], ['?view=laws&lawQuery=tenancy', 'search'],
    ['?view=laws&lawScope=points&lawQuery=stop&lawPoints=2', 'points'], ['?view=laws&lawScope=places&lawPlace=wells', 'places'],
    ['?view=laws&lawScope=maps', 'maps'], ['?view=laws&portfolio=FOR', 'ministry'],
    // A law alone opens the law. Its story is a link there.
    ['?view=laws&law=02078', 'law'], ['?view=laws&law=477_2003', 'law'], ['?view=laws&law=96318', 'law'], ['?view=laws&law=14_2004', 'law'],
    // A place in a law, or a way of reading it.
    ['?view=laws&law=02078&section=body:41', 'read'], ['?view=laws&law=02078&section=41', 'read'], ['?view=laws&law=02078&lawTab=references', 'read'],
    ['?view=laws&law=02078&lawTab=records', 'read'], ['?view=laws&law=02078&lawTab=administration', 'read'], ['?view=laws&law=02078&lawTab=sections', 'read'],
    ['?view=laws&law=96318&section=body:12', 'read'], ['?view=laws&law=96318&section=body:150&lawTab=sections', 'read'],
    ['?view=laws&law=96436&section=body:9.6&lawSection=9.6', 'read'], ['?view=laws&law=26_58&section=body:28.01&lawFrom=points', 'read'],
    // A story, by the section it is about or by a choice made in it.
    ['?view=laws&law=96318&section=body:150&plate=1921-tab', 'story'], ['?view=laws&law=96436&section=body:9.6', 'story'],
    ['?view=laws&law=96436&plate=parks-kermode', 'story'], ['?view=laws&law=293_2001&section=body:2&body=northern-health', 'story'],
    ['?view=laws&body=northern-health', 'story'], ['?view=laws&law=262_2023&area=20000', 'story'], ['?view=laws&law=137_2014&section=body:10', 'story'],
    ['?view=laws&law=137_2014&forest=DPG', 'story'], ['?view=laws&law=213_99&lawDistrict=57', 'story'], ['?view=laws&law=23015&districtCode=NVS', 'story'],
    ['?view=laws&law=371_93&section=sch1:7', 'story'], ['?view=laws&law=371_93&payKind=board&payCents=-7500000', 'story']
  ]) opens(search, page)
})

test('the new addresses open their pages', () => {
  assert.deepEqual(opens('?lawArea=home', 'area'), { page: 'area', id: 'home' })
  assert.deepEqual(opens('?lawFor=build&lawIn=vancouver', 'situation'), { page: 'situation', id: 'build', place: 'vancouver' })
  assert.equal(opens('?lawFor=rent', 'situation').place, 'most')
  opens('?lawScope=timeline&lawYear=2002', 'timeline')
  opens('?lawScope=situations', 'situations')
  opens('?lawScope=look', 'look')
  for (const { law } of STORIES) assert.equal(opens(storyLink(law), 'story').key, law)
  opens('?law=02078&lawTab=story', 'law')
})

test('links from the rest of the site still open the page they name', () => {
  for (const id of roadPlates) opens(lawsForPlate(id).to, 'story')
  for (const id of fundPlates) opens(lawsForPlate(id).to, 'story')
  for (const { id } of regions) opens(lawsForBody(id)[0].to, 'story')
  opens(payLink, 'story')
  for (const { code, node } of portfolios) { opens(portfolioLink(code), 'ministry'); assert.ok(lawsForBody(node).length) }
  for (const [node, , key, section] of connectedBodies) {
    const { to } = lawsForBody(node).find(({ to }) => to.law === key && to.section === section)
    const at = lawRoute(address(to))
    assert.ok(at.page === 'read' || (at.page === 'story' && (key === '137_2014' || storyOf(key).section === section)), address(to))
  }
  for (const id of ['chief-electoral-officer', 'innovate-bc']) assert.ok(lawsForBody(id).some(({ to }) => lawRoute(address(to)).page === 'story'), id)
  for (const body of BODIES.filter(({ node, related }) => node && !related)) {
    const link = lawsForBody(body.node).find(({ to }) => to.lawFor === body.id)
    assert.equal(link?.label, whatGoverns(body))
    opens(link.to, 'situation')
  }
  assert.ok(lawsForBody('northern-health').some(({ to }) => to.lawFor === 'health-authority'))
  opens(districtSchedule('57'), 'read')
  opens(healthSchedule(healthPair('northern-health')), 'read')
  opens(familyOrder, 'read')
  opens(pointsPage('stop'), 'points')
  opens(fullTable, 'read')
  opens(pointsRule, 'read')
  opens({ ...drivingPoints('stop sign')[0].to, lawFrom: 'points' }, 'read')
  opens(mapsPage(), 'maps')
  opens(organizationPage(), 'library')
  for (const place of places) {
    opens(placesPage(place.id), 'places')
    if (place.topic) opens(place.topic, storyOf(place.topic.law) ? 'story' : 'law')
    for (const { to } of place.sections) opens(to, 'read')
  }
  for (const { key } of Object.values(courtToLean)) assert.ok(byKey.has(key))
  assert.equal(opens(topicChoice('96436', 'Kermode'), 'story').key, '96436')
})

test('a story still reads its choice from the address', () => {
  assert.equal(readerPlace(address(storyLink('96318', { plate: '1921-tab' }))).plate, '1921-tab')
  assert.equal(readerPlace(address(storyLink('293_2001', { body: 'northern-health' }))).pair.region.id, 'northern-health')
})

test('each story belongs to a current law', () => {
  for (const { law, act } of STORIES) for (const key of [law, act]) assert.ok(byKey.has(key) && isCurrent(byKey.get(key)), key)
})

test('leaving Laws clears every address key it writes', () => {
  const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8')
  const cleared = read('../site/App.jsx')
  const keys = new Set(['LawMap.jsx', 'AllLaws.jsx', 'LawTimeline.jsx', 'LawLibrary.jsx', 'LawReader.jsx', 'lawRoute.js', 'lawIndex.js', 'lawStories.js', 'LawHome.jsx']
    .flatMap((file) => read(file).match(/\blaw(?:Tab|Kind|Query|Scope|Area|For|In|Year|Merge|Size|Mark|Old|From|Points|Place|Line|Section|Match|History|Mention|Agency|Code|Listing|District)\b/g) ?? []))
  for (const key of keys) assert.ok(cleared.includes(`'${key}'`), key)
})
