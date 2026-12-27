// Run node scripts/check-law-employers.mjs [project] [--write].
// These are links between directories. No employee or pay amount is associated with an Act.
import { countedRows } from '../src/salaries/repeats.js'
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { gunzipSync } from 'node:zlib'
const root = process.argv.slice(2).find(arg => arg !== '--write') || '.'
const src = f => import(pathToFileURL(resolve(root, 'src', f)).href)
const { existsSync } = await import('node:fs')
const directory = existsSync(resolve(root,'src/schools/districts.js'))
const { districtSchedule } = await src('laws/discover.js')
const { byKey, readLawPlace, plainWords, schoolWards } = await src('laws/laws.js')
const { readSalaryPlace } = await src('salaries/viewState.js')
const read = f => JSON.parse(readFileSync(resolve(root, 'public', f)))
const unzip = f => JSON.parse(gunzipSync(readFileSync(resolve(root, 'public', f))))
const docs = key => unzip('laws/reading-' + byKey.get(key).shard + '.json.gz').laws[key]
const wards = docs('213_99')
const schools = wards['sch1:'][1].map(r => plainWords(r[2]).trim().replace(/\s+/g,' '))
const { employers, sources, years } = read('salaries/employers/index.json')
const listed = employers.filter(e => e.sector === 'School districts')
const employersForDistrict = {}
const fold = name => name.toLowerCase().normalize('NFC').replace(/[-/\s’']/g, '')
let total = 0, compiled = 0
function check(id, entry) {
  assert.equal(readSalaryPlace('?view=salaries&employer=' + entry.slug).employer, entry.slug)
  const records = unzip('salaries/employers/' + entry.slug + '.json.gzip')
  assert.equal(countedRows(records, sources).length, entry.counts.reduce((a,b) => a+b,0))
  assert.ok(records.length)
  total += records.length
  compiled += records.filter(r => sources[r[5]]?.scope === 'compiled-unverified').length
  employersForDistrict[id] = entry.slug
}
for(const [id, , letter, printed, current] of schoolWards) {
  const target = districtSchedule(id)
  const parsed = readLawPlace(new URLSearchParams(target))
  assert.equal(parsed.law.key, '213_99')
  assert.equal(parsed.section, 'sch1:')
  assert.equal(parsed.district,id)
  assert.equal(schools.filter(label => label.startsWith('(' + letter + ')') && label.includes(target.lawSection)).length,1)
  const accepted = [printed, current].map(fold)
  const matches = listed.filter(e => e.names.some(raw => {
    const numbered = raw.match(/^School District No\. (\d+) \((.+)\)$/)
    if (numbered) return numbered[1] === id && accepted.includes(fold(numbered[2]))
    return / school (board|district)$/i.test(raw) && accepted.includes(fold(raw.replace(/ school (board|district)$/i, '')))
  }))
  assert.equal(matches.length, 1, id + ' ' + printed)
  check(id,matches[0])
}
// SD93 covers all seven wards, and is constituted by section 3. Never give it a single ward.
assert.equal(readLawPlace('?law=213_99&lawDistrict=93').section,'body:3')
assert.equal(readLawPlace('?law=213_99&lawDistrict=93').district,null)
assert.ok(wards['body:3'])
check('93', listed.find(e => e.names.includes('School District No. 93 (Conseil scolaire francophone)')))
assert.equal(new Set(Object.values(employersForDistrict)).size, listed.length)
assert.equal(listed.length,60)
const financial = {}
const links = ['authorityConnections', 'scheduledNames'].flatMap(file =>
  JSON.parse(readFileSync(resolve(root, 'src/laws/' + file + '.json'))))
const disclosures = docs('96140')['sch2:'][1]
const employersOnly = new Map([
  ['Insurance Council of British Columbia', 'insurance-council-of-bc'],
  ['Justice Institute of British Columbia', 'justice-institute-of-bc'],
  ['Royal Roads University', 'royal-roads-university']
])
let rows = 0, unverified = 0
for(const [i,block] of disclosures.entries()) {
  const name=plainWords(block[2]).trim()
  const entry=links.find(r=>r[1]===name && r[2]==='96140' && r[4]===i+1)
  const employer=entry ? employers.find(e=>e.body===entry[0]) : employers.find(e=>e.slug===employersOnly.get(name))
  if (!employer) continue
  if (!entry) assert.ok(employer.names.some(n=>n.replace('B.C.','British Columbia')===name))
  const records=unzip('salaries/employers/'+employer.slug+'.json.gzip')
  assert.equal(countedRows(records, sources).length,employer.counts.reduce((a,b)=>a+b,0))
  assert.equal(readSalaryPlace('?view=salaries&employer='+employer.slug).employer,employer.slug)
  const compiled = records.filter(r=>sources[r[5]]?.scope==='compiled-unverified').length
  financial[employer.slug]=[name,i+1,entry?.[0]||null,records.length,compiled]
  rows+=records.length
  unverified+=compiled
}
assert.equal(Object.keys(financial).length,29)
assert.equal(financial['first-peoples-cultural-council'][1],23)
assert.equal(financial['infrastructure-bc'][1],34)
const appointments = docs('96382')['sch1:'][1][1][2].rows
const labour = {}
for(const [i,r] of appointments.entries()){
  const name=plainWords(r[0][4]).trim().replace(/\s+/g,' ')
  const match = name.match(/^School District No\. (\d+) — (.+)$/)
  if(!match) continue
  const [,id,place] = match
  if (id==='13') {
    assert.equal(place,'Kettle Valley')
    assert.equal(employersForDistrict[id],undefined)
    if (directory) labour[id]=[name, i + 1, null]
    continue
  }
  assert.equal(schoolWards.find(n=>n[0]===id)[3],place)
  labour[id]=[name,i+1,employersForDistrict[id]]
}
assert.equal(Object.keys(labour).length, directory ? 7 : 6)
const rowsInOrder = rows => rows.sort((a, b) => a[1] - b[1])
const listings = {
  // The school directory already owns the employer links when present.
  schools: directory ? {} : employersForDistrict,
  labour: rowsInOrder(Object.entries(labour).map(([id, [name, row, slug]]) => [name, row, slug,
    directory ? id === '13' ? 'former-school-district-13-kettle-valley' : 'school-district-' + id : null])),
  financial: rowsInOrder(Object.entries(financial).map(([slug, [name, block]]) => [name, block, slug]))
}
console.log({total,compiled,rows,unverified})

const {employerGovernment} = await src('salaries/employerGovernment.js')
let live=employers
if (existsSync(resolve(root,'src/schools/districts.js'))) {
  const {CURRENT_DISTRICTS,districtForEmployer,districtById,connectionsOf} = await src('schools/districts.js')
  const {relatedBodyById,connectRelatedSalaryBodies} = await src('government/relatedBodies.js')
  live=connectRelatedSalaryBodies({employers}).employers
  assert.deepEqual(employersForDistrict, Object.fromEntries(CURRENT_DISTRICTS.map(d=>[String(d.number),d.employerSlug])))
  for(const [id,slug] of Object.entries(employersForDistrict)){
    const page=districtForEmployer(slug)
    assert.equal(page.id, 'school-district-'+id)
    assert.equal(page.current,true)
    const active=live.find(e=>e.slug===slug)
    assert.equal(active.body, page.id)
    const related=relatedBodyById(active.body)
    assert.equal(related.schoolDistrict,page.id)
    assert.ok(related.salaryEmployers.some(e=>e.slug===slug))
    assert.equal(employerGovernment(active.body,years[active.counts.findLastIndex(c=>c>0)]).kind,'profile')
    assert.equal(readLawPlace('?law=213_99&section=body:5&lawDistrict='+id).district,id==='93'?null:id)
  }
  const former=districtById('former-school-district-13-kettle-valley')
  assert.equal(former.name,'Kettle Valley')
  assert.equal(former.current,false)
  assert.ok(!former.employerSlug)
  assert.ok(connectionsOf(former.id).successors.some(s=>s.district.id==='school-district-51' && s.date==='1996-12-02'))
  console.log('Existing district to salary and related profile paths: 60/60. Historical SD13 has no employer.')
} else {
  console.log('Dedicated school directory absent. School employers with direct body keys:',listed.filter(e=>e.body).length)
}
const destination = slug => {
  const employer=live.find(e=>e.slug===slug)
  return employerGovernment(employer.body,years[employer.counts.findLastIndex(c=>c>0)])?.kind ?? 'no diagram'
}
console.log('Financial Information Act employer paths:', Object.fromEntries(
  Object.entries(Object.groupBy(Object.keys(financial), destination)).map(([kind,slugs])=>[kind,slugs.length])))
for(const [slug, [, ,id]] of Object.entries(financial)) if (!id) console.log(slug,destination(slug))

const url=resolve(root, 'src/laws/listedEmployers.json')
if(process.argv.includes('--write')) writeFileSync(url, JSON.stringify(listings,null,2)+'\n')
assert.deepEqual(JSON.parse(readFileSync(url)),listings)
