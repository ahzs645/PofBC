import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { artworkLinks, versionName } from './logoVariants.js'
import { fireDepartmentById } from '../fire/departments.js'
import {
  ACKNOWLEDGEMENT_KINDS, LOGO_STATUS_NOTES, NATIONS, NATION_COUNCILS, NATION_COUNTS, NATION_LANGUAGES, NATION_PLACE_KEYS,
  nationById, nationDesigns, nationPreview, nationMembers, nationOtherNames, nationPlace, nationSources, primaryNationLogo, searchNations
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
      // The published file always remains available in its own colours.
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

test('each design opens on a source vector or a separate, traceable reconstruction', () => {
  const directory = new Set(readdirSync(repo('public/first-nations/reconstructions')))
  for (const nation of NATIONS) {
    const designs = nationDesigns(nation)
    assert.equal(new Set(designs.map(logo => versionName(nation, logo))).size, designs.length, nation.id)
    if (designs.some(logo => logo.isVector && !logo.detail)) assert.ok(primaryNationLogo(nation).isVector, nation.id)
    for (const logo of nation.logos) {
      const drawing = logo.reconstruction
      assert.equal(Boolean(drawing), !logo.preferredSource && !logo.isVector, logo.id)
      assert.equal(nationPreview(logo), drawing?.previewFile ?? logo.previewFile)
      if (logo.preferredSource) {
        const preferred = designs.find(item => item.id === logo.preferredSource)
        assert.equal(preferred?.sameDesignAs, logo.id)
        assert.ok(preferred.comparisonFrame || preferred.reconstruction, logo.id)
      }
      if (!drawing) continue
      assert.equal(drawing.sourceSha256, logo.sha256, logo.id)
      const files = [[drawing.file, drawing.sha256]]
      if (drawing.previewSha256) files.push([drawing.previewFile, drawing.previewSha256])
      else assert.equal(drawing.previewFile, drawing.file)
      for (const [file, digest] of files) {
        assert.ok(directory.delete(file.replace('first-nations/reconstructions/', '')), file)
        assert.equal(createHash('sha256').update(readFileSync(repo('public/' + file))).digest('hex'), digest, file)
      }
      const text = readFileSync(repo('public/' + drawing.file), 'utf8')
      assert.match(text, /preliminary reconstruction/i)
      assert.match(text, /<path /)
      assert.doesNotMatch(text, /<(?:\w+:)?(?:script|foreignObject|image|text)\b|\bhref\s*=|data:image/i)
      const ids = [...text.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
      assert.equal(ids.length, new Set(ids).size, drawing.file)
      for (const [, id] of text.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(id), `${drawing.file} · ${id}`)
    }
  }
  assert.equal(directory.size, 0, [...directory].join(', '))
})

test('related artwork links are reciprocal and scoped to the same Nation', () => {
  for (const nation of NATIONS) {
    const designs = nationDesigns(nation)
    for (const logo of designs) {
      const { sources, uses } = artworkLinks(nation, logo)
      const components = logo.reconstruction?.shared ?? []
      assert.equal(components.length, sources.length, logo.id)
      for (const source of sources) {
        assert.ok(source !== logo && designs.includes(source), source.id)
        assert.equal(components.find(part => part.source === source.id).sha256, source.sha256)
        assert.ok(artworkLinks(nation, source).uses.includes(logo))
      }
      for (const related of uses) assert.ok(artworkLinks(nation, related).sources.includes(logo))
    }
  }
  const spuzzum = nationById('spuzzum')
  const horizontal = spuzzum.logos.find(logo => logo.file.endsWith('spuzzum-horizontal.png'))
  assert.deepEqual(artworkLinks(spuzzum, horizontal).sources.map(s => s.kind).sort(), ['emblem', 'wordmark'])
  for (const [id, dependent, primary] of [
    ['haida-nation', 'haida-nation-logo-2', 'haida-nation-logo'],
    ['kitsumkalum', 'kitsumkalum-logo-2', 'kitsumkalum-emblem'],
    ['lyackson', 'lyackson-logo', 'lyackson-emblem-2'],
    ['tobacco-plains', 'tobacco-plains-emblem-2', 'tobacco-plains-logo']
  ]) {
    const nation = nationById(id)
    const design = nation.logos.find(logo => logo.id === dependent)
    assert.deepEqual(artworkLinks(nation, design).sources.map(s => s.id), [primary])
  }
})

test('the artwork filters cover each matching record once', () => {
  for (const [show, select] of [
    ['vector', logo => logo.isVector],
    ['drawing', logo => logo.reconstruction],
    ['review', logo => logo.reconstruction?.attention]
  ]) {
    assert.deepEqual(searchNations({ show, sort: 'name' }), NATIONS.filter(n => n.logos.some(select)), show)
  }
})

test('a source lead is separate from a published file or a drawing', () => {
  for (const nation of NATIONS) {
    if (!nation.artworkResearch) continue
    assert.ok(['open', 'located'].includes(nation.artworkResearch.status))
    assert.ok(nation.artworkResearch.note)
    assert.equal(nation.logos.length, 0, nation.id)
    assert.equal(primaryNationLogo(nation), null)
  }
})
