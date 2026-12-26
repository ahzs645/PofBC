// Run node scripts/build-council-returns.mjs [--check] after updating the salary data.
// The council directory stays independent of the full salary index and its individual rows.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'

const file = (relative) => new URL('../public/salaries/' + relative, import.meta.url)
const { employers, years, sources } = JSON.parse(readFileSync(file('employers/index.json'), 'utf8'))
const council = JSON.parse(readFileSync(file('council-pay.json'), 'utf8'))
const output = new URL('../src/salaries/councilReturns.generated.json', import.meta.url)

// Use the council records' exact IDs and labels. The coverage list sometimes uses a
// different label for the same ID, for example Northern Rockies and Fort Nelson/N. Rockies.
const municipalities = new Set(council.coverage.municipalities.map((item) => item.employerSlug))
const councils = new Map()
const labels = new Map()
for (const { employerSlug, municipality } of [...council.observations, ...council.payments]) {
  if (!employerSlug) continue
  if (councils.has(employerSlug)) assert.equal(councils.get(employerSlug), municipality)
  if (labels.has(municipality)) assert.equal(labels.get(municipality), employerSlug)
  councils.set(employerSlug, municipality)
  labels.set(municipality, employerSlug)
}

const returns = []
for (const { slug, coverage } of employers) {
  if (!municipalities.has(slug) || !councils.has(slug)) continue
  const periods = []
  const byOffice = []
  let rows
  for (let at = coverage.length - 1; at >= 0; at--) {
    const period = coverage[at]
    if (period?.status !== 'available' || period.periodType !== 'calendar') continue
    const references = period.sourceIds.map((id) => sources[id]).filter((item) => item.scope === 'elected-officials')
    if (!references.some((item) => item.sourceKind?.startsWith('official'))) continue
    const year = years[at]
    const key = slug + ' ' + year
    assert.match(year, /^\d{4}$/, key)
    assert.ok(references.every((item) => item.sourceKind?.startsWith('official') && item.periodType === 'calendar' && item.currency === 'CAD'), key)

    // A year link opens the entire elected category. Verify that its rows all belong
    // to this return and count names only to distinguish the office-only schedules.
    rows ??= JSON.parse(gunzipSync(readFileSync(file('employers/' + slug + '.json.gzip'))))
    const elected = rows.filter((row) => row[4] === at && sources[row[5]].scope === 'elected-officials')
    assert.deepEqual(new Set(elected.map((row) => row[5])), new Set(references.map((item) => item.id)), key)
    if (elected.every((row) => !row[0])) byOffice.push(year)
    periods.push(year)
  }
  if (periods.length) returns.push([slug, { council: councils.get(slug), years: periods, ...(byOffice.length && { byOffice }) }])
}

returns.sort(([a], [b]) => a.localeCompare(b, 'en-CA'))
const body = returns.map(([slug, value]) => '  ' + JSON.stringify(slug) + ': ' + JSON.stringify(value)).join(',\n')
const contents = '{\n' + body + '\n}\n'
if (process.argv.includes('--check')) assert.equal(readFileSync(output, 'utf8'), contents, 'Rebuild the council return directory')
else writeFileSync(output, contents)
console.log(returns.length + ' municipalities, ' + returns.reduce((total, [, item]) => total + item.years.length, 0) + ' council returns')
