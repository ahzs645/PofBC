import assert from 'node:assert/strict'
import { test } from 'node:test'
import { existsSync, readFileSync } from 'node:fs'
import { organizationIndex, searchOrganizations } from './organizationSearch.js'
import formerNames from './organizationFormerNames.json' with { type: 'json' }
import { organizationPage, organizationTarget, organizationPosition, organizationSections, profiles } from './organizations.js'
import { findDocuments, readerPlace } from './directory.js'
import { topicChoice } from './discover.js'
import { sectionQuery } from './headings.js'
import { findForms } from './forms.js'
import { readSalaryPlace } from '../salaries/viewState.js'
import { employerLaws } from './listedEmployers.js'
import extraEmployers from './organizationEmployers.json' with { type: 'json' }
import board from './councilBoard.json' with { type: 'json' }

test('each organization opens from its full name, short name and printed names', () => {
  assert.equal(organizationIndex.length, 258)
  assert.equal(organizationIndex.flatMap(item => item.entries).length, 511)
  for (const profile of organizationIndex) {
    const { id, title, aliases, entries } = profile
    assert.ok(entries.length)
    assert.equal(new Set(entries.map(item => item.law)).size, entries.length)
    assert.equal(profile.total, new Set([...entries, ...profile.sections].map(item => item.law)).size)
    if (profile.listed) {
      assert.ok(!profile.to)
      if (profile.employer) assert.equal(id, 'law-translink-security-management-ltd')
      assert.ok(entries.every(row => row.printed === title))
    }
    for (const label of [title, ...aliases, ...entries.map(entry => entry.printed)]) {
      const found = searchOrganizations(label, true)
      assert.equal(found.length, 1, label)
      assert.equal(found[0].id, id)
      assert.ok(!sectionQuery(label), label)
      assert.ok(!findForms(label), label)
    }
    assert.equal(searchOrganizations(organizationPage(id).lawQuery)[0].id, id)
    const target = organizationTarget(id)
    assert.equal(target.node || target.logos || searchOrganizations(target.lawQuery, true)[0].id, id)
    for (const entry of entries) {
      const passage = readerPlace(new URLSearchParams(entry.to))
      assert.equal(passage.law.key, entry.law)
      assert.equal(passage.section, entry.site)
      assert.equal(passage.selection, 'agency:' + id)
    }
  }
  for (const unknown of ['BCER', 'BCAC', 'BCSC', 'WCB', 'CBT', 'EST', '???', '']) {
    assert.equal(searchOrganizations(unknown, true).length, 0, unknown)
  }
  assert.equal(searchOrganizations('university').length > 4, true)
  assert.equal(searchOrganizations('icbc', true)[0].id, 'icbc')
  assert.equal(searchOrganizations('p.h.s.a.', true)[0].id, 'provincial-health-services-authority')
  assert.equal(searchOrganizations('BC Housing')[0].entries.length, 6)
  assert.equal(searchOrganizations('Housing BC')[0].id, 'bc-housing')
  assert.equal(searchOrganizations('BC Transit')[0].entries.length, 6)
  assert.equal(searchOrganizations('Small Business BC', true)[0].entries[0].date, '2024-09-01')
  assert.equal(searchOrganizations('British Columbia Innovation Council', true)[0].id, 'innovate-bc')
  assert.equal(searchOrganizations('Haida Gwaii Management Council', true)[0].entries.length, 2)
  assert.equal(searchOrganizations('Board of Examiners', true).length, 0)
  assert.ok(searchOrganizations('Board of Examiners').length >= 2)
  assert.equal(organizationIndex.filter(x => x.listed).length, 110)
})

test('older names open the same organization and its own change of name', () => {
  for (const [id, label] of Object.entries(formerNames)) {
    const matches = searchOrganizations(label, true)
    assert.deepEqual(matches.map(item => item.id), [id], label)
    assert.ok(matches[0].sections.length, label)
  }
  for (const query of ['Malaspina', 'Malaspina University College', 'VIU']) {
    const [profile] = searchOrganizations(query, true)
    assert.equal(profile.id, 'vancouver-island-university')
    const change = profile.sections.find(row => row.law === '220_2008')
    assert.equal(change.position.row, 4)
    assert.equal(change.position.cell, 3)
  }
  assert.equal(searchOrganizations('BC Innovation Council', true)[0].id, 'innovate-bc')
  assert.deepEqual(searchOrganizations('Science Council of British Columbia', true), [])
})

test('organization sections open at a specific paragraph or cell and keep their own return link', () => {
  const seen = new Set()
  for (const { id, law, site, position, to } of organizationSections) {
    assert.ok(profiles.has(id))
    const key = [id, law, site].join('/')
    assert.ok(!seen.has(key), key)
    seen.add(key)
    const place = readerPlace(new URLSearchParams(to))
    assert.equal(place.law.key, law)
    assert.equal(place.section, site)
    assert.equal(place.selection, 'agency:' + id)
    assert.deepEqual(organizationPosition(law, site, place.selection), position)
    assert.equal(organizationPosition(law, site, 'law:' + id), null)
    assert.equal(organizationPosition(law, site, 'agency:unknown'), null)
    assert.equal(organizationPosition(law, 'body:999999', place.selection), null)
    assert.ok(position.block > 0)
    assert.equal(Boolean(position.row), Boolean(position.cell))
  }
  assert.equal(seen.size, 137)
  assert.equal(organizationSections.filter(row => row.position.cell).length, 10)
  const university = searchOrganizations('UBC', true)[0]
  assert.equal(university.sections[0].law, '96468')
  assert.equal(university.sections[0].site, 'body:3')
  assert.equal(organizationPosition('105_2022', 'sch1:', 'agency:sub-mental-health-review-board'), null)
  assert.equal(searchOrganizations('British Columbia Enterprise Corporation')[0].sections[0].law, '22033')
})

test('profile links lead to records held in this edition and pay links identify a single employer', () => {
  const full = existsSync(new URL('../schools/districts.js', import.meta.url))
  const links = organizationIndex.filter(row => row.to)
  assert.equal(links.length, full ? 147 : 91)
  assert.equal(links.filter(row => row.to.view === 'gallery').length, full ? 4 : 0)
  const match = organizationIndex.filter(row => row.employer)
  assert.equal(match.length, 71)
  assert.equal(new Set(match.map(entry => entry.employer)).size, match.length)
  const { employers } = JSON.parse(readFileSync(new URL('../../public/salaries/employers/index.json', import.meta.url)))
  for (const entry of match) {
    assert.ok(profiles.has(entry.id))
    const slug = readSalaryPlace(new URLSearchParams({ view: 'salaries', employer: entry.employer })).employer
    assert.equal(employers.filter(row => row.slug === slug && row.counts.some(Boolean)).length, 1)
    const back = employerLaws(slug).filter(link => link.to.lawKind === 'Organizations')
    assert.deepEqual(back.map(link => link.to), [organizationPage(entry.id)])
    assert.deepEqual(searchOrganizations(back[0].to.lawQuery, true).map(profile => profile.id), [entry.id])
  }
  assert.equal(searchOrganizations('UBC')[0].employer, 'university-of-bc')
  assert.equal(searchOrganizations('BC Housing')[0].employer, 'bc-housing')
  for (const [id, slug] of Object.entries(extraEmployers)) {
    assert.equal(profiles.get(id).employer, slug)
    const record = employers.find(entry => entry.slug === slug)
    if (record.body) assert.equal(id, record.body)
    else assert.ok(['bc-railway-company', 'bc-family-maintenance-agency', 'law-translink-security-management-ltd'].includes(id))
  }
  assert.equal(profiles.get('law-translink-security-management-ltd').employer, 'transit-police')
  assert.ok(!profiles.get('metro-vancouver-transit-police').employer)
  assert.deepEqual(employerLaws('metro-vancouver-transit-police'), [])
  const council = searchOrganizations("First People's Heritage, Language and Culture Council", true)
  assert.equal(council.length, 1)
  assert.equal(council[0].employer, 'first-peoples-cultural-council')
  assert.equal(council[0].entries.find(item => item.law === '96140').block, 23)
  for (const query of ['Partnerships British Columbia Inc.', 'Partnerships British Columbia', 'Partnerships BC']) {
    assert.equal(searchOrganizations(query, true)[0].employer, 'infrastructure-bc')
  }
  assert.equal(searchOrganizations('TSML', true)[0].employer, 'transit-police')
  assert.ok(!searchOrganizations('Transit Police', true)[0].employer)
})

test('council board pay preserves the years with fees only and the separately reported expenses', () => {
  assert.deepEqual(board.map(([year]) => Number(year)), Array.from({ length: 19 }, (_, i) => 2026 - i))
  for (const [year, pay, costs] of board) {
    assert.ok(Number.isInteger(pay) && pay > 0)
    if (year >= '2012' && year <= '2022') assert.equal(costs, null)
    else assert.ok(Number.isInteger(costs) && costs >= 0)
  }
  assert.deepEqual(board[0], ['2026', 34600, 17686])
  assert.deepEqual(board[14], ['2012', 8700, null])
})

test('plain search terms land on the matching topic and the exact amount', () => {
  for (const text of ['Electoral Districts Act', 'electoral district', 'riding', 'ridings']) {
    const found = findDocuments(text)
    assert.ok(found.some(row => row.key === '23015'), text)
    assert.ok(!found.some(row => row.key === '96415'), text)
    assert.equal(topicChoice('23015', text).law, '23015')
  }
  for (const [text, section, delta] of [['75000', 6, 0], ['$75,000.01', 6, 1], ['74,999.99', 6, -1],
    ['25,000', 7, 0], ['$25,000.01', 7, 1], ['24999.99', 7, -1]]) {
    const choice = topicChoice('371_93', text)
    assert.equal(choice.section, 'sch1:' + section)
    assert.equal(choice.payCents, delta)
  }
  assert.equal(topicChoice('371_93', 'council pay').payKind, 'elected')
  for (const query of ['Board pay', 'board member', 'board remuneration', 'directors’ pay']) {
    const choice = topicChoice('371_93', query)
    assert.equal(choice.payKind, 'board')
    assert.equal(choice.section, 'sch1:6')
    assert.ok(findDocuments(query).some(entry => entry.key === '371_93'))
  }
  assert.equal(topicChoice('vanch', 'By-law 14606').law, 'vanch')
  assert.ok(findDocuments('14606').some(row => row.key === 'vanch'))
})
