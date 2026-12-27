import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { gzipSync, gunzipSync } from 'node:zlib'
import { spawnSync } from 'node:child_process'
import { csvRows, money, sumMoney, median, duplicateStats, repeatedCandidates, sha256, validateReplacementScopes, compiledPartitionsToRetain, preservePublishedCompiledRows, yearSlug, reportingPeriodType, applyCompiledReplacements, applyTravelJoinCorrections } from './lib/salary-data.mjs'
import { sourceCatalog, sourceLeadsFor, hasLocatedSource } from './lib/salary-sources.mjs'
import { employerSector, employerSlug, canonicalSlug } from './lib/salary-employers.mjs'

const row = (name, pay = 100000.01, year = '2017/18') => ({ slug: 'bc-hydro', year, name, position: null, pay, expenses: null })
test('municipalities and Metro Vancouver are local government, not the provincial Government sector', () => {
  assert.equal(canonicalSlug('district-of-mission'), 'city-of-mission')
  assert.equal(canonicalSlug('district-of-delta'), 'city-of-delta')
  assert.equal(canonicalSlug('township-of-langley'), 'langley-township')
  assert.equal(canonicalSlug('bowen-island-municipality'), 'bowen-island')
  assert.equal(canonicalSlug('ridge-meadows-school-district'), 'maple-ridge-pitt-meadows-school-district')
  for (const slug of ['city-of-vancouver', 'city-of-prince-george', 'district-of-saanich', 'village-of-anmore', 'bowen-island',
    'langley-township', 'langley-city', 'metro-vancouver', employerSlug('District of Delta'), employerSlug('Township of Langley')]) {
    assert.equal(employerSector(slug, 'Government'), 'Municipalities', slug)
  }
  assert.equal(employerSector('public-service', 'Government'), 'Government')
  assert.equal(employerSector('vancouver-police', 'Municipal police'), 'Municipal police')
  assert.equal(employerSector('vancouver-school-district', 'School districts'), 'School districts')
  assert.equal(employerSector('north-vancouver-school-district', 'School districts'), 'School districts')
})
test('calendar and fiscal reporting periods retain distinct labels and output paths', () => {
  assert.equal(yearSlug('2020'), '2020')
  assert.equal(yearSlug('2020/21'), '2020-21')
  assert.equal(reportingPeriodType('2020'), 'calendar')
  assert.equal(reportingPeriodType('2020/21'), 'fiscal')
  assert.throws(() => yearSlug('2020/22'), /Invalid disclosure year/)
  assert.throws(() => yearSlug('2020-21'), /Invalid disclosure year/)
})
test('a pinned calendar correction preserves council and fails closed when source evidence changes', () => {
  const employee = { ...row('Employee, A', 100000, '2020/21'), sourceId: 'compiled' }
  const mayor = { ...row('Mayor, B', 150000, '2020/21'), position: 'Mayor', sourceId: 'compiled' }
  const original = [employee, mayor]
  const officialHash = sha256('reviewed official source fixture')
  const rule = { employerSlug: 'bc-hydro', compiledYear: '2020/21', replacementYear: '2020', sourceIds: ['official'],
    sourceDataSha256: { official: officialHash },
    expectedRows: 1, expectedRetainedRows: 1, selectedRowsSha256: sha256(JSON.stringify([[employee.name, employee.position, employee.pay, employee.expenses]])),
    retainPositions: ['Mayor'], reason: 'Verified source calendar period and exact cohort comparison.',
    retainedSource: { id: 'compiled-council', scope: 'elected-officials' } }
  const sources = () => ({ compiled: { scope: 'compiled-unverified', sourceKind: 'compiled' }, official: { scope: 'employee-remuneration', dataSha256: officialHash } })
  const official = [{ ...employee, year: '2020', sourceId: 'official' }]
  const registry = sources()
  const result = applyCompiledReplacements(original, official, registry, [rule])
  assert.equal(result.rows.length, 1)
  assert.equal(result.rows[0].name, mayor.name)
  assert.equal(result.rows[0].year, '2020/21')
  assert.equal(registry['compiled-council'].sourceKind, 'compiled')
  assert.equal(registry['compiled-council'].periodType, 'unverified')
  assert.equal(result.corrections[0].correctedYear, '2020')
  assert.throws(() => applyCompiledReplacements(original, [], sources(), [rule]), /not imported/)
  assert.throws(() => applyCompiledReplacements([{ ...employee, pay: 100001 }, mayor], official, sources(), [rule]), /evidence no longer matches/)
  assert.throws(() => applyCompiledReplacements(original, official, sources(), [{ ...rule, retainPositions: [] }]), /evidence no longer matches/)
  assert.throws(() => applyCompiledReplacements(original, official, { ...sources(), official: { scope: 'executive-only', dataSha256: officialHash } }, [rule]), /partial disclosure/)
  assert.throws(() => applyCompiledReplacements(original, official, { ...sources(), official: { scope: 'employee-remuneration', completeEmployeeSchedule: false, dataSha256: officialHash } }, [rule]), /partial disclosure/)
  assert.throws(() => applyCompiledReplacements(original, official, { ...sources(), official: { scope: 'employee-remuneration', dataSha256: sha256('changed source') } }, [rule]), /source fingerprint changed/)
  assert.throws(() => applyCompiledReplacements(original, official, sources(), [{ ...rule, sourceDataSha256: {} }]), /source fingerprint changed/)
})
test('same-period duplicate replacement pins the original PDF even when extracted rows stay unchanged', () => {
  const employee = { ...row('Employee, A', 100000, '2023/24'), sourceId: 'compiled' }
  const pdfHash = sha256('reviewed original PDF')
  const dataHash = sha256('reviewed source rows')
  const official = [{ ...employee, sourceId: 'official' }]
  const sources = { official: { scope: 'employee-remuneration', sha256: pdfHash, dataSha256: dataHash } }
  const rule = { employerSlug: 'bc-hydro', compiledYear: '2023/24', replacementYear: '2023/24', sourceIds: ['official'],
    sourceSha256: { official: pdfHash }, sourceDataSha256: { official: dataHash },
    expectedRows: 1, expectedRetainedRows: 0, retainPositions: [],
    selectedRowsSha256: sha256(JSON.stringify([[employee.name, employee.position, employee.pay, employee.expenses]])),
    kind: 'duplicate-compiled-copy', reason: 'Complete same-period employee cohort matches the dated original.' }
  const result = applyCompiledReplacements([employee], official, sources, [rule])
  assert.equal(result.rows.length, 0)
  assert.equal(result.corrections[0].kind, 'duplicate-compiled-copy')
  assert.throws(() => applyCompiledReplacements([employee], official,
    { official: { ...sources.official, sha256: sha256('a later PDF with the same extracted rows') } }, [rule]), /original replacement source fingerprint changed/)
  assert.throws(() => applyCompiledReplacements([employee], official, sources, [{ ...rule, sourceSha256: {} }]), /original replacement source fingerprint changed/)
})
test('a recovered cohort clears only an exactly reviewed ambiguous travel assignment', () => {
  const employee = { ...row('Example,Pat', 90000, '2017/18'), sourceId: 'employees', expenses: 16000 }
  const appointee = { ...row('EXAMPLE,PAT', 150000, '2017/18'), sourceId: 'appointees' }
  const decision = { employeeSourceId: 'employees', employerSlug: 'bc-hydro', year: '2017/18', name: 'Example,Pat', pay: 90000,
    previousExpenses: 16000, replacementExpenses: null, relatedOICSourceId: 'appointees', relatedOICName: 'EXAMPLE,PAT', relatedOICRemuneration: 150000,
    reason: 'Newly recovered schedule makes the disclosed name non-unique.' }
  const sources = { employees: { travelSource: { url: 'https://example.test/travel.csv' } }, appointees: {} }
  const result = applyTravelJoinCorrections([employee, appointee], sources, [decision])
  assert.equal(result.rows[0].expenses, null)
  assert.equal(result.rows[1].expenses, null)
  assert.equal(employee.expenses, 16000)
  assert.throws(() => applyTravelJoinCorrections([employee], sources, [decision]), /evidence no longer matches/)
  assert.throws(() => applyTravelJoinCorrections([employee, appointee], sources, [{ ...decision, previousExpenses: 16001 }]), /evidence no longer matches/)
})
test('money retains cents, distinguishes missing from zero, and permits published recoveries', () => {
  assert.equal(money('$100,000.01'), 100000.01)
  assert.equal(money('0'), 0)
  assert.equal(money('NA'), null)
  assert.equal(money(''), null)
  assert.equal(money('-5,110'), -5110)
  assert.throws(() => money('100000x'), /Invalid money/)
  assert.equal(sumMoney([0.1, 0.2]), 0.3)
  assert.equal(median([1.01, 1.02]), 1.02)
})
test('CSV rejects truncated quoted rows and keeps embedded delimiters', () => {
  assert.deepEqual([...csvRows('Name,Amount\r\n"Smith, A",100\n"line\nname",200')], [['Name', 'Amount'], ['Smith, A', '100'], ['line\nname', '200']])
  assert.throws(() => [...csvRows('Name\n"unterminated')], /Unclosed/)
})
test('repetition compares earlier populated years but remains review-only', () => {
  const old = Array.from({ length: 25 }, (_, at) => row(`Surname${at}, A`))
  const next = old.map((entry) => ({ ...entry, year: '2023/24' }))
  const result = repeatedCandidates([...old, ...next])
  assert.equal(result.length, 1)
  assert.equal(result[0].repeats, '2017/18')
  assert.equal(result[0].action, 'review-only')
  assert.equal(result[0].same, 25)
  assert.equal(next.length, 25)
})
test('repetition respects multiplicity and does not use anonymous rows as identity matches', () => {
  const old = Array.from({ length: 25 }, (_, at) => row(`Surname${at}, A`))
  const repeatsOneName = Array.from({ length: 25 }, () => row('Surname0, A', 100000.01, '2020/21'))
  assert.deepEqual(repeatedCandidates([...old, ...repeatsOneName]), [])
  assert.deepEqual(repeatedCandidates(Array.from({ length: 50 }, (_, at) => row(null, 100000, at < 25 ? '2017/18' : '2020/21'))), [])
  assert.deepEqual(repeatedCandidates([...old, ...old.map((entry) => ({ ...entry, pay: entry.pay + 0.01, year: '2020/21' }))]), [])
})
test('duplicate-looking rows are counted without deleting possible distinct people', () => {
  const rows = [row('Lee, A'), row('Lee, A'), row('Lee, B')]
  assert.deepEqual(duplicateStats(rows), { duplicateRows: 1, duplicateGroups: 1 })
  assert.equal(rows.length, 3)
})

const fixture = () => {
  const dir = mkdtempSync(join(tmpdir(), 'pofbc-salary-test-'))
  const research = join(dir, 'research'); mkdirSync(research)
  writeFileSync(join(research, 'record-annotations.json'), JSON.stringify({ schemaVersion: 1, annotations: [] }))
  const baseline = { provenance: { description: 'Fixture compiled input' }, years: ['2017/18', '2020/21', '2023/24'],
    repeated: [{ employer: 'bc-hydro', year: '2020/21', repeats: '2017/18', rows: 20, same: 20 }],
    employers: [{ slug: 'bc-hydro', names: ['BC Hydro'], sector: 'Crown corporations', body: 'bc-hydro', counts: [1, 0, 0], rows: [['Old, A', null, 90000, null, 0]] }] }
  const bytes = gzipSync(JSON.stringify(baseline))
  writeFileSync(join(research, 'baseline.json.gzip'), bytes)
  writeFileSync(join(research, 'baseline-manifest.json'), JSON.stringify({ file: 'baseline.json.gzip', sha256: sha256(bytes), repositoryCommit: 'fixture' }))
  const sourceDir = join(research, 'official'); mkdirSync(sourceDir)
  const data = gzipSync(JSON.stringify([['bc-hydro', 'New, Alice', null, 122528.25, 704.02, 189]]))
  writeFileSync(join(sourceDir, '2020-21.json.gzip'), data)
  const manifest = { sources: [{ id: 'official-2021', year: '2020/21', employerSlug: 'bc-hydro', scope: 'employee-remuneration', file: '2020-21.json.gzip', dataSha256: sha256(data), sourceUrl: 'https://example.test/2021.pdf', periodStart: '2020-04-01', periodEnd: '2021-03-31', rowCount: 1, totalRemuneration: 122528.25, totalDisclosedExpenses: 704.02, threshold: 75000, thresholdRule: 'at-least' }] }
  writeFileSync(join(sourceDir, 'sources.json'), JSON.stringify(manifest))
  const out = join(dir, 'published'); mkdirSync(out); writeFileSync(join(out, 'sentinel'), 'working site')
  const run = () => spawnSync(process.execPath, [resolve('scripts/build-salaries.mjs'), '--research', research, '--out', out], { encoding: 'utf8' })
  return { dir, research, sourceDir, manifest, out, run }
}
test('a corrupted official input cannot erase the previous published output', () => {
  const f = fixture()
  try {
    f.manifest.sources[0].dataSha256 = 'incorrect'
    writeFileSync(join(f.sourceDir, 'sources.json'), JSON.stringify(f.manifest))
    const result = f.run()
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /hash mismatch/)
    assert.equal(readFileSync(join(f.out, 'sentinel'), 'utf8'), 'working site')
  } finally { rmSync(f.dir, { recursive: true, force: true }) }
})
test('verified replacements restore quarantined years consistently in every view with row provenance', () => {
  const f = fixture()
  try {
    f.manifest.sources[0].publicWarning = 'Published expenses have an unresolved source subtotal difference.'
    writeFileSync(join(f.sourceDir, 'sources.json'), JSON.stringify(f.manifest))
    const result = f.run()
    assert.equal(result.status, 0, result.stderr)
    const employers = JSON.parse(readFileSync(join(f.out, 'employers/index.json')))
    const year = employers.years.indexOf('2020/21')
    assert.equal(employers.employers[0].counts[year], 1)
    assert.equal(employers.employers[0].coverage[year].status, 'available')
    assert.equal(employers.employers[0].coverage[year].thresholdComparison, '>=')
    assert.equal(employers.sources['official-2021'].thresholdComparison, '>=')
    assert.equal(employers.sources['official-2021'].publicWarning, f.manifest.sources[0].publicWarning)
    assert.equal(JSON.parse(readFileSync(join(f.out, 'people/index.json'))).sources['official-2021'].publicWarning, f.manifest.sources[0].publicWarning)
    assert.deepEqual(employers.employers[0].repeated, [])
    const atlas = JSON.parse(readFileSync(join(f.out, '2020-21/bc-hydro.json')))
    assert.deepEqual(atlas.rows[0], ['New, Alice', null, 122528.25, 704.02, 'official-2021', 189])
    const people = JSON.parse(gunzipSync(readFileSync(join(f.out, 'people/ne.json.gzip'))))
    assert.equal(people[0][5], year)
    assert.equal(people[0][6], 'official-2021')
    assert.equal(people[0][7], 189)
    const coverage = JSON.parse(readFileSync(join(f.out, 'coverage.json')))
    assert.equal(coverage.corrections[0].status, 'replaced-from-official-source')
    assert.equal(coverage.output.rows, 2)
    const again = f.run()
    assert.equal(again.status, 0, again.stderr)
    assert.equal(JSON.parse(readFileSync(join(f.out, 'coverage.json'))).output.rows, 2)
  } finally { rmSync(f.dir, { recursive: true, force: true }) }
})

test('a title keeps the median of every record where employers share a year, overall and by sector', () => {
  const f = fixture()
  try {
    // The employers' medians (150, 1000, 70) would give 150; the six records' own median is 125.
    const baseline = { provenance: { description: 'Fixture compiled input' }, years: ['2017/18', '2020/21', '2023/24'], repeated: [],
      employers: [
        { slug: 'city-of-a', names: ['City of A'], sector: 'Government', counts: [3, 0, 0], rows: [['A, One', 'Mayor', 100, null, 0], ['A, Two', 'Mayor', 150, null, 0], ['A, Three', 'Mayor', 200, null, 0]] },
        { slug: 'city-of-b', names: ['City of B'], sector: 'Government', counts: [1, 1, 0], rows: [['B, One', 'Mayor', 1000, null, 0], ['B, One', 'Mayor', 1100, null, 1]] },
        { slug: 'bc-hydro', names: ['BC Hydro'], sector: 'Crown corporations', body: 'bc-hydro', counts: [2, 0, 0], rows: [['H, One', 'Mayor', 60, null, 0], ['H, Two', 'Mayor', 80, null, 0]] }
      ] }
    const bytes = gzipSync(JSON.stringify(baseline))
    writeFileSync(join(f.research, 'baseline.json.gzip'), bytes)
    writeFileSync(join(f.research, 'baseline-manifest.json'), JSON.stringify({ file: 'baseline.json.gzip', sha256: sha256(bytes), repositoryCommit: 'fixture' }))
    rmSync(f.sourceDir, { recursive: true })
    const result = f.run()
    assert.equal(result.status, 0, result.stderr)
    const mayor = JSON.parse(gunzipSync(readFileSync(join(f.out, 'positions/ma.json.gzip')))).mayor
    // 2020/21 has one employer, and Crown corporations one in every year: their medians are the cells'.
    assert.deepEqual(mayor.medians.all, [[0, 125]])
    assert.deepEqual(mayor.medians.Municipalities, [[0, 175]])
    assert.equal(mayor.medians['Crown corporations'], undefined)
  } finally { rmSync(f.dir, { recursive: true, force: true }) }
})

test('a source-only future year appears as pending coverage without adding records', () => {
  const f = fixture()
  try {
    writeFileSync(join(f.research, 'source-backlog.json'), JSON.stringify({ sources: [{ id: 'found-2027', employerSlug: 'bc-hydro', year: '2026/27', sourceUrl: 'https://example.test/2027.pdf', status: 'source-found-awaiting-extraction' }] }))
    const result = f.run()
    assert.equal(result.status, 0, result.stderr)
    const employers = JSON.parse(readFileSync(join(f.out, 'employers/index.json')))
    const at = employers.years.indexOf('2026/27')
    assert.ok(at >= 0)
    const coverage = employers.employers[0].coverage[at]
    assert.equal(coverage.status, 'source-found')
    assert.equal(coverage.rows, 0)
    assert.deepEqual(coverage.sourceIds, [])
    assert.equal(coverage.sourceLeads[0].url, 'https://example.test/2027.pdf')
  } finally { rmSync(f.dir, { recursive: true, force: true }) }
})

test('unparsed and scope-review reports with no accepted records keep their hold reason', () => {
  const f = fixture()
  try {
    const leads = [
      { year: '2025/26', status: 'held-unparsed', nextAction: 'Reconcile the printed subtotal.' },
      { year: '2026/27', status: 'scope-review-required', nextAction: 'Verify which remuneration categories this table covers.' }
    ].map((lead) => ({ ...lead, employerSlug: 'bc-hydro', sourceUrl: 'https://example.test/report.pdf' }))
    writeFileSync(join(f.research, 'source-backlog.json'), JSON.stringify({ sources: leads }))
    const result = f.run()
    assert.equal(result.status, 0, result.stderr)
    const employers = JSON.parse(readFileSync(join(f.out, 'employers/index.json')))
    for (const lead of leads) {
      const entry = employers.employers[0].coverage[employers.years.indexOf(lead.year)]
      assert.equal(entry.status, 'excluded')
      assert.deepEqual(entry.notes, [lead.nextAction])
      assert.equal(entry.rows, 0)
    }
  } finally { rmSync(f.dir, { recursive: true, force: true }) }
})

test('a held multi-employer report retains held coverage', () => {
  const f = fixture()
  try {
    f.manifest.sources.push({ id: 'held-2025', year: '2024/25', employers: ['bc-hydro'], status: 'held-for-review', sourceUrl: 'https://example.test/2025.pdf', reason: 'Named totals do not reconcile.' })
    writeFileSync(join(f.sourceDir, 'sources.json'), JSON.stringify(f.manifest))
    const result = f.run()
    assert.equal(result.status, 0, result.stderr)
    const employers = JSON.parse(readFileSync(join(f.out, 'employers/index.json')))
    const coverage = employers.employers[0].coverage[employers.years.indexOf('2024/25')]
    assert.equal(coverage.status, 'excluded')
    assert.equal(coverage.rows, 0)
    assert.equal(coverage.sourceLeads[0].status, 'held-for-review')
    assert.match(coverage.notes[0], /reconcile/)
  } finally { rmSync(f.dir, { recursive: true, force: true }) }
})

test('unclassified official input is rejected before it can replace an employee partition', () => {
  const f = fixture()
  try {
    delete f.manifest.sources[0].scope
    writeFileSync(join(f.sourceDir, 'sources.json'), JSON.stringify(f.manifest))
    const result = f.run()
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /explicit disclosure scope is required/)
    assert.equal(readFileSync(join(f.out, 'sentinel'), 'utf8'), 'working site')
  } finally { rmSync(f.dir, { recursive: true, force: true }) }
})

test('source catalog decisions are per employer and period, including a partially held shared report', () => {
  const source = { id: 'hydro-2025', year: '2024/25', file: '2024-25.gzip', sourceUrl: 'https://example.test/shared.pdf', employers: [{ slug: 'sub-powertech-labs', rowCount: 179 }], deferredEmployers: [{ slug: 'bc-hydro', reason: 'Totals differ' }] }
  const backlog = { sources: [{ id: 'lead', employerSlug: 'sub-powertech-labs', year: '2024/25', sourceUrl: source.sourceUrl, status: 'source-found-awaiting-extraction' }, { id: 'stale', employerSlug: 'bcit', year: '2020/21', sourceUrl: 'https://example.test/stale.pdf', status: 'imported' }] }
  const catalog = sourceCatalog(backlog, [{ collection: 'hydro', manifest: { sources: [source] } }])
  assert.equal(catalog.length, 3)
  assert.equal(catalog.find((entry) => entry.employerSlug === 'sub-powertech-labs').status, 'imported')
  assert.equal(catalog.find((entry) => entry.employerSlug === 'bc-hydro').status, 'held-for-review')
  assert.equal(catalog.find((entry) => entry.employerSlug === 'bc-hydro').reason, 'Totals differ')
  assert.equal(catalog.find((entry) => entry.employerSlug === 'bcit').status, 'source-found-awaiting-extraction')
  assert.equal(hasLocatedSource(sourceLeadsFor(catalog, 'bc-hydro', '2024/25')), true)
  assert.deepEqual(sourceLeadsFor(catalog, 'sub-powertech-labs', '2024/25'), [])
  const preciseHold = sourceCatalog({}, [{ collection: 'municipal', manifest: { sources: [], unparsedSources: [
    { id: 'draft', employerSlug: 'city-of-west-kelowna', year: '2025', sourceUrl: 'https://example.test/draft.pdf', status: 'held-for-review', reason: 'Approval page is unsigned.', nextAction: 'Obtain the adopted report.' }
  ] } }])
  assert.equal(sourceLeadsFor(preciseHold, 'city-of-west-kelowna', '2025')[0].reason, 'Approval page is unsigned.')
  assert.equal(preciseHold[0].nextAction, 'Obtain the adopted report.')
})

test('partial executive imports cannot erase an employee disclosure without a reviewed scope decision', () => {
  const before = [{ slug: 'bcit', year: '2020/21' }]
  const after = [{ slug: 'bcit', year: '2020/21', sourceId: 'executives' }]
  assert.throws(() => validateReplacementScopes(before, after, { executives: { scope: 'executive-only' } }), /partial disclosure/)
  assert.doesNotThrow(() => validateReplacementScopes(before, after, { executives: { scope: 'employee-remuneration' } }))
  assert.throws(() => validateReplacementScopes(before, after, { executives: { scope: 'employee-remuneration', completeEmployeeSchedule: false } }), /partial disclosure/)
  assert.doesNotThrow(() => validateReplacementScopes(before, after, { executives: { scope: 'executive-only' } }, [{ kind: 'replace-partition-scope', employer: 'bcit', year: '2020/21', sourceIds: ['executives'], reason: 'Reviewed replacement scope.' }]))
})

test('partial sources may retain a compiled partition only with both completeness guards and a visible warning', () => {
  const official = [{ slug: 'college', year: '2023/24', sourceId: 'partial' }]
  const partial = { retainCompiledPartition: true, completeEmployeeSchedule: false, validation: { completeEmployeeSchedule: false, compiledPartitionRetained: true, compiledPartitionRetentionReason: 'Original excludes employee categories present in the compiled partition.' }, publicWarning: 'Excluded board-member employees and severance; the compiled partition is retained.' }
  assert.deepEqual([...compiledPartitionsToRetain(official, { partial })], ['college|2023/24'])
  assert.doesNotThrow(() => validateReplacementScopes([{ slug: 'college', year: '2023/24' }], official, { partial }))
  for (const source of [{ ...partial, publicWarning: null }, { ...partial, completeEmployeeSchedule: true }, { ...partial, validation: {} }]) {
    assert.throws(() => compiledPartitionsToRetain(official, { partial: source }), /explicit scope qualification/)
  }
  const completeEmployees = { ...partial, completeEmployeeSchedule: true, validation: { ...partial.validation, completeEmployeeSchedule: true, compiledPartitionRetentionReason: 'Complete employees do not establish the scope of compiled board records.' } }
  assert.doesNotThrow(() => validateReplacementScopes([{ slug: 'college', year: '2023/24' }], official, { partial: completeEmployees }))
})

test('a partial original and retained compiled rows remain in all views of the same period', () => {
  const f = fixture()
  try {
    const source = f.manifest.sources[0]
    Object.assign(source, { year: '2017/18', periodStart: '2017-04-01', periodEnd: '2018-03-31', retainCompiledPartition: true, completeEmployeeSchedule: false, validation: { completeEmployeeSchedule: false, compiledPartitionRetained: true, compiledPartitionRetentionReason: 'Original excludes a payment category; compiled scope remains unresolved.' }, publicWarning: 'Partial employee schedule: original excludes a payment category; retained compiled records may overlap.' })
    writeFileSync(join(f.sourceDir, 'sources.json'), JSON.stringify(f.manifest))
    const result = f.run()
    assert.equal(result.status, 0, result.stderr)
    const employers = JSON.parse(readFileSync(join(f.out, 'employers/index.json')))
    const year = employers.years.indexOf('2017/18')
    assert.equal(employers.employers[0].counts[year], 2)
    assert.deepEqual(employers.recordCounts, { official: 1, compiled: 1, repeated: 0 })
    assert.equal(employers.sources[source.id].retainCompiledPartition, true)
    assert.equal(employers.sources[source.id].completeEmployeeSchedule, false)
    assert.equal(employers.sources[source.id].publicWarning, source.publicWarning)
    const atlas = JSON.parse(readFileSync(join(f.out, '2017-18/bc-hydro.json')))
    assert.deepEqual(atlas.rows.map((row) => row[2]).sort((a, b) => a - b), [90000, 122528.25])
    const people = JSON.parse(readFileSync(join(f.out, 'people/index.json')))
    assert.equal(people.sources[source.id].retainCompiledPartition, true)
    const audit = JSON.parse(readFileSync(join(f.out, 'coverage.json')))
    assert.equal(audit.officialRows, 1)
    assert.equal(audit.legacyRowsRetained, 1)
  } finally { rmSync(f.dir, { recursive: true, force: true }) }
})

test('a pinned retention decision preserves compiled records without rewriting the reviewed original', () => {
  const f = fixture()
  try {
    const source = f.manifest.sources[0]
    Object.assign(source, { year: '2017/18', periodStart: '2017-04-01', periodEnd: '2018-03-31', sha256: sha256('original PDF'), completeEmployeeSchedule: true,
      validation: { compiledPartitionRetained: true, compiledPartitionRetentionReason: 'Calendar and disclosure-scope equivalence with compiled records is unproved.' }, publicWarning: 'Compiled observations remain retained and may overlap.' })
    const original = JSON.stringify(f.manifest)
    writeFileSync(join(f.sourceDir, 'sources.json'), original)
    writeFileSync(join(f.research, 'compiled-retention-decisions.json'), JSON.stringify({ accepted: true, noOutreach: true, decisions: [{
      sourceId: source.id, sourceSha256: source.sha256, dataSha256: source.dataSha256, approvedBy: 'root', retainCompiledPartition: true,
      completeEmployeeSchedule: true, reason: 'Retain earlier observations until exact complete-copy equivalence is proved.'
    }] }))
    const result = f.run()
    assert.equal(result.status, 0, result.stderr)
    assert.equal(readFileSync(join(f.sourceDir, 'sources.json'), 'utf8'), original)
    const employers = JSON.parse(readFileSync(join(f.out, 'employers/index.json')))
    assert.deepEqual(employers.recordCounts, { official: 1, compiled: 1, repeated: 0 })
    assert.equal(employers.sources[source.id].retainCompiledPartition, true)
    assert.equal(employers.sources[source.id].validation.completeEmployeeSchedule, true)
    assert.equal(employers.sources[source.id].publicWarning, source.publicWarning)
  } finally { rmSync(f.dir, { recursive: true, force: true }) }
})

test('a stale retention fingerprint or missing scope warning cannot replace published output', () => {
  for (const mutation of ['pdf', 'data', 'warning', 'complete']) {
    const f = fixture()
    try {
      const source = f.manifest.sources[0]
      Object.assign(source, { sha256: sha256('original PDF'), completeEmployeeSchedule: true,
        validation: { compiledPartitionRetained: true, compiledPartitionRetentionReason: 'No complete-copy comparison.' }, publicWarning: 'Compiled observations remain retained.' })
      const decision = { sourceId: source.id, sourceSha256: source.sha256, dataSha256: source.dataSha256, approvedBy: 'root', retainCompiledPartition: true, completeEmployeeSchedule: true, reason: 'Preserve earlier observations.' }
      if (mutation === 'pdf') decision.sourceSha256 = sha256('another PDF')
      if (mutation === 'data') decision.dataSha256 = sha256('different normalized cells')
      if (mutation === 'warning') source.publicWarning = null
      if (mutation === 'complete') decision.completeEmployeeSchedule = false
      writeFileSync(join(f.sourceDir, 'sources.json'), JSON.stringify(f.manifest))
      writeFileSync(join(f.research, 'compiled-retention-decisions.json'), JSON.stringify({ accepted: true, noOutreach: true, decisions: [decision] }))
      const result = f.run()
      assert.notEqual(result.status, 0, mutation)
      assert.match(result.stderr, /retention.*(?:fingerprint|qualification)/)
      assert.equal(readFileSync(join(f.out, 'sentinel'), 'utf8'), 'working site')
    } finally { rmSync(f.dir, { recursive: true, force: true }) }
  }
})

test('new official scopes preserve published compiled rows without resurrecting retired groups', () => {
  const published = [
    { slug: 'college', year: '2023/24', sourceId: 'compiled', name: 'Åberg, B', position: null, pay: 200.01, expenses: 0, page: null },
    { slug: 'college', year: '2023/24', sourceId: 'compiled', name: 'Zulu, A', position: 'Dean', pay: 100, expenses: null, page: null }
  ]
  const baseline = { schema: 'salary-gap-fill-baseline-v1', sourceMetadata: { compiled: { sourceKind: 'compiled' } }, overall: { compiledRecords: 2 }, groups: [{
    employerSlug: 'college', year: '2023/24', sourceId: 'compiled', rows: 2,
    rowMultisetSha256: sha256('["Zulu, A","Dean",10000,null,null]\n["Åberg, B",null,20001,0,null]')
  }] }
  const retired = { ...published[0], year: '2020/21', name: 'Retired compiled observation' }
  assert.deepEqual(preservePublishedCompiledRows([...published, retired], baseline), published)
  for (const mutation of [
    [{ ...published[0], pay: 200.02 }, published[1]],
    [published[0], { ...published[1], expenses: 0 }],
    [published[0], published[0], published[1]],
    [published[0]]
  ]) assert.throws(() => preservePublishedCompiledRows(mutation, baseline), /Published compiled observations changed/)
})

test('a published compiled group can be retired only whole, by its exact pinned rows', () => {
  const kept = { slug: 'college', year: '2017/18', sourceId: 'compiled', name: 'Kept, A', position: null, pay: 100, expenses: null, page: null }
  const wrong = { ...kept, year: '2020/21', name: 'Wrong, B', pay: 200 }
  const multiset = (row) => sha256(JSON.stringify([row.name, null, row.pay * 100, null, null]))
  const group = (row) => ({ employerSlug: row.slug, year: row.year, sourceId: 'compiled', rows: 1, rowMultisetSha256: multiset(row) })
  const baseline = { schema: 'salary-gap-fill-baseline-v1', sourceMetadata: { compiled: { sourceKind: 'compiled' } }, overall: { compiledRecords: 2 }, groups: [group(kept), group(wrong)] }
  const retirement = { ...group(wrong), reason: 'The rows are another employer’s.', evidence: 'package/comparison.json' }
  assert.deepEqual(preservePublishedCompiledRows([kept], baseline, [retirement]), [kept])
  assert.throws(() => preservePublishedCompiledRows([kept], baseline), /observations changed/, 'removal needs a decision')
  assert.throws(() => preservePublishedCompiledRows([kept, wrong], baseline, [retirement]), /still published/)
  assert.throws(() => preservePublishedCompiledRows([], baseline, [retirement]), /observations changed/, 'other groups stay pinned')
  for (const change of [{ rows: 2 }, { rowMultisetSha256: multiset(kept) }, { year: '2023/24' }, { reason: '' }, { evidence: undefined }]) {
    assert.throws(() => preservePublishedCompiledRows([kept], baseline, [{ ...retirement, ...change }]), /does not match its published rows/)
  }
  assert.throws(() => preservePublishedCompiledRows([kept], baseline, [retirement, retirement]), /does not match/)
})

test('employee and elected cohorts in one report retain distinct source-catalog entries', () => {
  const shared = { employerSlug: 'city-of-prince-george', year: '2025', file: 'data.gzip', sourceUrl: 'https://example.test/sofi.pdf' }
  const sources = [{ ...shared, id: 'staff', category: 'employee-remuneration', rowCount: 531 }, { ...shared, id: 'council', category: 'elected-officials', rowCount: 9 }]
  const catalog = sourceCatalog({ sources: [{ ...shared, id: 'lead', file: undefined }] }, [{ collection: 'municipal', manifest: { sources } }])
  assert.equal(catalog.length, 2)
  assert.deepEqual(catalog.map((entry) => entry.acceptedSourceId).sort(), ['council', 'staff'])
  assert.deepEqual(catalog.map((entry) => entry.scope).sort(), ['elected-officials', 'employee-remuneration'])
})

test('a second accepted schedule for the same employer, year, URL and scope keeps both source IDs', () => {
  const sameReport = { employerSlug: 'city-of-terrace', year: '2024', sourceUrl: 'https://example.test/report.pdf', category: 'employee-remuneration' }
  const sources = [
    { ...sameReport, id: 'page-3', file: 'page3.gzip', rowCount: 63 },
    { ...sameReport, id: 'page-4', file: 'page4.gzip', rowCount: 3 }
  ]
  const catalog = sourceCatalog({ sources: [{ ...sameReport, id: 'lead' }] }, [{ collection: 'municipal', manifest: { sources } }])
  assert.deepEqual(catalog.map(({ acceptedSourceId, rows }) => [acceptedSourceId, rows]), [['page-3', 63], ['page-4', 3]])
})

test('incorrect expense totals reject an import before changing published data', () => {
  const f = fixture()
  try {
    f.manifest.sources[0].totalExpenses = 900
    writeFileSync(join(f.sourceDir, 'sources.json'), JSON.stringify(f.manifest))
    const result = f.run()
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /expenses total mismatch/)
    assert.equal(readFileSync(join(f.out, 'sentinel'), 'utf8'), 'working site')
  } finally { rmSync(f.dir, { recursive: true, force: true }) }
})

test('a later collection register supersedes its pinned backlog lead without accepting rows', async () => {
  const { applyCollectionRegisters, sourceCatalog } = await import('./lib/salary-sources.mjs')
  const backlog = { sources: [{ id: 'old', employerSlug: 'university-of-northern-bc', year: '2021/22', sourceUrl: 'https://example.test/sofi.pdf', scope: 'employee-remuneration',
    status: 'official-source-indexed-awaiting-validation', reviewedOn: '2026-11-02', blockers: [{ reason: 'Direct download returned 403.' }] }] }
  const lead = (extra) => ({ employer: 'Example', accepted_employee_rows: 0, next_action: 'Extract.', binary: { sha256: 'abc', extraction_mode: 'native-text' }, ...extra })
  const register = { reviewed_on: '2026-11-12', leads: [
    lead({ id: 'new', existing_backlog_id: 'old', reporting_period: '2021/22', source_url: 'https://example.test/sofi.pdf', source_status: 'located-original-retrieved-approval-verified' }),
    lead({ id: 'scan', employer: 'District of Example', employer_slug: 'district-of-example', reporting_period: '2024', source_url: 'https://example.test/scan.pdf', source_status: 'located-original-retrieved-approval-verified', binary: { extraction_mode: 'scanned-pages-no-native-text' } }),
    lead({ id: 'pending', employer_slug: 'district-of-example', reporting_period: '2025', source_url: 'https://example.test/p.pdf', source_status: 'located-original-retrieved-approval-unverified' })
  ] }
  const merged = applyCollectionRegisters(backlog, [{ path: 'register.json', register }])
  assert.deepEqual(merged.sources.map((entry) => [entry.id, entry.status]), [
    ['new', 'source-found-awaiting-extraction'], ['scan', 'requires-ocr'], ['pending', 'official-source-indexed-awaiting-validation']])
  assert.match(merged.sources[0].notes.at(-1), /Earlier state \(backlog reviewed 2026-11-02\): Direct download returned 403/)
  assert.equal(backlog.sources[0].status, 'official-source-indexed-awaiting-validation')
  assert.equal(sourceCatalog(merged).find((entry) => entry.id === 'scan').employerName, 'District of Example')
  assert.throws(() => applyCollectionRegisters(backlog, [{ path: 'r', register: { leads: [lead({ id: 'x', accepted_employee_rows: 5 })] } }]), /accept them through a manifest/)
})

test('a collection lead accepted through a manifest yields to that manifest and must match it', async () => {
  const { applyCollectionRegisters, sourceCatalog } = await import('./lib/salary-sources.mjs')
  const url = 'https://example.test/sofi.pdf'
  const backlog = { sources: [{ id: 'old', employerSlug: 'university-of-northern-bc', year: '2021/22', sourceUrl: url, scope: 'employee-remuneration', status: 'official-source-indexed-awaiting-validation' }] }
  const lead = (extra) => ({ id: 'new', employer: 'UNBC', employer_slug: 'university-of-northern-bc', existing_backlog_id: 'old', reporting_period: '2021/22', source_url: url,
    source_status: 'located-original-retrieved-approval-verified', binary: { sha256: 'a'.repeat(64) }, acceptance_status: 'accepted-via-source-manifest',
    accepted_employee_rows: 3, accepted_source_ids: ['unbc-2021-22'], ...extra })
  const source = { id: 'unbc-2021-22', registerLead: 'new', employerSlug: 'university-of-northern-bc', year: '2021/22', sourceUrl: url, sha256: 'a'.repeat(64),
    file: 'rows.json.gzip', status: 'verified', category: 'employee-remuneration', rowCount: 3 }
  const manifests = [{ collection: 'c', manifest: { sources: [source] } }]
  const apply = (extra, loaded = manifests) => applyCollectionRegisters(backlog, [{ path: 'r', register: { reviewed_on: '2026-11-12', leads: [lead(extra)] } }], loaded)
  const merged = apply({})
  assert.deepEqual(merged.sources, [])
  const catalog = sourceCatalog(merged, manifests)
  assert.deepEqual(catalog.map((entry) => [entry.id, entry.status, entry.rows]), [['unbc-2021-22', 'imported', 3]])
  assert.throws(() => apply({ accepted_employee_rows: 4 }), /claims 4 accepted rows; its manifests hold 3/)
  assert.throws(() => apply({ accepted_source_ids: ['missing'] }), /names no accepted manifest source missing/)
  assert.throws(() => apply({ binary: { sha256: 'b'.repeat(64) } }), /different document/)
  assert.throws(() => apply({ acceptance_status: 'awaiting-complete-extraction-and-validation' }), /accept them through a manifest/)
  assert.throws(() => apply({}, null), /accepting manifests are needed/)
})
