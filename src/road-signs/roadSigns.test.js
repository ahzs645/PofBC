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

test('the timeline links the historical illustrations and present-day examples', { skip: !checkedOut }, () => {
  const { HISTORY_GROUPS, KNOWN, openIn } = catalogue
  const ids = HISTORY_GROUPS.map(g => g.id)
  assert.deepEqual(ids, [...ids].sort())
  const archive = HISTORY_GROUPS.flatMap(g => g.records)
  assert.equal(archive.length, 65)
  assert.equal(archive.filter(r => r.year === '2000' && r.related).length, 17)
  for (const sign of archive) {
    assert.equal(readSignPlace('?sign=' + encodeURIComponent(sign.id), KNOWN).section, 'timeline')
    assert.doesNotMatch(sign.draw(), /<image|<script|NaN|undefined/, sign.id)
    if (sign.related) assert.ok(openIn({ sign: sign.related }), sign.id)
  }
  assert.equal(openIn({ sign: '2000-SP-1' }).related, 'PS-001')
  assert.equal(openIn({ sign: '1927-5' }).related, 'PS-001')
})
