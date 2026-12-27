import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { build, held } from '../../scripts/build-law-map.mjs'
import reviewed from './lawAreas.json' with { type: 'json' }
import { acts, actByKey, areaById, areas, portfolioByCode, portfolios } from './lawIndex.js'
import { pageFile, PAGE_FILES } from './lawPages.js'
import { ACROSS, BODIES, PLACES, SITUATIONS, STORIES } from './lawSituations.js'
import { byKey } from './laws.js'
import { documents, isCurrent } from './directory.js'
import { lawRoute } from './lawRoute.js'
import { squarify, neighbour } from './mapLayout.js'

const files = build()
const json = (name) => JSON.parse(files.get(name))
const pages = Array.from({ length: PAGE_FILES }, (_, i) => json(`public/laws/law-page-${String(i).padStart(2, '0')}.json.gz`))
const pageOf = (key) => pages.find((file) => file.laws[key])?.laws[key]

test('the map’s files are what the build script makes now', () => {
  for (const [path, content] of files) assert.equal(held(path) === content, true, `${path} is out of date. Run node scripts/build-law-map.mjs`)
})

test('every current Act has one reviewed area, and nothing else does', () => {
  const placed = reviewed.flatMap((area) => area.acts.map(([key]) => key))
  assert.equal(new Set(placed).size, placed.length, 'an Act is in two areas')
  const current = documents.filter((law) => law.kind === 'Act' && isCurrent(law)).map(({ key }) => key)
  assert.deepEqual(current.filter((key) => !placed.includes(key)), [], 'Acts with no area')
  assert.deepEqual(placed.filter((key) => !current.includes(key)), [], 'no longer current Acts')
  assert.equal(areas.length, 16)
  assert.equal(acts.length, current.length)
  assert.equal(new Set(areas.map(({ id }) => id)).size, 16)
})

test('every situation, public body and general law names current Acts and sections that are held', () => {
  const { stacks, laws } = json('public/laws/law-situations.json.gz')
  assert.ok(SITUATIONS.length >= 8)
  const ids = [...SITUATIONS, ...BODIES].map(({ id }) => id)
  assert.equal(new Set(ids).size, ids.length)
  for (const { id, main, also, local } of SITUATIONS) {
    for (const [key, sections] of main) {
      const law = byKey.get(key)
      assert.ok(actByKey(key), `${id}: ${key} is not a current Act`)
      const found = new Set(pageOf(key).rows.map(([site]) => site))
      assert.ok(sections.length, `${id}: ${law.title} has no section`)
      for (const section of sections) assert.ok(found.has('body:' + section), `${id}: ${law.title} has no section ${section}`)
    }
    for (const key of also) assert.ok(actByKey(key), `${id}: ${key}`)
    if (local) for (const place of PLACES) for (const key of place.acts) assert.ok(actByKey(key) && laws[key], `${place.id}: ${key}`)
  }
  for (const id of ids) {
    assert.ok(stacks[id].main.length, id)
    for (const key of [...stacks[id].main.map(([key]) => key), ...stacks[id].also]) assert.ok(laws[key], `${id}: ${key}`)
  }
  for (const [key, section] of ACROSS) assert.ok(pageOf(key).rows.some(([site]) => site === 'body:' + section), key)
  for (const { act } of [...BODIES, ...STORIES]) assert.ok(actByKey(act), act)
})

test('every law listed has a page, in the file its key names', () => {
  for (const { key } of documents) {
    const page = pageOf(key)
    assert.ok(page, key)
    assert.ok(json('public/laws/' + pageFile(key)).laws[key], key)
    assert.equal(page.old === true, !isCurrent(byKey.get(key)), key)
  }
})

test('a page’s links lead to laws, ministries and records that exist', () => {
  for (const file of pages) for (const [key, page] of Object.entries(file.laws)) {
    if (page.same) { assert.ok(pageOf(page.same) && !pageOf(page.same).same, key); continue }
    if (page.old === true) continue
    const titled = (id) => actByKey(id) || file.titles[id]
    for (const [id] of [...page.names, ...page.namedBy ?? [], ...page.regs ?? []]) assert.ok(titled(id), `${key} names ${id}`)
    for (const [code] of page.offices ?? []) assert.ok(portfolioByCode(code), `${key}: ${code}`)
    for (const [group, name, to] of page.records ?? []) {
      assert.ok(group && name && to.view, key)
      if (to.view === 'laws' && to.law) assert.ok(byKey.has(to.law) && lawRoute('?' + new URLSearchParams(Object.entries(to).filter(([, value]) => value))).page, key)
    }
  }
  for (const { node } of portfolios) assert.ok(node)
})

test('the map covers its box, and the arrow keys reach every block', () => {
  for (const area of areas) {
    const boxes = squarify(area.acts.map((act) => [act.i, Math.max(act.sections, 0.5)]), 0, 0, 1200, 600)
    assert.equal(Math.round(boxes.reduce((sum, [, , , w, h]) => sum + w * h, 0)), 720000)
    const reached = new Set([boxes[0][0]]), queue = [boxes[0][0]]
    while (queue.length) for (const way of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const next = neighbour(boxes, queue[0], way)
      if (next !== null && !reached.has(next)) { reached.add(next); queue.push(next) }
      if (way[1] === -1) queue.shift()
    }
    assert.equal(reached.size, boxes.length, area.name)
  }
  assert.equal(areaById('nothing'), null)
})

test('the first screen does not import the reader or the full index of laws', () => {
  const seen = new Set(), heavy = ['laws.js', 'directory.js', 'discover.js', 'LawReader.jsx', 'LawLibrary.jsx', 'OtherMatches.jsx']
  const walk = (url) => {
    if (seen.has(url.href) || !existsSync(url)) return
    seen.add(url.href)
    if (!/\.jsx?$/.test(url.pathname)) return
    for (const [, path] of readFileSync(url, 'utf8').matchAll(/^(?:import|export)\b[^'\n]*'(\.[^']+)'/gm)) walk(new URL(path, url))
  }
  walk(new URL('./LawsView.jsx', import.meta.url))
  assert.deepEqual([...seen].map((href) => href.split('/').at(-1)).filter((file) => heavy.includes(file)), [])
})
