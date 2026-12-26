import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { archiveShelf, TOPICS } from '../../../src/pins/archiveShelf.js'
import { archiveConstruction, archivePinModule } from '../../../src/pins/archivePin.js'
import { PIN_RECORDS } from '../../../src/pins/catalogue.js'
import { constructionProblems } from '../../../src/pins/construction.js'
import { isPlace } from './links.mjs'
import { pinFiles } from './build.mjs'
import { ARCHIVE } from './kit.mjs'

const root = new URL('../../../', import.meta.url)
const read = (file) => readFileSync(new URL(file, root), 'utf8')
const index = JSON.parse(read('public/pins/archive.json'))
const listed = new Set(JSON.parse(read('research/pins/ebay-archive-2026-12-25.json')).listings.map(({ id }) => id))
const catalogue = JSON.parse(read('public/pins/catalogue.json'))
const records = index.map(({ id }) => JSON.parse(read(`public/pins/archive/${id}.json`)))

test('the archive’s index, records, drawings and sources are one set', () => {
  const ids = index.map(({ id }) => id)
  assert.deepEqual(ids, pinFiles())
  assert.deepEqual(readdirSync(new URL('public/pins/archive/', root)).sort(), ids.flatMap((id) => [`${id}.json`, `${id}.svg`]).sort())
  const others = new Set([...Object.keys(PIN_RECORDS), ...catalogue.items.map(({ id }) => id)])
  for (const id of ids) assert.ok(!others.has(id), `${id} is another pin's address`)
  for (const id of ids) {
    const source = readFileSync(`${ARCHIVE}pins/${id}.mjs`, 'utf8')
    for (const n of source.match(/(?<=['"])\d{12}(?=['"])/g) ?? []) assert.ok(listed.has(n), `${id}: ${n}`)
  }
})

test('every archive pin has a sound construction, parts and places to go', () => {
  for (const record of records) {
    assert.deepEqual(constructionProblems(archiveConstruction(record)), [], record.id)
    const { parts, order, regions } = archivePinModule(record, read(`public/pins/archive/${record.id}.svg`))
    assert.ok(order.length >= 3 && order.at(-1) === 'back', record.id)
    for (const key of order) assert.ok(parts[key].story.length && parts[key].box, `${record.id}/${key}`)
    for (const key of regions) assert.equal(parts[key].layer, '#' + key)
    for (const { to } of record.links) assert.ok(to.view === 'pins' ? index.some(({ id }) => id === to.pin) || PIN_RECORDS[to.pin] || catalogue.items.some(({ id }) => id === to.pin) : isPlace(to), `${record.id}: ${JSON.stringify(to)}`)
  }
})

test('archive drawings are plain vectors that name what they show', () => {
  for (const { id, details, ground } of records) {
    const svg = read(`public/pins/archive/${id}.svg`)
    assert.ok(svg.length < 90_000, `${id}: ${svg.length}`)
    assert.doesNotMatch(svg, /<text|<image|<style|<script|href="(?!#)|NaN|undefined/, id)
    assert.match(svg, /<g id="pa-ground"/, id)
    for (const { key } of details) assert.ok(svg.includes(`<g id="${key}"`), `${id}: ${key}`)
    assert.match(ground, /^#[0-9a-f]{6}$/i)
  }
})

test('the shelf files every archive pin once, in a named series', () => {
  const { series, items, thumbnails } = archiveShelf(index, '/PofBC/')
  assert.deepEqual(series.flatMap(({ pins }) => pins).sort(), index.map(({ id }) => id).sort())
  for (const { id, title } of TOPICS) assert.ok(id && title)
  for (const [id, card] of Object.entries(items)) {
    assert.equal(thumbnails[id], `/PofBC/pins/archive/${id}.svg`)
    assert.ok(card.title && card.format && card.search.includes(card.title.toLowerCase()), id)
  }
})
