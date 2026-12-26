// node check-authority-connections.mjs [project-root] [data-file] [--write]
// Read-only unless --write is present. Review changes to the printed names and roles before publishing.
// Each link identifies a named body in one particular schedule. A head named for that law does
// not necessarily hold the corresponding post under another law or direct the whole organization.
//
// Fields: government ID, printed organization, law, site, block, role, table row, item, effective date,
// table cell. Positions are one-based within the rendered source arrays. A separate table header is
// excluded. An inline header in rows counts. A non-table entry has null row and cell.
// For FOIPPA the role comes from the following Head row. Name cells never include that role.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { gunzipSync } from 'node:zlib'

const args = process.argv.slice(2)
const [root = '.', dataFile] = args.filter(value => value !== '--write')
const source = file => import(pathToFileURL(resolve(root, 'src', file)).href)
const target = dataFile || resolve(root, 'src/laws/authorityConnections.json')
const { governmentIn } = await source('government/snapshot.js')
const { byKey, plainWords, resolveSection, sectionList } = await source('laws/laws.js')
const { readerPlace } = await source('laws/directory.js')
const { matchingPassages } = await source('laws/fullText.js')
const { governmentLink, healthPair, lawLink, regions } = await source('laws/links.js')
const nodes = new Map(governmentIn(2026).nodes.map(n => [n.id, n]))

// A reviewed list of exact cell or block names, never a substring or fuzzy join. These map to
// current directory pages, not appointments, founding years or claims of historical jurisdiction.
// Office labels identify the corresponding office pages in government/currentData.js.
// For the five regions use the ID and full name in laws/connections.generated.json and 293_2001.
// Legal Services Society operates as Legal Aid BC (research/history/bodies.json, legal-services-society).
// Other printed names can be checked against the constituting provisions in 02036 s.4, 03080 s.4,
// 19001 s.316, 96210 s.31, 96367 s.38.02 and 96383 s.2. Generic classes, unresolved former
// organizations, and labels combining a name and a styled Act title are deliberately omitted.
const reviewed = {
  "agricultural-land-commission": ["Agricultural Land Commission", "Provincial Agricultural Land Commission"],
  "auditor-general": ["Office of the Auditor General"],
  "bc-arts-council": ["British Columbia Arts Council"],
  "bc-assessment": ["BC Assessment", "British Columbia Assessment Authority"],
  "bc-council-for-international-education": ["BC Council for International Education", "British Columbia Council for International Education", "The British Columbia Council for International Education"],
  "bc-emergency-health-services": ["British Columbia Emergency Health Services"],
  "bc-energy-regulator": ["British Columbia Energy Regulator"],
  "bc-family-maintenance-agency": ["BC Family Maintenance Agency", "BC Family Maintenance Agency Ltd."],
  "bc-financial-services-authority": ["BC Financial Services Authority", "BC Financial Services Authority (BCFSA)"],
  "bc-games-society": ["B.C. Games Society", "BC Games Society"],
  "bc-housing": ["BC Housing", "British Columbia Housing Management Commission"],
  "bc-human-rights-tribunal": ["British Columbia Human Rights Tribunal", "Human Rights Tribunal"],
  "bc-hydro": ["British Columbia Hydro and Power Authority"],
  "bc-infrastructure-benefits": ["BC Infrastructure Benefits", "BC Infrastructure Benefits Inc."],
  "bc-investment-management-corporation": ["British Columbia Investment Management Corp.", "British Columbia Investment Management Corporation"],
  "bc-pavilion-corporation": ["B.C. Pavilion Corporation", "BC Pavilion Corporation", "British Columbia Pavilion Corporation"],
  "bc-pension-corporation": ["British Columbia Pension Corporation"],
  "bc-railway-company": ["British Columbia Railway Company"],
  "bc-securities-commission": ["British Columbia Securities Commission"],
  "bc-shared-health-services": ["BC Shared Health Services"],
  "bc-transit": ["BC Transit", "British Columbia Transit"],
  "bc-transportation-financing-authority": ["BC Transportation Financing Authority", "British Columbia Transportation Financing Authority"],
  "bc-utilities-commission": ["British Columbia Utilities Commission"],
  "bclc": ["British Columbia Lottery Corporation"],
  "chief-electoral-officer": ["Elections BC", "Elections British Columbia"],
  "columbia-basin-trust": ["Columbia Basin Trust"],
  "columbia-power": ["Columbia Power Corporation"],
  "community-living-bc": ["Community Living BC", "Community Living British Columbia"],
  "creative-bc": ["Creative BC"],
  "destination-bc": ["Destination BC Corp.", "Destination BC Corporation", "Destination British Columbia"],
  "first-nations-health-authority": ["First Nations Health Authority"],
  "first-peoples-cultural-council": ["First Peoples' Cultural Council"],
  "forest-enhancement-society": ["Forest Enhancement Society of BC", "Forest Enhancement Society of British Columbia"],
  "forest-practices-board": ["Forest Practices Board"],
  "forestry-innovation-investment": ["Forestry Innovation Investment Ltd."],
  "fraser-health": ["Fraser Health Authority"],
  "human-rights-commissioner": ["Office of the Human Rights Commissioner"],
  "icbc": ["Insurance Corporation of British Columbia"],
  "inbc": ["InBC Investment Corp."],
  "information-and-privacy-commissioner": ["Office of the Information and Privacy Commissioner"],
  "infrastructure-bc": ["Infrastructure BC Inc."],
  "innovate-bc": ["Innovate BC"],
  "interior-health": ["Interior Health Authority"],
  "island-coastal-economic-trust": ["Island Coastal Economic Trust"],
  "island-health": ["Vancouver Island Health Authority"],
  "knowledge-network": ["Knowledge Network", "Knowledge Network Corporation"],
  "labour-relations-board": ["Labour Relations Board"],
  "legal-aid-bc": ["Legal Aid BC", "Legal Services Society"],
  "northern-development-initiative-trust": ["Northern Development Initiative Trust"],
  "northern-health": ["Northern Health Authority"],
  "ombudsperson": ["Office of the Ombudsperson"],
  "police-complaint-commissioner": ["Office of the Police Complaint Commissioner"],
  "provincial-health-services-authority": ["Provincial Health Services Authority"],
  "provincial-rental-housing-corporation": ["Provincial Rental Housing Corporation"],
  "representative-for-children-and-youth": ["Office of the Representative for Children and Youth"],
  "royal-bc-museum": ["Royal British Columbia Museum", "Royal British Columbia Museum Corporation"],
  "skilledtradesbc": ["SkilledTradesBC"],
  "sub-bc-coroners-service": ["B.C. Coroners Service"],
  "sub-bc-farm-industry-review-board": ["British Columbia Farm Industry Review Board"],
  "sub-bc-review-board": ["British Columbia Review Board"],
  "sub-bcr-properties": ["BCR Properties Ltd."],
  "sub-building-code-appeal-board": ["Building Code Appeal Board"],
  "sub-civil-resolution-tribunal": ["Civil Resolution Tribunal"],
  "sub-community-care-and-assisted-living-appeal-board": ["Community Care and Assisted Living Appeal Board"],
  "sub-emergency-medical-assistants-licensing-board": ["Emergency Medical Assistants Licensing Board"],
  "sub-employment-and-assistance-appeal-tribunal": ["Employment and Assistance Appeal Tribunal"],
  "sub-employment-standards-tribunal": ["Employment Standards Tribunal"],
  "sub-energy-resource-appeal-tribunal": ["Energy Resource Appeal Tribunal"],
  "sub-environmental-appeal-board": ["Environmental Appeal Board"],
  "sub-financial-services-tribunal": ["Financial Services Tribunal"],
  "sub-first-nations-clean-energy-business-fund": ["First Nations Clean Energy Business Fund"],
  "sub-forest-appeals-commission": ["Forest Appeals Commission"],
  "sub-health-professions-review-board": ["Health Professions Review Board"],
  "sub-hospital-appeal-board": ["Hospital Appeal Board"],
  "sub-independent-investigations-office": ["Independent Investigations Office"],
  "sub-managed-forest-council": ["Private Managed Forest Land Council"],
  "sub-medical-services-commission": ["Medical Services Commission"],
  "sub-mental-health-review-board": ["Mental Health Review Board"],
  "sub-ministers-advisory-council-on-indigenous-women": ["Minister's Advisory Council on Indigenous Women"],
  "sub-office-of-the-bc-container-trucking-commissioner": ["Office of the British Columbia Container Trucking Commissioner"],
  "sub-passenger-transportation-board": ["Passenger Transportation Board"],
  "sub-property-assessment-appeal-board": ["Property Assessment Appeal Board"],
  "sub-public-guardian-and-trustee": ["Public Guardian and Trustee"],
  "sub-safety-standards-appeal-board": ["Safety Standards Appeal Board"],
  "sub-skilled-trades-bc-appeal-board": ["Skilled Trades BC Appeal Board"],
  "sub-surface-rights-board": ["Surface Rights Board"],
  "sub-workers-compensation-appeal-tribunal": ["Workers' Compensation Appeal Tribunal"],
  "transportation-investment-corporation": ["Transportation Investment Corporation"],
  "vancouver-coastal-health": ["Vancouver Coastal Health Authority"],
  "workers-compensation-board": ["Workers' Compensation Board"],
}
const names = new Map()
for (const [id, labels] of Object.entries(reviewed)) {
  assert.ok(nodes.has(id), 'Missing government page in 2026: ' + id)
  assert.deepEqual(governmentLink(id), { view: 'government', node: id, year: 2026 })
  for (const name of labels) {
    assert.ok(!names.has(name), 'Ambiguous name: ' + name)
    names.set(name, id)
  }
}
for (const { id, name } of regions) {
  assert.equal(names.get(name + ' Health Authority'), id)
  assert.equal(healthPair(id)?.region.id, id)
}
const read = path => JSON.parse(readFileSync(path, 'utf8'))
const load = (key, site) => {
  const law = byKey.get(key)
  assert.ok(law?.supplements?.[site], 'Missing schedule: ' + key + ' ' + site)
  const base = resolve(root, 'public/laws')
  const outline = read(join(base, law.shard + '.json')).laws[key]
  const path = join(base, 'reading-' + law.shard + '.json.gz')
  const entry = JSON.parse(gunzipSync(readFileSync(path))).laws[key][site]
  const loc = readerPlace('?' + new URLSearchParams(lawLink(key, site)))
  assert.equal(loc.law.key, key)
  const selected = resolveSection(loc.law, sectionList(outline, loc.law), loc.section)
  assert.equal(selected.site, site)
  assert.ok(!selected.missing)
  return entry
}
const grid = (entry, block) => {
  const [, , value, kind] = entry[1][block - 1]
  assert.equal(kind, 'table')
  return value.rows
}
const text = v => plainWords(v).trim()
const cell = (row, column) => text(row[column - 1][4])
const results = []
const seen = new Set()
const used = new Set()
const fip = []
const regulatorHeads = []
for (const [key, site, block, column] of [
  ['105_2022', 'sch1:', 2, 1], ['58_2022', 'sch1:', 2, 1], ['235_2019', 'sch1:', 2, 2],
  ['96165', 'sch2:', 3, 2], ['109_2016', 'sch1:', 2, 2], ['96140', 'sch2:', null, null]
]) {
  const passage = load(key, site)
  const rows = block ? grid(passage, block) : passage[1]
  for (const [index, row] of rows.entries()) {
    if (key === '96165' && cell(row, 1) !== 'Public Body:') continue
    const value = block ? row[column - 1][4] : row[2]
    const label = text(value)
    let role = null, item = null, effective = null
    if (key === '96165') {
      const next = rows[index + 1]
      assert.equal(cell(next, 1), 'Head:')
      role = cell(next, 2)
      fip.push([label, role].map(s => s.replace(/\s+/g, ' ')))
    }
    const id = names.get(label)
    if (!id) continue
    if (key === '105_2022') effective = cell(row, 2)
    if (key === '58_2022') role = cell(row, 2)
    if (key === '109_2016') role = cell(row, 3)
    if (key === '109_2016' || key === '235_2019') item = cell(row, 1)
    // Preserve both printed titles. Energy Resource Activities Act s. 6.1(1)
    // identifies the commissioner as the regulator's chief executive officer.
    const regulator = key === '58_2022' && id === 'bc-energy-regulator'
    if (regulator) regulatorHeads.push([index + 1, label, role])
    if (block) assert.ok(value.length === 1 && typeof value[0] === 'string' && value[0].trim() === label, 'Expected one plain label per grid cell: ' + label)
    else assert.deepEqual(value, [' ', ['em', label], ' '], 'Unexpected display tokens: ' + label)
    if (item !== null) assert.match(item, /^\d+(?:\.\d+)?$/)
    if (effective !== null) assert.match(effective, /^September 1, 202[34]$/)
    if (role !== null) assert.ok(role.length)
    const same = key + '/' + id + (regulator ? '/' + role : '')
    assert.ok(!seen.has(same), 'Duplicate assignment: ' + same)
    seen.add(same)
    used.add(label)
    assert.equal(matchingPassages({ [key]: { [site]: passage } }, label).length, 1, same)
    results.push([id, label, key, site, block ?? index + 1, role, block ? index + 1 : null, item, effective && effective.slice(-4) + '-09-01', column])
  }
}
assert.deepEqual(regulatorHeads, [
  [17, 'British Columbia Energy Regulator', 'Chief Executive Officer'],
  [18, 'British Columbia Energy Regulator', 'Commissioner']
])
const energy = byKey.get('08036')
const energyFile = resolve(root, 'public/laws/reading-' + energy.shard + '.json.gz')
const appointment = JSON.parse(gunzipSync(readFileSync(energyFile))).laws['08036']['body:6.1'][1][0]
assert.equal(plainWords(appointment[2]),
  'The Lieutenant Governor in Council may appoint an individual, to be known as the commissioner, as the chief executive officer of the regulator.')
assert.deepEqual(used, new Set(names.keys()), 'A reviewed name disappeared')
const crossCheck = resolve(root, 'research/reviews/integration-review-2026-10-21/datasets/root/foippa_designations.json')
if (existsSync(crossCheck)) {
  assert.deepEqual(fip, read(crossCheck).current_schedule_2.map(r => [r.name_as_printed, r.foi_head_as_printed]))
  console.log('Verified all ' + fip.length + ' FIPPA names and heads against the independent review.')
}
const output = '[\n' + results.map(row => '  ' + JSON.stringify(row)).join(',\n') + '\n]\n'
if (args.includes('--write')) writeFileSync(target, output)
assert.deepEqual(read(target), results, 'The reviewed schedule links or the printed evidence have changed.')
console.log(results.length + ' links across ' + new Set(results.map(r => r[0])).size + ' organizations in 2026.')
console.log(Object.fromEntries(Object.entries(Object.groupBy(results, row => row[2])).map(([key, rows]) => [key, rows.length])))
