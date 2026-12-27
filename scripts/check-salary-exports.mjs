// Independently reconcile every published salary view against the normalized source schedules.
// Run after build:salaries. --write-inventory also refreshes the human-readable coverage table.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { resolve, dirname, join } from 'node:path'
import { SALARY_YEARS, SALARY_INDEX, SALARY_SOURCES, SALARY_COVERAGE } from '../src/government/salaryIndex.js'
import { applyWestVancouverTitleRecovery } from './lib/west-vancouver-title-recovery.mjs'
import { titleKey, titleShard } from '../src/salaries/positions.js'
import { compiledRepeats, isCompiled } from '../src/salaries/repeats.js'
import { periodMean, topRecords } from './lib/salary-data.mjs'
import { isCadEmployer, isCadPerson, currencyOf, governmentAnnotation, RECORD_ANNOTATIONS } from '../src/salaries/recordAnnotations.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const published = join(root, 'public/salaries')
const research = join(root, 'research/salaries')
const json = (file) => JSON.parse(readFileSync(file, 'utf8'))
const gzip = (file) => JSON.parse(gunzipSync(readFileSync(file)))
const cents = (amount) => Math.round(amount * 100)
const add = (map, key) => map.set(key, (map.get(key) ?? 0) + 1)
const consume = (map, key, context) => {
  const count = map.get(key) ?? 0
  assert.ok(count > 0, `${context}: unexpected or over-repeated row ${key}`)
  if (count === 1) map.delete(key)
  else map.set(key, count - 1)
}
const canonical = (slug) => employers.aliases?.[slug] ?? slug
const employers = json(join(published, 'employers/index.json'))
const people = json(join(published, 'people/index.json'))
const atlas = json(join(published, 'index.json'))
const audit = json(join(published, 'coverage.json'))
const years = employers.years
assert.deepEqual(json(join(published, 'record-annotations.json')), RECORD_ANNOTATIONS)
assert.deepEqual(people.years, years, 'People and employer year indices differ')
assert.deepEqual(atlas.years.map((year) => year.label), years, 'Atlas year indices differ')
assert.deepEqual(people.sources, employers.sources)
assert.deepEqual(atlas.sources, employers.sources)
assert.deepEqual(SALARY_YEARS, atlas.years, 'Generated atlas module has stale years')
assert.deepEqual(SALARY_INDEX, atlas.bodies, 'Generated atlas module has stale counts or metadata')
assert.deepEqual(SALARY_SOURCES, atlas.sources, 'Generated atlas module has stale sources')
assert.deepEqual(SALARY_COVERAGE, atlas.coverage, 'Generated atlas module has stale coverage')
assert.deepEqual(people.employers.map((entry) => entry[3]), employers.employers.map((entry) => entry.slug))

let totalRows = 0; let namedRows = 0; let officialRows = 0; let duplicateRows = 0
let repeatedRows = 0; const repeatedNamed = new Map()
let availableEmployerYears = 0; let atlasFiles = 0
const named = new Map(); const official = new Map(); const bodyRows = new Map(); const titled = new Map()
const employerFiles = new Set()
const acceptedPartitions = new Map()
for (const employer of employers.employers) {
  const file = `${employer.slug}.json.gzip`
  employerFiles.add(file)
  const rows = gzip(join(published, 'employers', file))
  if (employer.body) assert.deepEqual(atlas.coverage[employer.body], employer.coverage, `Atlas coverage differs for ${employer.body}`)
  totalRows += rows.length
  const repeats = compiledRepeats(rows, employers.sources)
  repeatedRows += repeats.size
  const byTitle = new Map()
  for (const row of rows) if (row[1]) byTitle.set(titleKey(row[1]), [...(byTitle.get(titleKey(row[1])) ?? []), row])
  const repeatedTitles = new Set([...byTitle.values()].flatMap((list) => [...compiledRepeats(list, employers.sources).keys()]))
  const byYear = years.map(() => [])
  const repeatedByYear = years.map(() => 0)
  for (const row of rows) {
    const [name, position, pay, expenses, year, sourceId, page] = row
    assert.equal(row.length, 7, `${employer.slug}: row schema`)
    assert.ok(page === null || (Number.isInteger(page) && page > 0), `${employer.slug}: physical PDF page`)
    assert.ok(Number.isInteger(year) && year >= 0 && year < years.length, `${employer.slug}: year index`)
    assert.ok(employers.sources[sourceId], `${employer.slug}: missing source ${sourceId}`)
    assert.ok(Number.isFinite(pay) && (expenses === null || Number.isFinite(expenses)), `${employer.slug}: money`)
    if (repeats.has(row)) {
      const kept = repeats.get(row)
      assert.ok(isCompiled(employers.sources[sourceId]) && !isCompiled(employers.sources[kept[5]]) && kept[4] === year, `${employer.slug}: only a compiled copy of a payment in the same year's report is left out of the counts`)
      repeatedByYear[year] += 1
    } else byYear[year].push(row)
    const key = JSON.stringify([employer.slug, years[year], name, position, pay, expenses, sourceId, page])
    if (name !== null) { namedRows += 1; add(named, key) }
    const original = repeats.get(row)
    if (original && name !== null) add(repeatedNamed, key)
    if (position && titleKey(position) && !repeatedTitles.has(row) && isCadEmployer(row, employer.slug, years, employers.sources)) {
      const cell = `${titleKey(position)}|${employers.employers.indexOf(employer)}|${year}`
      if (!titled.has(cell)) titled.set(cell, [])
      titled.get(cell).push(pay)
    }
    if (employers.sources[sourceId].sourceKind !== 'compiled' && employers.sources[sourceId].scope !== 'compiled-unverified') {
      officialRows += 1
      add(official, key)
      add(acceptedPartitions, JSON.stringify([employer.slug, years[year], sourceId]))
    }
    if (employer.body && !original) {
      const bodyKey = `${years[year]}|${employer.body}`
      if (!bodyRows.has(bodyKey)) bodyRows.set(bodyKey, [])
      bodyRows.get(bodyKey).push([name, position, pay, expenses, sourceId, page])
    }
  }
  for (const [year, rowsForYear] of byYear.entries()) {
    const coverage = employer.coverage[year]
    assert.equal(employer.counts[year], rowsForYear.length, `${employer.slug} ${years[year]}: count`)
    assert.equal(coverage.rows, rowsForYear.length)
    assert.equal(coverage.repeatedRows ?? 0, repeatedByYear[year], `${employer.slug} ${years[year]}: compiled copies`)
    assert.equal(coverage.status === 'available', rowsForYear.length > 0)
    assert.equal(coverage.namedRows, rowsForYear.filter((row) => row[0] !== null).length)
    assert.equal(coverage.positions, rowsForYear.filter((row) => row[1]).length)
    const duplicates = rowsForYear.length - new Set(rowsForYear.map((row) => JSON.stringify(row.slice(0, 4)))).size
    assert.equal(coverage.duplicateRows, duplicates)
    duplicateRows += duplicates
    availableEmployerYears += rowsForYear.length > 0 ? 1 : 0
    assert.deepEqual(people.coverage[employer.slug][year], coverage)
  }
}
assert.deepEqual(new Set(readdirSync(join(published, 'employers')).filter((file) => file.endsWith('.gzip'))), employerFiles)

const personRows = []
for (const [shard, expected] of Object.entries(people.shards)) {
  const rows = gzip(join(published, 'people', `${shard}.json.gzip`))
  personRows.push(...rows)
  assert.equal(rows.length, expected, `People shard ${shard}: count`)
  for (const row of rows) {
    const [name, position, pay, expenses, employer, year, sourceId, page] = row
    assert.equal(row.length, 8, `People shard ${shard}: row schema`)
    assert.ok(Number.isInteger(employer) && people.employers[employer], 'Unknown employer in person record')
    const slug = people.employers[employer][3]
    consume(named, JSON.stringify([slug, years[year], name, position, pay, expenses, sourceId, page]), `People shard ${shard}`)
  }
}
assert.equal(named.size, 0, 'Named employer rows are absent from the people index')
// The landing page's highest-paid records are exactly each period's top of the named records.
const countedPeople = personRows.filter(([name, position, pay, expenses, employer, year, sourceId, page]) => {
  const key = JSON.stringify([people.employers[employer][3], years[year], name, position, pay, expenses, sourceId, page])
  if (!repeatedNamed.has(key)) return true
  consume(repeatedNamed, key, 'Compiled copies')
  return false
})
assert.equal(repeatedNamed.size, 0, 'Compiled copies are absent from the people index')
const top = gzip(join(published, 'people/top.json.gzip'))
assert.deepEqual(top.rows, topRecords(countedPeople.filter((row) => isCadPerson(row, people)), top.perPeriod), 'CAD rankings differ from the people index')
assert.deepEqual(top.unrankedRows, countedPeople.filter((row) => !isCadPerson(row, people)), 'Other-currency observations must remain accessible without a CAD rank')
assert.deepEqual(new Set(readdirSync(join(published, 'people')).filter((file) => file.endsWith('.gzip'))), new Set([...Object.keys(people.shards).map((shard) => `${shard}.json.gzip`), 'top.json.gzip']))

// Each title's employer/years hold exactly the positioned rows read independently from the employer files.
const positions = gzip(join(published, 'positions/index.json.gzip'))
assert.deepEqual(positions.years, years, 'Position and employer year indices differ')
const titleScopes = gzip(join(published, 'position-scopes.json.gzip'))
const titleRows = new Map(positions.titles.map(([label, rows]) => [titleKey(label), rows]))
const titleLast = new Map(positions.titles.map(([label, , , , last, mean]) => [titleKey(label), [last, mean]]))
assert.equal(titleRows.size, positions.titles.length, 'A title is listed twice')
for (const shard of positions.shards) {
  for (const [key, { spellings, cells }] of Object.entries(gzip(join(published, 'positions', `${shard}.json.gzip`)))) {
    assert.equal(titleShard(key), shard, `Title ${key}: shard`)
    assert.ok(spellings.every(([text]) => titleKey(text) === key), `Title ${key}: spelling of another title`)
    assert.equal(cells.reduce((sum, cell) => sum + cell[2], 0), titleRows.get(key), `Title ${key}: rows`)
    assert.equal(titleLast.get(key)[1], periodMean(cells, titleLast.get(key)[0]), `Title ${key}: last-period average`)
    titleRows.delete(key)
    assert.equal(titleScopes[key]?.length, cells.length, `Title ${key}: filtered index cells`)
    for (const [at, [employer, year, count, mean, middle, low, high]] of cells.entries()) {
      const pay = titled.get(`${key}|${employer}|${year}`)
      assert.ok(pay, `Title ${key}: unexpected employer/year`)
      titled.delete(`${key}|${employer}|${year}`)
      assert.equal(count, pay.length, `Title ${key}: count`)
      const totalCents = pay.reduce((sum, value) => sum + cents(value), 0)
      assert.deepEqual(titleScopes[key][at], [employer, year, count, totalCents], `Title ${key}: filtered index totals`)
      assert.equal(low, Math.min(...pay)); assert.equal(high, Math.max(...pay))
      assert.ok(Math.abs(cents(mean) - totalCents / pay.length) <= 0.5, `Title ${key}: mean`)
      assert.ok(middle >= low && middle <= high, `Title ${key}: median`)
    }
  }
}
assert.equal(titleRows.size, 0, 'Listed titles are missing from their slices')
assert.equal(titled.size, 0, 'Positioned rows are missing from the position index')
assert.deepEqual(new Set(readdirSync(join(published, 'positions'))), new Set(['index.json.gzip', ...positions.shards.map((shard) => `${shard}.json.gzip`)]))

const atlasPaths = new Set()
for (const [body, periods] of Object.entries(atlas.bodies)) {
  for (const [yearSlug, summary] of Object.entries(periods)) {
    atlasPaths.add(`${yearSlug}/${body}.json`)
    const data = json(join(published, yearSlug, `${body}.json`))
    const key = `${data.year}|${body}`
    const expected = bodyRows.get(key)
    assert.ok(expected, `Unexpected atlas partition ${key}`)
    assert.deepEqual(data.rows.map((row) => JSON.stringify(row)).sort(), expected.map((row) => JSON.stringify(row)).sort(), `Atlas partition ${key}`)
    assert.equal(summary.count, expected.length)
    const cad = expected.filter((row) => currencyOf(governmentAnnotation(row, body, data.year), employers.sources[row[4]]) === 'CAD')
    assert.equal(cents(summary.total), cad.reduce((sum, row) => sum + cents(row[2]), 0))
    assert.equal(summary.max, cad.length ? Math.max(...cad.map((row) => row[2])) : null)
    if (cad.length !== expected.length) {
      assert.equal(summary.nonCadRecords, expected.length - cad.length)
      assert.equal(summary.comparableRecords, cad.length)
      assert.equal(summary.comparisonCurrency, 'CAD')
    }
    bodyRows.delete(key); atlasFiles += 1
  }
}
assert.equal(bodyRows.size, 0, 'Employer rows are absent from the atlas')
const actualAtlasPaths = new Set()
for (const entry of readdirSync(published, { withFileTypes: true })) {
  if (!entry.isDirectory() || ['employers', 'people', 'positions', 'links', 'search'].includes(entry.name)) continue
  assert.match(entry.name, /^\d{4}(?:-\d{2})?$/, 'Unexpected published salary directory')
  for (const file of readdirSync(join(published, entry.name))) actualAtlasPaths.add(`${entry.name}/${file}`)
}
assert.deepEqual(actualAtlasPaths, atlasPaths, 'Unindexed or missing atlas files')

let sourceFiles = 0
const consumedTravelCorrections = new Set()
const normalizedOfficial = []
for (const collection of json(join(research, 'collections.json')).collections) {
  const manifest = json(join(research, collection, 'sources.json'))
  for (const source of manifest.sources) {
    if (source.status && !['accepted', 'verified', 'imported'].includes(source.status)) continue
    if (!source.file) continue
    const file = join(research, collection, source.file)
    const hash = createHash('sha256').update(readFileSync(file)).digest('hex')
    assert.equal(hash, source.dataSha256 ?? source.normalizedSha256, `${source.id}: normalized hash`)
    const data = gzip(file)
    for (const [slug, name, position, pay, expenses, page] of Array.isArray(data) ? data : data.rows) {
      const correction = (audit.travelJoinCorrections ?? []).find((entry) => entry.employeeSourceId === source.id && entry.employerSlug === canonical(slug) && entry.year === (source.year ?? source.label) && entry.name === name && entry.pay === pay)
      if (correction) {
        assert.equal(expenses, correction.previousExpenses, 'Travel correction does not match the original normalized source')
        assert.equal(correction.replacementExpenses, null)
        assert.ok(employers.sources[correction.relatedOICSourceId], 'Travel correction lacks the recovered appointee source')
        assert.ok(!consumedTravelCorrections.has(correction), 'Travel correction matched multiple source rows')
        consumedTravelCorrections.add(correction)
      }
      normalizedOfficial.push({ slug: canonical(slug), year: source.year ?? source.label, name, position, pay, expenses: correction ? correction.replacementExpenses : expenses, sourceId: source.id, page: page ?? null })
    }
    sourceFiles += 1
  }
}
for (const row of applyWestVancouverTitleRecovery(normalizedOfficial, json(join(research, 'west-vancouver-title-recovery/corrections.json')))) {
  consume(official, JSON.stringify([row.slug, row.year, row.name, row.position, row.pay, row.expenses, row.sourceId, row.page]), `Official schedule ${row.sourceId}`)
}
assert.equal(consumedTravelCorrections.size, (audit.travelJoinCorrections ?? []).length, 'Unapplied travel correction')
assert.equal(official.size, 0, 'Published official rows have no normalized source record')
assert.equal(audit.output.rows, totalRows)
assert.equal(audit.output.repeatedRows, repeatedRows)
assert.equal(employers.recordCounts.repeated, repeatedRows)
assert.equal(audit.output.namedRows, namedRows)
assert.equal(audit.output.availableEmployerYears, availableEmployerYears)
assert.equal(audit.officialRows, officialRows)
assert.equal(audit.legacyRowsRetained + officialRows, totalRows)
assert.equal(audit.duplicates.reduce((sum, entry) => sum + entry.duplicateRows, 0), duplicateRows)
const municipalRosterPath = join(research, 'municipal-audit/roster.json')
const municipalRosterSlugs = new Set(existsSync(municipalRosterPath) ? json(municipalRosterPath).municipalities.map(entry => canonical(entry.employerSlug)) : [])
for (const entry of audit.sourceCatalog ?? []) {
  const publishedEmployer = employers.employers.some((employer) => employer.slug === entry.employerSlug)
  // Province-wide discovery legitimately includes municipalities with no accepted
  // rows yet. They need a verified roster identity, never a fabricated empty
  // employee export or an imported status unsupported by source records.
  const rosterOnlyLead = municipalRosterSlugs.has(entry.employerSlug) && entry.status !== 'imported' && !entry.acceptedSourceId && !entry.rows
  assert.ok(publishedEmployer || rosterOnlyLead, `Source catalog: unknown employer ${entry.employerSlug}`)
  if (entry.status === 'imported') {
    const partition = JSON.stringify([entry.employerSlug, entry.year, entry.acceptedSourceId])
    assert.ok(acceptedPartitions.has(partition), `Unexpected or repeated source catalog entry: ${partition}`)
    if (entry.rows != null) assert.equal(entry.rows, acceptedPartitions.get(partition), `Source catalog row count differs for ${partition}`)
    acceptedPartitions.delete(partition)
    assert.ok(employers.sources[entry.acceptedSourceId], `Source catalog: accepted source missing ${entry.acceptedSourceId}`)
    assert.equal(employers.sources[entry.acceptedSourceId].url, entry.url, 'Source catalog: accepted source URL differs')
    assert.equal(employers.sources[entry.acceptedSourceId].year, entry.year, 'Source catalog: accepted source year differs')
    const employer = employers.employers.find((employer) => employer.slug === entry.employerSlug)
    assert.ok(employer.coverage[years.indexOf(entry.year)]?.sourceIds.includes(entry.acceptedSourceId), 'Source catalog: imported employer/year has no published records from the claimed source')
  }
}

assert.equal(acceptedPartitions.size, 0, `Source catalog lacks accepted schedules: ${[...acceptedPartitions.keys()].join(', ')}`)

if (process.argv.includes('--write-inventory')) {
  const escape = (value) => String(value).replaceAll('|', '\\|').replaceAll('\n', ' ')
  const count = (value) => value.toLocaleString('en-CA')
  const ranges = (labels) => {
    const groups = []
    for (const label of labels) {
      const last = groups.at(-1)
      if (last && label.includes('/') === last.at(-1).includes('/') && Number(label.slice(0, 4)) === Number(last.at(-1).slice(0, 4)) + 1) last.push(label)
      else groups.push([label])
    }
    return groups.map((group) => group.length > 1 ? `${group[0]}–${group.at(-1)}` : group[0]).join(', ') || 'None'
  }
  const lines = [
    '# Employer coverage inventory', '',
    'Generated by `node scripts/check-salary-exports.mjs --write-inventory` after reconciling all employer, person and atlas exports against the accepted normalized sources.', '',
    `The dataset contains **${count(totalRows)} disclosure rows**, including **${count(officialRows)} rows from official schedules**. ${count(repeatedRows)} compiled rows repeat a payment in the employer’s own report for the same year; they stay in the exports and are left out of the counts, totals and averages. The rows are spread across **${employers.employers.length} employers** and **${availableEmployerYears} populated employer/years**. There are **${count(duplicateRows)} duplicate-looking extra rows** still flagged for source review. These are records, not verified distinct people or a workforce census.`, '',
    'The three count columns are the original compiled edition labels, with each payment counted once. Official replacements use their verified reporting periods; retained compiled rows still have unverified reporting periods. A dash means no imported records. “Held” means a source was found but its records failed the stated validation gate. Blank cells and missing years do not establish that an employer had no employees. The earliest and latest years in the catalog do not establish an employer’s dates of existence.', '',
    '“Official years” lists periods with records from an accepted schedule. A period appears in both columns when it also contains retained compiled records. Aggregate-only reports appear under review flags. See [coverage.json](../../public/salaries/coverage.json) for source-specific thresholds and cohorts. Gaps are assessed within the employer’s corresponding calendar or fiscal periods; an incompatible period type is not an additional annual gap. Historical periods before 2006/07 require separate source work.', '',
    '| Employer | Sector | 2017/18 rows | 2020/21 rows | 2023/24 rows | Official years | Retained compiled years | Review flags |',
    '|---|---|---:|---:|---:|---|---|---|'
  ]
  for (const employer of [...employers.employers].sort((a, b) => a.names.at(-1).localeCompare(b.names.at(-1)))) {
    const officialYears = []; const compiledYears = []; const flags = []
    employer.coverage.forEach((entry, at) => {
      if (entry.status === 'excluded') flags.push(`${years[at]} held`)
      if (entry.status === 'source-found') flags.push(`${years[at]} source found; extraction pending`)
      if (entry.status === 'aggregate-only') flags.push(`${years[at]} aggregate payroll only`)
      if (entry.status !== 'available') return
      // A period can hold both an accepted official schedule and a retained compilation; each column
      // reports its own evidence, so the official coverage is not hidden by the compiled rows beside it.
      const compiledSource = (id) => employers.sources[id].sourceKind === 'compiled' || employers.sources[id].scope === 'compiled-unverified'
      if (entry.sourceIds.some((id) => !compiledSource(id))) officialYears.push(years[at])
      if (entry.sourceIds.some(compiledSource)) compiledYears.push(years[at])
      if (entry.scope === 'elected-officials') flags.push(`${years[at]} mayor/council only`)
      if (entry.scope === 'executive-only') flags.push(`${years[at]} executive only`)
      if (entry.duplicateRows) flags.push(`${years[at]}: ${entry.duplicateRows} duplicate-looking extras`)
    })
    const values = ['2017/18', '2020/21', '2023/24'].map((year) => employer.counts[years.indexOf(year)] || '—').map((value) => typeof value === 'number' ? count(value) : value)
    lines.push(`| ${escape(employer.names.at(-1))} | ${escape(employer.sector)} | ${values.join(' | ')} | ${ranges(officialYears)} | ${ranges(compiledYears)} | ${escape(flags.join('; ') || '—')} |`)
  }
  lines.push('', 'Source leads and extraction status: [source-backlog.json](source-backlog.json). Methodology and prioritized findings: [README.md](README.md).', '')
  writeFileSync(join(research, 'coverage-inventory.md'), lines.join('\n'))
  const catalog = audit.sourceCatalog ?? []
  const statuses = Object.fromEntries([...new Set(catalog.map((entry) => entry.status))].sort().map((status) => [status, catalog.filter((entry) => entry.status === status).length]))
  const sourceLines = ['# Salary source inventory', '',
    'Generated from accepted source manifests and the source backlog by `npm run build:salaries && npm run check:salaries`. A located document is not an accepted employee schedule. One report may be accepted for one employer and held for another.', '',
    '| Source status | Employer/source/period entries |', '|---|---:|',
    ...Object.entries(statuses).map(([status, total]) => `| ${status} | ${total} |`), '',
    '| Employer | Period | Status | Accepted rows | Source | Next action |', '|---|---|---|---:|---|---|',
    ...catalog.map((entry) => {
      const employer = employers.employers.find((item) => item.slug === entry.employerSlug)
      const title = escape(entry.title).replaceAll('[', '\\[').replaceAll(']', '\\]')
      const source = entry.url ? `[${title}](${entry.url.replaceAll(' ', '%20').replaceAll('(', '%28').replaceAll(')', '%29')})` : title
      return `| ${escape(employer?.names.at(-1) ?? entry.employerName ?? entry.employerSlug)} | ${entry.year ?? 'Historical / multiple'} | ${entry.status} | ${entry.status === 'imported' && entry.rows != null ? count(entry.rows) : '—'} | ${source} | ${escape(entry.nextAction)} |`
    }), '',
    'Employers and periods without a source entry still require source discovery; see [coverage-inventory.md](coverage-inventory.md). Source metadata never invents employee records or establishes that an employer had no employees.', '']
  writeFileSync(join(research, 'source-inventory.md'), sourceLines.join('\n'))
}
console.log(JSON.stringify({ status: 'passed', rows: totalRows, namedRows, officialRows, repeatedRows, retainedCompiledRows: totalRows - officialRows, employers: employers.employers.length, availableEmployerYears, atlasFiles, peopleShards: Object.keys(people.shards).length, sourceFiles, duplicateLookingExtras: duplicateRows }, null, 2))
