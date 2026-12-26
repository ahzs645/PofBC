import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fireDepartmentById } from '../fire/departments.js'
import {
  ACKNOWLEDGEMENT_KINDS, LOGO_STATUS_NOTES, NATIONS, NATION_COUNCILS, NATION_COUNTS, NATION_LANGUAGES, NATION_PLACE_KEYS,
  nationById, nationMembers, nationOtherNames, nationPlace, nationSources, primaryNationLogo, searchNations
} from './nations.js'

const repo = (path) => new URL(`../../${path}`, import.meta.url)
const listing = JSON.parse(readFileSync(repo('research/first-nations/registry/federal-first-nations.json'), 'utf8'))
const pin = JSON.parse(readFileSync(repo('research/first-nations/registry/pin.json'), 'utf8'))
const web = (url) => /^https?:\/\//.test(url ?? '')

test('every First Nation in the federal listing has exactly one record', () => {
  const numbers = NATIONS.map(({ bandNumber }) => bandNumber).filter(Boolean)
  assert.equal(new Set(numbers).size, numbers.length)
  for (const band of listing.bands) assert.equal(NATIONS.find(({ bandNumber }) => bandNumber === band.number)?.federalName, band.name, band.name)
  // Daylu Dena Council and Liard First Nation share a name in the provincial layer. They are two First Nations.
  assert.equal(nationById('daylu-dena-council').bandNumber, '1059')
  assert.equal(nationById('liard').bandNumber, '502')
})

test('the facts are the shared registry’s, copied unedited', () => {
  assert.match(pin.commit, /^[0-9a-f]{40}$/)
  for (const [name, hash] of Object.entries(pin.files)) {
    const bytes = readFileSync(repo(`research/first-nations/registry/${name}`))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, `${name}: correct it in bcdatamapper, then run npm run sync:first-nations`)
  }
  const registry = JSON.parse(readFileSync(repo('research/first-nations/registry/nation-registry.json'), 'utf8')).filter(({ government }) => government)
  assert.deepEqual(NATIONS.map(({ id }) => id).sort(), registry.map(({ id }) => id).sort())
  for (const { id, canonical, website = null } of registry) assert.deepEqual([nationById(id).name, nationById(id).website], [canonical, website], id)
})

test('the logo list PGMaps reads names each Nation’s main logo', () => {
  const { notice, nations } = JSON.parse(readFileSync(repo('public/first-nations/logos.json'), 'utf8'))
  assert.ok(notice)
  const held = NATIONS.filter(({ logos }) => logos.length)
  assert.equal(Object.keys(nations).length, held.length)
  for (const nation of held) assert.equal(nations[nation.id].file, primaryNationLogo(nation).previewFile, nation.id)
})

test('ids are unique, addressable slugs', () => {
  assert.equal(new Set(NATIONS.map(({ id }) => id)).size, NATIONS.length)
  for (const nation of NATIONS) {
    assert.match(nation.id, /^[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.equal(nationById(nation.id), nation)
    assert.deepEqual(nationPlace(nation), { view: 'first-nations', nation: nation.id })
    if (nation.website !== null) assert.ok(web(nation.website), nation.id)
    for (const { id } of nation.fireDepartments) assert.ok(fireDepartmentById(id), `${nation.id}: ${id}`)
    for (const { quote, url, kind } of nation.acknowledgement) assert.ok(quote && web(url) && ACKNOWLEDGEMENT_KINDS[kind], nation.id)
  }
  assert.equal(nationById('no-such-nation'), null)
  assert.ok(NATION_PLACE_KEYS.includes('nation'))
})

test('the national governments name their villages, and the modern treaties their dates', () => {
  assert.deepEqual(nationMembers(nationById('haida-nation')).map(({ id }) => id).sort(), ['old-massett', 'skidegate'])
  assert.deepEqual(nationMembers(nationById('nisgaa-lisims')).map(({ id }) => id).sort(), ['gingolx', 'gitlaxtaamiks', 'gitwinksihlkw', 'laxgaltsap'])
  const dates = Object.fromEntries(NATIONS.filter(({ treaty }) => treaty).map(({ id, treaty }) => [id, treaty.effective]))
  assert.equal(dates.tsawwassen, '2009-04-03')
  assert.equal(dates.tlaamin, '2016-04-05')
  assert.equal(dates['nisgaa-lisims'], '2000-05-11')
  assert.equal(Object.values(dates).filter((date) => date === '2011-04-01').length, 5, 'the five Maa-nulth First Nations')
})

test('every logo is a held file with its recorded hash, a preview, a ground and a source', () => {
  const held = new Set(readdirSync(repo('public/first-nations/logos')))
  const used = new Set()
  for (const nation of NATIONS) {
    assert.equal(nation.logoStatus === 'collected', nation.logos.length > 0, nation.id)
    if (!nation.logos.length) assert.ok(LOGO_STATUS_NOTES[nation.logoStatus], nation.id)
    for (const logo of nation.logos) {
      const name = logo.file.replace('first-nations/logos/', '')
      assert.ok(held.has(name) && !used.has(name), logo.file)
      used.add(name)
      const bytes = readFileSync(repo(`public/${logo.file}`))
      assert.equal(createHash('sha256').update(bytes).digest('hex'), logo.sha256, logo.file)
      assert.ok(existsSync(repo(`public/${logo.previewFile}`)), logo.previewFile)
      assert.ok(web(logo.sourceUrl) && web(logo.sourcePage) && logo.publisher, logo.id)
      assert.ok(['light', 'dark'].includes(logo.ground), logo.id)
      assert.match(logo.observedDate, /^\d{4}-\d{2}-\d{2}$/)
      // A sighting dates the file, never the logo's adoption (AGENTS.md, Logo dates).
      for (const key of ['adoption', 'adoptionDate', 'adopted']) assert.equal(logo[key], undefined, logo.id)
      if (logo.isVector) assert.ok(logo.format === 'svg' && !logo.containsRaster, logo.id)
      // Shown as published: no display copy stands in for the Nation's own colours.
      assert.equal(logo.display, undefined, logo.id)
    }
    assert.equal(Boolean(primaryNationLogo(nation)), nation.logos.length > 0, nation.id)
  }
  assert.deepEqual([...held].sort(), [...used].sort())
  assert.equal(NATION_COUNTS.logos, used.size)
})

test('search works without accents, glottal stops or apostrophes, and by former name', () => {
  const finds = (query, id) => assert.ok(searchNations({ query }).some((nation) => nation.id === id), `${query} → ${id}`)
  for (const [query, id] of [
    ['musqueam', 'musqueam'], ['xʷməθkʷəy̓əm', 'musqueam'], ['xwmethkweyem', 'musqueam'], ['tsleil waututh', 'tsleil-waututh'], ['ahousaht', 'ahousaht'],
    ['aqam', 'aqam'], ['tlaamin', 'tlaamin'], ["Tla'amin", 'tlaamin'], ['squamish', 'squamish'], ['tobacco plains', 'tobacco-plains'],
    ['ucluelet', 'ucluelet'], ['bonaparte', 'bonaparte'], ['penticton', 'snpinktn'], ['lower post', 'daylu-dena-council'], ['namgis', 'namgis'], ['lheidli', 'lheidli-tenneh']
  ]) finds(query, id)
  assert.equal(searchNations({ query: 'zzzz no such nation' }).length, 0)
  assert.equal(searchNations().length, NATIONS.length)
  assert.equal(searchNations({ show: 'logo' }).length + searchNations({ show: 'open' }).length, NATIONS.length)
  for (const language of NATION_LANGUAGES) assert.ok(searchNations({ language }).length, language)
  for (const council of NATION_COUNCILS) assert.ok(searchNations({ council }).length, council)
})

test('Nations with a logo come first by default, and no Nation is lost by sorting', () => {
  const listed = searchNations()
  assert.ok(listed.slice(0, NATION_COUNTS.withLogos).every(({ logos }) => logos.length))
  assert.deepEqual(new Set(searchNations({ sort: 'name' })), new Set(listed))
})

test('each page cites its sources once, and lists no other name twice', () => {
  for (const nation of NATIONS) {
    const urls = nationSources(nation).map(({ url }) => url)
    assert.equal(new Set(urls).size, urls.length, nation.id)
    assert.ok(urls.every(web), nation.id)
    const names = nationOtherNames(nation)
    assert.ok(!names.includes(nation.name) && new Set(names).size === names.length, nation.id)
  }
})
