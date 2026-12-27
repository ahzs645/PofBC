import test from 'node:test'
import assert from 'node:assert/strict'
import { held } from '../../scripts/build-law-map.mjs'
import { acts } from './lawIndex.js'
import { buildIndex, searchLaws, stem } from './lawSearch.js'
import { aimAt, siteMatches } from './siteMatches.js'
import { ACROSS } from './lawSituations.js'

const names = JSON.parse(held('public/laws/law-names.json.gz'))
const headings = JSON.parse(held('public/laws/law-headings.json.gz'))
const index = buildIndex({ acts, headings, regs: names.regs })
const find = (query) => {
  const { acts: found, sections, regs, situations } = searchLaws(index, query)
  return { acts: found.map((i) => acts[i].title), sections: sections.map(([i, row]) => acts[i].title + ': ' + headings[i][row][1]), regs: regs.map((i) => names.regs[i][1]), situations }
}

test('everyday words find the law that uses another word', () => {
  for (const [query, title] of [
    ['tenant', 'Residential Tenancy Act'], ['tenants', 'Residential Tenancy Act'], ['can my landlord raise my rent', 'Residential Tenancy Act'],
    ['condo', 'Strata Property Act'], ['airbnb', 'Short-Term Rental Accommodations Act'], ['divorce', 'Family Law Act'],
    ['icbc', 'Insurance (Vehicle) Act'], ['residential tenancy', 'Residential Tenancy Act'], ['human rights', 'Human Rights Code']
  ]) assert.ok(find(query).acts.slice(0, 3).includes(title), `${query}: ${find(query).acts.slice(0, 3)}`)
  assert.ok(find('can my landlord raise my rent').sections.slice(0, 5).includes('Residential Tenancy Act: Rent increases'))
  assert.ok(find('can my landlord raise my rent').situations.includes('rent'))
  assert.equal(stem('tenancy'), stem('tenants'))
})

test('a regulation number finds that regulation however it is written', () => {
  for (const query of ['477/2003', 'B.C. Reg. 477/2003', 'BC Reg 477/2003', 'reg 477/2003']) assert.deepEqual(find(query).regs, ['Residential Tenancy Regulation'], query)
})

test('every current Act is found by its own title', () => {
  const lost = acts.filter(({ i, title }) => !searchLaws(index, title.replace(/ Act$/, '')).acts.slice(0, 12).includes(i))
  assert.deepEqual(lost.map(({ title }) => title), [])
})

test('nothing sensible finds nothing', () => {
  assert.deepEqual(searchLaws(index, 'zzyzx'), { acts: [], sections: [], regs: [], situations: [] })
  assert.deepEqual(searchLaws(index, ''), { acts: [], sections: [], regs: [], situations: [] })
})

test('the rest of the site is still searched, and opens the same choice as before', () => {
  assert.equal(siteMatches('Criminal Code section 730').code, '730')
  assert.ok(siteMatches('Form F102').forms.length)
  assert.equal(siteMatches('section 9.6').section, true)
  assert.equal(siteMatches('stop sign points').points.lawScope, 'points')
  assert.equal(siteMatches('North Vancouver-Seymour').district.districtCode, 'NVS')
  assert.equal(siteMatches('treaty map').treaty.lawScope, 'maps')
  assert.ok(siteMatches('BC Hydro').organizations.length)
  assert.ok(siteMatches('Prince George').places.length)
  assert.deepEqual(siteMatches('Kermode').stories, ['96436'])
  assert.equal(aimAt('96436', 'Kermode').plate, 'parks-kermode')
  assert.equal(aimAt('14_2004', 'wildlife trees').lawTab, 'story')
  assert.ok(siteMatches('Science Council').laws.some(({ key }) => key === '96415tca'))
})

test('the general laws quote their own wording', () => {
  assert.equal(ACROSS.length, 6)
  for (const [, , quote] of ACROSS) assert.ok(quote.length > 10)
})
