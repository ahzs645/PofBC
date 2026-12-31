import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { gunzipSync } from 'node:zlib'
import checks from '../../research/grants/portal-checks.json' with { type: 'json' }
import review from '../../research/grants/federal-check.json' with { type: 'json' }
import moneyNames from './money.generated.json' with { type: 'json' }
import { catalogue, DEPARTMENTS, grantCsv, grantId, historyNotes, KINDS, operatingName,
  otherPublisher, portalUrl, projectName, readFilters, SECTORS, SOURCE, YEARS } from './grants.js'
import { GRANT_PLACE_KEYS, grantPlace } from './grantPlace.js'
import { bodyFor, grantsFor, profileFor, RECIPIENTS } from './recipients.js'
import { grantsAtMoney, moneyFor } from './moneyLinks.js'

const data = name => JSON.parse(gunzipSync(readFileSync(new URL('../../public/grants/' + name + '.json.gzip', import.meta.url))))
const rows = data('index')
const index = catalogue(rows)
const floodId = 'aafc-aac:235-2021-2022-Q4-00107'
const flood = index.find(floodId).row

test('one searchable row per department and reference, latest on file, in six recipient categories', () => {
  assert.equal(rows.length, 102891)
  assert.equal(new Set(rows.map(grantId)).size, rows.length)
  assert.equal(rows[0].start, SOURCE.lastStart)
  assert.equal(rows.at(-1).start, SOURCE.firstStart)
  assert.equal(rows.filter(row => row.start > SOURCE.captured).length, 1)
  assert.equal(rows.filter(row => row.amendment > 0).length, 40965)
  assert.deepEqual(Object.keys(SECTORS).sort(), ['A', 'F', 'G', 'I', 'N', 'S'])
  for (const [kind, count] of Object.entries({ G: 28954, C: 73862, O: 75 })) {
    assert.equal(rows.filter(r => r.kind === kind).length, count)
  }
  assert.equal(Object.keys(DEPARTMENTS).length, 49)
  assert.ok(rows.every(row => row.ref && row.recipient && DEPARTMENTS[row.department] &&
    SECTORS[row.sector] && KINDS[row.kind] && YEARS.includes(row.start.slice(0, 4)) &&
    Number.isSafeInteger(row.cents) && Number.isInteger(row.amendment) && row.amendment >= 0))
  // Postal codes, business numbers and addresses are deliberately absent from the schema.
  assert.deepEqual(Object.keys(flood).sort(), ['agreement', 'amendment', 'cents', 'city', 'department', 'kind',
    'program', 'recipient', 'recordCount', 'ref', 'sector', 'start', 'title'])
})

test('all details agree with the directory, including signed cents and every available version', () => {
  const lookup = new Map(rows.map(row => [grantId(row), row]))
  const ids = new Set()
  let entries = 0
  let currencyFlags = 0
  let paired = 0
  let missingOriginal = 0
  for (const code of Object.keys(DEPARTMENTS)) {
    for (const [ref, detail] of Object.entries(data(code))) {
      const key = code + ':' + ref
      const row = lookup.get(key)
      assert.ok(row, key)
      lookup.delete(key)
      assert.ok(detail.ids.length && detail.history.length, key)
      assert.equal(row.recordCount ?? 1, detail.ids.length, key)
      assert.deepEqual(Object.keys(detail).filter(k => k !== 'repeated').sort(), ['currency', 'description', 'history', 'ids', 'notes', 'results'])
      assert.equal(Boolean(detail.repeated), Boolean(otherPublisher(row)), key)
      if (detail.repeated) paired++
      for (const id of detail.ids) {
        assert.match(id, /^rec-[a-f0-9]{24}$/)
        assert.equal(ids.has(id), false, key)
        ids.add(id)
      }
      if (detail.currency === 'FX') currencyFlags++
      else assert.equal(detail.currency, 'CAD')
      let preceding = -1
      for (const [n, , , , cents] of detail.history) {
        assert.ok(Number.isInteger(n) && n > preceding && Number.isSafeInteger(cents), key)
        preceding = n
        entries++
      }
      if (detail.history[0][0] > 0) missingOriginal++
      const [amendment, , start, , cents] = detail.history.at(-1)
      assert.equal(row.amendment, amendment, key)
      assert.equal(row.start, start, key)
      assert.equal(row.cents, cents, key)
    }
  }
  assert.equal(lookup.size, 0)
  assert.equal(ids.size, 103631)
  assert.equal(entries, 113569)
  assert.equal(entries, review.matchedVersions)
  assert.equal(currencyFlags, 2451)
  assert.equal(paired, 297)
  assert.equal(missingOriginal, 32442)
})

test('source filters distinguish several CanOpener rows from two federal publishers', async () => {
  const multiple = index.search({ sources: 'multiple' }, '').results
  assert.equal(multiple.length, 641)
  assert.equal(multiple.filter(row => row.recordCount === 2).length, 568)
  assert.equal(multiple.reduce((sum, row) => sum + row.recordCount - 1, 0), 740)
  assert.deepEqual(index.search({ sources: 'multiple' }, flood.ref).results, [flood])
  assert.equal(index.search({ sources: 'paired' }, flood.ref).results.length, 0)
  assert.equal(index.search({ sources: 'paired' }, '').results.length, 297)
  const csv = await grantCsv([flood]).text()
  assert.ok(csv.includes('"CanOpener records"') && csv.includes('"' + SOURCE.release + '",2,'))
})

test('a filing under two federal publishers is found from either one and counted once', async () => {
  assert.equal(review.release, SOURCE.release)
  assert.equal(review.resource, SOURCE.resource)
  assert.equal(review.matchedReferences, rows.length)
  assert.deepEqual(review.checkedTextFields, ['recipient_legal_name', 'recipient_city', 'agreement_number',
    'prog_name_en', 'agreement_title_en', 'recipient_operating_name'])
  assert.equal(review.bcDepartmentReferences - review.latestOutsideBC - review.latestOutsideCategories -
    Object.keys(review.alternateDepartments).length, rows.length)
  const row = index.find('pacifican:GC-WD-DEO-2021-2022-Q2-106').row
  assert.equal(otherPublisher(row), 'wd-deo')
  assert.equal(index.search({}, row.ref).results.length, 1)
  for (const department of [row.department, otherPublisher(row)]) {
    assert.deepEqual(index.search({ department }, row.ref).results.map(grantId), [grantId(row)])
    assert.ok((await grantCsv([row]).text()).includes(portalUrl(row, department)))
  }
  // Same reference number, unrelated disclosures by two departments.
  assert.equal(index.search({}, '001-2024-2025-Q1-00010').results.length, 2)
  const history = data('esdc-edsc')['141-2018-2019-Q4-02887'].history
  assert.deepEqual(history.map(v => v[0]), [0, 1, 2])
})

test('the 65 federal portal comparisons cover every publisher and agree to the cent', () => {
  const sampled = Object.entries(checks.records)
  assert.equal(sampled.length, 65)
  const byId = new Map(rows.map(row => [grantId(row), row]))
  assert.deepEqual(new Set(sampled.map(([id]) => id.split(':')[0])), new Set(Object.keys(DEPARTMENTS)))
  for (const [id, { start, cad }] of sampled) {
    const row = byId.get(id)
    assert.ok(row, id)
    assert.equal(row.start, start, id)
    assert.equal(row.cents, Number(cad.replace('.', '')), id)
    const url = new URL(portalUrl(row))
    assert.equal(url.origin, 'https://search.open.canada.ca')
    assert.equal(decodeURIComponent(url.pathname), '/grants/record/' + [row.department, row.ref, 'current'].join(','))
    assert.equal(url.search + url.hash, '')
  }
})

test('the flood recovery reference counts once despite two CanOpener records and four reported versions', () => {
  const { ids, history } = data('aafc-aac')[flood.ref]
  assert.deepEqual(ids, ['rec-fa015e58739b73a7a1fba3c5', 'rec-f2fca04a93364e2832a2713a'])
  assert.deepEqual(history.map(v => v[0]), [0, 1, 2, 3])
  assert.equal(history[0][3], '2024-06-30')
  assert.equal(history.at(-1)[3], '2025-03-31')
  assert.ok(history.every(v => v[4] === 12000000000))
  assert.deepEqual(historyNotes(history), [])
  assert.equal(flood.cents, 12000000000)
  assert.equal(flood.amendment, 3)
  assert.equal(index.search({}, '  ' + flood.ref.toLowerCase()).results.length, 1)
  assert.equal(index.find('unknown:invalid'), null)
  assert.equal(portalUrl(flood), 'https://search.open.canada.ca/grants/record/aafc-aac%2C235-2021-2022-Q4-00107%2Ccurrent')
})

test('reused agreement numbers are leads, distinct references stay separate', () => {
  const { results } = index.search({ department: 'hc-sc', agreement: '2324-HQ-000049' }, '')
  assert.equal(results.length, 3)
  assert.equal(index.find(grantId(results[0])).sameNumber, 3)
  assert.equal(index.find(grantId(rows.find(r => !r.agreement))).sameNumber, 0)
  assert.equal(index.find(grantId(rows.find(r => r.agreement === '0'))).sameNumber, 0)
  assert.equal(historyNotes([[0], [1], [1]]).length, 1)
  assert.match(historyNotes([[0], [3]]).join(' '), /amendment numbers are missing/)
  assert.equal(historyNotes([[1]]).length, 1)
  assert.equal(historyNotes([[3]]).length, 2)
})

test('profile links follow whole published names and leave other organizations alone', () => {
  const counts = {}
  for (const row of rows) {
    const key = bodyFor(row.recipient)
    if (key) counts[key] = (counts[key] || 0) + 1
  }
  assert.deepEqual(counts, Object.fromEntries(Object.entries(RECIPIENTS).map(([id, item]) => [id, item.count])))
  assert.equal(Object.keys(counts).filter(id => id.startsWith('nation:')).length, 141)
  assert.equal(Object.keys(counts).filter(id => id.startsWith('employer:')).length, 130)
  assert.equal(bodyFor('THE UNIVERSITY OF BRITISH COLUMBIA'), 'employer:university-of-bc')
  assert.equal(bodyFor('University of British Columbia Foundation'), undefined)
  assert.equal(bodyFor('Adams Lake Indian Band'), 'nation:adams-lake')
  assert.deepEqual(profileFor('nation:adams-lake'), { view: 'first-nations', nation: 'adams-lake' })
  assert.deepEqual(profileFor('employer:bc-hydro'), { view: 'salaries', employer: 'bc-hydro' })
  assert.deepEqual(grantsFor('employer:bc-hydro'), { view: 'grants', 'grant-body': 'employer:bc-hydro' })
  assert.equal(grantsFor('toString'), null)
  assert.equal(profileFor('nation:missing'), null)
  assert.equal(index.search({ body: 'employer:university-of-bc' }, '').results.length, 526)
  assert.equal(index.search({ recipient: 'province of british columbia' }, '').results.length, 34)
})

test('the appended operating name stays searchable and separate from the published title', async () => {
  const row = index.find('esdc-edsc:014-2025-2026-Q2-26585').row
  assert.equal(row.recipient, 'Byte Camp Education Society')
  assert.equal(operatingName(row), 'Byte Camp')
  assert.equal(row.title, 'Byte Camp - North Vancouver')
  assert.equal(index.find('esdc-edsc:141-2022-2023-Q2-15100').row.title, 'Harbour Authority of Pender Harbour')
  assert.equal(index.find('esdc-edsc:141-2022-2023-Q4-02351').row.title, 'Virtual and In-Person Connectivity')
  assert.equal(operatingName({ operating: 'n/a' }), '')
  assert.equal(projectName({ ...row, title: row.recipient }), row.program)
  assert.ok((await grantCsv([row]).text()).includes('"Byte Camp Education Society","Byte Camp"'))
  const sample = { ...row, operating: 'River Canyon' }
  assert.deepEqual(catalogue([sample]).search({}, 'river canyon').results, [sample])
})

test('money flows links use whole organization names and leave recurring ministries out', () => {
  assert.equal(Object.keys(moneyNames).length, 73)
  const names = new Set(rows.map(row => row.recipient.toLowerCase()))
  for (const [node, name] of Object.entries(moneyNames)) {
    assert.ok(names.has(name.toLowerCase()), node)
    assert.deepEqual(grantsAtMoney(node), { view: 'grants', 'grant-recipient': name })
    assert.deepEqual(moneyFor(name), { view: 'government', mode: 'money', node })
  }
  assert.equal(moneyFor('BRITISH COLUMBIA HYDRO AND POWER AUTHORITY').node, 'bc-hydro')
  assert.equal(moneyFor('Ministry of Education'), null)
  assert.equal(grantsAtMoney('missing'), null)
})

test('free text, counts, categories, values and dates compose without treating filters as totals', () => {
  const filters = { department: 'aafc-aac', sector: 'G', status: 'amended', value: '10000000', kind: 'C' }
  assert.deepEqual(index.search(filters, 'food security victoria flood recovery').results.map(grantId), [floodId])
  assert.equal(index.search({ ...filters, status: 'original' }, flood.ref).results.length, 0)
  assert.equal(index.search({}, '—').results.length, 0)
  const { counts, results } = index.search({ year: '2020' }, '')
  assert.equal(results.length, 22301)
  assert.equal(counts['2027'], 1)
  assert.equal(Object.values(counts).reduce((a, b) => a + b, 0), rows.length)
  assert.deepEqual(index.search({ ...filters, year: '2021' }, '').counts, index.search(filters, '').counts)
  assert.equal(index.search({ value: 'negative' }, '').results.length, 834)
  assert.equal(index.search({ value: 'zero' }, '').results.length, 902)
  assert.equal(index.search({ order: 'oldest' }, '').results[0].start, SOURCE.firstStart)
  const high = index.search({ order: 'highest' }, '').results
  const low = index.search({ order: 'lowest' }, '').results
  assert.ok(high[0].cents > 0 && low[0].cents < 0)
  assert.ok(high.every((row, i) => i === 0 || row.cents <= high[i - 1].cents))
  assert.equal(high.at(-1).cents, low[0].cents)
})

test('addresses round-trip literal references, spaces, plus signs and embedded punctuation', () => {
  const filters = { recipient: "A + B & O'Neill", year: '2022', department: 'aafc-aac', status: 'amended', sources: 'multiple', order: 'lowest' }
  const place = grantPlace(filters, 'Flood & recovery', floodId)
  assert.ok(Object.keys(place).every(key => ['view', 'q', ...GRANT_PLACE_KEYS].includes(key)))
  const params = new URLSearchParams(new URLSearchParams(place).toString())
  assert.deepEqual(readFilters(params), filters)
  assert.equal(params.get('q'), 'Flood & recovery')
  assert.equal(params.get('grant'), floodId)
  assert.deepEqual(readFilters(new URLSearchParams('grant-order=constructor&grant-year=0&grant-status=bogus&grant-department=__proto__')), {})
  assert.deepEqual(grantPlace({ body: '' }, ' '), { view: 'grants' })
})

test('CSV covers all returned rows, preserves signed numeric values and quotes untrusted text', async () => {
  const row = { ...flood, recipient: '=abc,"one"', cents: -12345 }
  const csv = grantCsv(Array(1001).fill(row))
  assert.equal(csv.type, 'text/csv;charset=utf-8')
  const lines = (await csv.text()).trimEnd().split('\r\n')
  assert.equal(lines.length, 1002)
  assert.match(lines[0], /Agreement value \(CAD\)/)
  assert.match(lines[1], /"'=abc,""one"""/)
  assert.ok(lines[1].includes(',-123.45,') && lines[1].includes(portalUrl(row)))
  assert.ok(lines[1].includes(SOURCE.release) && lines[1].includes(SOURCE.licence))
  assert.equal(lines[1], lines.at(-1))
})
