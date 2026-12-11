#!/usr/bin/env node
// Regenerate the audit's compact coverage tables from the live gallery, without copying artwork.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { IDENTITY_COVERAGE, COVERAGE_FAMILIES, COVERAGE_STATES } from '../../../../src/gallery/identityCoverage.js'
import recovery from '../../../../src/gallery/vectorGapRecovery20261211.json' with { type: 'json' }

const command = 'node research/identity/vector-gap-audit-2026-12-11/scripts/export-coverage.mjs'
if (process.argv.includes('--help')) {
  console.log(`Usage: ${command} [--check]\nGenerate coverage CSVs and summary JSON, or verify them without writing files.`)
  process.exit(0)
}
assert.ok(process.argv.slice(2).every(argument => argument === '--check'), `Unknown option. Usage: ${command} [--check]`)
const check = process.argv.includes('--check')
const auditDir = new URL('../', import.meta.url)
const outputDir = new URL('exports/', auditDir)
const baselineBytes = readFileSync(new URL('coverage-baseline.json', auditDir))
const baseline = JSON.parse(baselineBytes.toString('utf8'))
const packagePath = 'src/gallery/vectorGapRecovery20261211.json'
const packageBytes = readFileSync(new URL(`../../../../${packagePath}`, import.meta.url))
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0
const byId = subjects => new Map(subjects.map(subject => [subject.id, subject]))
const before = byId(baseline.subjects)
const after = byId(IDENTITY_COVERAGE)
const packageOwners = Object.keys(recovery.additions).sort(compare)

assert.equal(before.size, baseline.subjects.length, 'The baseline has duplicate subject IDs')
assert.equal(after.size, IDENTITY_COVERAGE.length, 'The current register has duplicate subject IDs')
assert.deepEqual([...after.keys()].sort(compare), [...before.keys()].sort(compare), 'Tracked subject IDs changed from the saved baseline')
for (const subject of [...baseline.subjects, ...IDENTITY_COVERAGE]) {
  assert.ok(Object.hasOwn(COVERAGE_STATES, subject.state), `${subject.id}: unknown evidence state ${subject.state}`)
}
const transitions = IDENTITY_COVERAGE.filter(subject => before.get(subject.id).state !== subject.state)
  .sort((a, b) => compare(a.id, b.id))
assert.deepEqual(transitions.map(subject => subject.id), packageOwners, 'State changes must be exactly the recovery package owners')
for (const subject of transitions) {
  assert.notEqual(before.get(subject.id).state, 'native-vector', `${subject.id}: the baseline must be a native-vector gap`)
  assert.equal(subject.state, 'native-vector', `${subject.id}: recovery must establish native-vector coverage`)
  const heldIds = new Set(subject.entries.flatMap(entry => (entry.versions ?? [entry.asset]).map(asset => asset.id)))
  for (const asset of recovery.additions[subject.id]) {
    assert.ok(asset.isVector && !asset.containsRaster && !asset.reconstruction, `${asset.id}: recovered evidence must be a native vector`)
    assert.ok(heldIds.has(asset.id), `${asset.id}: acquired artwork must be reachable from its subject`)
  }
}

const galleryBase = 'https://ahzs645.github.io/PofBC/'
const galleryUrl = id => {
  const url = new URL(galleryBase)
  url.searchParams.set('view', 'gallery')
  url.searchParams.set('subject', id)
  return url.href
}
// Include register leads and every accepted source version, not only the preferred preview.
// File locations in public/ and embedded artwork are intentionally not copied into these tables.
const sourceUrls = subject => {
  const candidates = []
  const add = source => {
    if (typeof source === 'string') candidates.push(source)
    else if (source) candidates.push(source.url, source.href)
  }
  for (const source of subject.sources ?? []) add(source)
  for (const entry of subject.entries) {
    for (const asset of entry.versions ?? (entry.asset ? [entry.asset] : [])) {
      candidates.push(asset.sourceUrl, asset.sourcePage, asset.resolvedSourceUrl)
      add(asset.source)
      for (const source of asset.sources ?? []) add(source)
      for (const sighting of asset.alsoSeen ?? []) {
        add(sighting.source)
        add(sighting)
      }
    }
  }
  return [...new Set(candidates.filter(value => typeof value === 'string').map(value => value.trim())
    .filter(value => {
      try { return ['https:', 'http:'].includes(new URL(value).protocol) } catch { return false }
    }))].sort(compare)
}
const rows = IDENTITY_COVERAGE.map(subject => ({
  id: subject.id,
  name: subject.name ?? subject.label ?? before.get(subject.id).name,
  family: subject.family,
  before_state: before.get(subject.id).state,
  after_state: subject.state,
  priority: subject.priority ?? before.get(subject.id).priority ?? '',
  source_urls: sourceUrls(subject).join(' | '),
  next_action: subject.nextAction ?? '',
  gallery_subject_url: galleryUrl(subject.id)
})).sort((a, b) => compare(a.id, b.id))
const originalGaps = rows.filter(row => row.before_state !== 'native-vector')
const remainingGaps = rows.filter(row => row.after_state !== 'native-vector')
const recovered = rows.filter(row => row.before_state !== 'native-vector' && row.after_state === 'native-vector')
assert.equal(originalGaps.length - recovered.length, remainingGaps.length, 'The original gap cohort must reconcile with recovered and remaining subjects')

const columns = ['id', 'name', 'family', 'before_state', 'after_state', 'priority', 'source_urls', 'next_action', 'gallery_subject_url']
const cell = value => {
  const text = String(value ?? '')
  // Protect spreadsheet readers from interpreting a catalogue label as a formula.
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text
  return `"${safe.replaceAll('"', '""')}"`
}
const csv = records => '\ufeff' + [columns.map(cell).join(','), ...records.map(row => columns.map(column => cell(row[column])).join(','))].join('\n') + '\n'
const tables = [
  { file: 'coverage-all-subjects.csv', description: 'Every tracked subject, with baseline and current evidence states.', rows },
  { file: 'coverage-original-gaps.csv', description: 'The baseline cohort without a native vector, including subjects recovered in this audit.', rows: originalGaps },
  { file: 'coverage-remaining-gaps.csv', description: 'Every current subject without an accepted native-vector version.', rows: remainingGaps },
  { file: 'coverage-recovered-subjects.csv', description: 'Baseline gaps upgraded to native-vector by this recovery package.', rows: recovered }
]
const categories = [
  ['municipalities', 'remaining-municipalities.csv'],
  ['school-districts', 'remaining-school-districts.csv'],
  ['airport-identities', 'remaining-airports.csv'],
  ['police-services', 'remaining-police-services.csv'],
  ['regional-districts', 'remaining-regional-districts.csv'],
  ['courts', 'remaining-courts.csv'],
  ['tourism-destination-management', 'remaining-tourism-dmos.csv']
]
const familyLabels = new Map(COVERAGE_FAMILIES.map(family => [family.id, family.label]))
for (const [family, file] of categories) {
  tables.push({ file, family, description: `Current native-vector gaps in ${familyLabels.get(family) ?? family}.`, rows: remainingGaps.filter(row => row.family === family) })
}
const stateKeys = Object.keys(COVERAGE_STATES).sort(compare)
const countSubjects = subjects => {
  const states = Object.fromEntries(stateKeys.map(state => [state, subjects.filter(subject => subject.state === state).length]))
  const native = states['native-vector']
  return {
    totalSubjects: subjects.length,
    nativeVectorSubjects: native,
    withoutNativeVector: subjects.length - native,
    nativeVectorPercent: subjects.length ? Number((100 * native / subjects.length).toFixed(2)) : 0,
    byState: states
  }
}
const beforeSummary = countSubjects(baseline.subjects)
const afterSummary = countSubjects(IDENTITY_COVERAGE)
const families = [...new Set([...baseline.subjects, ...IDENTITY_COVERAGE].map(subject => subject.family))].sort(compare)
const outputs = new Map(tables.map(table => [table.file, csv(table.rows)]))
const summary = {
  reviewed: recovery.reviewed,
  metric: {
    id: 'subjects-with-at-least-one-accepted-native-vector',
    definition: 'A subject is covered when at least one accepted original native-vector version is reachable in its own gallery collection. Reconstructed SVGs, bitmap-containing SVGs, source leads, and another body’s artwork do not fill this gap.',
    limitation: 'This metric does not establish native artwork for every colourway, layout or historical era, and does not establish adoption dates. Remaining gaps include raster-held, reconstruction, source-located, missing, shared-identity and distinct-unconfirmed evidence states.'
  },
  baseline: { file: 'coverage-baseline.json', baseCommit: baseline.baseCommit, checkedAt: baseline.checkedAt, sha256: digest(baselineBytes) },
  current: { dataset: 'src/gallery/identityCoverage.js', recoveryPackage: packagePath, recoveryPackageSha256: digest(packageBytes), acquiredArtworkFiles: Object.values(recovery.additions).flat().length },
  before: beforeSummary,
  after: afterSummary,
  change: {
    trackedSubjectDelta: afterSummary.totalSubjects - beforeSummary.totalSubjects,
    nativeVectorSubjectDelta: afterSummary.nativeVectorSubjects - beforeSummary.nativeVectorSubjects,
    remainingGapDelta: afterSummary.withoutNativeVector - beforeSummary.withoutNativeVector,
    byState: Object.fromEntries(stateKeys.map(state => [state, afterSummary.byState[state] - beforeSummary.byState[state]]))
  },
  byFamily: Object.fromEntries(families.map(family => [family, {
    label: familyLabels.get(family) ?? family,
    before: countSubjects(baseline.subjects.filter(subject => subject.family === family)),
    after: countSubjects(IDENTITY_COVERAGE.filter(subject => subject.family === family))
  }])),
  recoveredSubjects: transitions.map(subject => ({
    id: subject.id, name: subject.name ?? subject.label, family: subject.family,
    beforeState: before.get(subject.id).state, afterState: subject.state,
    acquiredAssetIds: recovery.additions[subject.id].map(asset => asset.id),
    gallerySubjectUrl: galleryUrl(subject.id)
  })),
  exportFormat: {
    encoding: 'UTF-8 with BOM for CSV; UTF-8 for JSON',
    recordSeparator: 'LF', rowOrder: 'Subject ID ascending', columns,
    sourceUrls: 'Unique HTTP(S) URLs from the current subject register and every accepted artwork version, including source pages, resolved URLs and additional sightings; separated by " | ". These are recorded sources and leads, not a claim that every link contains native artwork.',
    nextAction: 'The current identity register’s nextAction text, retained as recorded.',
    galleryBaseUrl: galleryBase,
    deploymentNote: 'Gallery URLs use the public deployment route; local recovery changes become visible there after deployment.',
    rebuildCommand: command, checkCommand: `${command} --check`
  },
  exports: tables.map(table => ({ file: table.file, description: table.description, ...(table.family ? { family: table.family } : {}), rows: table.rows.length, bytes: Buffer.byteLength(outputs.get(table.file), 'utf8'), sha256: digest(outputs.get(table.file)) }))
}
outputs.set('coverage-summary.json', JSON.stringify(summary, null, 2) + '\n')

if (!check) mkdirSync(outputDir, { recursive: true })
for (const [name, content] of outputs) {
  const file = new URL(name, outputDir)
  if (check) {
    assert.ok(existsSync(file), `Missing coverage export: ${name}. Run ${command}`)
    assert.ok(readFileSync(file, 'utf8') === content, `Stale coverage export: ${name}. Run ${command}`)
  } else writeFileSync(file, content, 'utf8')
}
console.log(`${check ? 'Verified' : 'Exported'} ${outputs.size} files in ${fileURLToPath(outputDir)}`)
console.log(`${rows.length} tracked subjects; ${beforeSummary.nativeVectorSubjects} → ${afterSummary.nativeVectorSubjects} with native vectors; ${originalGaps.length} original gaps; ${recovered.length} recovered; ${remainingGaps.length} remaining.`)
for (const table of tables.filter(table => table.family)) console.log(`${table.file}: ${table.rows.length}`)
