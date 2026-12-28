import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { DOMParser } from '@xmldom/xmldom'
import { Resvg } from '@resvg/resvg-js'
import { ACQUISITION_DIR, CATALOGUE_DIR, HOLDERS, PROVINCE_SPECIMENS, provinceStoryEntries } from './armsData.js'
import drawings from './reconstructions.json' with { type: 'json' }
import provincial from './provinceDrawings.json' with { type: 'json' }
import { vectorMatches } from './vectorMatches.js'
import { cityArms, policeBadge } from '../../artwork/shared/vancouver.mjs'
import { provinceReview } from './provinceReview.js'
import gallery from '../gallery/rasterReconstructions.json' with { type: 'json' }

const read = path => readFileSync(new URL('../../' + path, import.meta.url))
const hash = bytes => createHash('sha256').update(bytes).digest('hex')

function verify(id, drawing, source) {
  assert.equal(hash(read(source)), drawing.sourceSha256, id)
  const bytes = read('public/' + drawing.file)
  assert.equal(hash(bytes), drawing.sha256, id)
  const svg = bytes.toString('utf8')
  assert.match(svg, /<path\b/, id)
  assert.doesNotMatch(svg, /<(?:image|script|text|foreignObject)\b|data:image|\bhref=["'](?!#)|\bNaN\b/i, id)
  const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])
  assert.equal(new Set(ids).size, ids.length, id + ' has duplicate element IDs')
  for (const ref of svg.matchAll(/(?:url\(#|href="#)([^)"]+)/g)) assert.ok(ids.includes(ref[1]), id + ' → ' + ref[1])
}

test('the armorial drawings match the published files, with a single download per shared drawing', () => {
  const files = HOLDERS.flatMap(holder => holder.artwork)
  // The complete photograph of the Legislature window is compared in the provincial story.
  const items = files.filter(item => !item.vector && !vectorMatches[item.id] && item.kind !== 'letters-patent' && item.id !== 'province-older-arms-window-makaristos')
  assert.deepEqual(Object.keys(drawings).sort(), items.map(i => i.id).sort())
  for (const { id, original, file } of items) {
    const drawing = drawings[id]
    verify(id, drawing, original ? ACQUISITION_DIR + '/assets/' + original : 'src/arms/images/' + file)
    assert.ok(drawing.note && drawing.width > 0 && drawing.height > 0, id)
    if (drawing.sharedWith) assert.equal(drawing.file, drawings[drawing.sharedWith].file, id)
    if (drawing.gallery) assert.equal(drawing.file, gallery[drawing.gallery].file, id)
    if (drawing.master) {
      const master = drawings[drawing.master]
      assert.ok(drawing.component?.records.includes(drawing.master), id)
      const svg = read('public/' + drawing.file).toString()
      assert.ok(svg.includes(master.sha256) && svg.includes('="' + drawing.master + '"'), id)
    }
    for (const other of drawing.component?.records ?? []) {
      assert.notEqual(id, other)
      assert.ok(files.some(item => item.id === other), id + ' → ' + other)
      assert.ok(drawings[other].component?.records.includes(id), id)
    }
  }
})

test('painted whites remain opaque and paper openings remain clear on a dark ground', () => {
  const samples = [
    ['cha-1449-arms-1', [[81, 196], [435, 120], [427, 238], [197, 539]], [[365, 328], [110, 360]]],
    ['cha-925-badge-3', [[151, 34], [152, 276]], []],
    ['cha-1458-flag-2', [[90, 231], [330, 232]], []],
    ['cha-357-badge-3', [[244, 569], [242, 467]], []],
    ['cha-610-arms-1', [[217, 501], [298, 517]], []],
    ['cha-370-badge-3', [], [[119, 162], [102, 90]]],
    ['institution-cnc-official-art', [], [[311, 105], [160, 376]]]
  ]
  for (const [id, whites, gaps] of samples) {
    const { pixels, width } = new Resvg(read('public/' + drawings[id].file)).render()
    const offset = ([x, y]) => 4 * (y * width + x)
    for (const point of whites) {
      const i = offset(point)
      assert.ok(Math.min(...pixels.subarray(i, i + 4)) >= 235, id + ' white ' + point)
    }
    for (const point of gaps) assert.equal(pixels[offset(point) + 3], 0, id + ' clear ' + point)
  }
})

test('all three Conservation Officer Service drawings use the brochure shield', () => {
  const sha = hash(read('public/identity-collected/conservation-officer-service/cos-badge-native.svg'))
  const source = 'data-source="cos-badge-native" data-sha256="' + sha + '"'
  for (const id of ['cha-357-flag-2', 'cha-357-arms-1', 'cha-357-badge-3']) {
    const svg = read('public/' + drawings[id].file).toString()
    assert.ok(svg.includes(source), id)
  }
})

const documentFor = path => new DOMParser().parseFromString(read(path).toString(), 'image/svg+xml')
const artwork = id => documentFor('public/' + drawings[id].file)
const paths = node => Array.from(node.getElementsByTagName('path'), path => path.getAttribute('d'))

test('the four Port Moody prints share just the ship from the police plan cover', () => {
  const file = 'identity-collected/police/port-moody-plan.svg'
  const plan = 'public/' + file
  const original = paths(documentFor(plan)).slice(362, 387)
  assert.equal(original.length, 25)
  const items = HOLDERS.find(holder => holder.id === 'city-of-port-moody').artwork
  assert.equal(items.length, 4)
  for (const { id } of items) {
    const doc = artwork(id)
    const ship = doc.getElementById('ship')
    assert.equal(ship.getAttribute('data-source'), file, id)
    assert.equal(ship.getAttribute('data-sha256'), hash(read(plan)), id)
    assert.deepEqual(paths(ship), original, id)
    assert.match(paths(doc.getElementById('shield'))[0], /^M150 130H313/, id)
  }
})

test('shared badge and flag details keep the measured counts and the different wing tips', () => {
  const count = (doc, name) => Array.from(doc.getElementsByTagName('*'))
    .filter(node => new RegExp('^' + name + '-[0-9]+$').test(node.getAttribute('id'))).length
  const compare = (left, right, group) => {
    const d = paths(left.getElementById(group))
    assert.ok(d.length > 0, group)
    assert.deepEqual(d, paths(right.getElementById(group)), group)
  }
  const suns = ['cha-616-badge-3', 'cha-616-flag-2'].map(artwork)
  compare(...suns, 'sun-and-cross')
  assert.equal(count(suns[0], 'points'), 8)
  assert.equal(count(suns[0], 'flames'), 8)
  const houses = ['cha-914-badge-2', 'cha-914-flag-1'].map(artwork)
  compare(...houses, 'houses-and-chain')
  for (const doc of houses) {
    assert.equal(count(doc, 'house'), 5)
    assert.equal(count(doc, 'broad-link'), 20)
    assert.equal(count(doc, 'narrow-link'), 20)
  }
  const [badge, flag] = ['cha-675-badge-3', 'cha-675-flag-2'].map(artwork)
  assert.equal(count(badge, 'salmonberry'), 16)
  assert.equal(count(flag, 'salmonberry'), 0)
  for (const id of ['eagle-body', 'white-head', 'white-tail', 'feet']) compare(badge, flag, id)
  for (const id of ['near-wing', 'far-wing']) assert.notDeepEqual(paths(badge.getElementById(id)), paths(flag.getElementById(id)))
})

test('the matched source vectors and the isolated outlines remain available under the same holder', () => {
  for (const [id, match] of Object.entries(vectorMatches)) {
    const holder = HOLDERS.find(h => h.artwork.some(item => item.id === id))
    assert.ok(holder.artwork.find(item => item.id === match.source)?.vector, id)
    assert.ok(!drawings[id] && match.frame.every(Number.isFinite))
  }
  assert.equal(read('src/arms/images/vancouver-city-guide.svg').toString(), cityArms())
  assert.equal(read('src/arms/images/vancouver-police-guide.svg').toString(), policeBadge())
})

test('every provincial catalogue number leads to a drawing or an existing vector', () => {
  const story = provinceStoryEntries()
  const numbers = new Set(PROVINCE_SPECIMENS.map(item => item.number))
  for (const { id, image, number } of PROVINCE_SPECIMENS) {
    const card = story.find(entry => entry.files.some(f => f.number === number))
    assert.ok(card && provinceReview[number]?.note, id)
    for (const target of provinceReview[number].links ?? []) assert.ok(numbers.has(target), id)
    const drawing = provincial[id]
    if (!drawing) {
      assert.ok(card.lead.vector || card.files.some(f => drawings[f.id]) ||
        story.some(entry => entry.follows === number && entry.lead.vector), id)
      continue
    }
    verify(id, drawing, CATALOGUE_DIR + '/reference/' + image)
    if (drawing.from) {
      const master = PROVINCE_SPECIMENS.find(entry => entry.number === drawing.from)
      assert.ok(read('public/' + drawing.file).toString().includes(provincial[master.id].sha256), id)
    }
    if (drawing.use) {
      const master = PROVINCE_SPECIMENS.find(entry => entry.number === drawing.use)
      assert.equal(drawing.file, provincial[master.id].file, id)
    }
  }
})

test('the Energy Commission, the printed headings and the Ambulance Service identify their own shared artwork', () => {
  const specimen = n => PROVINCE_SPECIMENS.find(row => row.number === n)
  const scan = n => read('public/' + provincial[specimen(n).id].file).toString()
  const badge = read('public/' + gallery['source-recovered-bc-ambulance-service'].file).toString()
  const seal = read('public/' + gallery['energy-commission-seal'].file).toString()
  assert.ok(badge.includes(provincial[specimen(22).id].sha256))
  assert.ok(seal.includes('data-specimen="' + specimen(33).id + '"'))
  for (const n of [13, 14, 15, 16, 19, 20, 21]) {
    assert.ok(scan(n).includes('data-specimen="' + specimen(37).id + '"'), 'No. ' + n)
  }
  assert.ok(scan(9).includes('data-specimen="' + specimen(36).id + '"'))
  for (const n of [25, 28, 31]) assert.match(scan(n), /aria-label="SAMPLE"/)
  assert.equal(scan(21).match(/id="(?:British|Columbia)-\d+-[a-z]"/gi).length, 15)
})
