import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import {
  ACKNOWLEDGMENTS_PHOTO, ADVENTURES_IN_COOKING, BCWI_ADMINISTRATION, BCWI_ID, BCWI_LEGISLATION, BCWI_NAMES,
  BCWI_OFFICE_HOLDERS, BCWI_RELATED_BODY, BCWI_THEMES, BCWI_TIMELINE
} from './bcWomensInstitute.js'
import { governmentIn } from './snapshot.js'
import { BCWI_COLLECTION, BCWI_SUBJECT } from '../gallery/bcWomensInstitute.js'
import { collectionById } from '../gallery/collections.js'
import { instrumentById } from './instruments.js'
import { reciprocalConnectionsTo, relatedBodyById } from './relatedBodies.js'
import { EVENTS } from '../events/events.js'
import { BC_CENTENARY_PLACE } from '../events/eventPlaces.js'

const stands = (id, year) => governmentIn(year).nodes.some((node) => node.id === id)

/** Each place a row links to opens: a node standing in that year, a related body, an Act's page or an event. */
const assertPlace = (to, where) => {
  if (to.instrument) return assert.ok(instrumentById(to.instrument), `${where}: no Act page ${to.instrument}`)
  if (to.mode === 'related') return assert.ok(relatedBodyById(to.node), `${where}: no related body ${to.node}`)
  if (to.view === 'events') return assert.ok(EVENTS.some((event) => event.id === to.event), `${where}: no event ${to.event}`)
  if (to.view === 'gallery') return assert.ok(to.mark, where)
  assert.ok(to.year, `${where}: a government link needs its year`)
  if (to.node === 'legislative-assembly') return
  assert.ok(stands(to.node, to.year), `${where}: ${to.node} does not stand in ${to.year}`)
}

/** A source is on the web, or a file the site serves from public/. */
const assertSource = (source, where) => {
  assert.ok(source?.title, where)
  if (source.file) return assert.ok(existsSync(fileURLToPath(new URL(`../../public/${source.file}`, import.meta.url))), `${where}: missing ${source.file}`)
  assert.match(source.url, /^https:\/\//, where)
}

test('every timeline item has a theme, a dated order, a source and links that open', () => {
  let last = ''
  for (const entry of BCWI_TIMELINE) {
    assert.ok(BCWI_THEMES[entry.theme], entry.id)
    assert.ok(entry.date.slice(0, 4) >= last, `${entry.id} is out of order`)
    last = entry.date.slice(0, 4)
    assertSource(entry.source, entry.id)
    for (const link of entry.links) assertPlace(link.to, entry.id)
  }
  assert.equal(new Set(BCWI_TIMELINE.map((entry) => entry.id)).size, BCWI_TIMELINE.length)
})

test('its statutory names run end to end from the 1924 Act', () => {
  const legal = BCWI_NAMES.filter((entry) => !entry.business)
  assert.equal(legal[0].from, '1924-12-19')
  for (let index = 1; index < legal.length; index += 1) assert.equal(legal[index].from, legal[index - 1].to)
  assert.equal(legal.at(-1).to, null)
})

test('the chain of Acts is in order and each Act page states what it did for the institute', () => {
  const dated = BCWI_LEGISLATION.filter((entry) => entry.assented)
  assert.deepEqual(dated.map((entry) => entry.assented), ['1911-03-01', '1924-12-19', '1956-03-02', '1961-03-27'])
  for (const entry of BCWI_LEGISLATION) assertSource(entry.source, entry.id)
  const stated = BCWI_LEGISLATION.filter((entry) => entry.instrument).map((entry) => {
    const relation = instrumentById(entry.instrument).relations.find((row) => row.body === BCWI_ID)
    return [entry.instrument, relation.relation, relation.from]
  })
  assert.deepEqual(stated, [
    ['act-agricultural-act-amendment-act-1924', 'established_by', '1924-12-19'],
    ['act-farmers-and-womens-institutes-act-1956', 'continued_under', '1956-03-02'],
    ['act-farmers-and-womens-institutes-act-amendment-act-1961', 'reorganized_by', '1961-03-27'],
    ['act-farmers-and-womens-institutes-act', 'current_legal_basis', null]
  ])
  for (const row of BCWI_ADMINISTRATION) {
    assertPlace(row.place.to, row.act)
    assertSource(row.source, row.act)
  }
})

test('every acknowledgment is kept as printed, with its source, and links where the body stood in 1958', () => {
  assert.equal(ADVENTURES_IN_COOKING.credits.length, 6)
  assert.equal(ADVENTURES_IN_COOKING.page.file, ACKNOWLEDGMENTS_PHOTO)
  assertSource(ADVENTURES_IN_COOKING.page, 'page photo')
  for (const credit of ADVENTURES_IN_COOKING.credits) {
    assertSource(credit.source, credit.text)
    for (const link of credit.links) assertPlace(link.to, credit.text)
  }
  // The credits the page gives to government open the department of the day.
  const opened = ADVENTURES_IN_COOKING.credits.flatMap((credit) => credit.links).map((link) => link.to.node).filter(Boolean)
  assert.ok(opened.includes('department-of-agriculture-1916'))
  assert.ok(opened.includes('department-of-recreation-and-conservation-1957'))
  for (const source of ADVENTURES_IN_COOKING.sources) assertSource(source, 'cookbook source')
  for (const row of BCWI_OFFICE_HOLDERS) assertSource(row.source, row.name)
})

test('the departments it worked with list it back, and the centenary event links to it', () => {
  for (const connection of BCWI_RELATED_BODY.relationships) {
    assert.ok(stands(connection.id, connection.year), `${connection.id} in ${connection.year}`)
    assert.ok(reciprocalConnectionsTo(connection.id).some(({ body }) => body.id === BCWI_ID), connection.id)
  }
  assert.equal(relatedBodyById(BCWI_ID).kind, 'rural-institute')
  const centenary = EVENTS.find((event) => event.id === BC_CENTENARY_PLACE.event)
  assert.ok(centenary.related.some((item) => item.to.node === BCWI_ID))
  assert.ok(centenary.timeline.some((entry) => entry.dateTime === '1956-03-02'))
})

test('the people run in order, and the Legislature and the floral emblem are in the history', () => {
  const started = (row) => String(row.from ?? row.seen)
  for (let index = 1; index < BCWI_OFFICE_HOLDERS.length; index += 1) {
    assert.ok(started(BCWI_OFFICE_HOLDERS[index]) >= started(BCWI_OFFICE_HOLDERS[index - 1]), BCWI_OFFICE_HOLDERS[index].name)
  }
  const superintendents = BCWI_OFFICE_HOLDERS.filter((row) => row.office === 'Superintendent of Women’s Institutes')
  assert.deepEqual(superintendents.map((row) => [row.name, row.from, row.to]), [['Evangeline MacLachlan', '1926', '1946'], ['Stella E. Gummow', '1946', '1958']])
  const emblem = BCWI_TIMELINE.find((entry) => entry.title === 'The dogwood, floral emblem')
  assert.equal(emblem.date, '1956-03-02')
  assert.match(emblem.source.url, /hstats\/1820945826$/)
  assert.ok(BCWI_TIMELINE.some((entry) => entry.theme === 'legislature' && entry.links.some((link) => link.to.node === 'legislative-assembly')))
})

test('its logos are the website’s rasters as served, each dated by a sighting, and reach the gallery', () => {
  for (const asset of BCWI_COLLECTION.assets) {
    const bytes = readFileSync(fileURLToPath(new URL(`../../public/${asset.file}`, import.meta.url)))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), asset.sha256, asset.id)
    assert.equal(asset.isVector, false, asset.id)
    assert.match(asset.sourceUrl, /^https:\/\//, asset.id)
    assert.ok(asset.dateNote && !asset.adoption && !asset.adoptionDate, `${asset.id} is dated only by a sighting`)
  }
  const marks = BCWI_COLLECTION.eras.flatMap((era) => era.marks)
  assert.deepEqual([...marks].sort(), BCWI_COLLECTION.assets.map((asset) => asset.id).sort())
  assert.ok(marks.includes(BCWI_COLLECTION.cover))
  assert.equal(BCWI_SUBJECT.graphNode, BCWI_ID)
  assert.ok(collectionById(`collected-${BCWI_ID}`), 'the gallery holds the collection')
})
