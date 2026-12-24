import assert from 'node:assert/strict'
import { test } from 'node:test'
import directory from '../government/organizationLinks.json' with { type: 'json' }
import { readFileSync } from 'node:fs'
import { careerLinkFiles } from '../../scripts/build-career-links.mjs'
import airportCareers from '../airports/airportCareers.json' with { type: 'json' }
import { hereOf, sharedSalariesOf } from './places.js'
import { CAREER_PAGES, JOB_SEARCHES, matchingPages } from './directory.js'

test('all collected recruiting destinations appear once and retain each linked organization', () => {
  const members = new Map(CAREER_PAGES.flatMap((page) => page.organizations.map(({ id }) => [id, page.url.replace(/\/$/, '')])))
  const urls = new Set()
  for (const [id, record] of Object.entries(directory.organizations)) {
    const link = typeof record.careers === 'string' ? directory.recruitment[record.careers] : record.careers
    if (link) {
      const url = link.url.replace(/\/$/, '')
      assert.equal(members.get(id), url)
      urls.add(url)
    }
    if (record.careersSearch) assert.ok(JOB_SEARCHES.some((page) => page.url === record.careersSearch.url))
  }
  assert.equal(CAREER_PAGES.length, urls.size)
})

test('services can find a shared recruiter and local job searches keep their own label', () => {
  const [expo] = matchingPages(CAREER_PAGES, 'Expo Line')
  assert.ok(expo.organizations.some(({ name }) => name === 'Millennium Line'))
  assert.match(expo.url, /skytrain-career-opportunities/)
  assert.equal(matchingPages(CAREER_PAGES, 'judicial law clerk')[0].organizations.length, 2)
  assert.match(matchingPages(JOB_SEARCHES, 'Alert Bay')[0].label, /CivicInfo/)
  assert.deepEqual(matchingPages(CAREER_PAGES, 'no-such-employer-xyz'), [])
})

test('Abbotsford city and airport open the same public and employee entry points', () => {
  for (const query of ['City of Abbotsford', 'Abbotsford International Airport']) {
    const [page] = matchingPages(CAREER_PAGES, query)
    assert.equal(page.title, 'City of Abbotsford')
    assert.equal(page.links[0].url, 'https://abbotsford.njoyn.com/CL3/xweb/xweb.asp?page=joblisting&CLID=55227')
    assert.equal(page.links[1].url, 'https://abbotsford.njoyn.com/CL3/xweb/xweb.asp?page=joblisting&CLID=55231')
    assert.match(page.links[1].label, /current City employees/)
  }
})

test('posting boards are stable, employer-linked routes and keep the source reachable', () => {
  for (const page of CAREER_PAGES) {
    if (!page.links.length) continue
    assert.ok(page.links.some((link) => link.url === page.url), page.title)
    assert.equal(new Set(page.links.map((link) => link.url)).size, page.links.length, page.title)
    for (const link of page.links) {
      const url = new URL(link.url)
      assert.ok(link.label.trim(), page.title)
      assert.equal(url.protocol, 'https:', page.title)
      for (const key of url.searchParams.keys()) {
        assert.doesNotMatch(key, /^(tbtoken|chk|jsessionid|phpsessid|samlresponse)$/i, page.title)
      }
    }
    assert.notEqual(page.links[0].audience, 'employees', page.title)
  }
  for (const query of ['Ministry of Transportation and Infrastructure', 'Selkirk College', 'Vancouver Coastal Health', 'College of the Rockies']) {
    assert.ok(matchingPages(CAREER_PAGES, query).some((page) => page.links.some((link) => link.audience === 'employees')), query)
  }
  const ubc = CAREER_PAGES.find((page) => page.title === 'University of British Columbia')
  assert.ok(['Staff postings', 'Faculty postings', 'Student postings'].every((label) => ubc.links.some((link) => link.label === label)))
})

test('the links from Careers to the rest of the site are up to date', () => {
  for (const [file, text] of Object.entries(careerLinkFiles())) {
    assert.ok(readFileSync(new URL('../../' + file, import.meta.url), 'utf8') === text, `${file}: run npm run build:career-links`)
  }
})

test('every organization with a career page opens its own page here, under a name that says which', () => {
  for (const { organizations } of [...CAREER_PAGES, ...JOB_SEARCHES]) {
    for (const { id } of organizations) assert.ok(hereOf(id)?.page && hereOf(id).label, id)
  }
  const salariesFor = (name) => sharedSalariesOf(CAREER_PAGES.find(({ title }) => title === name).organizations)
  assert.equal(salariesFor('BC Public Service'), 'public-service')
  assert.equal(salariesFor('City of Abbotsford'), 'city-of-abbotsford')
  assert.equal(salariesFor('Columbia Basin Trust'), null)
  assert.equal(sharedSalariesOf([{ id: 'no-such-body' }]), null)
})

test('an airport and its career page link to each other', () => {
  for (const [code, name] of Object.entries(airportCareers)) {
    const found = matchingPages(CAREER_PAGES, name)
    assert.equal(found.length, 1, name)
    assert.ok(found[0].organizations.some(({ id }) => hereOf(id).page.airport === code), name)
  }
})
