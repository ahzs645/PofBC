import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { readerPlace } from './directory.js'
import { byKey, plainWords, schoolWards } from './laws.js'
import { districtPay, employerGroup, employerLaws, employerLocation, schoolLaw } from './listedEmployers.js'
import { readSalaryPlace } from '../salaries/viewState.js'

const directory = existsSync(new URL('../schools/districts.js', import.meta.url))
const asset = name => readFileSync(new URL('../../public/' + name, import.meta.url))
const employers = JSON.parse(asset('salaries/employers/index.json')).employers
const slugFor = to => readSalaryPlace(new URLSearchParams(to)).employer

test('pay records return to the exact organization or school district in the named schedule', () => {
  const payroll = new Set()
  for (const key of ['96140', '96382']) {
    const group = employerGroup(key)
    const raw = asset('laws/reading-' + byKey.get(key).shard + '.json.gz')
    const blocks = JSON.parse(gunzipSync(raw)).laws[key][group.site][1]
    assert.equal(group.references.length, key === '96140' ? 29 : directory ? 7 : 6)
    for (const entry of group.references) {
      const { block, row, cell, name, to, salary, district } = entry
      const body = blocks[block - 1][2]
      const label = plainWords(row ? body.rows[row - 1][cell - 1][4] : body)
      assert.equal(label.trim().replace(/\s+/g, ' '), name)
      const place = readerPlace(new URLSearchParams(to))
      assert.equal(place.law.key, key)
      assert.equal(place.section, group.site)
      assert.equal(employerLocation(key, place.section, place.listing), entry)
      assert.equal(employerLocation(key, 'body:1', place.listing), undefined)
      if (district) assert.equal(schoolLaw(district.district), entry)
      if (!salary) {
        assert.equal(name, 'School District No. 13 — Kettle Valley')
        assert.equal(district.district, 'former-school-district-13-kettle-valley')
        continue
      }
      const slug = slugFor(salary)
      assert.ok(employers.some(item => item.slug === slug && item.counts.some(Boolean)))
      assert.equal(employerLaws(slug).filter(item => item === entry).length, 1)
      assert.equal(payroll.has(slug), false)
      payroll.add(slug)
    }
  }
  assert.equal(payroll.size, 35)
  assert.deepEqual(employerLaws('former-school-district-13-kettle-valley'), [])
  assert.equal(schoolLaw('school-district-51'), undefined)
})

test('all 60 district employers use a single route to the ward or district page', async () => {
  const schools = employers.filter(entry => entry.sector === 'School districts')
  assert.equal(schools.length, 60)
  if (directory) {
    const { districtForEmployer } = await import('../schools/districts.js')
    for (const entry of schools) {
      assert.ok(districtForEmployer(entry.slug)?.current)
      assert.equal(employerLaws(entry.slug).some(item => item.to.law === '213_99'), false)
    }
    return
  }
  const routes = new Set()
  for (const [id] of [...schoolWards, ['93']]) {
    const slug = slugFor(districtPay(id))
    routes.add(slug)
    const target = employerLaws(slug).find(item => item.to.law === '213_99')
    const place = readerPlace(new URLSearchParams(target.to))
    assert.equal(place.district, id === '93' ? null : id)
    assert.equal(place.section, id === '93' ? 'body:3' : 'body:5')
  }
  assert.deepEqual(routes, new Set(schools.map(entry => entry.slug)))
})
