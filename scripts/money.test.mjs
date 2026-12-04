// The Money flows explorer's data: scripts/build-money.mjs over research/finance/transfers/,
// research/finance/suppliers/ and research/finance/crf-suppliers/.

import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { MONEY_NODES, MONEY_SOURCES, MONEY_YEARS } from '../src/government/moneyIndex.js'
import { EPISODES, OFFICE_IDS, episodeStandsIn, isSiteBody, parseCsv, standsDuring } from './lib/finance-ids.mjs'
import { CRF_PAYER, SCHEDULE_BASES, buildMoney, fiscalYearOf } from './build-money.mjs'

const FINANCE = 'research/finance'
const table = (path) => parseCsv(readFileSync(`${FINANCE}/${path}`, 'utf8'))
const allYears = readdirSync('public/money').sort().map((name) => JSON.parse(readFileSync(`public/money/${name}`, 'utf8')))
// The provincial years: each has the Government Transfers and Other Supplier Payments schedules. A later
// year may hold only bodies' own schedules whose period ends in it (a July-to-June school district year).
const years = allYears.filter((file) => file.schedules.some((schedule) => schedule.kind === 'transfer'))
const laterYears = allYears.filter((file) => !years.includes(file))
const totals = table('transfers/totals.csv')
const fyeOf = (year) => Number(year.slice(0, 4)) + 1
const transferEdges = (file) => file.edges.filter((edge) => edge.schedule.startsWith('transfers:'))
// An individual's name as the schedules print it: "SURNAME, GIVEN".
// "SURNAME, GIVEN": an individual's name, never written. A municipality printed name-first
// ("MCBRIDE, VILLAGE OF", the Regional District of Fraser-Fort George's form) is not one.
const PERSON = /^[A-Z'-]+, (?!THE$)(?!(?:CITY|TOWN|VILLAGE|DISTRICT) OF$)[A-Z'-]+( [A-Z'-]+)?$/

test('the outputs are what the generator makes from the research', () => {
  const result = spawnSync(process.execPath, ['scripts/build-money.mjs', '--check'], { encoding: 'utf8' })
  assert.equal(result.status, 0, result.stderr)
})

test('one file per fiscal year of the transfers, each with its schedules, edges and nodes', () => {
  assert.deepEqual(years.map((file) => fyeOf(file.year)), totals.map((row) => Number(row.fye)))
  // A year after the last provincial one holds only bodies' own schedules, and comes after it.
  for (const file of laterYears) {
    assert.ok(file.year > years.at(-1).year, file.year)
    assert.ok(file.schedules.length && file.schedules.every((schedule) => schedule.kind !== 'transfer' && schedule.payer !== CRF_PAYER), file.year)
  }
  for (const file of allYears) {
    assert.deepEqual(file.period, { start: `${file.year.slice(0, 4)}-04-01`, end: `${fyeOf(file.year)}-03-31` })
    const transfer = file.schedules.filter((schedule) => schedule.kind === 'transfer')
    assert.equal(transfer.length, years.includes(file) ? 1 : 0, file.year)
    for (const schedule of file.schedules) {
      assert.ok(['transfer', 'supplier-payment', 'grant'].includes(schedule.kind))
      // The Province's schedules are cash; a body's schedule says its own measure, with where it says so.
      if (schedule.kind === 'transfer' || schedule.payer === CRF_PAYER) assert.equal(schedule.basis, 'cash')
      else assert.ok(SCHEDULE_BASES.includes(schedule.basis) && typeof schedule.basisStated === 'boolean' && schedule.basisWording, schedule.id)
      assert.equal(schedule.status, 'actual')
      assert.match(schedule.source.url, /^https:\/\//)
      assert.equal(fiscalYearOf(schedule.period.end), file.year, `${schedule.id} ends in another fiscal year`)
      for (const key of ['rows', 'total', 'matchedRows', 'matchedTotal']) assert.equal(typeof schedule.coverage[key], 'number', `${schedule.id} ${key}`)
    }
  }
})

test('every edge id resolves to a node of its file, and every node is a site body, episode, office or entity', () => {
  for (const file of years) {
    const ids = new Set()
    for (const edge of file.edges) {
      if (edge.from !== null) ids.add(edge.from)
      ids.add(edge.to)
      assert.ok(edge.from === null || file.nodes[edge.from], `${file.year}: ${edge.from}`)
      assert.ok(file.nodes[edge.to], `${file.year}: ${edge.to}`)
      assert.ok(edge.fromName !== undefined && edge.toName, `${file.year}: printed names`)
      assert.equal(typeof edge.amount, 'number')
      assert.doesNotMatch(edge.toName, PERSON, `${file.year}: ${edge.toName}`)
    }
    for (const [id, node] of Object.entries(file.nodes)) {
      assert.ok(node.name && node.type, id)
      if (node.type === 'ministry') assert.equal(node.name, EPISODES.get(id).name, id)
      else if (node.type !== 'entity') assert.ok(isSiteBody(id) || OFFICE_IDS.has(id), id)
    }
    for (const id of ids) assert.ok(file.nodes[id], id)
  }
})

test('every transfer edge is a row of the research file, with its payee, ministry, amount and source row', () => {
  for (const file of years) {
    const fye = fyeOf(file.year)
    const rows = new Map(table(`transfers/fye${fye}.csv`).map((row) => [Number(row.source_row), row]))
    const edges = transferEdges(file)
    assert.equal(edges.length, rows.size, file.year)
    for (const edge of edges) {
      const row = rows.get(edge.row)
      assert.ok(row, `${file.year} row ${edge.row}`)
      assert.equal(edge.toName, row.payee_as_printed)
      assert.equal(edge.fromName, row.ministry_as_printed)
      assert.equal(edge.amount, Number(row.amount))
      assert.equal(edge.to, row.body_id)
      assert.equal(edge.toJoin, row.match_rule)
    }
  }
})

test('no edge appears twice, and no transfers year repeats a source row', () => {
  for (const file of years) {
    const keys = file.edges.map((edge) => `${edge.schedule} ${edge.row}`)
    assert.equal(new Set(keys).size, keys.length, file.year)
  }
  for (const row of totals) {
    const sourceRows = table(`transfers/fye${row.fye}.csv`).map((each) => each.source_row)
    assert.equal(new Set(sourceRows).size, sourceRows.length, `FYE ${row.fye}`)
  }
})

test('each year’s transfer coverage is totals.csv, and its ministries add to it', () => {
  const payerTotals = table('transfers/payer-totals.csv')
  for (const file of years) {
    const fye = fyeOf(file.year)
    const printed = totals.find((row) => Number(row.fye) === fye)
    const schedule = file.schedules.find((each) => each.kind === 'transfer')
    const { unmatched, ...counts } = schedule.coverage
    assert.deepEqual(counts, {
      rows: Number(printed.rows), total: Number(printed.total), matchedRows: Number(printed.matched_rows),
      matchedTotal: Number(printed.matched_total), recipients: Number(printed.bodies)
    })
    // What is not matched is broken down by class (transfers/unmatched.csv), adding to it exactly.
    assert.equal(unmatched.reduce((sum, each) => sum + each.rows, 0), counts.rows - counts.matchedRows, file.year)
    assert.equal(unmatched.reduce((sum, each) => sum + each.total, 0), counts.total - counts.matchedTotal, file.year)
    const edges = transferEdges(file)
    assert.equal(edges.reduce((sum, edge) => sum + edge.amount, 0), Number(printed.matched_total), file.year)
    for (const key of ['rows', 'total', 'matchedRows', 'matchedTotal']) {
      assert.equal(schedule.payers.reduce((sum, payer) => sum + payer[key], 0), schedule.coverage[key], `${file.year} ${key}`)
    }
    assert.equal(schedule.payers.length, payerTotals.filter((row) => Number(row.fye) === fye).length)
    for (const payer of schedule.payers) {
      const mine = edges.filter((edge) => edge.fromName === payer.name)
      assert.equal(mine.length, payer.matchedRows, `${file.year} ${payer.name}`)
      assert.equal(mine.reduce((sum, edge) => sum + edge.amount, 0), payer.matchedTotal, `${file.year} ${payer.name}`)
      for (const edge of mine) assert.equal(edge.from, payer.id)
    }
  }
})

test('every paying ministry is joined to an identity standing in the year, or left unjoined with a note', () => {
  const unjoined = new Set()
  for (const file of years) {
    for (const payer of file.schedules.find((each) => each.kind === 'transfer').payers) {
      if (!payer.id) {
        assert.equal(payer.join, 'unjoined')
        assert.ok(payer.note, `${file.year} ${payer.name}`)
        unjoined.add(`${fyeOf(file.year)} ${payer.name}`)
        continue
      }
      assert.ok(['name-end', 'name-start', 'decision'].includes(payer.join), `${file.year} ${payer.name}`)
      const stands = EPISODES.has(payer.id) ? episodeStandsIn(payer.id, file.year) : standsDuring(payer.id, file.period.start, file.period.end)
      assert.ok(stands, `${file.year}: ${payer.name} → ${payer.id}`)
    }
  }
  // The list research/finance/README.md (section D) gives.
  const everyYear = (name, from, to) => Array.from({ length: to - from + 1 }, (_, at) => `${from + at} ${name}`)
  assert.deepEqual([...unjoined].sort(), [
    '2021 ',
    ...everyYear('Officers of the Legislature', 2008, 2026),
    '2007 Other Appropriations', ...['2009', '2010', '2011', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'].map((fye) => `${fye} Other Appropriations`)
  ].sort())
  // Public Safety and Solicitor General in FYE 2016: the ministry made again out of Justice on
  // 11 December 2015, joined by name since the atlas dates its episode from then.
  const pssg = years.find((each) => each.year === '2015-16').schedules[0].payers.find((payer) => payer.name === 'Public Safety and Solicitor General')
  assert.deepEqual([pssg.id, pssg.join, pssg.matchedRows, pssg.matchedTotal], ['ministry-of-public-safety-and-solicitor-general-2017', 'name-end', 23, 3332879])
})

test('worked examples: Health to Northern Health in 2024-25, and a ministry renamed during 2019-20', () => {
  const file = years.find((each) => each.year === '2024-25')
  const health = transferEdges(file).filter((edge) => edge.to === 'northern-health' && edge.fromName === 'Health')
  assert.equal(health.length, 1)
  assert.equal(health[0].amount, 1634729019)
  assert.equal(health[0].from, 'ministry-of-health-2011')
  assert.equal(file.nodes['ministry-of-health-2011'].name, 'Ministry of Health')
  // Advanced Education, Skills and Training became Advanced Education and Skills Training in
  // November 2020; FYE 2020 still prints the first name, and is joined to the episode standing then.
  const aest = years.find((each) => each.year === '2019-20').schedules[0].payers.find((payer) => payer.name === 'Advanced Education, Skills and Training')
  assert.equal(aest.id, 'ministry-of-advanced-education-skills-and-training-2017')
  assert.equal(aest.join, 'name-start')
})

test('the index agrees with the year files', () => {
  assert.deepEqual(MONEY_YEARS.map((entry) => entry.year), allYears.map((file) => file.year))
  const roles = {}
  const key = { transfer: ['tp', 'tr'], 'supplier-payment': ['sp', 'sr'], grant: ['gp', 'gr'] }
  const mark = (id, role, year) => { roles[id] ??= {}; (roles[id][role] ??= new Set()).add(year) }
  for (const file of allYears) {
    const entry = MONEY_YEARS.find((each) => each.year === file.year)
    assert.equal(entry.schedules, file.schedules.length)
    assert.equal(entry.edges, file.edges.length)
    const transfer = file.schedules.find((each) => each.kind === 'transfer')
    if (transfer) {
      const { unmatched, ...counts } = transfer.coverage
      assert.deepEqual(entry.transfer, { ...counts, payers: transfer.payers.length, edges: transferEdges(file).length })
    } else assert.equal(entry.transfer, undefined, file.year)
    assert.deepEqual(entry.supplierPayment.map((each) => each.id), file.schedules.filter((each) => each.kind === 'supplier-payment').map((each) => each.id))
    // Grants schedules are listed apart, and only in a year that has one.
    const grants = file.schedules.filter((each) => each.kind === 'grant')
    if (grants.length) assert.deepEqual(entry.grant.map((each) => [each.id, each.label, each.matchedTotal]), grants.map((each) => [each.id, each.period.label, each.coverage.matchedTotal]))
    else assert.equal(entry.grant, undefined)
    const kinds = new Map(file.schedules.map((schedule) => [schedule.id, schedule.kind]))
    for (const edge of file.edges) {
      if (edge.from) mark(edge.from, key[kinds.get(edge.schedule)][0], file.year)
      mark(edge.to, key[kinds.get(edge.schedule)][1], file.year)
    }
    for (const schedule of file.schedules) {
      if (schedule.payer) mark(schedule.payer, key[schedule.kind][0], file.year)
      for (const payer of schedule.payers ?? []) if (payer.id) mark(payer.id, 'tp', file.year)
    }
    for (const [id, node] of Object.entries(file.nodes)) assert.deepEqual({ n: MONEY_NODES[id]?.n, t: MONEY_NODES[id]?.t }, { n: node.name, t: node.type }, id)
  }
  const expand = (runs) => runs.flatMap(([first, last]) => {
    const out = []
    for (let start = Number(first.slice(0, 4)); start <= Number(last.slice(0, 4)); start += 1) out.push(`${start}-${String(start + 1).slice(2)}`)
    return out
  })
  assert.deepEqual(Object.keys(MONEY_NODES).sort(), Object.keys(roles).sort())
  for (const [id, node] of Object.entries(MONEY_NODES)) {
    for (const role of ['tp', 'tr', 'sp', 'sr', 'gp', 'gr']) assert.deepEqual(expand(node[role] ?? []), [...(roles[id][role] ?? [])].sort(), `${id} ${role}`)
  }
  // The Province's own yearly files share one entry (crfSuppliers); every other supplier schedule has its own.
  assert.equal(MONEY_SOURCES.suppliers.length, allYears.flatMap((file) => file.schedules).filter((each) => each.kind !== 'transfer' && each.payer !== CRF_PAYER).length)
  assert.match(MONEY_SOURCES.crfSuppliers.url, /^https:\/\/catalogue\.data\.gov\.bc\.ca\/dataset\//)
  // MONEY_NODES carries each organization's other names for search (short names, aliases, legal names).
  // 88,000 before the financial counterparties of 30 November 2026 (seven identities and their names);
  // 92,000 before the adjacent years of 1 December 2026 (seven schedules, and the runs of the bodies they pay);
  // 96,000 before the provincially funded grant-makers of 4 December 2026 (ten organizations and their names).
  assert.ok(readFileSync('src/government/moneyIndex.js').length < 100000, 'moneyIndex.js stays small')
})

// ── The raw catalogue files, when they are in the cache (they are not committed) ──────────────────

const CACHE = `${FINANCE}/cache/transfers`
const decode = (bytes) => {
  try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes).replace(/^﻿/, '') } catch { return new TextDecoder('windows-1252').decode(bytes) }
}
const rawAmount = (text) => {
  const t = text.replace(/[,$]/g, '').trim()
  if (t === '-') return 0
  const negative = t.startsWith('(') || t.startsWith('-')
  const value = Math.round(Number(t.replace(/[()-]/g, '').trim()))
  return negative ? -value : value
}

test('spot check: the catalogue CSV’s row holds the edge’s payee, ministry and amount', { skip: !existsSync(CACHE) && 'the raw files are not in research/finance/cache/transfers' }, () => {
  let checked = 0
  for (const file of years) {
    const url = totals.find((row) => Number(row.fye) === fyeOf(file.year)).source_url
    const path = join(CACHE, basename(url))
    if (!existsSync(path)) continue
    const lines = decode(readFileSync(path)).split(/\r\n|\n/)
    const edges = transferEdges(file)
    // The first, the last, the largest, and every edge paid to Northern Health.
    const picks = new Set([edges[0], edges.at(-1), edges.reduce((a, b) => (b.amount > a.amount ? b : a)), ...edges.filter((edge) => edge.to === 'northern-health')])
    for (const edge of picks) {
      const line = lines[edge.row - 1]
      const [cells] = parseCsv(`${Array.from({ length: 16 }, (_, at) => `c${at}`).join(',')}\n${line}\n`).map((row) => Object.values(row))
      const clean = (text) => text.replace(/\s+/g, ' ').trim()
      assert.equal(clean(cells[0]), edge.toName, `${file.year} row ${edge.row}`)
      assert.equal(clean(cells[1]), edge.fromName, `${file.year} row ${edge.row}`)
      assert.equal(rawAmount(cells[2]), edge.amount, `${file.year} row ${edge.row}`)
      checked += 1
    }
  }
  assert.ok(checked >= 60, `only ${checked} rows checked`)
})

// ── Supplier schedules, from a fixture (research/finance/suppliers/ is collected by hand) ─────────

const INDEX_HEAD = 'payer_id,payer_as_printed,kind,period_label,period_start,period_end,document_title,document_url,schedule_title,pdf_page_first,pdf_page_last,threshold,basis,basis_stated,basis_wording,unit,rows,listed_total_as_printed,under_threshold_total_as_printed,grand_total_as_printed,parsed_total,reconciled,matched_rows,matched_total,method,checked,note'
const ROWS_HEAD = 'supplier_as_printed,amount,pdf_page,source_row,body_id,match_rule'
// The research's own entities, which every build needs: the Consolidated Revenue Fund pays
// research/finance/crf-suppliers/, and an entity (the City of Prince George) is paid in the transfers.
const ENTITIES_FILE = readFileSync(`${FINANCE}/suppliers/entities.csv`, 'utf8').trimEnd().split('\n')
const ENTITY_HEAD = ENTITIES_FILE[0]
const REAL_ENTITIES = ENTITIES_FILE.slice(1)
const fixture = ({ index, files, entities }) => {
  const dir = mkdtempSync(join(tmpdir(), 'money-suppliers-'))
  writeFileSync(join(dir, 'index.csv'), `${INDEX_HEAD}\n${index.join('\n')}\n`)
  writeFileSync(join(dir, 'entities.csv'), `${ENTITY_HEAD}\n${[...REAL_ENTITIES, ...(entities ?? [])].join('\n')}\n`)
  // The research's own decisions, and the fixture's: every row joined by decision must find its reason.
  writeFileSync(join(dir, 'alias-decisions.csv'), `${readFileSync(`${FINANCE}/suppliers/alias-decisions.csv`, 'utf8').trimEnd()}\nTOWN OF FIXTURE,,,fixture-town,Fixture: the town's name as printed.\nDepartment Of Lands,,,department-of-lands-and-works-1871,Fixture.\nMinistry Of Nowhere,,,ministry-of-nowhere-2099,Fixture.\nLegislative Assembly,northern-health,,legislative-assembly,Fixture.\n`)
  for (const [path, rows] of Object.entries(files)) {
    mkdirSync(join(dir, path.split('/')[0]), { recursive: true })
    writeFileSync(join(dir, `${path}.csv`), `${ROWS_HEAD}\n${rows.join('\n')}\n`)
  }
  return dir
}
const HEALTH = 'northern-health,NORTHERN HEALTH AUTHORITY,supplier-payment,2023-24,2023-04-01,2024-03-31,Fixture SOFI,https://example.org/sofi.pdf,Payments to suppliers,1,40,25000,cash,yes,Fixture: prepared on a cash basis,dollars,900,"$1,000,000",50000,"1,050,000",1000000,yes,2,150000.50,pdf text layer,2026-11-29,'
const TOWN = 'fixture-town,TOWN OF FIXTURE,supplier-payment,2024,2024-01-01,2024-12-31,Fixture Town SOFI,https://example.org/town.pdf,Schedule of payments,3,9,25000,cash,yes,Fixture: prepared on a cash basis,dollars,120,,,,400000,no,1,30000,pdf text layer,2026-11-29,No listed total is printed.'
const good = {
  index: [HEALTH, TOWN],
  entities: ['fixture-town,Town of Fixture,,municipality,local-government,name,12-31,https://example.org,Fixture register,https://example.org/register,'],
  files: {
    'northern-health/2023-24': ['BC Hydro,100000,4,112,bc-hydro,name', 'TOWN OF FIXTURE,50000.50,30,800,fixture-town,decision'],
    'fixture-town/2024': ['BC HYDRO AND POWER AUTHORITY,30000,5,12,bc-hydro,name']
  }
}

test('supplier schedules: placed in the fiscal year their period ends in, with their own label and coverage', () => {
  const dir = fixture(good)
  try {
    const { files, indexSource } = buildMoney({ suppliers: dir })
    const y2324 = JSON.parse(files.get('2023-24.json'))
    const y2425 = JSON.parse(files.get('2024-25.json'))
    const health = y2324.schedules.find((each) => each.id === 'suppliers:northern-health:2023-24')
    assert.equal(health.kind, 'supplier-payment')
    assert.equal(health.payer, 'northern-health')
    assert.deepEqual(health.period, { label: '2023-24', start: '2023-04-01', end: '2024-03-31' })
    assert.deepEqual(health.coverage, { rows: 900, total: 1000000, matchedRows: 2, matchedTotal: 150000.5, listedTotal: 1000000, underThresholdTotal: 50000, grandTotal: 1050000, reconciled: true })
    assert.deepEqual(health.source.pages, [1, 40])
    const edges = y2324.edges.filter((edge) => edge.schedule === health.id)
    assert.deepEqual(edges.map((edge) => [edge.from, edge.to, edge.amount, edge.page, edge.row, edge.fromJoin, edge.toJoin]), [
      ['northern-health', 'bc-hydro', 100000, 4, 112, 'schedule', 'name'],
      ['northern-health', 'fixture-town', 50000.5, 30, 800, 'schedule', 'decision']
    ])
    assert.deepEqual(y2324.nodes['fixture-town'], { name: 'Town of Fixture', type: 'entity', kind: 'municipality', control: 'local-government' })
    // A calendar-year schedule ending 31 December 2024 is in the 2024-25 file and keeps its label.
    const town = y2425.schedules.find((each) => each.id === 'suppliers:fixture-town:2024')
    assert.deepEqual(town.period, { label: '2024', start: '2024-01-01', end: '2024-12-31' })
    assert.equal(town.coverage.reconciled, false)
    assert.equal(town.coverage.listedTotal, null)
    assert.match(indexSource, /"fixture-town":\{"n":"Town of Fixture","t":"entity","k":"municipality","g":"local-government","l":"https:\/\/example\.org","sp":\[\["2024-25","2024-25"\]\],"sr":\[\["2023-24","2023-24"\]\]\}/)
  } finally { rmSync(dir, { recursive: true }) }
})

test('supplier schedules are validated hard', () => {
  const broken = {
    'an unknown body': { ...good, files: { ...good.files, 'fixture-town/2024': ['NOBODY LTD,30000,5,12,no-such-body,name'] } },
    'a repeated source row': { ...good, files: { ...good.files, 'northern-health/2023-24': ['BC Hydro,100000,4,112,bc-hydro,name', 'TOWN OF FIXTURE,50000.50,30,112,fixture-town,decision'] } },
    'a matched total that is not the rows': { ...good, index: [HEALTH.replace(',150000.50,', ',150001,'), TOWN] },
    'a matched count that is not the rows': { ...good, index: [HEALTH.replace(',yes,2,', ',yes,3,'), TOWN] },
    'reconciled with no equal total': { ...good, index: [HEALTH.replace('"$1,000,000"', '"$1,000,001"'), TOWN] },
    'an amount that is not a number': { ...good, files: { ...good.files, 'fixture-town/2024': ['BC HYDRO AND POWER AUTHORITY,about 30000,5,12,bc-hydro,name'] } },
    'an unknown payer': { ...good, entities: [] },
    'a missing schedule file': { ...good, files: { 'northern-health/2023-24': good.files['northern-health/2023-24'] } }
  }
  for (const [what, spec] of Object.entries(broken)) {
    const dir = fixture(spec)
    try { assert.throws(() => buildMoney({ suppliers: dir }), Error, what) } finally { rmSync(dir, { recursive: true }) }
  }
})

// A schedule of grants and contributions, printed beside the supplier schedule for the same period.
const TOWN_GRANTS = 'fixture-town,TOWN OF FIXTURE,grant,2024,2024-01-01,2024-12-31,Fixture Town SOFI,https://example.org/town.pdf,Grants,10,10,25000,cash,yes,Fixture: prepared on a cash basis,dollars,4,"200,000.00",1000.00,"201,000.00",200000.00,yes,1,75000.00,pdf text layer,2026-11-29,'

test('a grants schedule is its own kind: its own id, its real label, its own index list and roles', () => {
  const dir = fixture({ ...good, index: [HEALTH, TOWN, TOWN_GRANTS], files: { ...good.files, 'fixture-town/2024-grants': ['BC HYDRO AND POWER AUTHORITY,75000.00,10,3,bc-hydro,name'] } })
  try {
    const { files, indexSource } = buildMoney({ suppliers: dir })
    const y2425 = JSON.parse(files.get('2024-25.json'))
    const grants = y2425.schedules.find((each) => each.id === 'grants:fixture-town:2024')
    assert.equal(grants.kind, 'grant')
    assert.deepEqual(grants.period, { label: '2024', start: '2024-01-01', end: '2024-12-31' })
    assert.equal(grants.cents, true)
    assert.deepEqual(grants.coverage, { rows: 4, total: 200000, matchedRows: 1, matchedTotal: 75000, listedTotal: 200000, underThresholdTotal: 1000, grandTotal: 201000, reconciled: true })
    // The supplier schedule for the same payer and period stays a separate schedule, after which the grants come.
    const ids = y2425.schedules.map((each) => each.id)
    assert.ok(ids.indexOf('suppliers:fixture-town:2024') < ids.indexOf('grants:fixture-town:2024'))
    assert.equal(y2425.schedules.find((each) => each.id === 'suppliers:fixture-town:2024').cents, undefined)
    assert.deepEqual(y2425.edges.filter((edge) => edge.schedule === grants.id).map((edge) => [edge.from, edge.to, edge.amount, edge.page, edge.row]), [['fixture-town', 'bc-hydro', 75000, 10, 3]])
    assert.match(indexSource, /"fixture-town":\{"n":"Town of Fixture","t":"entity","k":"municipality","g":"local-government","l":"https:\/\/example\.org","gp":\[\["2024-25","2024-25"\]\],"sp":\[\["2024-25","2024-25"\]\],"sr":\[\["2023-24","2023-24"\]\]\}/)
    assert.match(indexSource, /"grant":\[\{"id":"grants:fixture-town:2024","payer":"fixture-town","label":"2024"/)
  } finally { rmSync(dir, { recursive: true }) }
})

test('schedule kinds, labels, periods and printed totals are validated', () => {
  const grantsFile = { ...good.files, 'fixture-town/2024-grants': ['BC HYDRO AND POWER AUTHORITY,75000.00,10,3,bc-hydro,name'] }
  const broken = {
    'not one of': { index: [HEALTH, TOWN.replace(',supplier-payment,', ',grants,')] },
    "a grants schedule says so in kind": { index: [HEALTH, TOWN, TOWN_GRANTS.replace(',grant,2024,', ',supplier-payment,2024-grants,')], files: { ...good.files, 'fixture-town/2024-grants': grantsFile['fixture-town/2024-grants'] } },
    overlaps: { index: [HEALTH, TOWN, TOWN.replace(',2024,2024-01-01,2024-12-31,', ',2024b,2024-06-01,2025-05-31,')], files: { ...good.files, 'fixture-town/2024b': good.files['fixture-town/2024'] } },
    'reconciled is no, but': { index: [HEALTH, TOWN, TOWN_GRANTS.replace(',yes,1,', ',no,1,').replace(/,$/, ',A note.')], files: grantsFile },
    'do not add to the printed grand total': { index: [HEALTH.replace('"1,050,000"', '"1,050,001"'), TOWN] },
    'more matched rows than rows': { index: [HEALTH.replace(',900,', ',1,'), TOWN] }
  }
  for (const [what, spec] of Object.entries(broken)) {
    const dir = fixture({ ...good, ...spec })
    try { assert.throws(() => buildMoney({ suppliers: dir }), new RegExp(what), what) } finally { rmSync(dir, { recursive: true }) }
  }
  // Printed totals that do not add are accepted when the note says so in those words.
  const noted = fixture({ ...good, index: [HEALTH.replace('"1,050,000"', '"1,050,001"').replace(/,$/, ',The printed totals do not add: $1 apart as printed.'), TOWN] })
  try { assert.doesNotThrow(() => buildMoney({ suppliers: noted })) } finally { rmSync(noted, { recursive: true }) }
})

test('the collected grants schedules are kind grant, with their real labels, never supplier payments', () => {
  const file = years.find((each) => each.year === '2024-25')
  const grants = file.schedules.filter((each) => each.kind === 'grant')
  assert.deepEqual(grants.map((each) => [each.id, each.period.label]), [['grants:city-of-prince-george:2024', '2024'], ['grants:regional-district-fraser-fort-george:2024', '2024'], ['grants:university-of-northern-bc:2024-25', '2024-25']])
  for (const schedule of file.schedules) assert.doesNotMatch(schedule.period.label, /grants/, schedule.id)
  assert.ok(file.schedules.filter((each) => each.kind === 'supplier-payment').every((each) => !/grant/i.test(each.title)))
  // UNBC and the City print dollars and cents; the Regional District prints whole dollars.
  assert.deepEqual(Object.fromEntries(grants.map((each) => [each.id, each.cents === true])), {
    'grants:city-of-prince-george:2024': true, 'grants:regional-district-fraser-fort-george:2024': false, 'grants:university-of-northern-bc:2024-25': true
  })
  // Every edge of a grants schedule is a grant: no supplier-payment edge points to it. Nine: the City's
  // four (with the Prince George Public Library) and UNBC's two, and the Regional District's three to
  // the two public library associations and the Village of Valemount, which were outside the site's
  // identities before 30 November 2026.
  const ids = new Set(grants.map((each) => each.id))
  assert.equal(file.edges.filter((edge) => ids.has(edge.schedule)).length, 9)
  assert.deepEqual(file.edges.filter((edge) => edge.schedule === 'grants:regional-district-fraser-fort-george:2024').map((edge) => edge.to).sort(),
    ['mcbride-public-library-association', 'valemount-public-library', 'village-of-valemount'])
})

test('no suppliers folders: the transfers alone', () => {
  const dir = mkdtempSync(join(tmpdir(), 'money-none-'))
  try {
    const { files } = buildMoney({ suppliers: join(dir, 'absent'), crf: join(dir, 'absent-crf') })
    assert.equal(files.size, totals.length)
    for (const text of files.values()) assert.ok(JSON.parse(text).schedules.every((schedule) => schedule.kind === 'transfer'))
  } finally { rmSync(dir, { recursive: true }) }
})

test('the transfers are validated hard: repeated rows, totals that disagree, and an undecided payer', () => {
  const copy = (edit) => {
    const dir = mkdtempSync(join(tmpdir(), 'money-transfers-'))
    mkdirSync(join(dir, 'transfers'))
    for (const name of readdirSync(`${FINANCE}/transfers`)) writeFileSync(join(dir, 'transfers', name), readFileSync(`${FINANCE}/transfers/${name}`, 'utf8'))
    // The shared decisions too: a transfer joined by one finds its reason there.
    writeFileSync(join(dir, 'identity-decisions.csv'), readFileSync(`${FINANCE}/identity-decisions.csv`, 'utf8'))
    edit((name, change) => writeFileSync(join(dir, 'transfers', name), change(readFileSync(join(dir, 'transfers', name), 'utf8'))))
    return dir
  }
  const broken = {
    'a repeated source row': (edit) => edit('fye2025.csv', (text) => { const lines = text.split('\n'); const row = lines[2].split(',').at(-1); lines[1] = lines[1].replace(/,\d+$/, `,${row}`); return lines.join('\n') }),
    'a matched total that is not totals.csv': (edit) => edit('totals.csv', (text) => text.replace(/^(2025,\d+,\d+,\d+,)(\d+)/m, (_, head, total) => `${head}${Number(total) + 1}`)),
    'payer totals that do not add to totals.csv': (edit) => edit('payer-totals.csv', (text) => text.replace(/^(2025,Health,\d+,)(\d+)/m, (_, head, total) => `${head}${Number(total) + 1}`)),
    'a payer with no decision': (edit) => edit('payer-ids.csv', (text) => text.split('\n').filter((line) => !line.startsWith('Other Appropriations')).join('\n')),
    'a decision that matches nothing': (edit) => edit('payer-ids.csv', (text) => `${text}Ministry of Nowhere,2025,,No such payer.\n`)
  }
  for (const [what, change] of Object.entries(broken)) {
    const dir = copy(change)
    try { assert.throws(() => buildMoney({ finance: dir }), Error, what) } finally { rmSync(dir, { recursive: true }) }
  }
  const dir = copy(() => {})
  try { assert.doesNotThrow(() => buildMoney({ finance: dir })) } finally { rmSync(dir, { recursive: true }) }
})

// ── The Province's Other Supplier Payments (research/finance/crf-suppliers/) ──────────────────────

const crfTotals = table('crf-suppliers/totals.csv')
const crfSummary = new Map(table('crf-suppliers/summary.csv').map((row) => [Number(row.fye), row]))
const crfOf = (file) => file.schedules.find((schedule) => schedule.id === `crf-suppliers:${file.year}`)
const crfEdges = (file) => file.edges.filter((edge) => edge.schedule === `crf-suppliers:${file.year}`)
// A spelling as transfers_common.payee_key reduces it, for the hand lists.
const payeeKey = (name) => name.toUpperCase().replace(/[’`]/g, "'").replace(/[.'"]/g, '').replace(/&/g, ' AND ')
  .replace(/\bBRITISH COLUMBIA\b/g, 'BC').replace(/\bB C\b/g, 'BC').replace(/[^A-Z0-9]+/g, ' ').trim()
  .replace(/^THE |\sTHE$/g, '').replace(/\s+/g, ' ').trim()

test('one Other Supplier Payments schedule a year, paid by the fund as a whole, never by a ministry', () => {
  assert.deepEqual(crfTotals.map((row) => Number(row.fye)), Array.from({ length: 20 }, (_, at) => 2007 + at))
  for (const file of years) {
    const schedule = crfOf(file)
    assert.ok(schedule, file.year)
    assert.equal(schedule.kind, 'supplier-payment')
    assert.equal(schedule.payer, CRF_PAYER)
    assert.equal(schedule.payers, undefined, 'no per-ministry payers: the files name none')
    assert.deepEqual(schedule.period, { label: file.year, ...file.period })
    assert.equal(schedule.locator, 'row')
    assert.deepEqual(file.nodes[CRF_PAYER], { name: 'Consolidated Revenue Fund of British Columbia', type: 'entity', kind: 'provincial-fund', control: 'province' })
    for (const edge of crfEdges(file)) {
      assert.equal(edge.from, CRF_PAYER)
      assert.equal(edge.fromJoin, 'schedule')
      assert.equal(edge.page, undefined)
    }
    // Schedule ids are distinct across the three kinds of schedule.
    const ids = file.schedules.map((each) => each.id)
    assert.equal(new Set(ids).size, ids.length)
    for (const id of ids) assert.match(id, /^(transfers:\d{4}-\d{2}|crf-suppliers:\d{4}-\d{2}|(suppliers|grants):[a-z0-9-]+:[^:]+)$/)
  }
  // The 2024-25 workbook is labelled CSV in the catalogue but is an Excel file.
  assert.equal(crfOf(years.find((file) => file.year === '2024-25')).source.format, 'xlsx')
})

test('every CRF supplier edge is a row of the research file, and every research row an edge', () => {
  for (const file of years) {
    const fye = fyeOf(file.year)
    const rows = table(`crf-suppliers/fye${fye}.csv`)
    const bySourceRow = new Map(rows.map((row) => [Number(row.source_row), row]))
    assert.equal(bySourceRow.size, rows.length, `FYE ${fye}: a source row repeats`)
    const edges = crfEdges(file)
    assert.equal(edges.length, rows.length, file.year)
    for (const edge of edges) {
      const row = bySourceRow.get(edge.row)
      assert.ok(row, `${file.year} row ${edge.row}`)
      assert.deepEqual([edge.toName, edge.amount, edge.to, edge.toJoin], [row.supplier_as_printed, Number(row.amount), row.body_id, row.match_rule])
      assert.doesNotMatch(edge.toName, PERSON)
      // A matched body stood during the fiscal year.
      assert.ok(standsDuring(edge.to, file.period.start, file.period.end), `${file.year}: ${edge.to}`)
    }
  }
})

test('each CRF schedule’s coverage is totals.csv, and the Public Accounts’ printed totals are summary.csv', () => {
  for (const file of years) {
    const fye = fyeOf(file.year)
    const row = crfTotals.find((each) => Number(each.fye) === fye)
    const printed = crfSummary.get(fye)
    const schedule = crfOf(file)
    const { coverage } = schedule
    assert.deepEqual(
      [coverage.rows, coverage.total, coverage.matchedRows, coverage.matchedTotal, coverage.recipients, coverage.aggregateRows, coverage.aggregateTotal],
      ['rows', 'total', 'matched_rows', 'matched_total', 'bodies', 'aggregate_rows', 'aggregate_total'].map((key) => Number(row[key])), file.year)
    const edges = crfEdges(file)
    assert.equal(edges.reduce((sum, edge) => sum + edge.amount, 0), coverage.matchedTotal)
    assert.equal(new Set(edges.map((edge) => edge.to)).size, coverage.recipients)
    assert.deepEqual(coverage.printed, {
      unit: 'thousands', listed: Number(printed.listed_thousands), underThreshold: Number(printed.under_threshold_thousands),
      benefitsTransfer: Number(printed.benefits_transfer_thousands), total: Number(printed.schedule_total_thousands)
    })
    assert.equal(coverage.printed.listed + coverage.printed.underThreshold + coverage.printed.benefitsTransfer, coverage.printed.total)
    assert.equal(coverage.reconciled, Math.round(coverage.total / 1000) === coverage.printed.listed)
    assert.equal(coverage.reconciled, row.reconciled === 'yes')
    if (!coverage.reconciled) assert.ok(schedule.note, `${file.year}: not reconciled and no note`)
    assert.equal(schedule.source.url, row.source_url)
    assert.equal(schedule.source.publication.url, printed.document_url)
  }
  // Sixteen of the twenty years reconcile to the printed thousand; the notes explain the other four.
  assert.deepEqual(crfTotals.filter((row) => row.reconciled === 'no').map((row) => Number(row.fye)), [2019, 2024, 2025, 2026])
})

test('aggregate lines and kept-out decisions are never edges', () => {
  const aggregate = new Set(table('crf-suppliers/aggregate-lines.csv').map((row) => row.payee_key))
  const keptOut = new Set(table('crf-suppliers/alias-decisions.csv').filter((row) => !row.body_id).map((row) => row.payee_key))
  for (const key of aggregate) assert.equal(payeeKey(key), key, key)
  for (const file of years) {
    for (const edge of crfEdges(file)) {
      assert.ok(!aggregate.has(payeeKey(edge.toName)), `${file.year}: ${edge.toName}`)
      assert.ok(!keptOut.has(payeeKey(edge.toName)), `${file.year}: ${edge.toName}`)
    }
  }
})

test('the index lists each CRF schedule with its coverage', () => {
  for (const entry of MONEY_YEARS.filter((each) => years.some((file) => file.year === each.year))) {
    const crfEntry = entry.supplierPayment.find((each) => each.id === `crf-suppliers:${entry.year}`)
    const schedule = crfOf(years.find((file) => file.year === entry.year))
    assert.deepEqual(crfEntry, {
      id: schedule.id, payer: CRF_PAYER, label: entry.year, start: entry.start, end: entry.end,
      rows: schedule.coverage.rows, total: schedule.coverage.total, matchedRows: schedule.coverage.matchedRows,
      matchedTotal: schedule.coverage.matchedTotal, reconciled: schedule.coverage.reconciled
    })
  }
  assert.deepEqual(MONEY_NODES[CRF_PAYER].sp, [['2006-07', '2025-26']])
})

// ── The raw catalogue files, when they are in the cache ──────────────────────────────────────────

const CRF_CACHE = `${FINANCE}/cache/crf-suppliers`
const crfRaw = (fye) => {
  const path = join(CRF_CACHE, basename(crfTotals.find((row) => Number(row.fye) === fye).source_url))
  return existsSync(path) ? path : null
}

test('spot check: the catalogue file’s row holds the CRF edge’s supplier and amount', { skip: !existsSync(CRF_CACHE) && 'the raw files are not in research/finance/cache/crf-suppliers' }, () => {
  let checked = 0
  for (const file of years) {
    const path = crfRaw(fyeOf(file.year))
    if (!path) continue
    const edges = crfEdges(file)
    const picks = [...new Set([edges[0], edges.at(-1), edges.reduce((a, b) => (b.amount > a.amount ? b : a)), ...edges.filter((edge) => edge.to === 'bc-hydro' || edge.to === 'northern-health')])]
    let cells
    if (readFileSync(path).subarray(0, 4).toString('latin1') === 'PK\x03\x04') {
      // The workbook (FYE 2025) is read by the research script's own reader, in an isolated Python.
      const script = `import sys, json; sys.path.insert(0, 'research/finance/scripts'); import build_crf_suppliers as b; print(json.dumps({r: [n, a] for n, a, r in b.read(sys.argv[1])['rows']}))`
      const result = spawnSync('python3', ['-I', '-c', script, path], { encoding: 'utf8' })
      if (result.status !== 0) continue
      const rows = JSON.parse(result.stdout)
      cells = (row) => rows[row]
    } else {
      const lines = decode(readFileSync(path)).split(/\r\n|\n/)
      cells = (row) => {
        const [values] = parseCsv(`a,b,c,d,e\n${lines[row - 1]}\n`).map((each) => Object.values(each))
        return [values[0], rawAmount(values[1])]
      }
    }
    for (const edge of picks) {
      const [name, amount] = cells(edge.row)
      assert.equal(name.replace(/\s+/g, ' ').trim(), edge.toName, `${file.year} row ${edge.row}`)
      assert.equal(amount, edge.amount, `${file.year} row ${edge.row}`)
      checked += 1
    }
  }
  assert.ok(checked >= 60, `only ${checked} rows checked`)
})

// ── Failure cases, from copies of the research in a temporary folder ─────────────────────────────

const crfCopy = (edit) => {
  const dir = mkdtempSync(join(tmpdir(), 'money-crf-'))
  for (const name of readdirSync(`${FINANCE}/crf-suppliers`)) writeFileSync(join(dir, name), readFileSync(`${FINANCE}/crf-suppliers/${name}`, 'utf8'))
  edit((name, change) => writeFileSync(join(dir, name), change(readFileSync(join(dir, name), 'utf8'))))
  return dir
}

test('the CRF schedules are validated hard', () => {
  const suppliers = fixture({ index: [], files: {} })
  const firstRow = (text) => text.split('\n')[1]
  const broken = {
    'source_row twice': (edit) => edit('fye2026.csv', (text) => { const lines = text.split('\n'); lines[2] = lines[2].replace(/,\d+$/, `,${lines[1].split(',').at(-1)}`); return lines.join('\n') }),
    'does not add to totals.csv': (edit) => edit('fye2026.csv', (text) => text.replace(firstRow(text), firstRow(text).replace(/^(\d+,(?:"[^"]*"|[^,]*),)(\d+)/, (_, head, amount) => `${head}${Number(amount) + 1}`))),
    'does not stand in 2025-26': (edit) => edit('fye2026.csv', (text) => text.replace(firstRow(text), firstRow(text).replace(/,[a-z0-9-]+,(name|decision|school-district),/, ',bc-buildings-corporation,name,'))),
    'reconciled is': (edit) => edit('totals.csv', (text) => text.replace(/^(2007,.*),yes$/m, '$1,no')),
    'no note says why': (edit) => edit('summary.csv', (text) => text.replace(/^(2019,(?:[^,]*,){6}).*$/m, '$1')),
    'do not add to the printed total': (edit) => edit('summary.csv', (text) => text.replace(/^(2007,[^,]*,7,)6153386,/m, '$16153387,'))
  }
  try {
    for (const [what, change] of Object.entries(broken)) {
      const dir = crfCopy(change)
      try { assert.throws(() => buildMoney({ suppliers, crf: dir }), new RegExp(what), what) } finally { rmSync(dir, { recursive: true }) }
    }
    const dir = crfCopy(() => {})
    try {
      assert.doesNotThrow(() => buildMoney({ suppliers, crf: dir }))
      // Without the fund's entity the schedules have no payer.
      const bare = mkdtempSync(join(tmpdir(), 'money-bare-'))
      writeFileSync(join(bare, 'entities.csv'), `${ENTITY_HEAD}\n${REAL_ENTITIES.filter((line) => !line.startsWith(`${CRF_PAYER},`)).join('\n')}\n`)
      try { assert.throws(() => buildMoney({ suppliers: bare, crf: dir }), /needs consolidated-revenue-fund/) } finally { rmSync(bare, { recursive: true }) }
    } finally { rmSync(dir, { recursive: true }) }
  } finally { rmSync(suppliers, { recursive: true }) }
})

// ── A ministry or office as a supplier's payee (contract addendum, item 2) ───────────────────────

test('a supplier row may name a ministry episode or office standing in the period, joined by decision', () => {
  const withPayees = (rows) => ({
    ...good,
    index: [HEALTH.replace(',yes,2,150000.50,', `,yes,${rows.length},${rows.reduce((sum, row) => sum + Number(row.split(',')[1]), 0)},`), TOWN],
    files: { ...good.files, 'northern-health/2023-24': rows }
  })
  const dir = fixture(withPayees([
    'Ministry Of Citizen\'s Services,17239722,35,700,ministry-of-citizens-services-2017,decision',
    'Legislative Assembly,30000,20,500,legislative-assembly,decision',
    'BC Hydro,100000,4,112,bc-hydro,name'
  ]))
  try {
    const y2324 = JSON.parse(buildMoney({ suppliers: dir }).files.get('2023-24.json'))
    const edges = y2324.edges.filter((edge) => edge.schedule === 'suppliers:northern-health:2023-24')
    assert.deepEqual(edges.map((edge) => [edge.to, edge.toJoin]), [['ministry-of-citizens-services-2017', 'decision'], ['bc-hydro', 'name'], ['legislative-assembly', 'decision']])
    assert.deepEqual(y2324.nodes['ministry-of-citizens-services-2017'], { name: EPISODES.get('ministry-of-citizens-services-2017').name, type: 'ministry' })
    assert.deepEqual(y2324.nodes['legislative-assembly'], { name: 'Legislative Assembly of British Columbia', type: 'office' })
  } finally { rmSync(dir, { recursive: true }) }
  const broken = {
    'does not stand in the period': ['Department Of Lands,30000,5,12,department-of-lands-and-works-1871,decision'],
    'only by a decision': ['Ministry Of Citizen\'s Services,30000,5,12,ministry-of-citizens-services-2017,name'],
    'not a site body, entity, ministry episode or office': ['Ministry Of Nowhere,30000,5,12,ministry-of-nowhere-2099,decision']
  }
  for (const [what, rows] of Object.entries(broken)) {
    const spec = withPayees(rows)
    const bad = fixture(spec)
    try { assert.throws(() => buildMoney({ suppliers: bad }), new RegExp(what), what) } finally { rmSync(bad, { recursive: true }) }
  }
})

test('the README\'s table of collected schedules is what suppliers/index.csv gives', () => {
  const result = spawnSync('python3', ['-I', 'research/finance/scripts/readme_schedules.py', 'research/finance', '--check'], { encoding: 'utf8' })
  assert.equal(result.status, 0, result.stderr)
})
