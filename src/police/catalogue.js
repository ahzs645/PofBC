// Police organizations and their published service responsibilities. The RCMP directory is a
// separate kind of record: its regional units, satellite offices and referrals are not independent
// police departments. Sources are resolved here so every export carries its evidence with it.
import municipal from './data/municipal.json' with { type: 'json' }
import specialist from './data/specialized-history.json' with { type: 'json' }
import directory from './data/rcmp.json' with { type: 'json' }

export const POLICE_AS_OF = '2026-12-08'
export const POLICE_CATEGORIES = [
  { id: 'municipal', label: 'Municipal departments', description: 'The complete current roster of 12 independent departments serving 13 municipalities.' },
  { id: 'indigenous', label: 'Indigenous police service', description: 'The self-administered Stl’atl’imx service and its designated reserve service area.' },
  { id: 'provincial', label: 'Provincial RCMP', description: 'The RCMP organization behind provincial and contracted municipal policing.' },
  { id: 'rcmp', label: 'RCMP directory', description: 'Official directory entries, including regional units, satellite offices and referrals. These are not a count of autonomous departments.' },
  { id: 'specialized', label: 'Specialized services', description: 'Transit, railway, organized-crime and military services with overlapping or purpose-specific responsibilities.' },
  { id: 'integrated', label: 'Integrated policing', description: 'A documented integrated unit; this is not an exhaustive inventory of operational teams.' },
  { id: 'oversight', label: 'Independent investigations', description: 'The IIO’s investigative mandate, separate from general community policing.' },
  { id: 'historical', label: 'Historical predecessors', description: 'Documented examples and successors, not a complete historical census.' }
]

export const POLICE_BOUNDARY_REFERENCE = {
  title: 'Province of B.C. — Police Jurisdiction Boundaries',
  url: 'https://catalogue.data.gov.bc.ca/dataset/police-jurisdiction-boundaries',
  serviceUrl: 'https://delivery.maps.gov.bc.ca/arcgis/rest/services/whse/bcgw_pub_whse_admin_boundaries/MapServer/24',
  licenceUrl: 'https://bcgov.github.io/data-publication/pages/dps_licences.html',
  checkedAt: POLICE_AS_OF,
  geometryIncluded: false,
  notes: [
    'The official layer is a reference, not a verified map of the service areas in this directory. Its geometry has no confirmed current effective date.',
    'The inspected layer still labels Surrey as RCMP and combines the former Ridge Meadows area. It also classifies Stl’atl’imx as RCMP and includes a DND area among its independent labels.',
    'The catalogue’s December 2026 metadata update does not establish that its policing boundaries were updated then.',
    'The dataset is published as Access Only. Its boundary geometry is not redistributed here; the official catalogue and service remain linked for reference.'
  ]
}

export const POLICE_SCOPE_NOTES = [
  ...municipal.modelNotes,
  ...directory.interpretationNotes,
  'Current independent municipal departments are complete against the provincial and OPCC rosters. Specialized national services, integrated teams and historical predecessors are a documented selection, with their limits recorded individually.',
  'A service-area statement describes operational responsibility. It is not a certified legal polygon and does not establish the outer limit of an officer’s powers.',
  'Municipalities, Nations, reserve lands and traditional territories are distinct geographies. A land acknowledgement alone is not evidence of policing responsibility.'
]

const sourceMap = new Map(municipal.sources.map((entry) => [entry.id, { ...entry, checkedAt: POLICE_AS_OF }]))
const sourceByUrl = new Map([...sourceMap.values()].map((entry) => [entry.url, entry.id]))
function addSource(entry, suggestedId) {
  if (sourceByUrl.has(entry.url)) return sourceByUrl.get(entry.url)
  let id = suggestedId
  let suffix = 2
  while (sourceMap.has(id)) id = `${suggestedId}-${suffix++}`
  sourceMap.set(id, { id, ...entry, checkedAt: POLICE_AS_OF })
  sourceByUrl.set(entry.url, id)
  return id
}
const asList = (value) => Array.isArray(value) ? value : value ? [value] : []
const unique = (values) => [...new Set(values.filter(Boolean))]
const idOf = (id) => ({
  'police-metro-vancouver-transit': 'metro-vancouver-transit-police',
  'police-bc-provincial-historical': 'bc-provincial-police'
}[id] ?? id)

const ARMS_HOLDERS = new Set([
  'central-saanich-police', 'delta-police', 'metro-vancouver-transit-police', 'nelson-police',
  'new-westminster-police', 'port-moody-police', 'saanich-police', 'surrey-police',
  'vancouver-police', 'victoria-police', 'west-vancouver-police'
])
const SALARY_EMPLOYERS = {
  'central-saanich-police': 'central-saanich-police', 'delta-police': 'delta-police',
  'metro-vancouver-transit-police': 'metro-vancouver-transit-police', 'nelson-police': 'nelson-police',
  'new-westminster-police': 'new-west-police', 'port-moody-police': 'port-moody-police',
  'saanich-police': 'saanich-police', 'surrey-police': 'surrey-police',
  'vancouver-police': 'vancouver-police', 'victoria-police': 'victoria-police'
}
function artworkOf(id, lead) {
  return {
    status: ARMS_HOLDERS.has(id) ? 'existing-heraldic-holdings' : lead ? 'source-lead' : 'not-yet-catalogued',
    note: ARMS_HOLDERS.has(id)
      ? 'Published heraldic artwork is already held in Coats of Arms. A grant or registration dates that specimen; it does not automatically date adoption of a current operational logo.'
      : lead ? 'An official identity or historical source is linked for further acquisition. No new logo file is claimed here.'
        : 'A separate artwork acquisition has not yet been documented for this record.',
    ...(ARMS_HOLDERS.has(id) ? { armsHolder: id } : {}),
    ...(id === 'metro-vancouver-transit-police' ? { galleryCollection: 'collected-metro-vancouver-transit-police' } : {}),
    ...(id === 'sub-independent-investigations-office' ? { status: 'existing-gallery-holdings', galleryCollection: 'collected-sub-independent-investigations-office', note: 'The existing gallery holds source SVG versions of the IIO identity. Each specimen retains its own source and observation date.' } : {}),
    ...(lead ? { url: lead } : {})
  }
}
function normalize(record) {
  return {
    aliases: [], municipalities: [], communities: [], jurisdictionNotes: [], history: [],
    relatedServices: [], checkedAt: POLICE_AS_OF,
    ...record,
    sources: unique(record.sources ?? []),
    ...(SALARY_EMPLOYERS[record.id] ? { employerSlug: SALARY_EMPLOYERS[record.id] } : {}),
    artwork: record.artwork ?? artworkOf(record.id),
    // These subjects are added by the adapter; RCMP office listings remain children of the service.
    ...(!['rcmp', 'oversight'].includes(record.category) ? { identitySubject: record.id } : {})
  }
}

const municipalRecords = municipal.departments.map((record) => {
  const category = record.type === 'indigenous-self-administered' ? 'indigenous' : 'municipal'
  const notes = [...(record.jurisdictionNotes ?? [])]
  const history = []
  if (record.effectiveFrom) history.push({
    date: record.effectiveFrom,
    event: category === 'indigenous' ? 'Regulatory service designation took effect.' : 'Became the primary police of jurisdiction.',
    sourceIds: category === 'indigenous' ? ['stlatlimx-regulation', 'stlatlimx-about'] : ['surrey-final-phase-2026']
  })
  if (record.transition) {
    const transition = record.transition
    notes.unshift(`Temporary RCMP frontline support: ${transition.temporarySupportArea}. The announced completion target is ${transition.expectedCompletion}; it is a planned date.`)
    history.push({ date: transition.latestChange, event: 'SPS began the final District 2 phase, with temporary RCMP frontline support in the identified area.', sourceIds: [transition.source] })
    history.push({ date: transition.expectedCompletion, event: 'Planned completion of the transition; not recorded as completed.', planned: true, sourceIds: [transition.source] })
  }
  return normalize({
    ...record, category,
    communities: unique([...(record.communities ?? []), ...(record.additionalServedAreas ?? []).map((area) => area.name)]),
    sources: unique([...record.sources, 'police-act-38']),
    jurisdictionNotes: notes, history,
    artwork: artworkOf(record.id, record.artworkResearch?.[0] ? sourceMap.get(record.artworkResearch[0].source)?.url : undefined)
  })
})

const successors = {
  'bc-provincial-police': ['bc-rcmp'],
  'police-matsqui-historical': ['abbotsford-police'],
  'police-surrey-historical': ['bc-rcmp', 'surrey-police'],
  'police-esquimalt-historical': ['victoria-police'],
  'police-point-grey-historical': ['vancouver-police'],
  'police-south-vancouver-historical': ['vancouver-police'],
  'police-north-vancouver-city-historical': ['bc-provincial-police'],
  'police-cleu-historical': ['police-organized-crime-agency-bc']
}
const specializedRecords = [...specialist.records, ...specialist.historical].map((entry) => {
  const id = idOf(entry.id)
  const sources = [...entry.sources, ...(entry.artworkSources ?? [])]
    .map((source, index) => addSource(source, `${id}-source-${index + 1}`))
  const historical = entry.status === 'historical'
  let history = []
  const start = entry.startDate ?? entry.startYear ?? entry.established
  const end = entry.endDate ?? entry.endYear
  if (start) history.push({ date: String(start), event: entry.datesNote ?? 'Establishment or documented start of this organization.', sourceIds: sources })
  if (entry.operationalSince) history.push({ date: entry.operationalSince, event: 'Became operational; this is distinct from legal establishment.', sourceIds: sources })
  if (end) history.push({ date: String(end), event: entry.successor ? `Transition or end of the documented period. Successor: ${entry.successor}` : 'End of the documented period.', sourceIds: sources })
  if (entry.historyEvents) history = entry.historyEvents.map(({ sourceUrls, ...event }) => ({
    ...event, sourceIds: (sourceUrls ?? []).map((url) => sourceByUrl.get(url)).filter(Boolean)
  }))
  return normalize({
    id, name: entry.name, legalName: entry.officialName, aliases: entry.aliases ?? [],
    category: historical ? 'historical' : entry.type === 'integrated-policing-unit' ? 'integrated' : 'specialized',
    status: entry.status, type: entry.type, scope: entry.scope,
    website: entry.website ?? entry.sources[0]?.url,
    boardName: entry.governance,
    jurisdictionSummary: entry.jurisdiction,
    jurisdictionKind: historical ? 'historical-service-area' : entry.scope,
    jurisdictionNotes: [...asList(entry.jurisdictionNotes), ...asList(entry.datesNote), ...asList(entry.researchNotes)],
    communities: entry.serviceLocations ?? [],
    history, sources,
    relatedServices: [
      ...(entry.relatedServiceIds ?? []).map((otherId) => ({ id: idOf(otherId), relation: 'Integrated operational relationship' })),
      ...(successors[id] ?? []).map((otherId) => ({ id: otherId, relation: id === 'police-surrey-historical' && otherId === 'surrey-police' ? 'Later independent municipal service' : 'Successor policing organization' }))
    ],
    artwork: artworkOf(id, entry.artworkSources?.[0]?.url)
  })
})

const rcmpOrganizationSources = [
  addSource({ title: 'RCMP — Your BC RCMP / E Division', url: 'https://rcmp.ca/en/bc/corporate-information' }, 'rcmp-organization'),
  'ubcm-policing', 'police-act-38',
  addSource({ title: 'Federal implementation report 2017–2022 — RCMP M Division in northern B.C. (published 2026)', url: 'https://rcaanc-cirnac.gc.ca/eng/1769702884123/1769702903464' }, 'rcmp-northern-arrangement'),
  addSource({ title: 'B.C. Hansard, May 2, 2023 — Lower Post and M Division', url: 'https://api.lims.leg.bc.ca/hdms/file/Debates/42nd4th/20230502am-Hansard-n319.html' }, 'rcmp-lower-post-hansard'),
  addSource({ title: 'RCMP — British Columbia detachment directory', url: directory.sourceUrl }, 'rcmp-directory')
]
const organizationRecords = [normalize({
  id: 'bc-rcmp', name: 'Royal Canadian Mounted Police — British Columbia', shortName: 'BC RCMP / E Division',
  aliases: ['E Division', 'BC RCMP', 'Royal Canadian Mounted Police'], category: 'provincial', status: 'current',
  website: 'https://rcmp.ca/en/bc',
  jurisdictionSummary: 'RCMP provincial policing in rural areas and small municipalities, and contracted municipal policing where an agreement assigns it. Federal enforcement is a separate, overlapping RCMP responsibility.',
  jurisdictionKind: 'provincial-and-contracted-service',
  jurisdictionNotes: [
    'B.C. RCMP is organized into North, Southeast, Island and Lower Mainland districts. A district, a detachment and a municipal/provincial funding unit are different administrative levels.',
    'The directory below records offices and regional arrangements. Its row count is not the number of independent police departments or statistical policing jurisdictions.',
    'First Nations policing agreements can provide dedicated or enhanced service without establishing a separate autonomous police service.',
    'Dated federal and legislative records also document Yukon M Division serving parts of northern B.C., including Lower Post, in coordination with E Division. The present agreement extent remains unverified; the B.C. directory alone cannot establish an exclusive E Division area.'
  ],
  sources: rcmpOrganizationSources,
  relatedServices: [{ id: 'bc-provincial-police', relation: 'Historical predecessor for provincial policing' }]
}), normalize({
  id: 'sub-independent-investigations-office', name: 'Independent Investigations Office of British Columbia', shortName: 'IIO BC',
  aliases: ['IIO', 'Independent Investigations Office'], category: 'oversight', status: 'current', website: 'https://iiobc.ca/',
  jurisdictionSummary: 'Provincewide investigation of police-related incidents resulting in death or serious harm, within the IIO’s statutory mandate.',
  jurisdictionKind: 'independent-investigative-mandate',
  jurisdictionNotes: ['The Police Act lists the IIO as a police service. Its investigative remit is distinct from primary community patrol and from the OPCC’s complaints oversight.'],
  sources: ['police-act-38', addSource({ title: 'IIO BC — What We Do', url: 'https://iiobc.ca/about-us/what-we-do/' }, 'iio-mandate')]
})]

const rcmpIds = new Set(directory.records.map((entry) => entry.id))
const rcmpRecords = directory.records.map((entry) => {
  const sources = unique([...entry.sourceUrls, entry.districtSourceUrl]).map((url, index) => addSource({
    title: url === directory.sourceUrl ? 'RCMP — British Columbia detachment directory'
      : url === entry.website ? `RCMP — ${entry.directoryName}` : `${entry.name} — service and transition source`, url
  }, `${entry.id}-source-${index + 1}`))
  const alias = entry.recordKind === 'directory-referral'
  return normalize({
    id: entry.id, name: entry.name, aliases: unique([entry.directoryName, ...(entry.predecessorNames ?? [])]),
    directoryName: entry.directoryName, category: 'rcmp', status: alias ? 'directory-referral' : 'current',
    recordKind: entry.recordKind, verification: entry.verification,
    exactBoundaryVerified: false,
    homepageServiceListMissing: entry.homepageServiceListMissing,
    directoryReferral: entry.directoryReferral,
    website: entry.website ?? entry.contactUrl, contactUrl: entry.contactUrl,
    communities: entry.servedPlaces ?? [], district: entry.district,
    jurisdictionSummary: entry.jurisdictionSummary,
    jurisdictionKind: alias ? 'directory-referral' : entry.verification === 'directory-only' ? 'extent-unverified' : 'published-service-description',
    jurisdictionNotes: [
      ...entry.notes,
      ...(entry.directoryReferral && !alias ? [`The directory also directs contact enquiries to ${entry.directoryReferral.replace(/^\(see |\)$/g, '')}. This entry retains its separately published regional service description.`] : []),
      ...(entry.servedPlaces?.length ? ['Published communities are source labels, not an exhaustive legal boundary; spellings and names may reflect the source’s terminology.'] : []),
      ...(entry.verification === 'directory-only' ? ['The office listing is verified; its complete community service area remains unverified.'] : [])
    ],
    sources, checkedAt: entry.checkedAt, sourceDateModified: entry.sourceDateModified,
    parentUnitName: entry.parentUnitName,
    relatedServices: [
      { id: 'bc-rcmp', relation: 'Part of the RCMP' },
      ...(rcmpIds.has(entry.parentUnitId) ? [{ id: entry.parentUnitId, relation: 'Parent or regional unit' }] : []),
      ...(rcmpIds.has(entry.referralTargetId) ? [{ id: entry.referralTargetId, relation: 'Directory referral' }] : [])
    ],
    history: entry.effectiveFrom ? [{ date: entry.effectiveFrom, event: 'Documented change to this service arrangement; see the linked source.', sourceIds: sources }] : []
  })
})

export const POLICE_RECORDS = [...municipalRecords, ...organizationRecords, ...rcmpRecords, ...specializedRecords]
const recordMap = new Map(POLICE_RECORDS.map((record) => [record.id, record]))
// Add reverse predecessor links without changing the original agency’s dates or identity.
for (const record of POLICE_RECORDS.filter((entry) => entry.category === 'historical')) {
  for (const link of record.relatedServices) {
    const target = recordMap.get(link.id)
    if (target && !target.relatedServices.some((entry) => entry.id === record.id)) {
      target.relatedServices.push({ id: record.id, relation: 'Historical predecessor or earlier service' })
    }
  }
}

export const POLICE_SOURCES = [...sourceMap.values()]
export const POLICE_COUNTS = {
  municipal: municipalRecords.filter((entry) => entry.category === 'municipal').length,
  municipalities: new Set(municipalRecords.flatMap((entry) => entry.municipalities)).size,
  indigenous: municipalRecords.filter((entry) => entry.category === 'indigenous').length,
  rcmpDirectory: rcmpRecords.length,
  rcmpReferrals: rcmpRecords.filter((entry) => entry.status === 'directory-referral').length,
  specialized: specializedRecords.filter((entry) => entry.category === 'specialized').length,
  integrated: specializedRecords.filter((entry) => entry.category === 'integrated').length,
  historical: specializedRecords.filter((entry) => entry.category === 'historical').length,
  artworkLinked: POLICE_RECORDS.filter((entry) => entry.artwork.armsHolder).length
}
export const policeRecordById = (id) => recordMap.get(id) ?? null
export const policeSources = (record) => unique(record?.sources ?? []).map((id) => sourceMap.get(id)).filter(Boolean)

// Fold smart apostrophes and accents so names such as Stl’atl’imx and N’Quatqua remain searchable
// with an ordinary keyboard. Search text never becomes HTML or a regular expression.
const fold = (value) => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[’'`]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const indexed = new Map(POLICE_RECORDS.map((record) => [record.id, fold([
  record.name, record.shortName, record.legalName, ...record.aliases, ...record.municipalities,
  ...record.communities, record.district, record.boardName, record.jurisdictionSummary,
  ...record.jurisdictionNotes, record.parentUnitName
].filter(Boolean).join(' '))]))
export function searchPoliceRecords({ query = '', category = 'all' } = {}) {
  const words = fold(query).split(/\s+/).filter(Boolean)
  return POLICE_RECORDS.filter((record) => (!category || category === 'all' || record.category === category)
    && words.every((word) => indexed.get(record.id).includes(word)))
}

// CSV cells are quoted and formula prefixes neutralized for spreadsheet applications.
export function policeCsv(records = POLICE_RECORDS) {
  const cell = (value) => {
    const text = String(value ?? '')
    const safe = /^[\s]*[=+@-]/.test(text) ? `'${text}` : text
    return `"${safe.replaceAll('"', '""')}"`
  }
  const header = ['id', 'name', 'category', 'status', 'record_kind', 'municipalities', 'published_communities', 'jurisdiction', 'jurisdiction_notes', 'governance', 'website', 'checked_at', 'source_urls']
  const rows = records.map((record) => [record.id, record.name, record.category, record.status,
    record.recordKind ?? record.type ?? '', record.municipalities.join('; '), record.communities.join('; '),
    record.jurisdictionSummary, record.jurisdictionNotes.join(' | '), record.boardName ?? '', record.website,
    record.checkedAt, policeSources(record).map((source) => source.url).join(' | ')])
  return [header, ...rows].map((row) => row.map(cell).join(',')).join('\r\n') + '\r\n'
}

export function policeExport(records = POLICE_RECORDS) {
  const sourceIds = new Set(records.flatMap((record) => record.sources))
  return {
    schemaVersion: 1, asOf: POLICE_AS_OF, scopeNotes: POLICE_SCOPE_NOTES,
    boundaryReference: POLICE_BOUNDARY_REFERENCE,
    records,
    sources: POLICE_SOURCES.filter((source) => sourceIds.has(source.id))
  }
}
