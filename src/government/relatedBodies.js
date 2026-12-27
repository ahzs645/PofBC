// Public bodies connected to the identity catalogue but outside the provincial-government
// chronology. These are current, sourced catalogue records; they are never projected backwards
// into a ministry's historical responsibility or drawn as members of the provincial executive.

import { RURAL_HEALTH_BODIES, ruralConnectionsOf } from './ruralHealth.js'
import { FORREX_RELATED_BODY } from './forrex.js'
import { FPBC_RELATED_BODY } from './forestProfessionals.js'
import { BCWI_RELATED_BODY } from './bcWomensInstitute.js'
import { SCHOOL_RELATED_BODIES } from '../schools/integration.js'
import { TOURISM_RELATED_BODIES } from '../gallery/tourismPartners.js'
import { REGIONAL_DISTRICT_RELATED_BODIES } from '../gallery/regionalDistricts.js'
import { PUBLIC_ACCOUNTS_RELATED_BODIES } from './publicAccountsBodies.js'
import { POST_SECONDARY_RELATED_BODIES } from './postSecondaryBodies.js'
import { OKANAGAN_SOURCES, okanaganHistoryFor } from './okanaganInstitutions.js'
import { FUNDED_RELATED_BODIES } from './fundedBodies.js'
import { withOrganizationLinks } from './organizationLinks.js'
import { POLICE_RELATED_BODIES } from '../police/integration.js'

export const RELATED_BODIES_AS_OF = '2026-11-15'

const source = (title, url) => ({ title, url })
const TRANSIT_OVERVIEW = source('TransLink — Corporate overview', 'https://www.translink.ca/about-us/about-translink/corporate-overview')
const TRANSIT_GOVERNANCE = source('TransLink — Governance model', 'https://www.translink.ca/about-us/about-translink/governance-model')
const TRANSIT_OPERATORS = source('TransLink — Operating companies', 'https://www.translink.ca/about-us/about-translink/operating-companies')
const CMBC = source('TransLink — Coast Mountain Bus Company', `${TRANSIT_OPERATORS.url}/coast-mountain-bus-company`)
const BCRTC = source('TransLink — British Columbia Rapid Transit Company', `${TRANSIT_OPERATORS.url}/british-columbia-rapid-transit-company`)
const WCE = source('TransLink — West Coast Express', `${TRANSIT_OPERATORS.url}/west-coast-express`)
const POLICE = source('TransLink — Transit Police', `${TRANSIT_OPERATORS.url}/transit-police`)
const METRO = source('Metro Vancouver — Governance structure', 'https://metrovancouver.org/boards/governance-structure')
const POSTSECONDARY = source('Province of BC — Public post-secondary institutions', 'https://www2.gov.bc.ca/gov/content/education-training/post-secondary-education/find-a-program-or-institution/find-an-institution')
const UNBC_HISTORY = source('UNBC — History', 'https://www.unbc.ca/about-unbc/history')
const UNBC_ACT = source('University of Northern British Columbia Act, SBC 1990, c.28', 'https://www.bclaws.gov.bc.ca/civix/document/id/94consol18/94consol18/90028')

export const RELATED_BODY_KINDS = {
  'school-district': 'School district',
  'tourism-association': 'Tourism association',
  'tourism-region': 'Tourism region',
  'tourism-collaboration': 'Tourism collaboration',
  'tourism-enterprise': 'Tourism enterprise',
  'tourism-initiative': 'Tourism initiative',
  'francophone-school-district': 'Francophone school district',
  'regional-transportation-authority': 'Regional transportation authority',
  'transit-company': 'Transit operating company',
  'transit-police': 'Transit police service',
  'police-service': 'Police service',
  'police-unit': 'Integrated police unit',
  'historical-policing-program': 'Historical policing or security program',
  'regional-federation': 'Regional federation',
  'ferry-authority': 'Ferry authority',
  'emergency-communications': 'Emergency communications corporation',
  'statutory-authority': 'Statutory authority',
  'independent-regulator': 'Independent regulator',
  'development-trust': 'Economic development trust',
  'development-society': 'Economic development society',
  'nonprofit-society': 'Nonprofit society',
  'joint-committee': 'Joint committee',
  'professional-association': 'Professional association',
  'professional-regulator': 'Professional regulatory body',
  'rural-institute': 'Rural institute continued by statute',
  'medical-division': 'Division of family practice',
  'clinical-network': 'Clinical network',
  'health-research-network': 'Health research network',
  'public-university': 'Public university',
  'public-college': 'Public college',
  'public-institute': 'Public institute',
  'charitable-society': 'Charitable society',
  'corporate-subsidiary': 'Corporate subsidiary',
  'gaming-centre': 'Community gaming centres',
  'affiliated-health-society': 'Affiliated health care society',
  'health-sector-society': 'Health sector society',
  'national-nonprofit': 'National not-for-profit corporation',
  'members-society': 'Members’ not-for-profit organization',
  'statutory-foundation': 'Statutory foundation',
  'project-authority': 'Project authority',
  'exhibition-corporation': 'Exhibition corporation',
  'provincial-society': 'Provincially funded society',
  'service-brand': 'Public service brand',
  'research-funder': 'Research funder',
  'research-institute': 'Research institute',
  'grant-making-society': 'Grant-making society',
  'program-delivery-society': 'Society delivering provincial programs',
  'statutory-trust': 'Trust created by statute',
  'charitable-foundation': 'Charitable foundation'
}

/**
 * How the directory lists them: a few families a reader would recognize, rather than one heading per
 * kind, since most kinds have a single member. Grouping is presentation only; each record keeps its
 * own kind and governance.
 */
export const RELATED_BODY_GROUPS = [
  { id: 'police-services', label: 'Police services, units and programs', kinds: ['police-service', 'police-unit', 'historical-policing-program'] },
  { id: 'school-districts', label: 'School districts', kinds: ['school-district', 'francophone-school-district'] },
  { id: 'transit', label: 'Transit in Metro Vancouver', kinds: ['regional-transportation-authority', 'transit-company', 'transit-police'] },
  { id: 'services', label: 'Regional and public services', kinds: ['regional-federation', 'ferry-authority', 'emergency-communications', 'statutory-authority', 'independent-regulator', 'corporate-subsidiary', 'gaming-centre', 'statutory-foundation', 'project-authority', 'exhibition-corporation', 'provincial-society', 'service-brand'] },
  { id: 'health-societies', label: 'Hospitals and health sector societies', kinds: ['affiliated-health-society', 'health-sector-society', 'national-nonprofit'] },
  { id: 'tourism', label: 'Tourism and destination management', kinds: ['tourism-association', 'tourism-region', 'tourism-collaboration', 'tourism-enterprise', 'tourism-initiative'] },
  { id: 'development', label: 'Economic development', kinds: ['development-trust', 'development-society'] },
  { id: 'rural-health', label: 'Rural health and medical practice', kinds: ['nonprofit-society', 'joint-committee', 'professional-association', 'medical-division', 'clinical-network', 'health-research-network'] },
  { id: 'funded', label: 'Provincially funded research and grant-makers', kinds: ['research-funder', 'research-institute', 'grant-making-society', 'program-delivery-society', 'statutory-trust', 'charitable-foundation'] },
  { id: 'professions', label: 'Professional regulators', kinds: ['professional-regulator'] },
  { id: 'rural', label: 'Rural and farm institutes', kinds: ['rural-institute'] },
  { id: 'learning', label: 'Education and science', kinds: ['public-university', 'public-college', 'public-institute', 'charitable-society', 'members-society'] }
]

/** The given bodies in their groups, in catalogue order, leaving out groups with none of them. */
export const groupRelatedBodies = (bodies) => {
  const groups = RELATED_BODY_GROUPS.map((group) => ({ ...group, bodies: bodies.filter((body) => group.kinds.includes(body.kind)) }))
  const grouped = new Set(RELATED_BODY_GROUPS.flatMap((group) => group.kinds))
  const rest = bodies.filter((body) => !grouped.has(body.kind))
  if (rest.length) groups.push({ id: 'other', label: 'Other organizations', kinds: [], bodies: rest })
  return groups.filter((group) => group.bodies.length)
}

const employer = (slug, label, extra = {}) => ({ slug, label, ...extra })
const relation = (id, label, description, extra = {}) => ({ id, label, description, ...extra })
const university = (id, name, shortName, officialUrl, slug) => ({
  id, name, shortName, kind: 'public-university', aliases: [shortName], officialUrl,
  description: `${name} is a public post-secondary institution in British Columbia. Its institutional identity and disclosed employer records are connected here.`,
  sources: [POSTSECONDARY], salaryEmployers: [employer(slug, name)], relationships: []
})

export const RELATED_BODIES = [
  ...POLICE_RELATED_BODIES,
  ...SCHOOL_RELATED_BODIES,
  ...TOURISM_RELATED_BODIES,
  ...REGIONAL_DISTRICT_RELATED_BODIES,
  FORREX_RELATED_BODY,
  FPBC_RELATED_BODY,
  BCWI_RELATED_BODY,
  ...RURAL_HEALTH_BODIES,
  ...PUBLIC_ACCOUNTS_RELATED_BODIES,
  ...POST_SECONDARY_RELATED_BODIES,
  ...FUNDED_RELATED_BODIES,
  {
    id: 'translink', name: 'South Coast British Columbia Transportation Authority', shortName: 'TransLink',
    aliases: ['TransLink', 'Greater Vancouver Transportation Authority', 'GVTA', 'SCBCTA'],
    kind: 'regional-transportation-authority', officialUrl: 'https://www.translink.ca/',
    description: 'TransLink plans and manages transportation across Metro Vancouver. Its governance includes its Board of Directors and the Mayors’ Council on Regional Transportation. It delivers services through operating companies and contractors.',
    historyNote: 'Created in 1999. Greater Vancouver Transportation Authority is an earlier name; this current catalogue record does not reconstruct its governance in every earlier year.',
    sources: [TRANSIT_OVERVIEW, TRANSIT_GOVERNANCE],
    salaryEmployers: [employer('translink', 'TransLink', { sector: 'Regional transportation' })],
    relationships: [
      relation('coast-mountain-bus-company', 'Coast Mountain Bus Company', 'Operating company'),
      relation('british-columbia-rapid-transit-company', 'British Columbia Rapid Transit Company', 'Operating company'),
      relation('west-coast-express', 'West Coast Express', 'Operating company and service'),
      relation('metro-vancouver-transit-police', 'Metro Vancouver Transit Police', 'Transit policing within the TransLink enterprise'),
      relation('metro-vancouver', 'Metro Vancouver', 'Regional planning relationship')
    ]
  },
  {
    id: 'coast-mountain-bus-company', name: 'Coast Mountain Bus Company Ltd.', shortName: 'Coast Mountain Bus Company',
    aliases: ['CMBC', 'Coast Mountain BusLink', 'SeaBus', 'Transit Security'], kind: 'transit-company',
    officialUrl: CMBC.url,
    description: 'A TransLink operating company providing most regional bus services and SeaBus. Its support services include Transit Security, which is separate from Transit Police.',
    sources: [CMBC, TRANSIT_OPERATORS],
    salaryEmployers: [employer('coast-mountain-bus-company', 'Coast Mountain Bus Company', { sector: 'Regional transportation' })],
    relationships: [relation('translink', 'TransLink', 'TransLink operating company')]
  },
  {
    id: 'british-columbia-rapid-transit-company', name: 'British Columbia Rapid Transit Company Ltd.', shortName: 'BCRTC',
    aliases: ['BCRTC', 'SkyTrain'], kind: 'transit-company', officialUrl: BCRTC.url,
    description: 'BCRTC operates and maintains the Expo and Millennium SkyTrain lines and the West Coast Express service on behalf of TransLink. It also manages the agreement with InTransitBC for Canada Line operation and maintenance.',
    sources: [BCRTC],
    salaryEmployers: [employer('british-columbia-rapid-transit-company', 'British Columbia Rapid Transit Company', { sector: 'Regional transportation' })],
    relationships: [relation('translink', 'TransLink', 'TransLink operating company'), relation('west-coast-express', 'West Coast Express', 'Operates the commuter rail service')]
  },
  {
    id: 'west-coast-express', name: 'West Coast Express Limited', shortName: 'West Coast Express', aliases: ['WCE'],
    kind: 'transit-company', officialUrl: WCE.url,
    description: 'West Coast Express is the commuter rail service between Vancouver and Mission and a company within the TransLink enterprise. The service began in 1995; its operation is managed by BCRTC.',
    sources: [WCE, BCRTC, TRANSIT_OVERVIEW],
    salaryEmployers: [employer('west-coast-express', 'West Coast Express', { sector: 'Regional transportation' })],
    relationships: [relation('translink', 'TransLink', 'Part of the TransLink enterprise'), relation('british-columbia-rapid-transit-company', 'BCRTC', 'Service operation')]
  },
  {
    id: 'metro-vancouver-transit-police', name: 'Metro Vancouver Transit Police', shortName: 'Transit Police',
    policeService: 'metro-vancouver-transit-police', policeHistoryFamily: 'transit',
    policeService: 'metro-vancouver-transit-police',
    aliases: ['Transit Police', 'TransLink Security Management Ltd.', 'TSML', 'South Coast British Columbia Transportation Authority Police Service'],
    kind: 'transit-police', officialUrl: 'https://transitpolice.ca/',
    description: 'A designated policing unit providing policing across Metro Vancouver’s transit system. Oversight comes from an independent Transit Police Board. Transit Security and Transit Police are separate services.',
    sources: [POLICE, CMBC, source('TransLink — 2025 Financial Information Act filing and remuneration report', 'https://www.translink.ca/-/media/translink/documents/about-translink/corporate-reports/translink_employee_remuneration/2025-financial-information-act-filing-and-remuneration-report.pdf')],
    salaryEmployers: [
      employer('transit-police', 'Transit Police / TransLink Security Management disclosures'),
      employer('metro-vancouver-transit-police', 'Metro Vancouver Transit Police, separately filed records')
    ],
    salaryNote: 'The salary catalogue retains two employer files. These links do not merge their observations or treat matching names as the same person. The official employee disclosures identify TransLink Security Management Ltd.',
    relationships: [relation('translink', 'TransLink', 'Transit policing within the TransLink enterprise')]
  },
  {
    id: 'metro-vancouver', name: 'Metro Vancouver', shortName: 'Metro Vancouver',
    aliases: ['GVRD', 'Greater Vancouver Regional District', 'MVRD', 'Metro Vancouver Regional District'],
    kind: 'regional-federation', officialUrl: 'https://metrovancouver.org/',
    description: 'Metro Vancouver coordinates regional services through four separate legal entities and boards: Metro Vancouver Regional District, Greater Vancouver Water District, Greater Vancouver Sewerage and Drainage District, and Metro Vancouver Housing Corporation.',
    sources: [METRO, source('Metro Vancouver — About us', 'https://metrovancouver.org/about-us')],
    salaryEmployers: [employer('metro-vancouver', 'Metro Vancouver')],
    relationships: [relation('translink', 'TransLink', 'Separate regional transportation authority')]
  },
  {
    id: 'e-comm', name: 'E-Comm 9-1-1', shortName: 'E-Comm', aliases: ['E-Comm', 'EComm', 'E-Comm 911'],
    kind: 'emergency-communications', officialUrl: 'https://www.ecomm911.ca/',
    description: 'An emergency communications corporation serving local governments and public safety agencies. Its shareholders participate in its radio network and appoint its board. It operates on a cost-recovery basis.',
    sources: [source('E-Comm — Shareholders', 'https://www.ecomm911.ca/about-e-comm/shareholders/')], salaryEmployers: [], relationships: []
  },
  {
    id: 'land-title-and-survey-authority', name: 'Land Title and Survey Authority of British Columbia', shortName: 'LTSA', aliases: ['LTSA'],
    kind: 'statutory-authority', officialUrl: 'https://ltsa.ca/',
    description: 'A non-governmental, self-funded statutory corporation operating British Columbia’s land title and survey systems and other land-related registries. It began operating on 20 January 2005, the day the operative sections of its Act came into force, under a 60-year agreement with the Province. LandSure Systems Ltd. is its wholly-owned subsidiary.',
    sources: [source('LTSA — About us', 'https://ltsa.ca/about-ltsa/'), source('LTSA — Our mandate', 'https://ltsa.ca/about-ltsa/ltsa-mandate/'),
      source('LTSA — Annual report, 20 January to 31 March 2005 (PDF p. 27)', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/313058'),
      source('B.C. Regulations Bulletin No. 3, 24 January 2005 (B.C. Reg. 16/2005)', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/276766'),
      source('LTSA operating agreement with the Province (PDF p. 6)', 'https://digitalcollections.llbc.leg.bc.ca/handle/123456789/313037')],
    salaryEmployers: [],
    relationships: [relation('landsure-systems', 'LandSure Systems Ltd.', 'Wholly-owned subsidiary that develops and operates LTSA’s land-registry technology')]
  },
  {
    id: 'landsure-systems', name: 'LandSure Systems Ltd.', shortName: 'LandSure', aliases: ['LandSure', 'LandSure Systems'],
    kind: 'corporate-subsidiary', officialUrl: 'https://www.landsure.ca/',
    description: 'A wholly-owned subsidiary of the Land Title and Survey Authority of British Columbia. It develops and operates LTSA’s mission-critical technology for land-related transactions, as part of the business model that funds LTSA’s continued improvement.',
    sources: [source('LandSure Systems — Welcome', 'https://www.landsure.ca/'), source('LTSA — About us', 'https://ltsa.ca/about-ltsa/')],
    salaryEmployers: [],
    relationships: [relation('land-title-and-survey-authority', 'Land Title and Survey Authority of British Columbia', 'Its parent and sole owner')]
  },
  {
    id: 'consumer-protection-bc', name: 'Consumer Protection BC', shortName: 'Consumer Protection BC', aliases: ['CPBC', 'Business Practices and Consumer Protection Authority'],
    kind: 'independent-regulator', officialUrl: 'https://www.consumerprotectionbc.ca/',
    description: 'A not-for-profit regulator administering consumer protection responsibilities delegated by the Province. It licenses and inspects regulated businesses, handles inquiries and investigates potential breaches.',
    sources: [source('Consumer Protection BC — About us', 'https://www.consumerprotectionbc.ca/about-us/'), source('Consumer Protection BC — Our authority and governance', 'https://www.consumerprotectionbc.ca/about-us/our-authority-governance/')], salaryEmployers: [], relationships: []
  },
  {
    id: 'nechako-kitamaat-development-fund', name: 'Nechako-Kitamaat Development Fund Society', shortName: 'NKDF', aliases: ['NKDF', 'Nechako Kitamaat Development Fund'],
    kind: 'development-society', officialUrl: 'https://nkdf.org/',
    description: 'An economic development society supporting northern communities affected by the Kitimat-Kemano project and Nechako Reservoir. Its fund originated in contributions from the Province and Alcan; the society was incorporated in 1999.',
    sources: [source('NKDF — Program guidelines, updated June 2026', 'https://nkdf.org/how-to-apply/how-to-apply/program-guidelines')], salaryEmployers: [], relationships: []
  },
  {
    id: 'science-world', name: 'ASTC Science World Society', shortName: 'Science World', aliases: ['Science World', 'ASTC'],
    kind: 'charitable-society', officialUrl: 'https://www.scienceworld.ca/',
    description: 'Science World is a charitable non-profit science centre in Vancouver with learning programs across British Columbia. Its registered organization is ASTC Science World Society.',
    sources: [source('Science World — About us', 'https://www.scienceworld.ca/about/')], salaryEmployers: [], relationships: []
  },
  {
    ...university('university-of-british-columbia', 'University of British Columbia', 'UBC', 'https://www.ubc.ca/', 'university-of-bc'),
    checked: '2026-12-18',
    historyNote: 'UBC has two campuses with a senate each. Its Okanagan campus, in Kelowna, was formed from Okanagan University College. The Province announced the plan on 17 March 2004. The University Amendment Act, 2004 enlarged UBC’s board from 1 April 2005 and created the Okanagan senate from 1 September 2005. The North Kelowna campus and most of the university college’s degree programs passed to UBC effective 1 July 2005, and the rest of it became the new Okanagan College.',
    history: okanaganHistoryFor('university-of-british-columbia'),
    relationships: [
      { id: 'ubc-okanagan-campus', label: 'UBC Okanagan', register: true, period: 'from 1 July 2005', description: 'Its Okanagan campus in Kelowna, with its own senate.', source: OKANAGAN_SOURCES.ubcMilestones },
      { id: 'okanagan-university-college', label: 'Okanagan University College', register: true, period: '1989 to 1 July 2005', description: 'Offered degrees with UBC from 1989. Its North Kelowna campus and degree programs became UBC Okanagan.', source: OKANAGAN_SOURCES.accounts },
      { id: 'okanagan-college', label: 'Okanagan College', period: 'from 1 July 2005', description: 'Took the rest of Okanagan University College when UBC took the North Kelowna campus.', source: OKANAGAN_SOURCES.keys }
    ],
    sources: [POSTSECONDARY, OKANAGAN_SOURCES.release2004, OKANAGAN_SOURCES.ubcMessage2004, OKANAGAN_SOURCES.universityAct, OKANAGAN_SOURCES.ubcCalendar, OKANAGAN_SOURCES.accounts, OKANAGAN_SOURCES.keys, OKANAGAN_SOURCES.opening2005, OKANAGAN_SOURCES.ubcMilestones, OKANAGAN_SOURCES.wikipedia]
  },
  university('simon-fraser-university', 'Simon Fraser University', 'SFU', 'https://www.sfu.ca/', 'simon-fraser-university'),
  university('university-of-victoria', 'University of Victoria', 'UVic', 'https://www.uvic.ca/', 'university-of-victoria'),
  {
    ...university('university-of-northern-bc', 'University of Northern British Columbia', 'UNBC', 'https://www.unbc.ca/', 'university-of-northern-bc'),
    checked: '2026-11-19',
    description: 'UNBC is a public university established through legislation after a regional campaign led by the Interior University Society. Its origins and reconstructed campaign artwork are connected through the identity collection.',
    historyNote: 'The Interior University Society was incorporated on 1 December 1987. The UNBC Act passed on 22 June 1990, received assent on 6 July and came into force on 20 July. UNBC officially opened on 17 August 1994. The society and university were separate organisations; this was not a corporate rename.',
    sources: [POSTSECONDARY, UNBC_HISTORY, UNBC_ACT]
  },
  {
    id: 'bcit', name: 'British Columbia Institute of Technology', shortName: 'BCIT', aliases: ['BCIT'],
    kind: 'public-institute', officialUrl: 'https://www.bcit.ca/',
    description: 'BCIT is a public post-secondary institute in British Columbia. Its institutional identity and disclosed employer records are connected here.',
    sources: [POSTSECONDARY], salaryEmployers: [employer('bcit', 'BCIT')], relationships: []
  }
].map((body) => ({ ...(body.historical ? body : withOrganizationLinks(body)), relationships: [...(body.relationships ?? []), ...ruralConnectionsOf(body.id)], checked: body.checked ?? RELATED_BODIES_AS_OF, chronology: 'current-catalogue' }))

const BY_ID = new Map(RELATED_BODIES.map((body) => [body.id, body]))
export const relatedBodyById = (id) => BY_ID.get(id) ?? null

/**
 * Related bodies that list a government node among their connections and ask for it to be shown back
 * there (`reciprocal`), with each connection as the body records it.
 */
const RECIPROCAL = new Map()
for (const body of RELATED_BODIES) {
  for (const connection of body.relationships) {
    if (!connection.reciprocal) continue
    if (!RECIPROCAL.has(connection.id)) RECIPROCAL.set(connection.id, [])
    RECIPROCAL.get(connection.id).push({ body, connection })
  }
}
export const reciprocalConnectionsTo = (id) => RECIPROCAL.get(id) ?? []

/** Existing government deep links resolve these IDs to the current catalogue, never to an old year. */
export const relatedBodyPlace = (id) => relatedBodyById(id) ? { view: 'government', mode: 'related', node: id } : null

/** Name aliases aid discovery; they do not merge organizations or confer a historical identity. */
export const searchRelatedBodies = (query = '') => {
  const words = query.toLocaleLowerCase('en-CA').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(/\s+/).filter(Boolean)
  return RELATED_BODIES.filter((body) => {
    const text = [body.name, body.shortName, ...(body.aliases ?? []), RELATED_BODY_KINDS[body.kind]].join(' ').toLocaleLowerCase('en-CA').replace(/[^\p{L}\p{N}]+/gu, ' ')
    return words.every((word) => text.includes(word))
  })
}

// Each original disclosure keeps its own employer slug and observations. Two files may link to
// the same organization, but this lookup never rewrites aliases, combines rows or matches people.
export const RELATED_SALARY_LINKS = Object.fromEntries(RELATED_BODIES.flatMap((body) => body.salaryEmployers.map((entry) => [entry.slug, { body: body.id, ...(entry.sector ? { sector: entry.sector } : {}) }])))

/** Add organization links to the two existing salary metadata shapes without changing source data. */
export const connectRelatedSalaryBodies = (index) => {
  if (!Array.isArray(index?.employers)) return index
  const entries = index.employers
  const sourceEmployerSectors = { ...index.sourceEmployerSectors }
  const connect = (entry, id) => {
    // Person index rows are [display name, sector, graph body, employer slug].
    if (Array.isArray(entry)) {
      const link = Object.hasOwn(RELATED_SALARY_LINKS, entry[3]) ? RELATED_SALARY_LINKS[entry[3]] : null
      if (!link || entry[2]) return entry
      const linked = [...entry]
      linked[2] = link.body
      if (link.sector) {
        sourceEmployerSectors[id] ??= entry[1]
        linked[1] = link.sector
      }
      return linked
    }
    const link = Object.hasOwn(RELATED_SALARY_LINKS, entry?.slug) ? RELATED_SALARY_LINKS[entry.slug] : null
    if (!link || entry.body) return entry
    return { ...entry, body: link.body, ...(link.sector ? { sourceSector: entry.sourceSector ?? entry.sector, sector: link.sector } : {}) }
  }
  return {
    ...index,
    employers: entries.map(connect),
    ...(Object.keys(sourceEmployerSectors).length ? { sourceEmployerSectors } : {})
  }
}
