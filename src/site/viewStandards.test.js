// What every view shares is kept in one place, so a change there changes all of them. This reads the
// views' source and names any that has gone its own way:
//
//   dates                 src/site/dates.js (its own test covers the views)
//   tab title             src/site/pageTitle.js
//   a link gone wrong     src/site/RecordNotFound.jsx
//   search in the address src/site/useAddressText.js
//   directories           src/site/ui/Directory.jsx
//   dropdowns             src/site/ui/Select.jsx
//   colours and sizes     every var(--name) is defined somewhere, or has a fallback
//   title and heading sizes, eyebrows, page width   src/site/site.css

import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const src = new URL('../', import.meta.url)
const read = (file) => readFileSync(new URL(file, src), 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '')
const files = readdirSync(src, { recursive: true }).filter((file) => file.endsWith('.jsx') && !file.includes('node_modules'))

/** The views with records of their own, by the file that reads the record from the address. */
const RECORD_VIEWS = [
  'laws/LawsView.jsx', 'laws/LawPage.jsx', 'laws/LawSituation.jsx', 'laws/LawReader.jsx',
  'airports/AirportsView.jsx', 'arms/ArmsView.jsx', 'courts/CourtsView.jsx', 'events/EventsView.jsx', 'fire/FireDepartmentsView.jsx',
  'grants/GrantsView.jsx', 'flags/FlagsView.jsx', 'gallery/GalleryView.jsx', 'government/GovernmentView.jsx', 'guides/GuidesView.jsx', 'health/HealthStoryView.jsx',
  'initiatives/InitiativesView.jsx', 'internal/InternalLogosView.jsx', 'nations/FirstNationsView.jsx', 'paper-models/PaperModelsView.jsx', 'parties/PartiesView.jsx',
  'patches/PatchesView.jsx', 'plates/PlatesView.jsx', 'police/PoliceView.jsx', 'posters/ShelfView.jsx',
  'publications/PublicationsView.jsx', 'road-signs/RoadSignsView.jsx', 'schools/SchoolDistrictsView.jsx'
]
/** Built on ShelfView, or with no record of their own to open. */
const COVERED = [
  'posters/PostersView.jsx', 'signs/SignsView.jsx', 'cards/CardsView.jsx', 'stickers/StickersView.jsx', 'pins/PinsView.jsx',
  'survey-markers/SurveyMarkersView.jsx', 'careers/CareersView.jsx', 'certificates/CertificatesView.jsx', 'stationery/StationeryView.jsx',
  // Loads its records a file at a time, and says what it could not find beside its own search.
  'salaries/SalariesView.jsx'
]
const DIRECTORIES = ['grants/GrantsView.jsx', 'laws/LawTools.jsx', 'laws/AllLaws.jsx', 'laws/LawLibrary.jsx', 'laws/LawSearch.jsx', 'airports/AirportsView.jsx', 'careers/CareersView.jsx', 'events/EventsView.jsx', 'fire/FireDepartmentsView.jsx', 'flags/FlagsView.jsx',
  'nations/FirstNationsView.jsx', 'parties/PartiesView.jsx', 'police/PoliceView.jsx', 'police/PoliceHistory.jsx', 'police/PoliceMap.jsx', 'schools/SchoolDistrictsView.jsx']
/** The shelves of artwork, which take the same toolbar as the directories. */
const SHELVES = ['patches/PatchesView.jsx', 'pins/PinFilters.jsx', 'plates/PlatesView.jsx', 'posters/ShelfView.jsx', 'publications/PublicationsView.jsx', 'road-signs/RoadSignsView.jsx']

test('every view is listed here, so a new one is held to the same standard', () => {
  const loaded = [...new Set([...read('site/viewLoaders.js').matchAll(/import\('\.\.\/([^']+)'\)/g)].map((match) => match[1]))]
  assert.deepEqual(loaded.filter((file) => ![...RECORD_VIEWS, ...COVERED].includes(file)), [])
})

test('a view with records names the open one in the tab, and says when an address matches none', () => {
  for (const file of RECORD_VIEWS) {
    assert.match(read(file), /usePageTitle\(/, `${file}: the tab does not name the record`)
    assert.match(read(file), /<RecordNotFound /, `${file}: a wrong address is not reported`)
  }
})

test('only the shared title sets the tab', () => {
  const own = files.filter((file) => /setDocumentMeta\(/.test(read(file)))
  assert.deepEqual(own.sort(), ['salaries/SalariesView.jsx', 'site/App.jsx'])
})

test('the site draws the one main landmark, but for the government pages, which fill the window', () => {
  const own = files.filter((file) => /<main\b/.test(read(file)) && !file.startsWith('government/'))
  assert.deepEqual(own, [])
})

test('directories and shelves take their search, filters and counts from one place', () => {
  for (const file of [...DIRECTORIES, ...SHELVES]) {
    assert.match(read(file), /from '\.\.\/site\/ui\/Directory\.jsx'/, file)
    assert.doesNotMatch(read(file), /className="[^"]*directory-(tools|status)/, `${file}: draws its own panel`)
  }
})

test('a dropdown is the site’s own; only the editors and the money tables keep the browser’s', () => {
  const native = files.filter((file) => /<select\b/.test(read(file)))
  assert.deepEqual(native.sort(), [
    'badges/BadgeViewer.jsx', 'government/MoneyFlowsView.jsx', 'government/MoneyParts.jsx', 'patches/BadgeStudio.jsx',
    'patches/SourceOverlay.jsx', 'patches/StudyReview.jsx', 'site/ArtworkReview.jsx'
  ])
})

test('a record’s name is one size in every view, at every width', () => {
  const TITLES = {
    'grants/grants.css': '.grants__heading h2', 'laws/laws.css': '.law-heading :is(h2, h3)',
    'arms/arms.css': '.arms__header h2', 'certificates/certificates.css': '.certificates__header h2', 'events/events.css': '.events__intro h2',
    'fire/fire.css': '.fire__detail-head h2', 'flags/flags.css': '.flags__detail-intro h2', 'gallery/identityCoverage.css': '.identity-hero h2',
    'initiatives/initiativeDetail.css': '.initiative__hero h2', 'nations/nations.css': '.nations__detail-head h2', 'parties/parties.css': '.parties__detail-head h2', 'police/police.css': '.police__detail-header h3',
    'publications/publications.css': '.pub__head h2', 'schools/schools.css': '.schools__detail-head h2', 'site/site.css': '.gallery__collection-heading'
  }
  for (const [file, selector] of Object.entries(TITLES)) {
    const css = read(file)
    const rules = css.split(`${selector} {`).slice(1).map((rest) => rest.slice(0, rest.indexOf('}')))
    const sizes = rules.flatMap((rule) => rule.match(/font-size: [^;]+/g) ?? [])
    assert.deepEqual(sizes, ['font-size: var(--title-size)'], `${file}: ${selector}`)
  }
})

test('a directory runs the page’s full width, as the masthead above it does', () => {
  for (const [file, root] of [['grants/grants.css', 'grants'], ['laws/laws.css', 'laws'], ['airports/airports.css', 'airports'], ['careers/careers.css', 'careers'], ['fire/fire.css', 'fire'], ['flags/flags.css', 'flags'], ['nations/nations.css', 'nations'],
    ['parties/parties.css', 'parties'], ['police/police.css', 'police'], ['schools/schools.css', 'schools']]) {
    assert.doesNotMatch(read(file), new RegExp(`(^|\\n)\\.${root} \\{[^}]*max-width`), file)
  }
})

test('every custom property a stylesheet uses is defined, so no rule quietly draws nothing', () => {
  const sources = readdirSync(src, { recursive: true }).filter((file) => /\.(css|jsx)$/.test(file)).map((file) => [file, read(file)])
  // A definition is `--name:` in a stylesheet, or a quoted '--name' set from a view.
  const defined = new Set(sources.flatMap(([file, text]) => file.endsWith('.css')
    ? [...text.matchAll(/(?:^|[{;\s])(--[\w-]+)\s*:/g)].map((match) => match[1])
    : [...text.matchAll(/['"`](--[\w-]+)['"`]/g)].map((match) => match[1])))
  const missing = sources.filter(([file]) => file.endsWith('.css')).flatMap(([file, text]) =>
    [...text.matchAll(/var\((--[\w-]+)\s*\)/g)].filter((match) => !defined.has(match[1])).map((match) => `${file}: ${match[1]}`))
  assert.deepEqual([...new Set(missing)], [])
})
