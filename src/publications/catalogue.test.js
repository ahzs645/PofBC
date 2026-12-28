// Every book folder is checked as the site reads it (records.js finds the same folders with Vite).
// A new book that breaks a rule fails here, with the rule in words.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { strFromU8, unzipSync } from 'fflate'
import { fileURLToPath } from 'node:url'
import {
  RASTER, SURFACES, bylineOf, compareRecords, facetOptions, groupRecords, matchesFilters, matchesQuery, modelBindingOf,
  normaliseRecord, proportionsOf, recordProblems, seriesMembers, seriesProblems, surfacesOf, thumbFileOf, withSeries,
  wrapRegions, yearIn, isShared, SHARED_ARTWORK, filesOf, surfaceChoicesOf, worksOf
} from './catalogue.js'
import { BINDING_ORDER, canUnfold, handbookFile, inferredParts, unfoldHandbook } from './handbook.js'
import { handbookArchive } from './handbookArchive.js'

const BOOKS = fileURLToPath(new URL('./books/', import.meta.url))
const SERIES_DIR = fileURLToPath(new URL('./series/', import.meta.url))
const ROOT = fileURLToPath(new URL('../../', import.meta.url))
const folders = readdirSync(BOOKS, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name)
// A book's own file, or shared artwork named from the repository root.
const inBook = (id, file) => (isShared(file) ? `${ROOT}${file.slice(1)}` : `${BOOKS}${id}/${file}`)
const SERIES = Object.fromEntries((existsSync(SERIES_DIR) ? readdirSync(SERIES_DIR) : [])
  .filter((file) => file.endsWith('.json'))
  .map((file) => [file.replace(/\.json$/, ''), JSON.parse(readFileSync(`${SERIES_DIR}${file}`, 'utf8'))]))
const records = folders
  .filter((id) => existsSync(inBook(id, 'book.json')))
  .map((id) => normaliseRecord(id, JSON.parse(readFileSync(inBook(id, 'book.json'), 'utf8')), SERIES))

test('every series file can be read, and every series a book names by id alone has one', () => {
  for (const [id, series] of Object.entries(SERIES)) assert.deepEqual(seriesProblems(id, series), [], `series/${id}.json`)
  for (const record of records) if (record.series && !record.series.title) assert.fail(`books/${record.id}: series ${record.series.id} has no series/${record.series.id}.json and no title of its own`)
})

test('every book folder holds a book.json', () => {
  assert.ok(records.length > 0)
  for (const id of folders) assert.ok(existsSync(inBook(id, 'book.json')), `books/${id} has no book.json`)
})

test('every record can be shown', () => {
  for (const record of records) assert.deepEqual(recordProblems(record), [], `books/${record.id}/book.json`)
})

test('every file a record names is in its folder; vector artwork holds no bitmap', () => {
  for (const record of records) {
    for (const file of filesOf(record)) {
      assert.ok(existsSync(inBook(record.id, file)), `books/${record.id}: ${file} is missing`)
      if (file.endsWith('.svg')) assert.doesNotMatch(readFileSync(inBook(record.id, file), 'utf8'), /<image\b/, `books/${record.id}/${file} embeds a bitmap`)
    }
  }
})

test('every photographed or scanned surface has its small copy (npm run build:publication-thumbs)', () => {
  for (const record of records) {
    const surfaces = surfacesOf(record)
    for (const name of SURFACES) {
      for (const surface of [surfaces[name], ...(record.surfaces[name]?.variants ?? []).map((variant) => ({ ...variant, variantId: variant.id }))]) {
        const file = surface.file
        const thumb = thumbFileOf(name, surface.variantId)
        if (file && RASTER.test(file)) assert.ok(existsSync(inBook(record.id, thumb)), `books/${record.id}: ${thumb} has not been made`)
      }
    }
  }
})

test('vector artwork matches its record’s proportions', () => {
  const box = (id, file) => readFileSync(inBook(id, file), 'utf8').match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"/)?.slice(1).map(Number)
  const near = (a, b) => Math.abs(a / b - 1) < 0.02
  for (const record of records) {
    const { width, height, thickness } = record.size
    for (const [name, surface] of Object.entries(record.surfaces)) {
      for (const version of [surface, ...(surface.variants ?? [])]) {
        if (!version.file?.endsWith('.svg') || version.crop) continue
        const dimensions = box(record.id, version.file)
        assert.ok(dimensions, `books/${record.id}/${version.file} needs a numeric viewBox`)
        const [w, h] = dimensions
        const [across, along] = name === 'spine' ? [thickness, height] : [width, height]
        const ratio = version.orientation === 'horizontal' ? h / w : w / h
        assert.ok(near(ratio, across / along), `books/${record.id}/${version.file} is ${ratio.toFixed(3)} wide for its height; the record says ${(across / along).toFixed(3)}`)
      }
    }
    if (record.wrap?.file?.endsWith('.svg') && !record.wrap.crop) {
      const [w, h] = box(record.id, record.wrap.file)
      assert.ok(near(w / h, (width * 2 + thickness) / height), `books/${record.id}/${record.wrap.file} does not match the record's size`)
    }
  }
})

test('every series number is used once (two printings of one number differ by edition)', () => {
  const seen = new Map()
  for (const record of records.filter((r) => r.series?.number)) {
    const key = `${record.series.id}#${record.series.number}${record.edition ? ` (${record.edition})` : ''}`
    assert.ok(!seen.has(key), `${record.id} and ${seen.get(key)} are both ${key}`)
    seen.set(key, record.id)
  }
})

// The rules themselves, on made-up records.
const made = (id, extra = {}) => normaliseRecord(id, {
  title: id, sources: [{ label: 'x', href: 'https://example.org' }],
  size: { width: 100, height: 200, thickness: 10, unit: 'mm', measure: 'estimated' }, ...extra
})

test('proportions are relative to the height', () => {
  assert.deepEqual(proportionsOf(made('a')), { width: 0.5, height: 1, thickness: 0.05 })
})

test('a year is read from the date as written when none is given', () => {
  assert.equal(yearIn('c. 1976'), 1976)
  assert.equal(yearIn('1985–86'), 1985)
  assert.equal(yearIn('Undated'), null)
  assert.equal(made('a', { when: 'c. 1976' }).year, 1976)
})

test('a surface without its own file is cut from the wrap, or generated and says so', () => {
  const fromWrap = surfacesOf(made('a', { wrap: { file: 'wrap.jpg', evidence: 'scan', crop: { x: 1, y: 2, w: 3, h: 4 } } }))
  assert.equal(fromWrap.spine.from, 'wrap')
  assert.equal(fromWrap.spine.evidence, 'scan')
  assert.deepEqual(fromWrap.spine.crop, { x: 1, y: 2, w: 3, h: 4 })
  const bare = surfacesOf(made('b', { surfaces: { front: { file: 'front.webp', evidence: 'photograph' } } }))
  assert.equal(bare.front.from, 'file')
  assert.equal(bare.spine.evidence, 'generated')
  assert.equal(bare.back.evidence, 'missing')
  const regions = wrapRegions(made('c'))
  assert.equal(regions.back.x, 0)
  assert.ok(Math.abs(regions.front.x + regions.front.w - 1) < 1e-9)
})

test('a binding the 3D view cannot build yet is shown as a paperback block', () => {
  const binder = made('a', { binding: 'ring-binder' })
  assert.equal(modelBindingOf(binder), 'paperback')
  assert.deepEqual(recordProblems(binder), [])
  assert.ok(recordProblems(made('b', { binding: 'scroll' })).some((problem) => problem.includes('scroll')))
})

test('a reconstruction changes artwork and evidence together without inheriting a photograph crop', () => {
  const record = made('cover-only', {
    surfaces: {
      front: {
        file: 'source.jpg', label: 'Source photograph', evidence: 'photograph',
        crop: { x: 10, y: 20, w: 100, h: 200 }, note: 'Photographed cover',
        downloads: [{ file: 'source.jpg', label: 'Original photo' }],
        variants: [{ id: 'vector', label: 'Vector reconstruction', file: 'front.svg', evidence: 'reconstruction', note: 'Reconstructed cover', downloads: [{ file: 'front.pdf', label: 'PDF cover' }] }]
      }
    }
  })
  const before = surfacesOf(record)
  const selected = surfacesOf(record, { front: 'vector' })
  assert.equal(before.front.file, 'source.jpg')
  assert.equal(before.front.evidence, 'photograph')
  assert.equal(selected.front.file, 'front.svg')
  assert.equal(selected.front.evidence, 'reconstruction')
  assert.equal(selected.front.note, 'Reconstructed cover')
  assert.equal(selected.front.crop, undefined)
  assert.deepEqual(selected.front.downloads, [{ file: 'front.pdf', label: 'PDF cover' }])
  assert.equal(selected.spine.evidence, 'generated')
  assert.equal(selected.back.evidence, 'missing')
  assert.equal(modelBindingOf(record), 'paperback')
  assert.equal(surfacesOf(record, { front: 'unknown' }).front.file, 'source.jpg')
  assert.equal(surfacesOf(record, { front: 'default' }).front.file, 'source.jpg')
  assert.equal(record.surfaces.front.file, 'source.jpg')
  assert.deepEqual(surfaceChoicesOf(record, 'front'), [{ id: 'default', label: 'Source photograph' }, { id: 'vector', label: 'Vector reconstruction' }])
  assert.deepEqual(surfaceChoicesOf(record, 'back'), [])
  assert.deepEqual(filesOf(record), ['source.jpg', 'front.svg', 'front.pdf'])
  assert.equal(thumbFileOf('front'), 'front.thumb.webp')
  assert.equal(thumbFileOf('front', 'vector'), 'front.vector.thumb.webp')
  assert.deepEqual(recordProblems(record), [])
})

test('alternative artwork must have distinct identities, evidence and usable downloads', () => {
  const variant = { id: 'vector', label: 'Vector reconstruction', file: 'front.svg', evidence: 'reconstruction' }
  const withVariants = (variants, extra = {}) => made('a', { surfaces: { front: { file: 'source.jpg', evidence: 'photograph', variants, ...extra } } })
  assert.ok(recordProblems(withVariants([variant, variant])).some((problem) => problem.includes('unique lowercase id')))
  assert.ok(recordProblems(withVariants([{ ...variant, id: 'default' }])).some((problem) => problem.includes('unique lowercase id')))
  assert.ok(recordProblems(withVariants([{ ...variant, evidence: undefined }])).some((problem) => problem.includes('unknown evidence')))
  assert.ok(recordProblems(withVariants([{ ...variant, file: 'front.pdf' }])).some((problem) => problem.includes('image file')))
  assert.ok(recordProblems(withVariants([{ ...variant, downloads: [{ file: 'front.exe', label: 'Download' }] }])).some((problem) => problem.includes('download needs')))
  assert.ok(recordProblems(withVariants('vector')).some((problem) => problem.includes('variants must be a list')))
  assert.ok(recordProblems(withVariants([null])).some((problem) => problem.includes('artwork object')))
  assert.ok(recordProblems(withVariants([{ ...variant, downloads: [null] }])).some((problem) => problem.includes('download needs')))
  assert.ok(recordProblems(withVariants([variant], { file: undefined })).some((problem) => problem.includes('primary surface file')))
})

test('a misspelt field is reported rather than ignored', () => {
  assert.ok(recordProblems(made('a', { pagecount: 12 })).includes('unknown field pagecount'))
})

test('search needs every word, in any field', () => {
  const record = made('a', { title: 'Wilderness Survival', issuers: [{ name: 'Forest Service', relationship: 'published-by' }], when: 'c. 1976' })
  assert.ok(matchesQuery(record, 'forest 1976'))
  assert.ok(matchesQuery(record, '  '))
  assert.ok(!matchesQuery(record, 'forest hydro'))
})

test('filters, facets, grouping and series work over a collection', () => {
  const series = { id: 'annual', title: 'Annual Report' }
  const all = [
    made('report-1977', { kind: 'Annual report', year: 1977, series: { ...series, number: 2 } }),
    made('report-1976', { kind: 'Annual report', year: 1976, series: { ...series, number: 1 } }),
    made('handbook', { kind: 'Handbook', year: 1976 }),
    made('undated', { kind: 'Handbook' })
  ].sort(compareRecords)
  assert.deepEqual(all.map((r) => r.id), ['handbook', 'report-1976', 'report-1977', 'undated'])
  assert.deepEqual(all.filter((r) => matchesFilters(r, { kind: 'Handbook' })).map((r) => r.id), ['handbook', 'undated'])
  assert.deepEqual(facetOptions(all).map((f) => f.key), ['kind', 'decade'])
  assert.deepEqual(groupRecords(all, 'series').map((g) => [g.title, g.records.length]), [['Annual Report', 2], ['Single publications', 2]])
  assert.deepEqual(groupRecords(all, 'decade').map((g) => g.title), ['1970s', 'Undated'])
  assert.deepEqual(seriesMembers(all[1], all).map((r) => r.id), ['report-1976', 'report-1977'])
  assert.deepEqual(seriesMembers(all[0], all), [])
})

test('a book inherits its series’ defaults, adds to its lists, and wins where it differs', () => {
  const seriesById = {
    handbooks: {
      title: 'Museum Handbooks',
      defaults: {
        kind: 'Handbook', binding: 'paperback', stock: '#fff',
        issuers: [{ name: 'Museum', relationship: 'published-by' }],
        notes: ['Shared note'], sources: [{ label: 'Series source', href: 'https://example.org/series' }]
      }
    }
  }
  const book = withSeries({ title: 'Barnacles', series: { id: 'handbooks', number: 7 }, stock: '#000', notes: ['Own note'] }, seriesById)
  assert.equal(book.kind, 'Handbook')
  assert.equal(book.stock, '#000')
  assert.deepEqual(book.series, { title: 'Museum Handbooks', id: 'handbooks', number: 7 })
  assert.deepEqual(book.notes, ['Own note', 'Shared note'])
  assert.equal(book.sources.length, 1)
  assert.equal(book.issuers[0].name, 'Museum')
  assert.deepEqual(withSeries({ title: 'Alone' }, seriesById), { title: 'Alone' })
  assert.ok(seriesProblems('handbooks', { title: 'x', defaults: { title: 'y' } }).some((problem) => problem.includes('title')))
})

test('shared artwork is named from the repository root, and only from the shared folders', () => {
  assert.ok(SHARED_ARTWORK.test('/artwork/recreation-conservation/handbook_templates/03_HB07_Barnacles.svg'))
  const stray = made('a', { surfaces: { front: { file: '/artwork/elsewhere/x.svg', evidence: 'reconstruction' } } })
  assert.ok(recordProblems(stray).some((problem) => problem.includes('outside the shared artwork folders')))
})

test('numbered shelves keep printings together and the largest series first without changing grid order', () => {
  const handbook = { id: 'museum', title: 'Museum Handbooks' }
  const books = [
    made('annual', { series: { id: 'reports', title: 'Annual reports', number: 1971 } }),
    made('dated', { series: { ...handbook, number: 20 }, year: 1972 }),
    made('single'),
    made('undated', { series: { ...handbook, number: 5 } }),
    made('second', { series: { ...handbook, number: 20 } })
  ]
  const grouped = groupRecords(books, 'series')
  assert.deepEqual(grouped.map(group => group.records.map(book => book.id)), [['undated', 'dated', 'second'], ['annual'], ['single']])
  assert.deepEqual(groupRecords(books, 'none')[0].records.map(book => book.id), ['annual', 'dated', 'single', 'undated', 'second'])
  assert.deepEqual(books.filter(book => matchesQuery(book, 'museum 20')).map(book => book.id), ['dated', 'second'])
})

const museum = records.filter(book => book.series?.id === 'bc-provincial-museum-handbooks')

test('the printings of one handbook number are one book, and nothing is lost in gathering them', () => {
  const works = worksOf(records)
  assert.deepEqual(works.flatMap(work => work.printings).map(book => book.id).sort(), records.map(book => book.id).sort())
  assert.ok(works.every(({ lead, printings }) => printings.includes(lead)))
  const handbooks = worksOf(museum)
  assert.equal(handbooks.length, 45)
  assert.equal(new Set(handbooks.map(({ lead }) => lead.series.number)).size, 45)
  // Annual reports of different years, and books in no series, stay separate.
  assert.equal(works.length - handbooks.length, records.length - museum.length)
  // The colour cover stands for the book rather than the microfilm, whatever order they come in.
  const twenty = museum.filter(book => book.series.number === 20)
  assert.equal(worksOf(twenty)[0].lead.artworkCode, 'HB20B')
  assert.equal(worksOf([...twenty].reverse())[0].lead.artworkCode, 'HB20B')
  assert.deepEqual(worksOf(twenty)[0].printings.map(book => book.artworkCode), ['HB20A', 'HB20B', 'HB20C'])
  // A search for one printing shows that printing.
  assert.equal(worksOf(records.filter(book => matchesQuery(book, 'HB20A')))[0].lead.artworkCode, 'HB20A')
})

test('every museum handbook number has an illustrated cover and keeps its source', () => {
  const numbers = new Set(museum.map(book => book.series.number))
  for (let n = 1; n <= 45; n++) assert.ok(numbers.has(n), 'missing handbook ' + n)
  assert.ok(museum.length >= 88)
  assert.ok(museum.filter(book => surfaceChoicesOf(book, 'front').some(item => item.id === 'branding')).length >= 24)
  for (const book of museum) {
    assert.ok(book.sources.length > 1, book.id)
    assert.equal(book.surfaces.front.file, 'front.svg', book.id)
    for (const surface of Object.values(book.surfaces)) {
      assert.ok(['reconstruction', 'inferred'].includes(surface.evidence), book.id)
      assert.ok(surface.note, book.id)
      const svg = readFileSync(inBook(book.id, surface.file), 'utf8')
      const ids = Array.from(svg.matchAll(/\bid="([^"]+)"/g), m => m[1])
      assert.equal(ids.length, new Set(ids).size, book.id + ' duplicate ID')
      assert.doesNotMatch(svg, /<(?:image|text|script|foreignObject|font)\b|(?:href|src)=|data:|\bNaN\b|\bInfinity\b/i, book.id)
      assert.match(svg, /<path\b/, book.id)
      for (const m of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(m[1]), book.id)
    }
    if (book.surfaces.front.evidence === 'reconstruction') {
      const front = readFileSync(inBook(book.id, 'front.svg'), 'utf8')
      assert.match(front, /id="illustration-panel"/, book.id)
    }
  }
})

test('each handbook artwork code finds exactly one cover, including from an export filename', () => {
  const lookup = query => records.filter(book => matchesQuery(book, query))
  for (const book of museum) {
    assert.match(book.artworkCode, /^HB\d{2}[A-Z]$/)
    assert.equal(Number(book.artworkCode.slice(2, 4)), book.series.number)
    assert.deepEqual(lookup(book.artworkCode), [book])
  }
  const five = lookup('HB05B')
  for (const query of ['5b', 'hb5b', 'HB 05B', 'hb05b fishes', 'HB05B-freshwater-fishes-front.svg', 'HB05B-freshwater-fishes-spine.png']) {
    assert.deepEqual(lookup(query), five, query)
  }
  assert.ok(lookup('HB11B')[0].surfaces.spine.handwritten)
  assert.deepEqual(lookup('HB11Z'), [])
  assert.ok(recordProblems(made('test', { artworkCode: '../XX' })).some(s => s.includes('artworkCode')))
})

test('No. 22 preserves the different lettering of the two printed covers', () => {
  const cover = 'museum-handbook-22-birds-chickadees'
  const lettering = id => readFileSync(inBook(id, 'front.svg'), 'utf8')
  assert.match(lettering(cover + '-1964'), /aria-label="Pipits, Waxwings, and Shrikes"/)
  assert.match(lettering(cover), /aria-label="Pippits, Waxwings and Shrikes"/)
  assert.ok(museum.filter(book => book.series.number === 22).every(book => matchesQuery(book, 'Pipits')))
})

test('photographed, inferred and unrecorded sides stay distinct when filtering', () => {
  const select = artwork => museum.filter(book => matchesFilters(book, { artwork }))
  const number = artwork => select(artwork).map(book => book.series.number).sort((a, b) => a - b)
  assert.deepEqual(number('Printed spine'), [11, 32, 33, 34, 35, 36, 38, 41, 44])
  assert.deepEqual(number('Handwritten spine'), [11])
  assert.deepEqual(number('Plain spine'), [5, 11, 12, 21, 23, 24, 27, 28])
  assert.deepEqual(number('Documented back'), [3, 7, 11, 14, 29, 30])
  assert.equal(select('Documented spine').length, 18)
  assert.equal(select('Inferred spine').length, 70)
  assert.equal(select('Inferred back').length, 82)
  assert.equal(select('Spine unrecorded').length, 0)
  assert.ok(matchesFilters(made('unrecorded'), { artwork: 'Spine unrecorded' }))
  for (const book of select('Inferred spine')) {
    assert.ok(!matchesFilters(book, { artwork: 'Documented spine' }))
    assert.ok(!matchesFilters(book, { artwork: 'Plain spine' }))
    assert.ok(!matchesFilters(book, { artwork: 'Printed spine' }))
  }
  const source = select('Handwritten spine')[0]
  assert.equal(source.when, '1960-04')
  assert.ok(matchesFilters(source, { series: source.series.title, artwork: 'Documented spine' }))
  assert.ok(!matchesFilters(source, { artwork: 'Printed spine' }))
  assert.ok(!matchesFilters(made('no-lettering-claim', { surfaces: { spine: { file: 'spine.svg' } } }), { artwork: 'Printed spine' }))
})

test('look up printings by exact number, author or year', () => {
  const five = museum.filter(book => book.series.number === 5)
  for (const query of ['5', '05', 'HB05', 'handbook 5', 'Handbook No. 5', 'No. 5', '#5', 'Fishes #5']) {
    assert.deepEqual(records.filter(book => matchesQuery(book, query)), five, query)
  }
  const mammal = museum.find(book => book.surfaces.spine?.handwritten)
  assert.ok(matchesQuery(mammal, 'HB11 Cowan Guiguet'))
  assert.equal(bylineOf(mammal), 'Ian McTaggart Cowan and Charles J. Guiguet')
  assert.ok(museum.some(book => matchesQuery(book, '1955')))
  assert.ok(!matchesQuery(mammal, '1955'))
  assert.equal(bylineOf(made('anonymous')), '')
})

test('surface qualifications and author credit are validated', () => {
  const spine = { file: 'spine.svg', evidence: 'reconstruction', printed: true }
  const invalid = (name, patch) => recordProblems(made('x', { surfaces: { [name]: { ...spine, ...patch } } }))
  for (const flags of [{ handwritten: true }, { plain: true }, { stock: '#12' }, { printed: 'yes' }]) {
    assert.ok(invalid('spine', flags).length)
  }
  assert.ok(invalid('front', { plain: true }).length)
  assert.ok(invalid('back', { handwritten: true }).length)
  assert.ok(recordProblems(made('test', { authors: [''] })).some(s => s.includes('authors')))
})

const readFaces = book => Object.fromEntries(BINDING_ORDER.map(side => [
  side, readFileSync(inBook(book.id, book.surfaces[side].file), 'utf8')
]))

test('inferred sides retain their qualifications in the files and link to an observed example', () => {
  const byCode = new Map(museum.map(book => [book.artworkCode, book]))
  assert.deepEqual(records.filter(book => matchesQuery(book, 'HB')), museum)
  for (const book of museum) {
    for (const name of inferredParts(book.surfaces)) {
      const side = book.surfaces[name]
      assert.equal(side.file, name + '-inferred.svg')
      assert.ok(side.note)
      const svg = readFileSync(inBook(book.id, side.file), 'utf8')
      assert.match(svg, /<title[^>]*>[^<]*inferred/i)
      if (side.modelCode) {
        assert.equal(byCode.get(side.modelCode)?.surfaces[name]?.evidence, 'reconstruction', book.artworkCode)
        assert.ok(svg.includes(side.modelCode))
      }
    }
    for (const name of [...BINDING_ORDER, 'binding']) {
      const file = handbookFile(book, name)
      assert.deepEqual(museum.filter(b => matchesQuery(b, file)), [book], file)
    }
  }
  const invalid = patch => recordProblems(made('example', {
    artworkCode: 'HB07A',
    surfaces: { spine: { file: 'spine-inferred.svg', evidence: 'inferred', note: 'A possible layout.', ...patch } }
  }))
  assert.deepEqual(invalid({}), [])
  for (const patch of [{ file: 'spine.svg' }, { note: '' }, { printed: true }, { handwritten: true }, { modelCode: 'HB07A' }]) {
    assert.ok(invalid(patch).length)
  }
})

test('a full cover has three editable groups, in fold order, and all local references resolve', () => {
  for (const book of museum) {
    const surfaces = surfacesOf(book)
    assert.ok(canUnfold(book, surfaces))
    assert.ok(!canUnfold(book, { ...surfaces, front: { ...surfaces.front, variantId: 'branding' } }))
    const svg = unfoldHandbook(book, readFaces(book))
    const ids = Array.from(svg.matchAll(/\bid="([^"]+)"/g), m => m[1])
    assert.equal(ids.length, new Set(ids).size)
    assert.deepEqual(ids.filter(id => BINDING_ORDER.includes(id)), BINDING_ORDER)
    for (const m of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(m[1]), book.id)
    const width = Number(svg.match(/viewBox="0 0 ([\d.]+) 1400"/)[1])
    assert.ok(Math.abs(width - 2000 - 1400 * book.size.thickness / book.size.height) < 0.002)
    assert.ok(svg.includes('id="binding-stock"'))
    assert.equal(handbookFile(book, 'binding').endsWith('-inferred.svg'), inferredParts(surfaces).length > 0)
  }
  assert.ok(!canUnfold(made('unrelated')))
  assert.throws(() => unfoldHandbook(museum[0], {}))
})

test('source lettering gaps and front guides agree on the same proof frame', () => {
  const proof = JSON.parse(readFileSync(ROOT + 'research/publications/handbook-margins.json', 'utf8'))
  for (const { artworkCode } of museum) {
    const { svg, photo, first, border, gap } = proof[artworkCode]
    assert.equal(svg.length, 4)
    assert.equal(photo.length, 4)
    assert.ok(svg.every(n => Number.isFinite(n) && n >= 0))
    assert.deepEqual(first.map((n, i) => n - border[i]), gap)
    assert.ok(Math.abs(gap[0] - gap[1]) <= 3, artworkCode)
  }
  assert.deepEqual(proof.HB07B.first, [83, 83])
  assert.equal(proof.HB24C.photo[0], null)
})

test('ZIP keeps each source drawing intact alongside its binding and evidence', async () => {
  const pair = ['HB07C', 'HB11B'].map(code => museum.find(book => book.artworkCode === code))
  const progress = []
  const blob = await handbookArchive(pair, readFaces, n => progress.push(n))
  assert.deepEqual(progress, [1, 2])
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()))
  assert.equal(Object.keys(files).length, 9)
  const catalogue = JSON.parse(strFromU8(files['catalogue.json']))
  for (const [i, book] of pair.entries()) {
    const faces = readFaces(book)
    assert.equal(strFromU8(files[catalogue[i].binding]), unfoldHandbook(book, faces))
    for (const side of BINDING_ORDER) {
      const entry = catalogue[i].surfaces[side]
      assert.equal(entry.evidence, book.surfaces[side].evidence)
      assert.equal(strFromU8(files[entry.file]), faces[side])
    }
  }
})
