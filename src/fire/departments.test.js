import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import facilities from '../airports/facilityList.js'
import { airportHallPlace } from '../airports/fireHalls.js'
import { NATIONS, nationPlace } from '../nations/nations.js'
import { FIRE_DEPARTMENT_DATA } from './departmentData.js'
import { fireDepartmentLinks } from './departmentLinks.js'
import {
  FIRE_COUNTS, FIRE_DEPARTMENTS, FIRE_PLACE_KEYS, FIRE_REGIONS, FIRE_SORT_OPTIONS, LOGO_STATUS_NOTES, fireDepartmentById, fireDepartmentPlace,
  fireDepartmentSources, primaryFireLogo, searchFireDepartments
} from './departments.js'

const repo = (path) => new URL(`../../${path}`, import.meta.url)
const snapshot = JSON.parse(readFileSync(repo('research/fire/departments/halls.json'), 'utf8'))
const https = (url) => /^https?:\/\//.test(url ?? '')

test('every fire hall in the provincial snapshot belongs to exactly one department', () => {
  const placed = FIRE_DEPARTMENTS.flatMap((department) => department.halls.map((hall) => hall.id))
  assert.equal(placed.length, new Set(placed).size)
  assert.deepEqual([...placed].sort((a, b) => a - b), snapshot.halls.map((hall) => hall.id).sort((a, b) => a - b))
  assert.equal(FIRE_COUNTS.halls, snapshot.halls.length)
  assert.equal(FIRE_DEPARTMENT_DATA.asOf, snapshot.source.recordsUpdated)
  for (const department of FIRE_DEPARTMENTS) assert.ok(department.halls.length > 0, department.id)
})

test('department ids are unique, addressable and stable slugs', () => {
  assert.equal(new Set(FIRE_DEPARTMENTS.map((department) => department.id)).size, FIRE_DEPARTMENTS.length)
  for (const department of FIRE_DEPARTMENTS) {
    assert.match(department.id, /^[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.equal(fireDepartmentById(department.id), department)
    assert.deepEqual(fireDepartmentPlace(department), { view: 'fire-departments', fire: department.id })
    assert.ok(department.name && department.rosterNames.includes(department.rosterName), department.id)
    assert.ok(FIRE_REGIONS.includes(department.region), department.id)
  }
  assert.equal(fireDepartmentById('no-such-department'), null)
  assert.deepEqual(fireDepartmentPlace(), { view: 'fire-departments' })
  assert.ok(FIRE_PLACE_KEYS.includes('fire'))
})

test('each Nation’s fire department links back to that same Nation', () => {
  const linked = new Set()
  for (const nation of NATIONS) {
    for (const { id } of nation.fireDepartments) {
      const department = fireDepartmentById(id)
      assert.equal(department.operator.type, 'first-nation', id)
      const links = fireDepartmentLinks(department).filter(({ to }) => to.view === 'first-nations')
      assert.deepEqual(links, [{ label: nation.name, to: nationPlace(nation) }], id)
      linked.add(id)
    }
  }
  assert.equal(linked.size, 21)
  for (const department of FIRE_DEPARTMENTS) {
    assert.equal(fireDepartmentLinks(department).some(({ to }) => to.view === 'first-nations'),
      linked.has(department.id), department.id)
  }
})

test('airport links land on the listed fire hall and return to its facility', () => {
  const rosterHalls = { CYVR: 1613, CYXC: 2077, CYYJ: 2047 }
  const linked = facilities.filter(({ code }) => airportHallPlace(code))
  assert.deepEqual(linked.map(({ code }) => code).sort(), Object.keys(rosterHalls))
  for (const { code, name } of linked) {
    const place = airportHallPlace(code)
    const department = fireDepartmentById(place.fire)
    assert.deepEqual(place, fireDepartmentPlace(department), code)
    assert.ok(department.halls.some(({ id }) => id === rosterHalls[code]), code)
    const links = fireDepartmentLinks(department).filter(({ to }) => to.view === 'airports')
    assert.deepEqual(links, [{ label: name, to: { view: 'airports', airport: code } }], code)
  }
  assert.equal(airportHallPlace('CYQQ'), null)
  assert.equal(airportHallPlace(''), null)
  assert.equal(FIRE_DEPARTMENTS.filter((department) =>
    fireDepartmentLinks(department).some(({ to }) => to.view === 'airports')).length, linked.length)
})

test('researched departments name a sourced operator; the rest claim nothing', () => {
  for (const department of FIRE_DEPARTMENTS) {
    if (!department.researched) {
      assert.equal(department.logoStatus, 'not-checked', department.id)
      assert.equal(department.operator.type, 'unverified', department.id)
      continue
    }
    if (department.operator.type !== 'unverified') {
      assert.ok(department.operator.name, department.id)
      assert.ok(https(department.operatorSource?.url), `${department.id}: operator source`)
    }
    if (department.website) assert.ok(https(department.website), department.id)
    if (!department.logos.length) {
      assert.ok(LOGO_STATUS_NOTES[department.logoStatus], department.id)
      assert.ok(department.leads.length || department.notes.length, `${department.id}: say what was checked`)
    }
  }
})

test('every emblem is a held file with its recorded hash, a preview and a first-party source', () => {
  const held = new Set(readdirSync(repo('public/fire-departments/logos')))
  const used = new Set()
  for (const department of FIRE_DEPARTMENTS) {
    assert.equal(department.logoStatus === 'collected', department.logos.length > 0, department.id)
    for (const logo of department.logos) {
      const name = logo.file.replace('fire-departments/logos/', '')
      assert.ok(held.has(name), logo.file)
      assert.ok(!used.has(name), `${logo.file} used twice`)
      used.add(name)
      const bytes = readFileSync(repo(`public/${logo.file}`))
      assert.equal(createHash('sha256').update(bytes).digest('hex'), logo.sha256, logo.file)
      assert.equal(bytes.length, logo.bytes, logo.file)
      assert.ok(existsSync(repo(`public/${logo.previewFile}`)), logo.previewFile)
      assert.ok(https(logo.sourceUrl) && https(logo.sourcePage), logo.id)
      assert.ok(logo.publisher && logo.description, logo.id)
      assert.match(logo.observedDate, /^\d{4}-\d{2}-\d{2}$/)
      // A sighting dates the file. Nothing here dates an emblem's adoption (AGENTS.md, Logo dates).
      for (const key of ['adoption', 'adoptionDate', 'adopted']) assert.equal(logo[key], undefined, logo.id)
      // A bitmap inside an SVG is still a bitmap.
      if (logo.isVector) assert.ok(['svg', 'pdf'].includes(logo.format) && !logo.containsRaster, logo.id)
    }
    const primary = primaryFireLogo(department)
    assert.equal(Boolean(primary), department.logos.length > 0, department.id)
    if (department.logos.some((logo) => logo.isVector)) assert.ok(primary.isVector, `${department.id}: a held vector is the default`)
  }
  assert.deepEqual([...held].sort(), [...used].sort())
  assert.equal(FIRE_COUNTS.logos, used.size)
})

test('search folds accents and apostrophes and filters by region and emblem', () => {
  assert.equal(searchFireDepartments().length, FIRE_DEPARTMENTS.length)
  assert.equal(searchFireDepartments({ query: 'zzzz no such place' }).length, 0)
  const byRegion = FIRE_REGIONS.map((region) => searchFireDepartments({ region }).length)
  assert.equal(byRegion.reduce((sum, count) => sum + count, 0), FIRE_DEPARTMENTS.length)
  assert.ok(byRegion.every((count) => count > 0))
  assert.equal(searchFireDepartments({ show: 'emblem' }).length + searchFireDepartments({ show: 'open' }).length, FIRE_DEPARTMENTS.length)
  assert.ok(searchFireDepartments({ query: 'tlaamin' }).some((department) => department.rosterName === "Tla'amin Fire Dept"))
  assert.ok(searchFireDepartments({ query: 'prince george' }).length > 0)
})

test('every department page cites the provincial roster first', () => {
  for (const department of FIRE_DEPARTMENTS) {
    const sources = fireDepartmentSources(department)
    assert.equal(sources[0].url, 'https://catalogue.data.gov.bc.ca/dataset/first-responders', department.id)
    assert.equal(new Set(sources.map((source) => `${source.url}:${source.locator ?? ''}`)).size, sources.length, department.id)
    for (const source of sources) assert.ok(https(source.url), `${department.id}: ${source.url}`)
  }
})

test('departments with an emblem come first, A to Z, then the rest A to Z; by name is one run of names', () => {
  const byName = (departments) => departments.every(({ name }, at) => !at || departments[at - 1].name.localeCompare(name, 'en-CA', { numeric: true }) <= 0)
  const listed = searchFireDepartments()
  const emblems = listed.slice(0, FIRE_COUNTS.withLogos)
  const rest = listed.slice(FIRE_COUNTS.withLogos)
  assert.ok(emblems.every(({ logos }) => logos.length) && rest.every(({ logos }) => !logos.length))
  assert.ok(byName(emblems) && byName(rest))
  const named = searchFireDepartments({ sort: 'name' })
  assert.ok(byName(named))
  assert.deepEqual(new Set(named), new Set(listed), 'no department is lost by sorting')
  assert.deepEqual(FIRE_SORT_OPTIONS.map(({ value }) => value), ['emblem', 'name'])
  assert.ok(FIRE_PLACE_KEYS.includes('fire-sort'))
})
