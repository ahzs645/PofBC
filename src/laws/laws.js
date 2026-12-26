import forestAreas from './forestAreas.json' with { type: 'json' }
import { electoralDistricts } from './electoralDistricts.js'
import reading from './reading.generated.json' with { type: 'json' }
import { historyFor } from './history.js'
import constitutions from './constitutional.json' with { type: 'json' }
import areaExamples from './parcel-area.generated.json' with { type: 'json' }
import wards from './francophoneWards.json' with { type: 'json' }
import extra from './reviewedTargets.json' with { type: 'json' }
import maps from './mapReferences.json' with { type: 'json' }
import linked from './records.generated.json' with { type: 'json' }
import filings from './filings.generated.json' with { type: 'json' }
import icbc from './icbc.json' with { type: 'json' }
import examples from './examples.json' with { type: 'json' }
import provincial from './provincial.json' with { type: 'json' }
import catalogue from './catalogue.generated.json' with { type: 'json' }
import administration from './administration.generated.json' with { type: 'json' }
import anchors from './anchors.json' with { type: 'json' }
import published from './publisher.json' with { type: 'json' }
import schedules from './scheduleAliases.json' with { type: 'json' }
import disclosure from './disclosure.generated.json' with { type: 'json' }
import symbols from './symbols.generated.json' with { type: 'json' }
import advisoryRules from './pgmaps-rules.json' with { type: 'json' }
import federal from './federal.json' with { type: 'json' }
import { additionalFederalActs, federalSites } from './federalTitles.js'
import { connectedBodies, fundPlates, roadPlates, healthPair, portfolios, province, regions } from './links.js'

export const { notice, date } = catalogue
export const leanRepo = 'https://github.com/richardsondx/lean-british-columbia-law'
export const mapsRepo = 'https://github.com/ahzs645/PGMaps'
export const pgSource = path => mapsRepo + '/blob/' + catalogue.maps + '/' + path
export const parcelCases = areaExamples
export const schoolWards = wards
export const reviewedActs = extra.acts
export const comparisons = constitutions.comparisons
export const cooperative = constitutions.quebec
export const federalConstitution = 'https://github.com/richardsondx/lean-canadian-law/blob/' + federal.commit + '/CaLaw/Constitution.lean'
export const leanFile = (path) => leanRepo + '/blob/' + catalogue.lean + '/' + path
export const mapsFile = (path) => mapsRepo + '/blob/' + catalogue.maps + '/packages/legal-rules/catalogue/' + path
export const ruleSource = rule => mapsRepo + '/blob/' + catalogue.maps + '/packages/legal-rules/' + rule.path + '#L' + rule.line
export const orderPage = (n) => administration.source + '#page=' + n
export const sourceFor = (law, line) => leanFile('Gen/' + law.shard + '.lean#L' + line)
export const lawAsset = file => (import.meta.env?.BASE_URL || '/') + 'laws/' + file
export const portfolioByCode = new Map(portfolios.map(p => [p.code, p]))
export const federalActs = new Map(Object.entries({ ...federal.acts, ...additionalFederalActs }).map(([id, a]) => {
  const code = 'https://github.com/richardsondx/lean-canadian-law/blob/' + federal.commit + '/'
  const xml = 'https://github.com/justicecanada/laws-lois-xml/blob/' + federal.justice + '/'
  return [id, { id, en: a.en[0], fr: a.fr[0], source: a.url, enCode: code + a.en[1], frCode: code + a.fr[1],
    enFile: xml + 'eng/acts/' + id + '.xml', frFile: xml + 'fra/lois/' + id + '.xml' }]
}))
const portfolioByTitle = new Map(portfolios.map(p => [p.title, p]))
export const assignments = administration.rows.map(([appendix, item, page, key, title, minister, scope, match]) => ({
  appendix, item, page, key, title, portfolio: portfolioByTitle.get(minister), scope, match
}))

// Only the ids below and the PGMaps CiviX identifiers have checked anchors.
// The additional published links are whole documents, including entry pages.
const documents = {
  '293_2001': ['293_2001', 'B.C. Reg. 293/2001'], '96180': ['96180_01', 'RSBC 1996, c. 180'],
  '96436': ['96436_01', 'RSBC 1996, c. 436'], '371_93': ['371_93', 'B.C. Reg. 371/93'],
  '96140': ['96140_01', 'RSBC 1996, c. 140'], '96380': ['96380_01', 'RSBC 1996, c. 380'],
  '96066': ['96066_01', 'RSBC 1996, c. 66'], '96318': ['96318_00_multi', 'RSBC 1996, c. 318'],
  '04039': ['04039_01', 'SBC 2004, c. 39'], vanch: ['vanch_00_multi', 'Vancouver Charter'],
  '96113': ['96113_01', 'RSBC 1996, c. 113'], '18042': ['18042', 'SBC 2018, c. 42'],
  '96378': ['96378_01', 'RSBC 1996, c. 378']
}
export const highlights = [
  ['293_2001', 'body:2', 'Health regions', '2001', 'Map', 'health boards amalgamation Schedule A M297'],
  ['96436', 'body:9.6', 'BC Parks plates', '2008', 'Plate', 'Park Enhancement Fund licence license Kermode bear Porteau Cove Purcell ICBC'],
  ['96318', 'body:150', 'Driving on the right', '1920', 'Road', 'traffic districts drive left right 1921 1922 plate highway notice'],
  ['262_2023', 'body:2', 'Transit and housing', '', 'Home', '280 281 parcel area local zoning bylaws Route 15 UNBC Exchange'],
  ['213_99', 'body:5', 'School wards', '', 'School', 'conseil scolaire francophone electoral wards trustees school districts SD83'],
  ['14_2004', 'body:66', 'Wildlife trees', '2004', 'Tree', 'forestry poster cutblock fish passage FPPR'],
  ['137_2014', 'body:4', 'Forest districts', '2014', 'Tree', 'Prince George forest region BC Timber Sales ' + forestAreas.flat().join(' ')],
  ['96380', 'body:3', 'Provincial emblems', '', 'Flower', 'coat of arms spirit bear dogwood BC Ferries'],
  ['371_93', 'sch1:6', 'Public pay', '', 'Pay', 'financial information salaries $75,000 75000 SOFI remuneration $25,000 25000 council pay elected official suppliers'],
  ['vanch', 'body:305.', 'Vancouver bylaws', '', 'City', 'municipal city by-laws bylaw 14606 vacant buildings city clerk building inspector'],
  ['96415', 'body:2', 'Changing names', '', 'Book', 'Science Council of British Columbia Innovation Innovate BC names marks history'],
  ['96066', 'body:13', 'Ministries and laws', '2026', 'Columns', 'ministries ministers order in council OIC 421/2026']
].map(([key, section, label, year, icon, keywords]) => ({ key, section, label, year, icon, keywords }))

export const relatedCode = {
  '262_2023': { title: 'Parcel size thresholds', section: 'body:2', local: true },
  '371_93': { title: 'Disclosure thresholds', section: 'sch1:6', local: true,
    note: 'Compare employee pay and supplier payments under Schedule 1.' },
  '96215': { title: 'BC tax reduction credit', section: 'body:4.301', note: 'The payroll example uses a dated model of the credit.',
    url: examples['96215']['body:4.301'].url },
  '19001': { title: 'Workers’ compensation assessments', section: 'body:209', note: 'The model separates the maximum wage parameter and a worked example for assessable payroll.',
    url: examples['19001']['body:209'].url },
  '12035': { title: 'Provincial sales tax', section: 'body:37', note: 'A worked example and a rate parameter cover one kind of purchase.',
    url: examples['12035']['body:37'].url },
  '74_88': { title: 'Valuation and additional tax', section: 'body:17.02', note: 'Two provisions identify required inputs. The third links to the additional tax rate calculation.',
    url: examples['74_88']['body:17.02'].url },
  '96378': { title: 'Property transfer tax', section: 'body:3', note: 'This worked example assumes a 2025 transfer of a freehold interest. Its scope is narrower than the Act.',
    url: 'https://github.com/lexifina/lean-tax-models/blob/4771f36b001581fd91cce1a6bb836fdf4b467364/global/americas/ca/lean/CaGlobal/BcTransfer.lean#L7' },
  '96113': { title: 'Calculating overtime', section: 'body:40', note: 'A separate Canadian project implements selected overtime rules. Check its assumptions and dates before using an example.',
    url: 'https://github.com/amacgregor/lean-employment-ca/blob/3c39c2d318961cdc05d1db198b95169592545efb/Employment/Overtime.lean#L40' },
  '396_95': { title: 'Employment standards by occupation', section: 'body:16', note: 'Separate examples cover job-specific rates, delivery work and trucking hours.',
    url: examples['396_95']['body:16'].url },
  '18042': { title: 'BC employer health tax', section: 'body:8', note: 'A separate payroll project models selected tax rules, including thresholds and associated employers.',
    url: 'https://github.com/amacgregor/lean-payroll-ca/blob/9b64a2f3678eefe2f8d6ace69ec4a746c06042cd/TaxLean/PayrollTax.lean#L72' },
  vanch: { title: 'Vancouver By-law 14606', section: 'body:305.', note: 'A municipal project records references from the Abandoned and Vacated Buildings By-law to Charter sections 220 and 305.',
    url: 'https://github.com/EdibleMass/lean-Vancouver-law/blob/bf99fe322b734b8d97433bd16b0f353da6191223/VancouverLaw/Gen/Bylaw14606.lean#L386-L387' },
  '96103': { title: 'The BC rule template', section: 'body:1', note: 'The example checks the section number in a source record. It supplies no decision rule for this Act.',
    url: leanFile('BcLaw/Rules.lean#L18') }
}

export function namedInExample(category, cents) {
  if (!Number.isSafeInteger(cents) || cents < 0) return null
  // Financial Information Regulation, Schedule 1, s. 6(2)(a) lists every board member.
  if (category === 'board') return true
  return Object.hasOwn(disclosure, category) ? cents >= disclosure[category].first : null
}

export const normalize = value => String(value).normalize('NFKD').toLowerCase()
  .replace(/[\u0300-\u036f]/g, '').replace(/[’'.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()

export const bulletins = icbc.files
const byAct = new Map()
for (const row of assignments) {
  if (!row.key) continue
  if (!byAct.has(row.key)) byAct.set(row.key, [])
  byAct.get(row.key).push(row)
}
const healthNames = regions.flatMap(r => [r.name, ...r.members.map(m => m.name)]).join(' ')
export const laws = catalogue.laws.map(([key, title, shard, number, count, pg]) => {
  const kind = shard.startsWith('acts') ? 'Act' : 'Regulation'
  const feature = highlights.find(h => h.key === key)
  const doc = documents[key]
  // Chapter keys are filenames. Some numeric keys belong to securities
  // instruments or orders. A citation needs its own published source.
  const [fileId, parent, printed] = filings[key] ?? []
  const citation = key.startsWith('sup') ? 'Act supplement · ' + key :
    doc?.[1] || (printed ? 'Regulation · ' + printed : '')
  const notices = icbc.sites[key] ?? []
  const history = historyFor(key)
  const flag = reading.status[key]
  const printedSchedules = reading.schedules[key]
  const supplements = reading.supplements[key]
  const ruleSites = reading.rules[key]
  const historyWords = normalize([history.status?.label, history.status?.wording, history.status?.pointInTime,
    history.status?.date, history.status?.redirect?.federal_chapter, ...history.enactment.map(r => r.text)].join(' '))
  const reviewed = extra.sites[key] || []
  const mapRefs = maps.documents[key] || []
  const trails = maps.trails.filter(t => t.origin.key === key || t.related?.key === key)
  const children = []
  const constitution = constitutions.citations[key] || []
  const code = examples[key] ?? {}
  const provinces = provincial[key] ?? []
  const bodies = connectedBodies.filter(b => b[2] === key)
  const offices = byAct.get(key) ?? []
  const rules = advisoryRules[key] || []
  const records = linked[key]
  const canada = federalSites(key, federal.bc[key] || [])
  const federalIds = [...new Set(canada.map(r => r[1]))]
  const words = normalize([title, key, flag, 'instr_' + number, shard, citation, feature?.label, feature?.keywords,
    key === '371_93' ? 'Disclosure.lean' : key === '262_2023' ? 'ParcelArea.lean' : '',
    ...(records?.links.map(row => row.label) ?? []),
    ...(key === '23015' ? electoralDistricts.flat() : []),
    ...reviewed.map(([, , raw, id]) => [raw, id, extra.acts[id]?.english_title || 'Insurance Act', extra.acts[id]?.french_title].join(' ')),
    ...constitution.map(([, , , name, ids]) => name + ' ' + ids),
    key === cooperative.key ? 'Québec C-67.3 ' + cooperative.title : '',
    ...mapRefs.map(r => 'PGMaps ' + r.source),
    ...trails.map(t => [t.title, t.question, t.inspect].join(' ')),
    ...(key === '213_99' ? wards.map(([n, w, , a, b]) => [w, 'SD' + n, a, b].join(' ')) : []),
    ...notices.map(([id]) => 'ICBC bulletin ' + id + ' ' + bulletins[id].title),
    ...Object.values(code).map(c => c.title + ' ' + c.url.slice(c.url.lastIndexOf('/') + 1).split('#')[0]),
    ...provinces.map(p => p.province + ' ' + p.key),
    ...rules.map(r => r.id + ' ' + r.title + ' ' + r.path),
    relatedCode[key]?.title, key === '293_2001' ? healthNames : '', ...bodies.map(b => b[1]),
    ...offices.map(r => r.portfolio.title)].join(' '))
  return { key, title, kind, number, shard, count, pg, flag, printedSchedules, supplements, ruleSites, historyWords, ...history, fileId, parent, printed, children, notices, reviewed, mapRefs, trails, constitution, code, provinces, words, records, feature, bodies, rules, canada, federalIds, citation, offices, doc: doc?.[0] }
}).sort((a, b) => a.title.localeCompare(b.title, 'en-CA') || b.count - a.count)

export const byKey = new Map(laws.map(law => [law.key, law]))
for (const law of laws) {
  if (law.parent) byKey.get(law.parent).children.push(law)
}
export const defaultLaw = byKey.get(highlights[0].key)
export const highlighted = highlights.map(h => byKey.get(h.key))
export const programs = Object.keys(relatedCode).map(key => byKey.get(key))

const leanId = /^(?:(?:def|theorem)\s+)?(?:BcLaw\.Gen\.)?(instr_(\d+)(\w*))$/i
const byDocument = new Map(laws.map(l => [l.fileId.toLowerCase(), l]))
const byNumber = new Map(laws.map(l => [l.number, l]))
const mainSuffixes = ['', '_internal', '_external', '_defrefs']
const helpers = new Map(symbols.helpers.map(([n, suffix, line]) => {
  const name = 'instr_' + n + suffix
  return [name.toLowerCase(), { name, line }]
}))

// The generated files contain line-sized definitions. An exact symbol opens
// its source line, including the small helper lists in larger instruments.
export function findCode(query = '') {
  const input = query.trim()
  if (!input) return null
  const match = leanId.exec(input)
  if (match) {
    const law = byNumber.get(Number(match[2]))
    if (!law || String(law.number) !== match[2]) return null
    const helper = helpers.get(match[1].toLowerCase())
    const i = mainSuffixes.indexOf(match[3].toLowerCase())
    if (!helper && i < 0) return null
    const line = helper?.line ?? symbols.lines[law.number - 1][i]
    const name = helper?.name ?? 'instr_' + law.number + mainSuffixes[i]
    return { law, name, line, href: sourceFor(law, line) }
  }
  const token = input.replace(/^(?:def|structure|theorem|abbrev)\s+/, '').replace(/^BcLaw\.(?:Rules\.)?(?!lean$)/, '')
  const core = symbols.core.find(([file, , name]) => name ? name === token : file === input || file === 'BcLaw/' + input)
  if (core) return { name: core[2] || core[0], line: core[1], href: leanFile(core[0] + '#L' + core[1]) }
  return null
}
const shardFile = /^(?:Gen\/)?(acts|regs)-(\d{1,2})(?:\.lean)?$/i
const regulation = /^(?:b\.?\s*c\.?\s*reg\.?\s*)?(\d+[a-z]?)\s*[\/_]\s*(\d{2,4})$/i

// Only explicit numbers from the BC wording participate. A federal
// page number or a bare title cannot identify a provision.
export function constitutionalQuery(input, kind) {
  const explicit = /^(?:canadian\s+)?(charter|constitution(?:\s+act)?)(?:\s+of\s+rights\s+and\s+freedoms)?\s+(?:(?:s\.?|section)\s*)?(\d{1,3}(?:\(\d+\))?)$/i.exec(input.trim())
  if (explicit) return { charter: explicit[1].toLowerCase() === 'charter', number: explicit[2] }
  const ref = kind === 'Constitution' && /^(?:(?:s\.?|section)\s*)?(\d{1,3}(?:\(\d+\))?)$/i.exec(input.trim())
  return ref ? { charter: false, number: ref[1] } : null
}

export function constitutionalSites(law, query) {
  return [...new Set(law.constitution.filter(([, , , title, ids]) => {
    if (!query) return true
    if (query.charter && !title.includes('Charter') && query.number !== '25') return false
    return ids.split('|').some(id => id === query.number || id.startsWith(query.number + '('))
  }).map(([, site]) => site))]
}

export function findLaws(query = '', kind = 'All', directory) {
  const input = query.trim()
  const definition = !directory && leanId.test(input)
  const target = definition && findCode(input)?.law
  const shard = !directory && shardFile.exec(input)
  const reg = regulation.exec(input)
  // The publisher may file several instruments under a single number.
  // Underscores identify an index entry. A slash searches the published number.
  const printed = reg && (input.includes('/') || /^b/i.test(input)) ? reg[1].toUpperCase() + '/' + reg[2] : null
  const key = reg ? reg[1].toLowerCase() + '_' + reg[2] : input.toLowerCase()
  const document = byDocument.get(key)
  const chapter = input.toUpperCase()
  const text = normalize(input)
  const terms = text.split(' ').filter(Boolean)
  const titles = kind === 'Federal' && text ? [...federalActs].filter(([, act]) =>
    normalize(act.en) === text || normalize(act.fr) === text).map(([id]) => id) : []
  const provision = ['Constitution', 'All'].includes(kind) && constitutionalQuery(input, kind)
  const matches = law => {
    if (text === 'not in force') return normalize(law.flag || '') === text
    if (printed === '208/2025' && kind === 'All') return law.key === '02014'
    if (kind === 'Gazette' && printed) return law.publications?.numbers?.some(row => row.printed_reference === printed)
    if (chapter === 'P-20' || (kind === 'History' && chapter === 'C-46')) {
      return law.status?.redirect?.federal_chapter === chapter
    }
    if (provision) return constitutionalSites(law, provision).length > 0
    if (definition) return law === target
    if (shard) return law.shard === shard[1].toLowerCase() + '-' + shard[2].padStart(2, '0')
    if (chapter === 'C-67.3') return law.key === cooperative.key
    if (chapter === 'V-1.1' || chapter === '90S05') return law.provinces.some(r => r.key.toUpperCase() === chapter)
    if (federalActs.has(chapter) || Object.hasOwn(extra.acts, chapter)) {
      return law.federalIds.includes(chapter) || (kind !== 'Federal' && law.reviewed.some(r => r[3] === chapter))
    }
    if (printed) return law.printed === printed
    if (document) return law === document
    if (key === '12037_00') return law.reviewed.some(row => row[2] === key)
    if (reg || byKey.has(key)) return law.key === key
    if (titles.length) return titles.some(id => law.federalIds.includes(id))
    if (kind === 'Federal' && law.federalIds.some(id => {
      const act = federalActs.get(id)
      return normalize(act.en + ' ' + act.fr).includes(text)
    })) return true
    const includeNotes = ['History', 'Enactment', 'Gazette'].includes(kind)
    const words = directory?.get(law.key) ?? law.words
    return terms.every(t => words.includes(t) || (includeNotes && law.historyWords.includes(t)))
  }
  const exact = law => [law.key, law.title, 'instr_' + law.number, law.citation].some(x => normalize(x) === text)
  const result = laws.filter(law => (kind === 'All' || kind === law.kind ||
    (kind === 'History' && (law.status || law.previous.length || law.inNotices.length)) ||
    (kind === 'Gazette' && law.publications?.numbers?.length) ||
    (kind === 'Enactment' && (law.enactment.length || law.mentioned.length)) ||
    (kind === 'Constitution' && law.constitution.length) || (kind === 'Provinces' && (law.provinces.length || law.key === cooperative.key)) ||
    (kind === 'Maps' && law.mapRefs.length) || (kind === 'Reviewed' && law.reviewed.length) ||
    (kind === 'ICBC' && law.notices.length) || (kind === 'Folders' && law.children.length) ||
    (kind === 'PGMaps' && law.pg) || (kind === 'Rules' && law.rules.length) || (kind === 'Portfolio' && law.offices.length) ||
    (kind === 'Records' && law.records) || (kind === 'Federal' && law.canada.length) || (kind === 'Examples' && relatedCode[law.key])) && matches(law))
  if (definition || reg || byKey.has(key) || shard) return result.sort((a, b) => a.number - b.number)
  if (!text) return result
  const rank = law => law.title.toLowerCase() === input.toLowerCase() ? -1 : exact(law) ? 0 : law.words.startsWith(text) ? 1 :
    normalize(law.title).includes(text) ? 2 : law.feature ? 3 : 4
  return result.map(law => [law, rank(law)]).sort((a, b) => a[1] - b[1]).map(([law]) => law)
}

export const isFrontMatter = site => /(^|:)frontmatter$/.test(site)

export function siteName(site, law) {
  if (!site || site === 'frontmatter') return 'Front matter'
  if (site.startsWith('subrule:')) return 'Subrule (' + site.slice(8) + ')'
  const printed = law?.supplements?.[site]?.[0] || reading.parts?.[law?.key]?.labels?.[site]
  if (printed) return printed
  const [ctx, label] = site.split('~')[0].split(':')
  if (ctx === 'pg') return label.replace(/^(Schedule(?: [A-Z0-9]+)?)\.(\d.*)$/i, '$1 · s. $2')
  const schedule = law?.printedSchedules?.[ctx] || (law ? 'Schedule (' + ctx.slice(3) + ' in order)' : 'Schedule ' + ctx.slice(3))
  if (!label && law?.printedSchedules?.[ctx]) return schedule
  const unit = law?.ruleSites?.includes(site) ? 'Rule ' : 's. '
  return (ctx === 'body' ? '' : schedule + ' · ') +
    (isFrontMatter(site) ? 'Front matter' : !label ? 'Unnumbered entry' : unit + label.replace(/\.$/, ''))
}

// The library only loads this file for heading searches. Keep one law
// reference per hit instead of expanding its links into each result.
export function indexHeadings(headings, numbered = []) {
  const captions = new Map()
  return headings.concat(numbered).map(([key, site, heading = '']) => {
    const law = byKey.get(key)
    if (!captions.has(key)) captions.set(key, normalize([law.title, key, law.citation, law.printed].join(' ')))
    const words = normalize(heading)
    const label = siteName(site, law)
    return { key, law, site, label, heading, words, context: captions.get(key), location: normalize(label + ' ' + site.split('~')[0]) }
  })
}

export function findHeadings(index, query) {
  const text = normalize(query)
  if (!text) return index
  const terms = text.split(' ')
  const exact = [], prefix = [], rest = []
  for (const item of index) {
    if (item.words === text) exact.push(item)
    else if (item.words.startsWith(text)) prefix.push(item)
    else if (terms.every(t => item.words.includes(t) || item.context.includes(t) || item.location.includes(t))) rest.push(item)
  }
  return exact.concat(prefix, rest)
}

export function plainWords(value) {
  if (typeof value === 'string') return value
  if (!Array.isArray(value)) {
    const cells = [...value.headers, ...value.rows].flatMap(row => row.map(cell => plainWords(cell[4])))
    return [plainWords(value.caption), ...cells].join(' ')
  }
  return value.map(v => typeof v === 'string' ? v : v[0] === 'figure' ? v[3] : plainWords(v[1])).join('')
}

// The displayed section order and addresses always come from the index.
// Supplement it with the publisher's printed heading and searchable text.
export function withWording(data, entries, law) {
  const rows = sectionList(data, law)
  if (!entries) return rows
  // Do not highlight a numeric section as shorthand while a matching
  // S-prefixed article is visible in this law.
  const prefixed = new Set(rows.filter(row => /:s\d/i.test(row.site)).map(row => numberOf(row.site).slice(1)))
  return rows.map(row => {
    if (prefixed.size && prefixed.has(numberOf(row.site))) row = { ...row, hasPrefixedNumber: true }
    const entry = entries[row.site]
    if (!entry) return row
    const [heading, body, path] = entry
    const words = Array.isArray(body) ? body.map(([, , text]) => plainWords(text)) : []
    return { ...row, entry, label: siteName(row.alias || row.site, law), title: heading || row.title, wording: normalize([...(path || []), ...words].join(' ')) }
  })
}

// Dots inside a number distinguish 9.6 from 96. A final period, the choice
// of dash and spaces around a list separator do not change a printed label.
export const printedNumber = value => value.trim().toLowerCase().replace(/[.,;:]$/, '').replace(/[‐‑‒–—−]/g, '-')
  .replace(/\.\s*-/g, '-').replace(/\s*-\s*/g, '-').replace(/,\s*/g, ', ')
export const numberOf = site => printedNumber(site.split('~')[0].split(':')[1] || '')
const localReference = /^(?:(subsection|section|sec|s|rule|subrule|§)\.?\s*)?([a-z]?\d+[a-z]*(?:(?:[.-]|, | and (?:rule )?| to )[a-z]?\d+[a-z]*)*|[a-z](?:\.\d+)*|[a-z]-[a-z])$/
export const printedLabel = label => printedNumber(label).replace(/[·,]/g, ' ')
  .replace(/\b(?:sch|sched)\.?(?=\s)/g, 'schedule')
  .replace(/(?:\b(?:subsection|section|sec|s)\.?(?=\s)|§\s*)/g, 's ').replace(/\s+/g, ' ').trim()
  .replace(/^(schedule|table|appendix) (?!s )([a-z0-9.]+) ([a-z]?\d[\da-z.]*)$/, '$1 $2 s $3')

function printedReference(query) {
  const value = query.trim().replace(/[.,;:]$/, '').replace(/^sections\s+(?=\d)/i, 'section ').replace(/^subrule\s*\((\d+)\)/i, 'subrule $1')
  const path = value.match(/(?:\s*\([a-z0-9.]+\))+$/i)?.[0] || ''
  const start = printedNumber(value.slice(0, value.length - path.length))
  // S4.4 is itself a printed number. Compact s150 is also common shorthand.
  const compact = /^s\d/.test(start)
  const ref = localReference.exec(compact ? 'section ' + start : start)
  const label = path.replace(/\s/g, '')
  if (ref) return { unit: ref[1], number: ref[2], compact, label }
  // Preserve a copied label's schedule, part or other qualifier. Matching on
  // the printed label also keeps separate occurrences of a repeated number.
  if (start.includes('·') || /^(?:sch(?:ed(?:ule)?)?\.?|appendix|table|part)(?:\s|$)/.test(start)) {
    return { printed: printedLabel(start), label }
  }
}

function matchesReference(row, ref) {
  if (ref.printed) {
    const label = row.label || siteName(row.alias || row.site)
    return printedLabel(label) === ref.printed || (!ref.label && printedLabel(label.split(' · ')[0].split(' — ')[0]) === ref.printed)
  }
  if (numberOf(row.site) !== ref.number) return false
  if (!ref.unit) return true
  if (row.site.startsWith('subrule:') !== (ref.unit === 'subrule')) return false
  return /(?:^| · )Rule /.test(row.label) === (ref.unit === 'rule')
}

// A section can contain several paragraphs labelled (a). Only mark an
// exact, unique path of printed numbers, including each parent number.
export function paragraphAt(row, query) {
  const ref = printedReference(query)
  const blocks = row.entry?.[1]
  if (!ref?.label || !Array.isArray(blocks)) return null
  if (!matchesReference(row, ref)) {
    if (!ref.compact || row.hasPrefixedNumber || !matchesReference(row, { ...ref, number: ref.number.slice(1) })) return null
  }
  const { label } = ref
  const parts = label.slice(1, -1).toLowerCase().split(')(')
  const parents = []
  let index = -1
  for (const [i, [depth, number, , note]] of blocks.entries()) {
    if (depth < 1 || note) continue
    // A connecting sentence can separate (c) from (d) inside the same
    // subsection. Retain that parent for the next child, but never match
    // the unnumbered sentence itself. Repeated child labels stay ambiguous.
    const next = blocks[i + 1]
    const continues = !number && parents.length > depth && next?.[0] === depth + 1 && next[1]
    parents.length = depth
    if (continues) continue
    parents[depth - 1] = number.replace(/^\(|\)$/g, '').toLowerCase()
    if (depth !== parts.length || !parts.every((part, j) => part === parents[j])) continue
    if (index >= 0) return { label, index: -1 }
    index = i
  }
  return { label, index }
}

export function filterSections(rows, query) {
  const text = normalize(query)
  if (!text) return rows
  // A printed reference should select its own section, including each part
  // where numbering starts again. Do this before removing decimal points.
  const ref = printedReference(query)
  if (ref) {
    const exact = rows.filter(row => matchesReference(row, ref))
    if (exact.length) return exact
    if (ref.compact) {
      const short = { ...ref, number: ref.number.slice(1) }
      return rows.filter(row => matchesReference(row, short))
    }
    // A missing section 9.6 must not fall through to a word match on 96.
    if (ref.unit || ref.label || /\d/.test(ref.number) || query.includes('·') || /\bs \w/.test(ref.printed)) return []
  }
  return rows.filter(({ site, alias, title, wording, label }) => (text.length > 1 && wording?.includes(text)) || normalize([
    label || siteName(alias || site), siteName(site), alias, alias?.replaceAll('.', ' '), site.split('~')[0], title
  ].join(' ')).includes(text))
}

export function sectionList(data, law) {
  const repeated = new Map()
  for (const [site, count] of data.sections) {
    // Empty layout marker between 570.1 and 570.2. There is no printed
    // number, heading, text or reference at this position.
    if (law?.key === 'r15001' && site === 'body:' && count === 0) continue
    if (repeated.has(site)) repeated.get(site).duplicate = true
    else repeated.set(site, { site, count, title: data.titles?.[site] || '' })
  }
  const parts = reading.parts?.[law?.key]
  if (parts) return insertSupplements(law, parts.order.map(site => {
    const base = site.split('~')[0]
    if (base !== site) return { site, base, title: '', label: parts.labels[site] }
    return repeated.get(site) || { site, title: '' }
  }))
  const rows = [...repeated.values()]
  // Numbered items added since the outline sit in their published order.
  // Keep the older list of references intact and never guess their targets.
  for (const [site, before] of reading.inserts?.[law?.key] || []) {
    const i = rows.findIndex(row => row.site === before)
    if (i >= 0 && !repeated.has(site)) rows.splice(i, 0, { site, title: '' })
  }
  // The two sources count schedules differently. Match only the 15 headings
  // checked against the corresponding printed schedule on BC Laws.
  const pairs = schedules[data.pg?.id]
  for (const [key, title] of Object.entries(data.titles ?? {})) {
    if (repeated.has(key)) continue
    const alias = 'pg:' + key.slice(5)
    const row = repeated.get(pairs?.[alias])
    if (row && !row.duplicate) Object.assign(row, { title, alias })
    else rows.push({ site: alias, title, pgOnly: true })
  }
  return insertSupplements(law, rows)
}

function insertSupplements(law, rows) {
  if (!law?.supplements) return rows
  for (const [site, [label, before]] of Object.entries(law.supplements)) {
    const i = before ? rows.findIndex(r => r.site === before) : -1
    rows.splice(i < 0 ? rows.length : i, 0, { site, title: '', label, supplement: true })
  }
  return rows
}

// PGMaps stores the full address on each block, including continuations
// after a list. Print only a newly introduced label, preserving the raw data.
export function paragraphLabel(ref, previous = '') {
  if (!ref || previous.startsWith(ref)) return ''
  let start = ref.lastIndexOf('(')
  while (start > 0 && !previous.startsWith(ref.slice(0, start))) {
    start = ref.lastIndexOf('(', start - 1)
  }
  return ref.slice(Math.max(0, start))
}

// In these inventories 66 plain unit strings correspond to superscripts
// in the source. This is solely a presentation change.
export const displayUnits = words => words.replace(/\b(cm|m)([23])\b/g,
  (_, unit, exponent) => unit + (exponent === '2' ? '²' : '³'))

export const textSite = site => site?.replace(/^pg:/, 'body:')
export const defaultSection = law => law.feature?.section ?? (law.key === '137_2014a' ? 'body:4' : null) ?? relatedCode[law.key]?.section ?? law.bodies[0]?.[3] ?? null
export function resolveSection(law, rows, section) {
  if (section && rows.some(row => row.base === section)) return { site: section, missing: false }
  const exact = section && rows.find(r => r.site === section || r.alias === section)
  const alias = law.key === 'vanch' && section && rows.find(r => r.site === section + '.')
  const requested = exact || alias
  const row = requested || rows.find(r => r.site === defaultSection(law)) || rows[0]
  return { site: row?.site, missing: Boolean(section && !requested) }
}
export function bcLawsUrl(law, data, site) {
  if (law.code[site]) return law.code[site].publisher
  if (site === 'sch1:' && law.key === '213_99') return province + 'complete/statreg/213_99#ScheduleA'
  if (site === 'body:5' && law.key === '213_99') return province + 'complete/statreg/213_99#section5'
  const source = site && law.mapRefs.find(r => r.site === site && r.publisher.includes('#section'))
  if (source && !law.doc && !data.pg) return source.publisher
  const checked = law.doc || data.pg?.doc
  const doc = checked || law.fileId || published[law.key]
  if (!doc) return null
  const url = province + 'complete/statreg/' + doc
  if (!checked || site?.includes('~')) return url
  // CiviX sometimes combines a range, and schedules can restart at 1. These
  // headings and the Charter's non-breaking space were checked in the HTML.
  const anchor = anchors[law.key]?.[site] ?? (site?.startsWith('body:')
    ? '#section' + encodeURIComponent(site.slice(5).replaceAll('-', 't').replaceAll(' ', '')) : '')
  return url + anchor
}

export function readLawPlace(search = '') {
  const q = new URLSearchParams(search)
  const input = q.get('law')
  const law = byKey.get(input) ?? defaultLaw
  const plate = q.get('plate')
  const validPlate = (law.key === '96436' && fundPlates.includes(plate)) || (law.key === '96318' && roadPlates.includes(plate))
  const section = q.get('section') || (law.key === '213_99' && q.get('lawDistrict') === '93' ? 'body:3' : null)
  const portfolio = portfolioByCode.get(q.get('portfolio')) ?? null
  return {
    law, portfolio, section: input && input !== law.key ? null : section && !section.includes(':') ? 'body:' + section : section,
    plate: validPlate ? plate : null,
    area: law.key === '262_2023' && areaExamples.some(r => String(r.hundredths) === q.get('area')) ? Number(q.get('area')) : null,
    district: law.key === '213_99' && wards.some(([n]) => n === q.get('lawDistrict')) ? q.get('lawDistrict') : null,
    panel: ['sections', 'references', 'administration', 'lean', 'rules', 'records'].includes(q.get('lawTab')) ? q.get('lawTab') : 'sections',
    pair: healthPair(q.get('body')) ?? healthPair('northern-health'),
    unknown: Boolean((input && !byKey.has(input)) || (q.has('portfolio') && !portfolio)),
    unknownBody: law.key === '293_2001' && q.has('body') && !healthPair(q.get('body'))
  }
}
