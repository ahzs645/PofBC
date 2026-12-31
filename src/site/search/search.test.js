// The site-wide search: how it matches and ranks, and that every kind of record it lists leads to a
// real page. The catalogues that only Vite can load (vendor TypeScript, import.meta.glob) and those
// fetched at runtime are driven in a browser by scripts/check-command-palette.mjs, with these.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fold, isSearchShortcut, prepareRecord, scoreRecord, searchRecords, wordsOf } from './searchModel.js'
import { PEOPLE_SOURCE, SEARCH_SOURCES, SEARCH_TYPES, SEARCH_TYPE_ORDER, searchTypeById } from './searchSources.js'

const VIEW_IDS = [...readFileSync(new URL('../ViewSwitcher.jsx', import.meta.url), 'utf8').matchAll(/\{ id: '([\w-]+)', label: '[^']*', group:/g)].map(([, id]) => id)
const record = (title, more = {}) => prepareRecord({ type: 'test', id: title, title, to: { view: 'gallery' }, ...more })
const titles = (records, query, options) => searchRecords(records, query, options).groups.flatMap((group) => group.records.map(({ title }) => title))

test('text is compared without accents, case, apostrophes or punctuation', () => {
  assert.equal(fold('  Société des Traversiers — “Québec” '), 'societe des traversiers quebec')
  assert.equal(fold('Workers’ Compensation Board'), 'workers compensation board')
  assert.equal(fold("Workers' Compensation Board"), 'workers compensation board')
  assert.equal(fold('Courts & Tribunals'), 'courts and tribunals')
  assert.deepEqual(wordsOf('  SD57 · Prince   George '), ['sd57', 'prince', 'george'])
  assert.deepEqual(wordsOf(' · '), [])
})

test('every word of the query must be found, in the title or in the other text', () => {
  const college = record('Okanagan College', { subtitle: 'Public college', keywords: ['OC', 'Okanagan University College', 'OUC'] })
  assert.ok(scoreRecord(college, ['okanagan']))
  assert.ok(scoreRecord(college, ['ouc']), 'an alias finds it')
  assert.ok(scoreRecord(college, ['public', 'okanagan']), 'words may come from the title and the subtitle')
  assert.equal(scoreRecord(college, ['okanagan', 'airport']), 0, 'a word found nowhere rules it out')
  assert.equal(scoreRecord(college, []), 0)
})

test('a whole title outranks its beginning, a word begun outranks a word’s middle, a title outranks an alias', () => {
  const records = [
    record('Subcommittee on public accounts'),
    record('UBC Okanagan'),
    record('UBC'),
    record('University of British Columbia', { keywords: ['UBC'] }),
    record('Museum of Anthropology at UBC')
  ]
  assert.deepEqual(titles(records, 'ubc'), ['UBC', 'UBC Okanagan', 'Museum of Anthropology at UBC', 'University of British Columbia', 'Subcommittee on public accounts'])
  assert.deepEqual(titles(records, 'UBC okan'), ['UBC Okanagan'])
  assert.deepEqual(titles([record('BC Hydro and Power Authority'), record('BC Hydro'), record('Hydro crest, BC Electric')], 'bc hydro').slice(0, 2), ['BC Hydro', 'BC Hydro and Power Authority'])
})

test('results are grouped by kind, each showing its best few and counting the rest', () => {
  const records = [
    ...Array.from({ length: 9 }, (_, at) => prepareRecord({ type: 'flags', id: `f${at}`, title: `Flag of Kelowna ${at}`, to: { view: 'flags', flag: `f${at}` } })),
    prepareRecord({ type: 'sections', id: 'flags', title: 'Flags', to: { view: 'flags' } }),
    prepareRecord({ type: 'police', id: 'p', title: 'Kelowna RCMP', subtitle: 'Flag bearer', to: { view: 'police', police: 'p' } })
  ]
  const all = searchRecords(records, 'flag', { perGroup: 5, typeOrder: ['sections', 'flags', 'police'] })
  assert.equal(all.total, 11)
  assert.deepEqual(all.counts, { flags: 9, sections: 1, police: 1 })
  assert.deepEqual(all.groups.map(({ type, total, records: shown }) => [type, total, shown.length]), [['sections', 1, 1], ['flags', 9, 5], ['police', 1, 1]])
  const one = searchRecords(records, 'flag', { type: 'flags', limit: 60 })
  assert.deepEqual(one.groups.map(({ type, records: shown }) => [type, shown.length]), [['flags', 9]])
  assert.equal(one.total, 11, 'the counts still cover every kind, for the chips')
  assert.deepEqual(searchRecords(records, '   ').groups, [])
})

test('the shortcut is Cmd-K or Ctrl-K, and nothing else', () => {
  assert.ok(isSearchShortcut({ metaKey: true, key: 'k' }))
  assert.ok(isSearchShortcut({ ctrlKey: true, key: 'K' }))
  assert.ok(!isSearchShortcut({ key: 'k' }))
  assert.ok(!isSearchShortcut({ ctrlKey: true, altKey: true, key: 'k' }))
  assert.ok(!isSearchShortcut({ metaKey: true, shiftKey: true, key: 'k' }))
})

test('every section of the site is searched, by its own records or as a section', () => {
  assert.equal(new Set(SEARCH_TYPE_ORDER).size, SEARCH_TYPES.length)
  for (const type of SEARCH_TYPES) {
    assert.ok(type.label, type.id)
    assert.equal(searchTypeById(type.id), type)
    if (type.view) assert.ok(VIEW_IDS.includes(type.view), `${type.id} names the view ${type.view}`)
  }
  const searched = new Set(SEARCH_TYPES.map(({ view }) => view))
  // The two tools with no records of their own are found as sections.
  assert.deepEqual(VIEW_IDS.filter((id) => !searched.has(id)), ['stationery', 'certificates'])
  assert.ok(SEARCH_TYPES.some(({ id }) => id === 'sections'))
  assert.equal(PEOPLE_SOURCE.view, 'salaries')
})

test('only the catalogues Node cannot load are left to the browser check', () => {
  const needs = Object.fromEntries(SEARCH_TYPES.filter((type) => type.needs).map(({ id, needs: where }) => [id, where]))
  assert.deepEqual(needs, {
    sections: 'vite', publications: 'vite', patches: 'vite', badges: 'vite', plates: 'vite', decals: 'vite', 'road-signs': 'vite',
    'salary-employers': 'browser', 'salary-people': 'browser'
  })
})

const loadable = SEARCH_SOURCES.filter((source) => !source.needs)
const loaded = new Map()
const recordsOf = async (id) => {
  if (!loaded.has(id)) loaded.set(id, await SEARCH_SOURCES.find((source) => source.id === id).load())
  return loaded.get(id)
}

for (const source of loadable) {
  test(`${source.label}: every record has a title and leads to a page of the site`, async () => {
    const records = await recordsOf(source.id)
    assert.ok(records.length > 0)
    assert.equal(new Set(records.map(({ id }) => id)).size, records.length, 'ids are unique')
    for (const item of records) {
      assert.equal(typeof item.title, 'string', item.id)
      assert.ok(item.title.trim(), `${item.id} has a title`)
      assert.ok(prepareRecord({ ...item, type: source.id }).search.title, `${item.id}'s title can be searched`)
      assert.equal([item.to, item.href, item.generator].filter(Boolean).length, 1, `${item.id} leads to one place`)
      if (item.href) assert.match(new URL(item.href).protocol, /^https?:$/, item.id)
      if (item.to) {
        assert.ok(VIEW_IDS.includes(item.to.view), `${item.id} opens a real view (${item.to.view})`)
        // A record opens its own section, except an airport with artwork, whose page is its logos.
        if (source.id !== 'airports') assert.equal(item.to.view, source.view, item.id)
        assert.ok(Object.keys(item.to).length > 1, `${item.id} names a record, not only a view`)
        for (const [key, value] of Object.entries(item.to)) assert.ok(value !== undefined && value !== null && value !== '', `${item.id}: ${key} is set`)
      }
    }
  })
}

test('each record’s place names something its section can open', async () => {
  const [{ collectionById, entriesOf }, { identitySubjectById }, { relatedBodyById, relatedBodyPlace }, { holderById }, { flagById, COMPONENTS }, { partyById }, { initiativeById }, { findBook }, { POLICE_RECORDS, POLICE_EVENTS }, { SCHOOL_DISTRICTS }, { areaById }, { instrumentById }, { COURT_BODIES }, { resolveInternalPlace }, { FIRE_DEPARTMENTS }, { NATIONS }] = await Promise.all([
    import('../../gallery/collections.js'), import('../../gallery/identityCoverage.js'), import('../../government/relatedBodies.js'), import('../../arms/armsData.js'),
    import('../../flags/catalogue.js'), import('../../parties/parties.js'), import('../../initiatives/initiatives.js'), import('../../guides/guides.js'), import('../../police/catalogue.js'),
    import('../../schools/districts.js'), import('../../health/healthStoryData.js'), import('../../government/instruments.js'), import('../../courts/courtsData.js'), import('../../internal/internalPlaces.js'), import('../../fire/departments.js'), import('../../nations/nations.js')
  ])
  const ids = (list) => new Set(list.map(({ id }) => id))
  const { byKey } = await import('../../laws/laws.js')
  const { BODIES, SITUATIONS } = await import('../../laws/lawSituations.js')
  const { RECIPIENTS: recipients } = await import('../../grants/recipients.js')
  const { default: { departments } } = await import('../../../research/grants/source.json', { with: { type: 'json' } })
  const checks = {
    laws: ({ to }) => to.lawFor ? [...SITUATIONS, ...BODIES].some(({ id }) => id === to.lawFor) : byKey.has(to.law),
    'gallery-collections': ({ to }) => collectionById(to.logos)?.id === to.logos,
    'gallery-marks': ({ to }) => entriesOf(collectionById(to.logos)).some((entry) => entry.id === to.mark),
    'identity-subjects': ({ to }) => Boolean(identitySubjectById(to.subject)),
    'related-bodies': ({ to, id }) => Boolean(relatedBodyById(to.node)) && JSON.stringify(to) === JSON.stringify(relatedBodyPlace(id)),
    arms: ({ to }) => Boolean(holderById(to.holder)),
    flags: ({ to }) => flagById(to.flag)?.id === to.flag,
    'flag-pieces': ({ to }) => ids(COMPONENTS).has(to['flag-component']) && to['flag-tab'] === 'pieces',
    parties: ({ to }) => Boolean(partyById(to.party)),
    initiatives: ({ to }) => Boolean(initiativeById(to.initiative)),
    guides: ({ to }) => { const book = findBook(to.guide); return Boolean(book) && (!to.page || book.pages.some((page) => page.id === to.page)) },
    police: ({ to }) => ids(POLICE_RECORDS).has(to.police),
    'first-nations': ({ to }) => ids(NATIONS).has(to.nation),
    'fire-departments': ({ to }) => ids(FIRE_DEPARTMENTS).has(to.fire),
    'police-events': ({ to }) => ids(POLICE_EVENTS).has(to['police-event']) && to['police-mode'] === 'history',
    'school-districts': ({ to }) => ids(SCHOOL_DISTRICTS).has(to.district),
    'health-areas': ({ to }) => areaById(to.area)?.framework === to.layer,
    legislation: ({ to }) => Boolean(instrumentById(to.instrument)),
    grants: ({ to }) => to['grant-body'] ? Object.hasOwn(recipients, to['grant-body']) : Object.hasOwn(departments, to['grant-department']),
    courts: ({ to }) => ids(COURT_BODIES).has(to.court),
    internal: ({ to }) => Boolean(resolveInternalPlace(new URLSearchParams(to))),
    airports: ({ to }) => to.view === 'airports' ? Boolean(to.airport) : collectionById(to.logos)?.id === to.logos
  }
  for (const [id, opens] of Object.entries(checks)) {
    for (const item of await recordsOf(id)) assert.ok(opens(item), `${id}: ${item.id} → ${JSON.stringify(item.to)}`)
  }
})

test('government results open the body in a year it stood, local bodies with their layer on', async () => {
  const { governmentIn } = await import('../../government/snapshot.js')
  const records = await recordsOf('government')
  const local = records.filter(({ to }) => to.local === '1')
  assert.ok(local.length > 50)
  for (const item of [...records.slice(0, 40), ...local.slice(0, 10)]) {
    assert.ok(Number.isInteger(item.to.year) && item.to.year >= 1871, item.id)
    const { nodes } = governmentIn(item.to.year, { includeUndated: true, includeLocal: true })
    assert.ok(nodes.some((node) => node.id === item.to.node), `${item.to.node} stands in ${item.to.year}`)
  }
  const ministers = await recordsOf('ministers')
  assert.ok(ministers.length > 1000)
  assert.ok(ministers.every(({ to, subtitle }) => to.node && to.year && subtitle))
})

test('an airport with published artwork opens its logos; the rest open the Airports list on it', async () => {
  const [{ AIRPORT_BODIES }, records] = await Promise.all([import('../../airports/airportArtwork.js'), recordsOf('airports')])
  const withArtwork = records.filter(({ to }) => to.view === 'gallery')
  assert.equal(withArtwork.length, AIRPORT_BODIES.length)
  assert.ok(withArtwork.every(({ to }) => AIRPORT_BODIES.some((body) => to.logos === `collected-${body.id}`)))
  assert.ok(records.length - withArtwork.length > 500)
})

test('the search finds the same record under each of its sections', async () => {
  const all = (await Promise.all(loadable.map(async (source) => (await recordsOf(source.id)).map((item) => prepareRecord({ ...item, type: source.id }))))).flat()
  assert.ok(all.length > 7000)
  const found = (query) => Object.fromEntries(searchRecords(all, query, { typeOrder: SEARCH_TYPE_ORDER }).groups.map((group) => [group.type, group.records[0].title]))
  assert.deepEqual(found('okanagan university college'), {
    'gallery-collections': 'Okanagan University College',
    'identity-subjects': 'Okanagan University College',
    'gallery-marks': 'Okanagan University College blue cover panel',
    'related-bodies': 'Okanagan College'
  })
  const police = found('abbotsford police')
  assert.equal(police.police, 'Abbotsford Police Department')
  assert.equal(police['related-bodies'], 'Abbotsford Police Department')
  assert.equal(police['identity-subjects'], 'Abbotsford Police Department')
  assert.equal(found('sd57')['school-districts'], 'SD57 · Prince George')
  assert.equal(found('cyxx').airports, 'Abbotsford International Airport')
  assert.equal(found('college and institute act').legislation, 'College and Institute Act')
  assert.equal(found('rule of the road 1920').posters, 'Rule of the Road · 1920')
})
