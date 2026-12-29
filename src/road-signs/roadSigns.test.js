// The road signs come from the sheetmetalsigns submodule (vendor/sheetmetalsigns). Its TypeScript is
// compiled by Vite for the site, and here by esbuild, so these draw the real signs: every record this
// view lists, the address it is opened by, and the search.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { STREET_NAMES, readSignPlace, signUrl } from './place.js'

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
    alias: { 'sheetmetalsigns/bc': vendor('src/british-columbia.ts'), 'sheetmetalsigns/roads': vendor('src/roads.ts') }
  })
  return import(`data:text/javascript;base64,${Buffer.from(file.contents).toString('base64')}`)
})()

test('every sign is drawn, at a size, with a source and its own address', { skip: !checkedOut }, () => {
  const { KNOWN, ROAD_SIGNS, STREET_SIGNS, openIn } = catalogue
  assert.ok(ROAD_SIGNS.length > 1200 && STREET_SIGNS.length > 30)
  const all = [...ROAD_SIGNS, ...STREET_SIGNS]
  assert.equal(new Set(all.map(({ key }) => key)).size, all.length)
  for (const record of all) {
    assert.match(record.draw(record.example), /^<svg [^]*<\/svg>$/, record.key)
    const { width, height } = record.size(record.example)
    assert.ok(width > 0 && height > 0, record.key)
    assert.ok(record.name && record.sources.length, record.key)
    assert.ok(record.sources.every(({ url }) => url.startsWith('https://')), record.key)
    const url = signUrl('https://example.test/PofBC/?view=signs', { [record.kind]: record.id })
    assert.equal(openIn(readSignPlace(url.search, KNOWN)), record)
  }
})

test('a field changes the drawing, and one left empty shows the example', { skip: !checkedOut }, () => {
  const { ROAD_SIGNS, STREET_SIGNS } = catalogue
  const fillable = ROAD_SIGNS.filter(({ fields }) => fields.length)
  assert.ok(fillable.length > 100)
  for (const { key, fields, draw } of fillable) {
    for (const field of fields) {
      assert.notEqual(draw({ [field.key]: field.placeholder === '7' ? '3' : '7' }), draw({}), `${key} ${field.key}`)
      assert.equal(draw({ [field.key]: '' }), draw({}), key)
      assert.doesNotMatch(field.label, /undefined|^[a-z]/)
    }
  }
  for (const { key, example, draw } of STREET_SIGNS) assert.notEqual(draw({ ...example, name: 'Test Road' }), draw(example), key)
})

test('every typeface a street sign asks for is one the view can load', { skip: !checkedOut }, () => {
  const glob = readFileSync(new URL('signFonts.js', import.meta.url), 'utf8').match(/fonts\/\{([^}]+)\}-\*\.woff2/)[1].split(',')
  const files = new Set(readdirSync(new URL('fonts/', VENDOR)))
  for (const { key, examples, fonts } of catalogue.STREET_SIGNS) {
    for (const { file } of examples.flatMap(fonts)) {
      assert.ok(files.has(file), `${key}: ${file} is not in the submodule`)
      assert.ok(glob.some((name) => file.startsWith(`${name}-`)), `${key}: signFonts.js leaves out ${file}`)
    }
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
  const gap = groupsFor({ section: 'regulatory' })[0].gaps[0].signs[0]
  assert.ok(groupsFor({}, gap.number).some(({ gaps }) => gaps.some(({ signs }) => signs.includes(gap))))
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
})
