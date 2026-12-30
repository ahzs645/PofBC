// The road signs come from the sheetmetalsigns submodule (vendor/sheetmetalsigns). Its TypeScript is
// compiled by Vite for the site, and here by esbuild, so these draw the real signs: every record this
// view lists, the address it is opened by, and the search.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { decode } from 'fast-png'
import { STREET_NAMES, readSignPlace, signUrl } from './place.js'
import { compare, edgeAgreement, unpack } from './streets/icons/overlap.js'

const VENDOR = new URL('../../vendor/sheetmetalsigns/', import.meta.url)
const vendor = (path) => fileURLToPath(new URL(path, VENDOR))
const checkedOut = existsSync(new URL('src/british-columbia.ts', VENDOR))

test('the sheetmetalsigns submodule is checked out, and vite.config.js aliases its two entries', () => {
  assert.ok(checkedOut, 'vendor/sheetmetalsigns is empty or too old: run `git submodule update --init --recursive`')
  const config = readFileSync(new URL('../../vite.config.js', import.meta.url), 'utf8')
  assert.match(config, /find: \/\^sheetmetalsigns\\\/bc\$\/, replacement: sheetmetalsigns\('british-columbia\.ts'\)/)
  assert.match(config, /find: \/\^sheetmetalsigns\\\/roads\$\/, replacement: sheetmetalsigns\('roads\.ts'\)/)
})

const catalogue = checkedOut && await (async () => {
  const { outputFiles: [file] } = await build({
    entryPoints: [fileURLToPath(new URL('catalogue.js', import.meta.url))], bundle: true, format: 'esm', write: false, logLevel: 'silent',
    loader: { '.svg': 'text' },
    alias: { 'sheetmetalsigns/bc': vendor('src/british-columbia.ts'), 'sheetmetalsigns/roads': vendor('src/roads.ts') }
  })
  return import(`data:text/javascript;base64,${Buffer.from(file.contents).toString('base64')}`)
})()

test('every sign is drawn, at a size, with a source and its own address', { skip: !checkedOut }, async () => {
  const { KNOWN, ROAD_SIGNS, STREET_SIGNS, HISTORY_GROUPS, openIn } = catalogue
  assert.ok(ROAD_SIGNS.length > 1200 && STREET_SIGNS.length > 30)
  const all = [...ROAD_SIGNS, ...STREET_SIGNS, ...HISTORY_GROUPS.flatMap(g => g.records)]
  assert.equal(new Set(all.map(({ key }) => key)).size, all.length)
  for (const record of all) {
    await record.load?.()
    assert.match(record.draw(record.example), /^<svg [^]*<\/svg>$/, record.key)
    const { width, height } = record.size(record.example)
    assert.ok(width > 0 && height > 0, record.key)
    assert.ok(record.name && record.sources.length, record.key)
    assert.ok(record.sources.every(({ url }) => url.startsWith('https://')), record.key)
    const url = signUrl('https://example.test/PofBC/?view=signs', { [record.kind]: record.id })
    assert.equal(openIn(readSignPlace(url.search, KNOWN)), record)
  }
})

test('a field changes the drawing, and one left empty shows the example', { skip: !checkedOut }, async () => {
  const { ROAD_SIGNS, STREET_SIGNS } = catalogue
  const fillable = ROAD_SIGNS.filter(({ fields }) => fields.length)
  assert.ok(fillable.length > 100)
  for (const { key, fields, draw, load } of fillable) {
    await load()
    for (const field of fields) {
      assert.notEqual(draw({ [field.key]: field.placeholder === '7' ? '3' : '7' }), draw({}), `${key} ${field.key}`)
      assert.equal(draw({ [field.key]: '' }), draw({}), key)
      assert.doesNotMatch(field.label, /undefined|^[a-z]/)
    }
  }
  for (const { key, example, draw } of STREET_SIGNS) assert.notEqual(draw({ ...example, name: 'Test Road' }), draw(example), key)
})

test('photographed street artwork keeps its lettering, variants and editable fields', { skip: !checkedOut }, () => {
  const sign = street => catalogue.openIn({ street })
  for (const [id, icon] of [['vancouver-maru', 'doves'], ['vancouver-maru-passengers', 'passengers']]) {
    const { draw, example, fonts } = sign(id)
    const installed = draw(example)
    const city = draw({ ...example, published: true })
    assert.ok(installed.includes('data-street-icon="' + icon + '" transform="matrix(-1 '))
    assert.ok(city.includes('data-street-icon="' + icon + '" transform="matrix(1 '))
    assert.deepEqual(fonts(example), [])
    for (const value of [{ name: 'Pier' }, { block: '2024' }, { name2: 'ਗੁਰੂ' }]) {
      const edit = { ...example, ...value }
      assert.notEqual(draw(edit), installed)
      assert.notEqual(draw({ ...edit, published: true }), city)
      assert.ok(fonts(edit).length)
    }
  }
  const canoe = sign('kitamaat-village')
  const svg = canoe.draw(canoe.example)
  assert.deepEqual([...svg.matchAll(/data-street-icon="([^"]+)"/g)].map(m => m[1]), ['raven-left', 'raven-right'])
  assert.equal(canoe.draw({ ...canoe.example, name2: canoe.example.name2.normalize('NFD') }), svg)
  assert.notEqual(canoe.draw({ ...canoe.example, name2: '' }), svg)
  const pg = sign('prince-george')
  assert.deepEqual(pg.examples.slice(3).map(({ name, block }) => [name, String(block)]), [['Dakelh Ti', '7000'], ['Southridge', '7000']])
  assert.match(pg.draw(pg.examples[3]), /viewBox="0 0 1136 200"/)
  const town = sign('bc-town-1955')
  assert.match(town.draw(town.example), /viewBox="0 0 914\.4 457\.2"/)
  for (const id of ['surrey-district', 'surrey-heritage']) {
    const { draw, examples } = sign(id)
    for (const sample of examples) assert.doesNotMatch(draw(sample), /Veterans|106 Avenue/)
  }
})

test('every typeface a street sign asks for is one the view can load', { skip: !checkedOut }, () => {
  const source = readFileSync(new URL('signFonts.js', import.meta.url), 'utf8')
  const glob = source.match(/fonts\/\{([^}]+)\}-\*\.woff2/)[1].split(',')
  const allowed = new Set(readdirSync(new URL('fonts/', VENDOR)).filter((file) =>
    glob.some((name) => file.startsWith(`${name}-`)) || source.includes(`sheetmetalsigns/fonts/${file}'`)))
  if (source.includes("glob('./fonts/*.woff2'")) {
    for (const file of readdirSync(new URL('fonts/', import.meta.url))) if (file.endsWith('.woff2')) allowed.add(file)
  }
  for (const { key, examples, fonts } of catalogue.STREET_SIGNS) {
    for (const { file } of examples.flatMap(fonts)) {
      assert.ok(allowed.has(file), `${key}: missing font ${file} or unmatched signFonts.js glob`)
    }
  }
})

test('whole-sign scores stay with the measured artwork and preserve numbered icon examples', { skip: !checkedOut }, () => {
  const { STREET_SIGNS, KNOWN, openIn } = catalogue
  const faces = JSON.parse(readFileSync(new URL('streetFaces.json', import.meta.url)))
  const measured = STREET_SIGNS.filter(record => record.match)
  assert.equal(measured.length, 27)
  for (const record of measured) {
    const { sample, renderer } = record.match
    assert.ok(record.fitsSample(sample), record.id)
    const svg = renderer.draw(sample)
    if (faces[record.id]) assert.equal(svg, faces[record.id], record.id)
    if (record.extraSample) {
      const url = signUrl('https://example.test/', { section: STREET_NAMES, street: record.id, example: 'measured' })
      assert.equal(readSignPlace(url.search, KNOWN).example, 'measured', record.id)
    } else {
      assert.ok(record.examples.some(record.fitsSample), record.id)
      assert.equal(record.draw(sample), svg, record.id)
    }
  }
  const ubc = openIn({ street: 'ubc-okanagan' })
  assert.ok(ubc.extraSample)
  assert.match(ubc.draw(ubc.match.sample), /data-street-icon="ona"/)
  assert.doesNotMatch(ubc.match.renderer.draw(ubc.match.sample), /data-street-icon/)
  assert.equal(readSignPlace('?street=prince-george-punjabi&example=measured', KNOWN).example, undefined)
})

test('all street examples are editable drawings with sources, including custom signs', { skip: !checkedOut }, () => {
  const { STREET_SIGNS, STREET_GROUPS } = catalogue
  assert.ok(STREET_SIGNS.length > 85)
  for (const record of STREET_SIGNS) {
    assert.ok(record.description && record.limitations && record.examples.length, record.key)
    assert.match(record.evidence, /^(drawing|photograph|text)$/, record.key)
    assert.ok(['regular', 'custom'].includes(record.design))
    const fields = new Map(record.fields.map(({ key, maxLength }) => [key, maxLength]))
    assert.equal(fields.size, record.fields.length)
    for (const example of record.examples) {
      for (const [key, value] of Object.entries(example)) {
        assert.ok(String(value).length <= fields.get(key), `${record.id} ${key}`)
      }
      const svg = record.draw(example)
      assert.match(svg, /^<svg [^]*<\/svg>$/, record.key)
      assert.doesNotMatch(svg, /NaN|Infinity|undefined|<script\b/, record.key)
      const { width, height } = record.size(example)
      assert.ok(width > 0 && height > 0, record.key)
    }
    const edited = Object.fromEntries([...fields].map(([key]) => [key, '<script/> & "']))
    assert.doesNotMatch(record.draw(edited), /<script|NaN|Infinity|undefined/, record.key)
  }
  const notes = STREET_GROUPS.flatMap(({ gaps }) => gaps)
  assert.equal(new Set(notes.map(({ id }) => id)).size, notes.length)
  for (const record of [...notes, ...STREET_SIGNS]) {
    assert.ok(record.sources.length, record.id)
    for (const { title, url } of record.sources) {
      assert.equal(new URL(url).protocol, 'https:', record.id)
      assert.ok(title.trim(), record.id)
    }
  }
})

test('custom sign filters, place names and additional inscriptions narrow the directory', { skip: !checkedOut }, () => {
  const { groupsFor, recordsIn, STREET_SIGNS, openIn } = catalogue
  const find = (q, kind) => groupsFor({ section: STREET_NAMES, kind }, q)
  const ids = (q, kind) => recordsIn(find(q, kind)).map(({ id }) => id)
  assert.deepEqual(ids('Prince George'), ['prince-george', 'prince-george-numbered', 'prince-george-punjabi'])
  assert.deepEqual(ids('prince george', 'custom'), ['prince-george-punjabi'])
  assert.deepEqual(ids('ਲਾਇਯਨ'), ['prince-george-punjabi'])
  assert.deepEqual(ids('Surrey ਨਾਨਕ'), ['surrey-guru-nanak'])
  assert.deepEqual(ids('上海巷'), ['vancouver-chinatown'])
  assert.deepEqual(ids('Hulquminum Train'), ['duncan-station'])
  assert.deepEqual(ids('UBC higher learning place'), ['ubc-okanagan'])
  assert.deepEqual(ids('Prince George', 'regular'), ['prince-george', 'prince-george-numbered'])
  assert.equal(ids('', 'regular').length + ids('', 'custom').length, STREET_SIGNS.length)
  assert.deepEqual(ids('custom'), ids('', 'custom'))
  assert.deepEqual(ids('Kitamaat Village', 'custom'), ['kitamaat-village'])
  assert.ok(find('Haney', 'custom').some(({ gaps }) => gaps.some(({ id }) => id === 'maple-ridge')))
  assert.equal(openIn({ street: 'ubc-okanagan' }).examples.length, 12)
})

test('the place register distinguishes shared locations, examples, notes and unresolved leads', { skip: !checkedOut }, () => {
  const { placesFor, STREET_SIGNS } = catalogue
  const places = placesFor()
  assert.equal(places.length, 162)
  assert.equal(new Set(places.map(({ name }) => name)).size, places.length)
  for (const place of places) {
    const { name, status, sources, finding } = place
    assert.ok(placesFor(name).includes(place), name)
    assert.ok(finding && sources.length > 0, name)
    assert.equal(new Set(sources.map(({ url }) => url)).size, sources.length, name)
    for (const { title, url } of sources) {
      assert.ok(title && new URL(url).protocol === 'https:', name)
    }
    assert.ok(['drawn', 'shared', 'notes', 'lead', 'unavailable'].includes(status), name)
    const direct = STREET_SIGNS.some((r) => r.place === name)
    const shared = STREET_SIGNS.some((r) => r.place !== name && r.place.split(' / ').includes(name))
    assert.equal(status === 'drawn', direct, name)
    assert.equal(status === 'shared', shared && !direct, name)
  }
  const names = (q) => placesFor(q).map(({ name }) => name)
  assert.deepEqual(names('Fort Nelson'), ['Northern Rockies'])
  assert.deepEqual(names('North Vancouver'), ['City of North Vancouver', 'District of North Vancouver'])
  assert.deepEqual(names('Langley'), ['City of Langley', 'Township of Langley'])
  assert.deepEqual(names('Queen Charlotte'), ['Daajing Giids'])
})

test('a search selects the matching example and its address reopens that example', { skip: !checkedOut }, () => {
  const { groupsFor, recordsIn, matchingExample, openIn, KNOWN } = catalogue
  for (const [query, street, name] of [
    ['Prince George Kelly', 'prince-george-punjabi', 'Kelly Street'],
    ['ਕੈਲੀ', 'prince-george-punjabi', 'Kelly Street'],
    ['Prince George 5th', 'prince-george-numbered', '5th Avenue'],
    ['Prince George Kelly', 'prince-george-numbered', '5th Avenue'],
    ['Fifth Avenue', 'prince-george-punjabi', '5th Avenue'],
    ['Victoria Yates', 'victoria-bastion', 'Yates Street'],
    ['Victoria Broughton Street', 'victoria-douglas', 'Broughton Street'],
    ['New Westminster Uptown', 'new-westminster-uptown', 'Sixth Street'],
    ['Kamloops Lansdowne', 'kamloops-signal', '5th Avenue'],
    ['176A', 'surrey-historic', '176 A Street'],
    ['Surrey King Street', 'surrey-historic', '176 A Street'],
    ['Surrey Clover Valley', 'surrey-historic', '176 Street'],
    ['上海巷', 'vancouver-chinatown', 'Shanghai Alley'],
    ['UBC higher learning place', 'ubc-okanagan', 'University Way']
  ]) {
    const results = recordsIn(groupsFor({ section: STREET_NAMES }, query))
    const record = openIn({ street })
    assert.ok(results.includes(record), query)
    const match = matchingExample(record, query)
    assert.equal(match.name, name)
    const url = signUrl('https://example.test/', { street, example: record.examples.indexOf(match) + 1 })
    const place = readSignPlace(url.search, KNOWN)
    assert.equal(openIn(place).examples[place.example - 1], match)
    assert.equal(signUrl(url, { section: STREET_NAMES }).searchParams.has('example'), false)
  }
  for (const value of ['0', 'abc', '2.5', '90', '-1']) {
    assert.equal(readSignPlace(`?street=prince-george-punjabi&example=${value}`, KNOWN).example, undefined)
  }
})

test('examples keep published dimensions and the language signs carry their fonts', { skip: !checkedOut }, () => {
  for (const [street, width, height] of [
    ['vancouver-side', 610, 178], ['vancouver-cycle', 1067, 178], ['vancouver-greenway', 1118, 248],
    ['vancouver-overhead', 1702, 356], ['vancouver-overhead-cycle', 1905, 356], ['comox', 813, 150]
  ]) {
    const record = catalogue.openIn({ street })
    assert.deepEqual(record.size(record.example), { width, height }, street)
  }
  for (const [street, height] of [['sooke', 152], ['sooke-private', 152], ['sooke-veteran', 229], ['osoyoos', 216]]) {
    const record = catalogue.openIn({ street })
    assert.equal(record.size(record.example).height, height, street)
  }
  assert.equal(catalogue.openIn({ street: 'surrey-historic' }).examples.length, 7)
  const punjabi = catalogue.openIn({ street: 'prince-george-punjabi' })
  assert.deepEqual(punjabi.examples.map(({ name, block }) => [name, block]), [
    ['Lyon Street', 200], ['3rd Avenue', 300], ['Kelly Street', 400], ['5th Avenue', '']
  ])
  for (const example of punjabi.examples) {
    assert.ok(punjabi.draw(example).includes(example.name2.split(' ').at(-1)))
    assert.ok(punjabi.fonts(example).some(({ file }) => file.includes('gurmukhi')))
    assert.ok(punjabi.size(example).height > punjabi.size({ ...example, name2: '' }).height)
  }
  const campus = catalogue.openIn({ street: 'ubc-okanagan' })
  const uji = catalogue.openIn({ street: 'kamloops-uji' })
  assert.equal(uji.design, 'custom')
  assert.ok(uji.draw(uji.example).includes('宇治通り'))
  assert.ok(uji.fonts(uji.example).some(({ file }) => file.includes('MetroSong')))
  for (const example of campus.examples) {
    assert.ok(campus.draw(example).includes(example.name2.normalize('NFC')))
    if (example.name2.includes('ә')) assert.ok(campus.fonts(example).some(({ file }) => file.includes('cyrillic')))
  }
})

test('the search looks in numbers, titles and wording, and says what is not drawn', { skip: !checkedOut }, () => {
  const { groupsFor } = catalogue
  const ids = (place, query) => groupsFor(place, query).flatMap(({ records }) => records.map(({ id }) => id))
  assert.ok(ids({}, 'r-001-u').includes('R-001-u'))
  assert.ok(ids({}, 'stop').includes('R-001-u'))
  assert.ok(ids({}, 'artisan carver').includes('SA-W21'), 'the words of a sign shown on another')
  assert.deepEqual(ids({ section: STREET_NAMES }, 'gránville'), ['vancouver'])
  assert.deepEqual(ids({ section: STREET_NAMES, family: 'island' }, 'granville'), [])
  assert.ok(ids({ section: 'regulatory' }, 'Yield').includes('R-002-u'))
  assert.ok(ids({ section: 'pedestrian' }, 'PS-019-1c').includes('PS-019-1c-L'))
  assert.equal(catalogue.ROAD_GROUPS.flatMap(group => group.gaps).length, 0)
  assert.equal(groupsFor({ section: 'warning' }).length, 1)
  assert.deepEqual(groupsFor({}, 'no such sign at all'), [])
})

test('the address keeps the place, and drops what does not exist', () => {
  const known = {
    sections: [{ id: 'warning' }], families: [{ id: 'island' }], streets: [{ id: 'victoria' }],
    findSign: (number) => (['R-001-u', 'R-001-1'].includes(number) ? { id: 'R-001-u' } : undefined)
  }
  const at = (search) => readSignPlace(search, known)
  const none = { section: null, family: null, sign: null, street: null }
  assert.deepEqual(at('?view=road-signs'), none)
  assert.deepEqual(at('?section=nowhere&sign=X-9&street=atlantis&family=island'), none)
  assert.deepEqual(at('?section=warning&sign=R-001-1'), { ...none, section: 'warning', sign: 'R-001-u' })
  assert.deepEqual(at('?street=victoria'), { ...none, section: STREET_NAMES, street: 'victoria' })
  const place = { ...none, section: STREET_NAMES, family: 'island', street: 'victoria' }
  const url = signUrl('https://example.test/?view=signs&sign=lookout', place)
  assert.equal(url.search, '?view=road-signs&section=street-names&family=island&street=victoria')
  assert.deepEqual(at(url.search), place)
  const filtered = signUrl(url, { ...place, kind: 'custom' })
  assert.deepEqual(at(filtered.search), { ...place, kind: 'custom' })
  assert.deepEqual(at('?section=street-names&kind=invalid'), { ...none, section: STREET_NAMES })
  assert.equal(signUrl(filtered, { section: 'warning' }).search, '?view=road-signs&section=warning')
})
const iconData = (name) => JSON.parse(readFileSync(new URL('./streets/icons/' + name + '.json', import.meta.url), 'utf8'))
const marks = iconData('catalogue')
const outlines = iconData('outlines')

test('each street icon has vector artwork, attributed evidence and a repeatable overlap', () => {
  const refs = new Set()
  assert.deepEqual(Object.keys(marks).sort(), Object.keys(outlines.vector).sort())
  for (const [key, entry] of Object.entries(marks)) {
    const local = new URL('./streets/icons/art/' + key + '.svg', import.meta.url)
    const file = existsSync(local) ? local : new URL('../../' + entry.origin.file, import.meta.url)
    const svg = readFileSync(file, 'utf8')
    assert.match(svg, /<svg [^>]*viewBox="[^"]+"/, key)
    assert.match(svg, /<path\b/, key)
    assert.doesNotMatch(svg, /<(image|use|text|script|foreignObject)\b|data:image|(?:xlink:)?href=|\bonload=/i, key)
    assert.ok(entry.sheet || entry.origin, key)
    assert.ok(entry.checks.length && Object.keys(entry.uses).length, key)
    if (entry.origin) assert.equal(new URL(entry.origin.url).protocol, 'https:')
    const drawing = unpack(outlines.vector[key])
    for (const { id, iou, source, sign, locator } of entry.checks) {
      assert.ok(!refs.has(id) && locator && entry.uses[sign]?.length, id)
      refs.add(id)
      assert.equal(new URL(source.url).protocol, 'https:', id)
      assert.ok(source.title, id)
      const { overlap } = compare(unpack(outlines.reference[id]), drawing)
      assert.equal(Number(overlap.toFixed(1)), iou, id)
    }
  }
  assert.deepEqual([...refs].sort(), Object.keys(outlines.reference).sort())
  const left = unpack(outlines.vector['arrow-bc-left'])
  const right = unpack(outlines.vector['arrow-bc-right'])
  // Independent antialiasing of the opposite paths can change a few edge pixels.
  assert.equal(compare(left, right, true).overlap.toFixed(1), '100.0')
  const points = (direction) => {
    const file = new URL('./streets/icons/art/arrow-bc-' + direction + '.svg', import.meta.url)
    return readFileSync(file, 'utf8').match(/ d="([^"]+)"/)[1].match(/-?\d+/g).map(Number)
  }
  assert.deepEqual(points('left'), points('right').map((v, i) => i % 2 ? v : -v))
  assert.ok(compare(left, right).overlap < 70)
})

test('edge agreement distinguishes lookalikes and accommodates different line widths', () => {
  for (const [a, b, mirror, area, edges] of [
    ['sooke', 'hudlin', false, '94.2', '35.5'],
    ['lakewood', 'ridgeway', false, '81.6', '99.5'],
    ['lakewood', 'yukon', true, '80.5', '94.4'],
    ['yates', 'bastion', false, '74.9', '43.1'],
    ['train', 'train', false, '100.0', '100.0']
  ]) {
    const { regions, overlap } = compare(unpack(outlines.reference[a]), unpack(outlines.reference[b]), mirror)
    assert.equal(overlap.toFixed(1), area, a)
    assert.equal(edgeAgreement(regions).toFixed(1), edges, a)
  }
})

test('the icon index agrees with every street example, including conditional marks', { skip: !checkedOut }, () => {
  const { STREET_SIGNS, matchingExample, groupsFor, recordsIn } = catalogue
  const used = new Map()
  for (const sign of STREET_SIGNS) {
    sign.examples.forEach((example, i) => {
      const svg = sign.draw(example)
      const names = Array.from(svg.matchAll(/data-street-icon="([^"]+)"/g), (match) => match[1])
      for (const key of names) {
        assert.ok(marks[key], key)
        if (!used.has(key)) used.set(key, {})
        const item = used.get(key)
        item[sign.id] ??= []
        item[sign.id].push(i + 1)
      }
    })
  }
  for (const [key, entry] of Object.entries(marks)) assert.deepEqual(used.get(key), entry.uses, key)
  const get = (id) => STREET_SIGNS.find((r) => r.id === id)
  assert.doesNotMatch(get('vancouver-capitals').draw({ name: 'Expo Boulevard' }), /data-street-icon=/)
  assert.match(get('vancouver-capitals').draw({ name: 'Robson Street' }), /data-street-icon="robson-crest"/)
  assert.equal(matchingExample(get('langford'), 'arms in black').district, 'Black')
  assert.equal(matchingExample(get('ubc-okanagan'), 'University Way').name, 'University Way')
  const hits = (query) => recordsIn(groupsFor({ section: STREET_NAMES }, query)).map((r) => r.id)
  assert.ok(hits('bicycle').includes('new-westminster-crosstown'))
  assert.ok(hits('shared shield').includes('ubc-okanagan'))
  assert.ok(hits('icon').includes('vancouver-maru'))
  assert.ok(hits('bastion').includes('victoria-bastion'))
  assert.match(get('new-westminster-uptown').draw({ name: 'Sixth Street' }), /data-street-icon="uptown"/)
  assert.doesNotMatch(get('new-westminster-signals').draw({ name: '6th Street' }), /data-street-icon=/)
  assert.match(get('victoria-bastion').draw({ name: 'Broad Street' }), /data-street-icon="bastion"/)
  assert.match(get('victoria-douglas').draw({ name: 'Broughton Street' }), /data-street-icon="douglas"/)
  assert.ok(hits('cheeyksht').includes('lytton-fifth'))
  assert.deepEqual(get('lytton-fifth').sources.map(({ url }) => url), [
    'https://commons.wikimedia.org/wiki/File:Street_sign_in_Lytton.jpg', 'https://lfn.band/'
  ])
  assert.deepEqual(get('lytton-fifth').examples[0], { name: 'Fifth', name2: 'cheeyksht' })
  assert.match(get('lytton-fifth').draw({ name: 'Third', name2: 'Test' }), /Third/)
})

test('the measured drawing, scores and overlay maps cover the same catalogue', { skip: !checkedOut }, async () => {
  const { ROAD_SIGNS, STREET_SIGNS, KNOWN } = catalogue
  const files = new Set(readdirSync(new URL('../../public/road-signs/overlaps/', import.meta.url)))
  let paired = 0
  for (const record of ROAD_SIGNS) {
    const { match, id } = record
    assert.ok(match?.union && match.overlap > 0 && match.overlap <= 1, id)
    assert.equal(match.overlap, +(match.common / match.union).toFixed(5), id)
    assert.ok(files.delete(match.file), id)
    if (match.before != null) {
      paired++
      assert.ok(match.before < match.overlap, id)
      assert.ok(match.marks.length, id)
    }
    for (const [kind, label, before, after, l, t, r, b] of match.marks) {
      assert.ok(kind && label && after > 0 && after <= 1, id)
      assert.ok(before == null || (before >= 0 && before <= 1), id)
      assert.ok(l >= 0 && t >= 0 && l < r && t < b && r <= 1 && b <= 1, id)
    }
    await record.load()
    assert.doesNotMatch(record.draw({}), /<image|<text|<script|NaN|undefined/, id)
  }
  assert.equal(files.size, 0)
  assert.equal(paired, 1295)
  assert.equal(STREET_SIGNS.filter(s => s.match).length, 27)
  assert.equal(readSignPlace('?sign=PS-001-2x', KNOWN).sign, 'PS-001-2')
  assert.equal(readSignPlace('?sign=PS-019-1b', KNOWN).sign, 'PS-019-1b-D')
  const school = catalogue.openIn({ sign: 'PS-001' })
  assert.ok(school.match.overlap > .99)
  assert.equal(school.match.marks[0][1], 'children')
})

test('saved region coordinates reproduce scores at single-pixel boundaries', { skip: !checkedOut }, () => {
  // Rounding these rectangles to four decimals changes which pixels they include.
  for (const id of ['I-106-80', 'SA-W30', 'W-129-Tb', 'SA-008']) {
    const { match } = catalogue.openIn({ sign: id })
    const file = new URL('../../public/road-signs/overlaps/' + match.file, import.meta.url)
    const { data, width, height, channels } = decode(readFileSync(file))
    assert.ok(match.marks.length, id)
    for (const [, label, , score, left, top, right, bottom] of match.marks) {
      let shared = 0, union = 0
      for (let y = Math.floor(top * height); y < Math.ceil(bottom * height); y++) {
        for (let x = Math.floor(left * width); x < Math.ceil(right * width); x++) {
          const red = data[(y * width + x) * channels]
          if (red === 29) shared++
          if (red !== 255) union++
        }
      }
      assert.equal(+(shared / union).toFixed(5), score, id + ' ' + label)
    }
  }
})

test('the timeline links the historical illustrations and present-day examples', { skip: !checkedOut }, async () => {
  const { HISTORY_GROUPS, KNOWN, openIn } = catalogue
  const ids = HISTORY_GROUPS.map(g => g.id)
  assert.deepEqual(ids, [...ids].sort())
  const archive = HISTORY_GROUPS.flatMap(g => g.records)
  assert.equal(archive.length, 935)
  assert.equal(archive.filter(r => r.native).length, 882)
  assert.equal(archive.filter(r => r.year === '1999').length, 125)
  assert.equal(archive.filter(r => r.year === '2016' && r.native).length, 281)
  assert.equal(archive.filter(r => r.year === '2004').length, 104)
  assert.equal(archive.filter(r => r.year === '2000').length, 376)
  assert.equal(archive.filter(r => r.id.startsWith('2000-SP-') && r.related).length, 17)
  assert.equal(openIn({ sign: '2004-3-68' }).native, false)
  assert.equal(openIn({ sign: '2000-R-58' }).native, false)
  for (const sign of archive) {
    await sign.load?.()
    assert.equal(readSignPlace('?sign=' + encodeURIComponent(sign.id), KNOWN).section, 'timeline')
    assert.doesNotMatch(sign.draw(), /<image|<script|NaN|undefined/, sign.id)
    if (sign.related) assert.ok(openIn({ sign: sign.related }), sign.id)
  }
  assert.equal(openIn({ sign: '2000-SP-1' }).related, 'PS-001')
  assert.equal(openIn({ sign: '1927-5' }).related, 'PS-001')
})

test('the timeline retains each source notice and each appendix row, including deletions', { skip: !checkedOut }, () => {
  const { historyFor, openIn } = catalogue
  const events = historyFor()
  const dates = events.map(event => event.date)
  assert.equal(new Set(dates).size, dates.length)
  assert.deepEqual(dates, [...dates].sort())
  const notices = historyFor('', null, 'updates')
  assert.equal(notices.length, 124)
  assert.deepEqual(notices.flatMap(event => event.rows).sort((a, b) => a - b), Array.from({ length: 202 }, (_, i) => i + 1))
  const changes = events.flatMap(event => event.changes)
  assert.equal(changes.length, 297)
  assert.ok(changes.some(row => row.previous === 'P-080-Tc' && row.revised === 'Removed' && !row.comparison))
  for (const { date, sources, related } of events) {
    assert.ok(sources.length && sources.every(s => s.title && new URL(s.url).protocol === 'https:'), date)
    for (const item of related) assert.ok(!item.year && item.kind === 'sign', date)
  }
  for (const row of changes) {
    assert.ok(row.page >= 1 && row.page <= 7 && row.previous && row.revised && row.description)
    if (row.comparison) assert.ok(openIn({ sign: row.comparison }), row.comparison)
  }
  assert.equal(historyFor('2008 G-065-TaL-5')[0].changes[0].revised, 'G-100-7')
  assert.equal(historyFor('1999 C-23')[0].records[0].id, '1999-C-23')
  assert.deepEqual(historyFor('2016 elk')[0].records.map(record => record.id), ['2016-W-064-3', '2016-W-064-3xxx'])
  assert.ok(historyFor('2021-07-23 Coast Discovery').length)
  assert.ok(historyFor('2021-07-23 Discovery Coast').length)
  assert.ok(historyFor('', null, 'illustrated').every(event => event.records.length))
  assert.ok(historyFor('', null, 'decisions').some(event => event.date === '2000-10-01'))
})

test('Circle Route badge, all tabs and large order numbers resolve individually in the catalogue and history', { skip: !checkedOut }, () => {
  const { ROAD_GROUPS, KNOWN, openIn, historyFor, groupsFor } = catalogue
  const routes = ROAD_GROUPS.find(group => group.id === 'circle').records
  assert.equal(routes.length, 45)
  assert.equal(new Set(routes.flatMap(row => row.sizes.map(size => size.code))).size, 90)
  for (const route of routes) {
    for (const { code } of route.sizes) {
      assert.equal(openIn(readSignPlace('?sign=' + code, KNOWN)), route, code)
      assert.ok(groupsFor({}, code).some(group => group.records.includes(route)), code)
    }
    assert.ok(historyFor('', route).some(event => event.date === '2021-06'), route.id)
  }
  assert.equal(readSignPlace('?sign=CR-001-x', KNOWN).sign, 'CR-001')
  assert.equal(readSignPlace('?sign=CR-001-TaL-x', KNOWN).sign, 'CR-001-TaL')
  assert.equal(readSignPlace('?sign=CR-001-Tax', KNOWN).sign, 'CR-001-Ta')
  assert.deepEqual(historyFor('2021-06 CR-001-TaL-x')[0].related.map(r => r.id), ['CR-001-TaL'])
  assert.equal(historyFor('2021-06 hot springs')[0].related.length, 4)
  const url = signUrl('https://example.test/', { section: 'timeline', kind: 'illustrated', sign: '1999-C-23' })
  assert.equal(readSignPlace(url.search, KNOWN).kind, 'illustrated')
})
