import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { CURRENT_DISTRICTS, HISTORICAL_DISTRICTS, SCHOOL_DISTRICTS, DISTRICT_CONNECTIONS, districtById, districtForEmployer, districtHistory, connectionsOf, connectedDistrictIds, districtNameOn, searchDistricts, formatHistoryDate, formerDistrictId, establishmentLabel, primaryDistrictDesign, primaryDistrictLogo, districtSources } from './districts.js'
import { SCHOOL_IDENTITY_BODIES, SCHOOL_IDENTITY_SUBJECTS, SCHOOL_RELATED_BODIES } from './integration.js'

const root = fileURLToPath(new URL('../../', import.meta.url))
const file = (path) => readFileSync(new URL(`../../${path}`, import.meta.url))

test('the official roster has all 60 current districts and 60 distinct existing salary employers', () => {
  const roster = JSON.parse(file('research/education/school-districts/roster.json'))
  const employerFiles = new Set(execFileSync('git', ['ls-tree', '-r', '--name-only', 'HEAD', 'public/salaries/employers'], { cwd: root, encoding: 'utf8' }).trim().split('\n'))
  assert.equal(CURRENT_DISTRICTS.length, 60)
  assert.equal(new Set(CURRENT_DISTRICTS.map((district) => district.number)).size, 60)
  assert.deepEqual(CURRENT_DISTRICTS.map((district) => district.number), roster.districts.map((district) => district.number))
  assert.equal(new Set(CURRENT_DISTRICTS.map((district) => district.employerSlug)).size, 60)
  assert.equal(districtById(99), null, 'the provincial aggregate is not a school district')
  for (const district of CURRENT_DISTRICTS) {
    assert.ok(employerFiles.has(`public/salaries/employers/${district.employerSlug}.json.gzip`), district.employerSlug)
    assert.equal(districtForEmployer(district.employerSlug).id, district.id)
  }
  assert.equal(districtById(93).kind, 'francophone-school-district')
})

test('amalgamation edges use the effective order date, and historical identities resolve independently', () => {
  const mergers = CURRENT_DISTRICTS.filter((district) => district.events.some((event) => event.type === 'amalgamation' && event.date === '1996-12-02'))
  assert.equal(mergers.length, 15)
  assert.equal(new Set(SCHOOL_DISTRICTS.map((district) => district.id)).size, SCHOOL_DISTRICTS.length)
  const keys = new Set()
  for (const edge of DISTRICT_CONNECTIONS) {
    assert.ok(districtById(edge.from), edge.from)
    assert.ok(districtById(edge.to), edge.to)
    assert.notEqual(edge.from, edge.to)
    assert.notEqual(edge.type, 'order-made')
    assert.notEqual(edge.date, '1996-07-25', 'approval did not transfer the districts')
    const key = `${edge.from}:${edge.to}:${edge.date}`
    assert.ok(!keys.has(key), key); keys.add(key)
    assert.ok(connectionsOf(edge.to).predecessors.some((link) => link.from === edge.from))
    assert.ok(connectionsOf(edge.from).successors.some((link) => link.to === edge.to))
  }
  assert.deepEqual(connectionsOf('school-district-67').predecessors.map((link) => link.district.number).sort((a, b) => a - b), [15, 77])
  for (const district of HISTORICAL_DISTRICTS) assert.equal(district.employerSlug, undefined, 'predecessors do not inherit current payroll')
})

test('Portland Canal and the earlier Terrace joined SD88 before it became part of Coast Mountains', () => {
  const sd88 = districtById('former-school-district-88-terrace')
  assert.equal(sd88.current, false)
  assert.equal(sd88.established.date, '1968-01-01')
  assert.ok(sd88.established.sourceUrl.endsWith('/0296_1968#page=1'))
  assert.equal(districtNameOn(sd88, '1968-01-01'), 'Skeena-Cassiar')
  assert.equal(districtNameOn(sd88, '1975-01-01'), 'Terrace')
  assert.deepEqual(searchDistricts({ query: 'Skeena Cassiar', scope: 'all' }).map(({ id }) => id), [sd88.id])
  assert.deepEqual(sd88.events.filter(({ date }) => date === '1975-01-01')
    .map(({ type, sourceUrl }) => [type, sourceUrl.split('/').at(-1)]), [
    ['renamed', '2594_1974#page=1'], ['boundary-change', '2593_1974#page=1']
  ])
  const { predecessors, successors } = connectionsOf(sd88.id)
  assert.deepEqual(predecessors.map(({ from }) => from).sort(), ['former-school-district-51-portland-canal', 'former-school-district-53-terrace'])
  for (const { district: prior, date, sourceUrl } of predecessors) {
    assert.equal(prior.established.date, null)
    assert.equal(prior.ended.date, '1967-12-31')
    assert.ok(prior.ended.sourceUrl.endsWith(prior.number === 51 ? '/0891_1967#page=2' : '/0892_1967#page=2'))
    assert.equal(date, '1968-01-01')
    assert.ok(sourceUrl.endsWith('/0242_1968#page=1'))
    assert.deepEqual(connectionsOf(prior.id).successors.map(({ to }) => to), [sd88.id])
    assert.ok(!connectedDistrictIds(prior.id).has(districtById(prior.number).id))
    assert.ok(connectedDistrictIds(prior.id).has('school-district-82'))
  }
  assert.deepEqual(successors.map(({ to, date }) => [to, date]), [['school-district-82', '1996-12-02']])
  assert.deepEqual(connectionsOf('school-district-82').predecessors.map(({ district }) => district.number).sort(), [80, 88])
  assert.equal(districtById(51).name, 'Boundary')
  assert.equal(districtById(53).name, 'Okanagan Similkameen')
})

test('SD84 identifies seven former districts by name and keeps the financial statement alongside the creation minute', () => {
  const west = districtById(84)
  assert.equal(west.established.kind, 'legal-creation')
  assert.equal(west.established.date, '1965-01-01')
  assert.ok(west.established.sourceUrl.endsWith('/3562_1964#page=3'))
  assert.ok(west.events.some((e) => e.type === 'reported-establishment' && e.sourceUrl.endsWith('/sd84-sofi-2025.pdf') && e.date === west.established.date))
  assert.ok(west.events.some((e) => e.type === 'assets-transferred' && e.sourceUrl.endsWith('/0236_1965#page=1') && e.date === west.established.date))
  const links = connectionsOf(west.id).predecessors
  assert.deepEqual(links.map(({ district }) => [district.name, district.established.date]), [
    ['Amai', '1961-09-05'], ['Esperanza', '1945-08-17'], ['Fair Harbour', '1961-09-05'],
    ['Kyuquot', '1932-05-25'], ['Muchalat', '1953-10-21'], ['Tahsis River', '1946-11-12'], ['Zeballos', '1938-07-29']
  ])
  for (const { district, date } of links) {
    assert.equal(district.number, null)
    assert.equal(district.title, `${district.name} School District`)
    assert.equal(district.ended.date, '1964-12-31')
    assert.equal(date, '1965-01-01')
    assert.equal(district.assets.length, 0)
    assert.deepEqual(connectionsOf(district.id).successors.map(({ to }) => to), [west.id])
  }
  const hecate = searchDistricts({ scope: 'historical', query: 'Hecate Tahsis' })
  assert.deepEqual(hecate.map(({ name }) => name), ['Esperanza'])
  assert.equal(districtNameOn(hecate[0], '1946-11-11'), 'Hecate Tahsis')
  assert.equal(districtNameOn(hecate[0], '1946-11-12'), 'Esperanza')
})

test('the two partial amalgamations record both territorial links before the financial transfers', () => {
  for (const [old, end, joined, financial, order, destinations] of [
    ['8-slocan', '1970-08-31', '1970-09-01', '1971-01-01', '0492_1971', ['former-school-district-7-nelson', 'school-district-10']],
    ['67-ladysmith', '1972-06-30', '1972-07-01', '1973-01-01', '0033_1973', ['former-school-district-65-cowichan', 'school-district-68']]
  ]) {
    const former = districtById(`former-school-district-${old}`)
    const links = connectionsOf(former.id).successors
    assert.equal(former.ended.date, end)
    assert.equal(former.established.date, null)
    assert.deepEqual(links.map(({ to }) => to).sort(), destinations)
    for (const link of links) {
      assert.equal(link.type, 'partial-amalgamation')
      assert.equal(link.date, joined)
      assert.equal(link.financialDate, financial)
      assert.ok(link.sourceUrl.endsWith(`/${order}#page=1`))
    }
    for (const record of [former, ...links.map(({ district }) => district)]) {
      assert.ok(record.events.some((e) => e.type === 'assets-transferred' && e.date === financial && e.sourceUrl.endsWith(`/${order}#page=2`) && !e.predecessors.length))
    }
  }
  assert.equal(districtNameOn(districtById(68), '1972-07-01'), 'Nanaimo')
  assert.equal(districtById(10).established.date, '1946-04-10')
})

test('the earlier Kootenay Lake, Slocan, Cowichan and Kamloops connect through the right former districts', () => {
  const kaslo = districtById('former-school-district-86-creston-kaslo')
  assert.equal(kaslo.established.date, '1966-01-01')
  assert.ok(kaslo.established.sourceUrl.endsWith('/1382_1966#page=1'))
  assert.deepEqual(connectionsOf(kaslo.id).predecessors.map(({ from, date }) => [from, date]), [
    ['former-school-district-5-creston', '1966-01-01'], ['former-school-district-6-kootenay-lake', '1966-01-01']
  ])
  for (const { district, sourceUrl } of connectionsOf(kaslo.id).predecessors) {
    assert.equal(district.established.date, null)
    assert.equal(district.ended.date, '1965-12-31')
    assert.ok(district.ended.sourceUrl.endsWith(district.number === 5 ? '/3144_1965#page=2' : '/3145_1965#page=2'))
    assert.ok(sourceUrl.endsWith('/0219_1966#page=1'))
  }
  for (const [old, next] of [['7-nelson', 8], ['86-creston-kaslo', 8], ['24-kamloops', 73], ['65-cowichan', 79]]) {
    const links = connectionsOf(`former-school-district-${old}`)
    assert.ok(links.predecessors.length)
    assert.deepEqual(links.successors.map(({ to, date }) => [to, date]), [[`school-district-${next}`, '1996-12-02']])
  }
  assert.equal(districtById(6).name, 'Rocky Mountain')
  assert.equal(districtById(8).name, 'Kootenay Lake')
  assert.deepEqual(connectionsOf('school-district-8').predecessors.map(({ district }) => district.number).sort(), [7, 86])
})

test('earlier district numbers have separate records and transfers use the recipient name at the time', () => {
  for (const [old, to, name, date] of [
    ['25-barriere', 'former-school-district-24-kamloops', 'Kamloops', '1971-01-01'],
    ['79-ucluelet-tofino', 'school-district-70', 'Alberni', '1970-01-01'],
    ['82-chilcotin', 'school-district-27', 'Williams Lake', '1972-01-01'],
    ['83-portage-mountain', 'school-district-60', 'Peace River North', '1972-01-01']
  ]) {
    const former = districtById(`former-school-district-${old}`)
    assert.deepEqual(connectionsOf(former.id).successors.map((s) => [s.to, s.date, districtNameOn(s.district, s.date)]), [[to, date, name]])
    assert.equal(former.established.date, old === '79-ucluelet-tofino' ? '1953-04-02' : null)
    assert.equal(former.assets.length, 0)
    assert.notEqual(former.id, districtById(former.number)?.id)
  }
  assert.ok(districtById(27).events.some((e) => e.type === 'renamed' && e.date === '1974-01-01' && e.sourceUrl.endsWith('/2648_1973#page=1')))
  assert.ok(districtById(27).events.some((e) => e.type === 'name-observed' && e.date === '1974-03-22' && e.sourceUrl.endsWith('740322p.htm')))
})

test('the unattached school districts keep their own dates and their recipients’ names at the time', () => {
  for (const [name, first, last, joined, number, target] of [
    ['Bamfield', '1918-10-23', '1969-12-31', '1970-01-01', 70, 'Alberni'],
    ['Belmont Park', '1950-08-25', '1969-12-31', '1970-01-01', 62, 'Sooke'],
    ['University Hill', '1928-10-09', '1969-12-31', '1970-01-01', 39, 'Vancouver'],
    ['Comox Airport', '1952-09-05', '1969-08-31', '1969-09-01', 71, 'Courtenay']
  ]) {
    const results = searchDistricts({ scope: 'historical', query: name + ' Rural' })
    assert.equal(results.length, 1)
    const [former] = results
    assert.equal(former.number, null)
    assert.equal(former.established.date, first)
    assert.equal(former.ended.date, last)
    const [link] = connectionsOf(former.id).successors
    assert.equal(link.to, districtById(number).id)
    assert.equal(link.date, joined)
    assert.equal(districtNameOn(link.district, joined), target)
  }
  assert.equal(districtNameOn(districtById(71), '1995-11-16'), 'Comox Valley')
  const [hope] = searchDistricts({ scope: 'historical', query: 'Fraser Canyon' })
  assert.equal(districtNameOn(hope, '1969-12-31'), 'Fraser Canyon')
  assert.equal(districtNameOn(hope, '1970-01-01'), 'Hope')
})

test('Alberni received assets from Sarita River before either 1970 merger', () => {
  const links = connectionsOf(districtById(70).id).predecessors
  assert.deepEqual(links.filter(e => e.type === 'amalgamation').map(e => [e.date, e.district.name]).sort(),
    [['1970-01-01', 'Bamfield'], ['1970-01-01', 'Ucluelet-Tofino']])
  const transfer = links.find(e => e.type === 'asset-transfer-approved')
  assert.equal(transfer.district.name, 'Sarita River')
  assert.equal(transfer.date, '1963-12-23')
  assert.ok(!transfer.district.ended?.date)
  assert.equal(transfer.district.established.date, null)
  assert.ok(!districtHistory(transfer.district).some(e => e.type === 'abolished'))
})

test('Stikine has six earlier districts and Shuswap uses the amended date of creation', () => {
  const stikine = districtById(87)
  assert.equal(stikine.established.date, '1966-01-01')
  assert.equal(stikine.established.kind, 'legal-creation')
  assert.ok(stikine.events.some(e => e.type === 'reported-establishment' && e.date === stikine.established.date))
  const early = connectionsOf(stikine.id).predecessors
  assert.deepEqual(early.map(e => e.district.name).sort(), ['Atlin', 'Good Hope Lake', 'Haines', 'Lower Post', 'McDame Creek', 'Telegraph Creek'])
  for (const { district, date } of early) {
    assert.equal(district.number, null)
    assert.equal(district.ended.date, '1965-12-31')
    assert.equal(date, stikine.established.date)
  }
  const shuswap = districtById('former-school-district-89-shuswap')
  assert.equal(shuswap.established.date, '1968-01-01')
  assert.ok(shuswap.events.some(e => e.type === 'order-made' && e.date === '1967-12-11'))
  const chain = connectionsOf(shuswap.id)
  assert.deepEqual(chain.predecessors.map(e => e.district.name).sort(), ['Enderby', 'Salmon Arm'])
  assert.deepEqual(chain.successors.map(e => e.to), [districtById(83).id])
  assert.equal(districtNameOn(districtById(83), chain.successors[0].date), 'North Okanagan-Shuswap')
  assert.equal(districtNameOn(districtById(83), '2024-09-24'), districtById(83).name)
  for (const { district, date } of chain.predecessors) {
    assert.equal(district.ended.date, '1967-12-31')
    assert.equal(date, shuswap.established.date)
    assert.notEqual(district.id, districtById(district.number).id)
  }
  const enderby = districtById('former-school-district-78-enderby')
  assert.equal(enderby.established.date, '1953-01-27')
  assert.ok(enderby.events.some(e => e.type === 'boundary-effective' && e.date === '1953-01-01'))
  const armstrong = districtById('former-school-district-21-armstrong-spallumcheen')
  assert.equal(districtNameOn(armstrong, '1952-12-31'), 'Armstrong-Enderby')
  assert.equal(districtNameOn(armstrong, '1953-01-01'), 'Armstrong-Spallumcheen')
  assert.equal(connectionsOf(armstrong.id).predecessors.length, 0)
})

test('SD85 retains both dates and links the former Alert Bay and Quatsino districts', () => {
  const district = districtById(85)
  assert.equal(district.established.kind, 'legal-creation')
  assert.equal(district.established.date, '1965-01-01')
  assert.equal(district.established.disputed, true)
  assert.ok(district.established.sourceUrl.endsWith('/3561_1964#page=2'))
  const events = districtHistory(district).filter(({ date }) => date?.startsWith('1965-'))
  assert.deepEqual(events.map(({ date, type, sourceUrl }) => [date, type, sourceUrl.split('/').at(-1)]), [
    ['1965-01-01', 'established', '3561_1964#page=2'],
    ['1965-01-01', 'succession', '0237_1965#page=1'],
    ['1965-01-01', 'trustee-appointed', '3561_1964#page=4'],
    ['1965-04-12', 'trustee-appointment-ended', '1042_1965#page=2'],
    ['1965-07-01', 'reported-establishment', 'sd85-sofi-2025.pdf'],
    ['1965-08-26', 'order-made', '2458_1965#page=1']
  ])
  const links = connectionsOf(district.id).predecessors
  assert.deepEqual(links.map(({ from }) => from).sort(), ['former-school-district-73-alert-bay', 'former-school-district-74-quatsino'])
  for (const { district: former, date, sourceUrl } of links) {
    assert.equal(former.established.date, null)
    assert.equal(former.ended.date, '1964-12-31')
    const order = former.number === 73 ? '3559_1964' : '3560_1964'
    assert.ok(former.ended.sourceUrl.endsWith(`/${order}#page=2`))
    assert.deepEqual(events[1].predecessors.find(({ number }) => number === former.number).ended, former.ended)
    assert.equal(former.events.find(({ type }) => type === 'order-made').date, '1946-04-12')
    assert.equal(former.events.find(({ type }) => type === 'order-amended')?.date, former.number === 73 ? '1958-05-13' : undefined)
    assert.equal(date, '1965-01-01')
    assert.ok(sourceUrl.endsWith('/0237_1965#page=1'))
    assert.deepEqual(connectionsOf(former.id).successors.map(({ to }) => to), [district.id])
    assert.deepEqual(connectionsOf(districtById(former.number).id).successors, [])
    assert.equal(former.employerSlug, undefined)
  }
})

test('McBride joined Prince George the day after abolition, independently of today’s SD58', () => {
  const former = districtById(formerDistrictId({ number: 58, name: 'McBride' }))
  const princeGeorge = districtById(57)
  const current = districtById(58)
  assert.equal(former.current, false)
  assert.equal(former.established.date, null)
  assert.equal(former.ended.date, '1970-06-30')
  assert.deepEqual(connectionsOf(former.id).successors.map(({ to, date }) => [to, date]), [[princeGeorge.id, '1970-07-01']])
  assert.deepEqual(connectionsOf(princeGeorge.id).predecessors.map(({ from }) => from), [former.id])
  assert.equal(current.name, 'Nicola Similkameen')
  assert.equal(current.established.date, '1996-12-02')
  assert.notEqual(current.id, former.id)
  assert.deepEqual(connectionsOf(current.id).successors, [])
  assert.deepEqual(connectionsOf(current.id).predecessors.map(({ district }) => district.number).sort((a, b) => a - b), [17, 31])
})

test('district references point to the ward and paragraph in Schedule A of B.C. Reg. 213/99', () => {
  for (const [number, ward, paragraph] of [
    [47, 'Vancouver Island North', 'a'], [48, 'South Coast of B.C.', 'd'], [50, 'Northern B.C.', 'd'],
    [70, 'Vancouver Island North', 'd'], [71, 'Vancouver Island North', 'e'], [83, 'South East of B.C.', 'n']
  ]) {
    const citations = districtSources(districtById(number)).filter(({ url }) => url.includes('/213_99'))
    assert.deepEqual(citations, [{
      title: 'Conseil Scolaire Francophone de la Colombie-Britannique Regulation, B.C. Reg. 213/99',
      url: 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/213_99#ScheduleA',
      locator: `Section 5(2), Schedule A, ${ward}, para. (${paragraph})`
    }], `SD${number}`)
  }
})

test('each dated claim has source and precision, and dates preserve their meaning', () => {
  const validDate = /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/
  for (const district of SCHOOL_DISTRICTS) {
    assert.ok(Array.isArray(district.notes), district.id)
    for (const event of districtHistory(district)) {
      assert.match(event.sourceUrl, /^https:\/\//, `${district.id}: ${event.title}`)
      if (!event.date) continue
      if (event.precision === 'report-period') {
        assert.match(event.date, /^\d{4}-\d{4}$/)
        assert.match(event.type, /observed/)
        continue
      }
      assert.match(event.date, validDate, district.id)
      assert.ok(['year', 'month', 'day'].includes(event.precision), `${district.id}: ${event.date}`)
      assert.equal(event.date.length, { year: 4, month: 7, day: 10 }[event.precision])
    }
  }
  assert.equal(districtById(57).established.date, '1946-04-15', 'the district-reported date must not become a blanket April 12 date')
  assert.equal(districtById(50).established.date, '1946-04-01')
  assert.match(establishmentLabel(districtById(70)), /Institutional origin/)
  assert.equal(districtById(93).established.disputed, true)
  assert.equal(formatHistoryDate('1995'), '1995')
  assert.ok(!formatHistoryDate('1995').includes('January'))
  assert.ok(districtHistory(districtById(93)).some((event) => event.date === '1996-01-03'), 'retain the separate audited claim alongside the 1995 government account')
})

test('all current districts have artwork, and all original files have verified hashes and formats', () => {
  const ids = new Set()
  for (const district of SCHOOL_DISTRICTS) {
    if (district.current) assert.ok(district.assets.length, district.id)
    for (const asset of district.assets) {
      assert.ok(!ids.has(asset.id), asset.id); ids.add(asset.id)
      assert.match(asset.file, /^education\/school-districts\/logos\/(?:recovered\/)?[^/]+\.(svg|png|jpe?g|webp)$/)
      assert.match(asset.sourceUrl, /^https?:\/\//, 'retain the original source URL without inventing a secure endpoint')
      const bytes = file(`public/${asset.file}`)
      assert.equal(createHash('sha256').update(bytes).digest('hex'), asset.sha256, asset.id)
      if (asset.originalSourceFile) assert.equal(createHash('sha256').update(file(`public/${asset.originalSourceFile}`)).digest('hex'), asset.originalSourceSha256, `${asset.id}: original source container`)
      if (asset.format === 'svg') {
        const svg = bytes.toString('utf8')
        assert.match(svg, /<svg\b/)
        assert.doesNotMatch(svg, /<script\b|<foreignObject\b|\bonload\s*=|javascript:/i, asset.id)
        if (/<image\b|data:image\/(?:png|jpeg|webp)/i.test(svg)) assert.equal(asset.isVector, false, asset.id)
      }
      assert.notEqual(asset.sourceDate, asset.observedDate, 'capture does not date adoption or historic use')
      if (asset.displayBackground) assert.equal(asset.darkBackground, true, 'white source art must retain a readable display ground in every view')
    }
  }
  assert.equal(districtById(70).assets[0].isVector, false)
})

test('the shared catalogue connects current governance and every identity without substituting successor artwork', () => {
  assert.equal(SCHOOL_RELATED_BODIES.length, 60)
  assert.equal(SCHOOL_IDENTITY_SUBJECTS.length, SCHOOL_DISTRICTS.length)
  for (const district of SCHOOL_DISTRICTS) {
    const subject = SCHOOL_IDENTITY_SUBJECTS.find((item) => item.id === district.id)
    const body = SCHOOL_IDENTITY_BODIES.find((item) => item.id === district.id)
    assert.deepEqual(body.assets, district.assets)
    assert.equal(subject.schoolDistrict, district.id)
    if (district.current) {
      assert.equal(subject.graphNode, district.id)
      assert.equal(SCHOOL_RELATED_BODIES.find((item) => item.id === district.id).salaryEmployers[0].slug, district.employerSlug)
    } else {
      assert.equal(subject.graphNode, null)
      assert.deepEqual(subject.salaryEmployers, [])
    }
  }
  assert.ok(searchDistricts({ query: 'Powell River' }).some((district) => district.number === 47))
  assert.ok(searchDistricts({ query: 'Penticton', scope: 'historical' }).some((district) => district.number === 15))
})

test('the recovery batch preserves distinct design and source evidence without changing the succession graph', () => {
  const { records } = JSON.parse(file('research/education/school-districts/recoveries-2026-11-26.json'))
  assert.equal(records.length, 79)
  const artwork = records.filter(({ disposition }) => disposition === 'gallery')
  assert.equal(artwork.length, 66)
  assert.equal(artwork.filter(({ asset }) => asset.isVector && !asset.reconstruction).length, 17)
  for (const row of records) {
    const district = districtById(row.subject)
    assert.ok(district, row.subject)
    assert.equal(district.assets.some((asset) => row.id === asset.id), row.disposition === 'gallery', row.id)
    if (row.disposition === 'source-only') assert.ok(districtSources(district).some((source) => source.url === row.source.url), row.id)
  }
  const gulf = districtById(64)
  assert.equal(primaryDistrictDesign(gulf).id, 'school-district-64-logo-current')
  assert.equal(primaryDistrictLogo(gulf).id, 'sd64-full-colour-lockup-2023-native')
  assert.equal(primaryDistrictLogo(districtById(72)).id, 'school-district-72-logo-current')
  assert.ok(districtById('former-school-district-56-nechako').assets.some(({ id }) => id === 'sd56-nechako-1991'))
  assert.equal(districtById(91).assets.some(({ id }) => id === 'sd56-nechako-1991'), false)
})

test('SD19 keeps its current crest; SD20’s native poster artwork does not override its current header', () => {
  assert.equal(primaryDistrictLogo(districtById(19)).id, 'school-district-19-logo-current')
  const sd20 = districtById(20)
  assert.equal(primaryDistrictLogo(sd20).id, 'school-district-20-logo-current')
  const poster = sd20.assets.find(({ id }) => id === 'sd20-values-2020')
  assert.equal(poster.role, 'alternate')
  assert.equal(poster.sourceUrl, 'https://22.files.edl.io/ea9f/11/17/20/181009-c8946b1a-a47f-4ae1-bb14-a22fbcd08fd1.pdf#page=1')
  assert.equal(poster.sourcePage, 'https://www.sd20.bc.ca/apps/spotlightmessages/4881')
  assert.equal(poster.isVector, true)
  assert.equal(poster.containsRaster, false)
  assert.match(file('public/' + poster.file).toString('utf8'), /<path\b/)
  assert.doesNotMatch(file('public/' + poster.file).toString('utf8'), /<(?:image|text|use|script|foreignObject)\b/i)
})

test('supplied reconstructions are selectable without replacing district defaults', () => {
  for (const [number, id] of [[33, 'sd33-mountain'], [48, 'sd48-sea-to-sky'], [53, 'sd53-people-circle']]) {
    const district = districtById(number)
    const original = primaryDistrictLogo(district)
    const asset = district.assets.find(({ id: key }) => key === id + '-reconstruction')
    assert.equal(original.id, `school-district-${number}-logo-current`)
    assert.equal(asset.variantOf, original.id)
    assert.equal(asset.reconstruction, true)
    assert.equal(asset.containsRaster, false)
    assert.doesNotMatch(file('public/' + asset.file).toString('utf8'), /<(?:image|text|script|foreignObject)\b/i)
  }
  const qathet = districtById(47)
  assert.equal(qathet.assets.some(({ reconstruction }) => reconstruction), false)
  assert.ok(districtSources(qathet).some(({ url }) => url.includes('03-13-24-regular-agenda')))
})

test('Qualicum Daybreak approval evidence does not install or replace logo artwork', () => {
  const district = districtById(69)
  assert.equal(primaryDistrictLogo(district).id, 'school-district-69-logo-current')
  assert.ok(!district.assets.some(({ id }) => id.includes('daybreak-reconstruction')))
  assert.ok(districtSources(district).some(({ title }) => title.includes('Daybreak')))
})

test('Cowichan landscape reconstruction remains source-only', () => {
  const district = districtById(79)
  assert.equal(primaryDistrictLogo(district).id, 'school-district-79-logo-current')
  assert.ok(district.assets.some(({ id }) => id === 'sd79-full-colour-landscape-2022'))
  assert.ok(!district.assets.some(({ id }) => id.includes('landscape-reconstruction')))
  assert.ok(districtSources(district).some(({ title }) => title.includes('sd79-landscape-reconstruction-review')))
})
