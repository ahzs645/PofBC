// Police organizations and their published service responsibilities. The RCMP directory is a
// separate kind of record: its regional units, satellite offices and referrals are not independent
// police departments. Sources are resolved here so every export carries its evidence with it.
import { POLICE_LOGOS, artworkKind, ARTWORK_LABELS, reconstructionFor } from './artwork.js'
import municipal from './data/municipal.json' with { type: 'json' }
import specialist from './data/specialized-history.json' with { type: 'json' }
import directory from './data/rcmp.json' with { type: 'json' }
import lineage from './data/lineage.json' with { type: 'json' }
import { attachPoliceHistory, comparePoliceEvents, filterPoliceEvents, policeDatePrecision, validatePoliceHistory } from './historyModel.js'
export { POLICE_EVENT_TYPES, POLICE_EVENT_STATUSES } from './historyModel.js'

export const POLICE_AS_OF = '2026-12-08'
export const POLICE_CATEGORIES = [
  { id: 'municipal', label: 'Municipal departments', description: 'The complete current roster of 12 independent departments serving 13 municipalities.' },
  { id: 'indigenous', label: 'Indigenous police service', description: 'The self-administered Stl’atl’imx service and its designated reserve service area.' },
  { id: 'provincial', label: 'Provincial RCMP', description: 'The RCMP organization behind provincial and contracted municipal policing.' },
  { id: 'rcmp', label: 'RCMP directory', description: 'Official directory entries, including regional units, satellite offices and referrals. These are not a count of autonomous departments.' },
  { id: 'specialized', label: 'Specialized services', description: 'Transit, railway, organized-crime and military services with overlapping or purpose-specific responsibilities.' },
  { id: 'integrated', label: 'Integrated policing', description: 'A documented integrated unit; this is not an exhaustive inventory of operational teams.' },
  { id: 'oversight', label: 'Independent investigations', description: 'The IIO’s investigative mandate, separate from general community policing.' },
  { id: 'historical', label: 'Historical services and units', description: 'Former police services, RCMP units and earlier security programs. Each record states its role; the historical census remains incomplete.' }
]

export const POLICE_BOUNDARY_REFERENCE = {
  title: 'Province of B.C. — Police Jurisdiction Boundaries',
  url: 'https://catalogue.data.gov.bc.ca/dataset/police-jurisdiction-boundaries',
  viewerUrl: 'https://www.arcgis.com/apps/mapviewer/index.html?layers=98ef95370ac54d5cbe81581c3480ec02',
  serviceUrl: 'https://delivery.maps.gov.bc.ca/arcgis/rest/services/whse/bcgw_pub_whse_admin_boundaries/MapServer/24',
  licenceUrl: 'https://bcgov.github.io/data-publication/pages/dps_licences.html',
  checkedAt: POLICE_AS_OF,
  geometryIncluded: false,
  notes: [
    'The official layer is a reference, not a verified map of the service areas in this directory. Its geometry has no confirmed current effective date.',
    'The inspected layer still labels Surrey as RCMP and combines the former Ridge Meadows area. It also classifies Stl’atl’imx as RCMP and includes a DND area among its independent labels.',
    'The catalogue’s lineage records a November 5, 2019 update to the boundaries. Its December 2026 metadata update does not confirm newer assignments.',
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
  if (sourceByUrl.has(entry.url)) {
    const id = sourceByUrl.get(entry.url)
    const previous = sourceMap.get(id)
    // A directory URL can later acquire a precise historical locator or date-conflict
    // note. Keep that evidence while retaining the canonical source identifier.
    sourceMap.set(id, {
      ...entry, ...previous, id,
      title: entry.supports && !previous.supports ? entry.title : previous.title,
      ...((entry.supports || previous.supports) ? { supports: [...new Set([previous.supports, entry.supports].filter(Boolean))].join(' ') } : {}),
      ...((entry.note || previous.note) ? { note: [...new Set([previous.note, entry.note].filter(Boolean))].join(' ') } : {})
    })
    return id
  }
  let id = suggestedId
  let suffix = 2
  while (sourceMap.has(id)) id = `${suggestedId}-${suffix++}`
  sourceMap.set(id, { ...entry, id, checkedAt: POLICE_AS_OF })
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
  const logo = POLICE_LOGOS.get(id)
  const heraldry = ARMS_HOLDERS.has(id)
  const url = logo?.sourcePage ?? lead
  return {
    status: logo ? 'existing-gallery-holdings' : heraldry ? 'existing-heraldic-holdings' : lead ? 'source-lead' : 'not-yet-catalogued',
    note: logo
      ? logo.isVector ? 'The gallery holds original vector artwork. Each file has its own source and observation date.'
        : 'The gallery holds a published image. A matching source vector remains unverified.'
      : heraldry ? 'The heraldic register documents this badge. A separate operational logo has yet to be verified.'
        : lead ? 'An official identity or historical source is linked for further acquisition. No new logo file is claimed here.'
          : 'A separate artwork acquisition has not yet been documented for this record.',
    ...(heraldry ? { armsHolder: id } : {}),
    ...(id === 'vancouver-police' ? { relatedMark: {
      collection: 'collected-municipality-vancouver', id: 'vancouver-police-department-2018',
      label: 'Colour logo in the 2018 city guide'
    } } : {}),
    ...(logo ? { galleryCollection: `collected-${id}`, file: logo.file, format: logo.format } : {}),
    ...(url ? { url } : {})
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
    ...(!['rcmp', 'oversight'].includes(record.category) && !record.type?.startsWith('rcmp-historical-') ? { identitySubject: record.id } : {})
  }
}

const municipalRecords = municipal.departments.map((record) => {
  const category = record.type === 'indigenous-self-administered' ? 'indigenous' : 'municipal'
  const notes = [...(record.jurisdictionNotes ?? [])]
  if (record.transition) {
    const transition = record.transition
    notes.unshift(`Temporary RCMP frontline support: ${transition.temporarySupportArea}. The announced completion target is ${transition.expectedCompletion}; it is a planned date.`)
  }
  return normalize({
    ...record, category,
    ...(record.id === 'abbotsford-police' ? { aliases: unique([...(record.aliases ?? []), 'AbbyPD']) } : {}),
    communities: unique([...(record.communities ?? []), ...(record.additionalServedAreas ?? []).map((area) => area.name)]),
    sources: unique([...record.sources, 'police-act-38']),
    jurisdictionNotes: notes,
    artwork: artworkOf(record.id, record.artworkResearch?.[0] ? sourceMap.get(record.artworkResearch[0].source)?.url : undefined)
  })
})

const specializedRecords = [...specialist.records, ...specialist.historical].map((entry) => {
  const id = idOf(entry.id)
  const sources = [...entry.sources, ...(entry.artworkSources ?? [])]
    .map((source, index) => addSource(source, `${id}-source-${index + 1}`))
  const historical = entry.status === 'historical'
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
    sources,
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
  sources: rcmpOrganizationSources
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
    id: entry.id, name: entry.name, aliases: unique([entry.directoryName, ...(entry.predecessorNames ?? []), entry.id === 'rcmp-university' && 'UBC']),
    directoryName: entry.directoryName, category: 'rcmp', status: alias ? 'directory-referral' : 'current',
    parentId: 'bc-rcmp',
    artwork: {
      status: 'shared-parent', galleryCollection: 'collected-bc-rcmp', url: POLICE_LOGOS.get('bc-rcmp').sourcePage,
      note: 'This entry shares the national RCMP signature. No separate local logo is claimed.'
    },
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
    ]
  })
})

const lineageSourceIds = new Map(lineage.sources.map((source) => [source.id, addSource(source, source.id)]))
const resolveLineageSource = (id) => lineageSourceIds.get(id) ?? id
const historicalRecords = lineage.organizations.map((entry) => normalize({
  ...entry, status: 'historical', category: 'historical',
  jurisdictionKind: 'historical-service-area',
  jurisdictionNotes: asList(entry.notes),
  sources: entry.sources.map(resolveLineageSource),
  website: entry.website ?? sourceMap.get(resolveLineageSource(entry.sources[0]))?.url,
  ...(entry.parentId ? { relatedServices: [{ id: entry.parentId, relation: 'Unit of the RCMP', type: 'part-of' }] } : {})
}))
export const POLICE_EVENTS = lineage.events.map((event) => ({
  ...event, datePrecision: event.datePrecision ?? policeDatePrecision(event.date),
  sourceIds: unique(event.sourceIds.map(resolveLineageSource)), checkedAt: POLICE_AS_OF
})).sort(comparePoliceEvents)
export const POLICE_FAMILIES = lineage.families
export const POLICE_HISTORY_GAPS = lineage.gaps.map((gap) => ({ ...gap, ...(gap.sourceIds ? { sourceIds: unique(gap.sourceIds.map(resolveLineageSource)) } : {}) }))
const allRecords = [...municipalRecords, ...organizationRecords, ...rcmpRecords, ...specializedRecords, ...historicalRecords]
for (const entry of lineage.recordOverrides ?? []) {
  const record = allRecords.find((candidate) => candidate.id === entry.id)
  if (!record) throw new Error(`Unknown police record override: ${entry.id}`)
  if (entry.name) record.name = entry.name
  if (entry.jurisdictionSummary) record.jurisdictionSummary = entry.jurisdictionSummary
  record.aliases = unique([...record.aliases, ...(entry.aliases ?? [])])
  record.jurisdictionNotes = unique([...record.jurisdictionNotes, ...asList(entry.notes)])
  record.sources = unique([...record.sources, ...entry.sources.map(resolveLineageSource)])
}
export const POLICE_RECORDS = attachPoliceHistory(
  allRecords,
  POLICE_EVENTS, POLICE_HISTORY_GAPS
)
const recordMap = new Map(POLICE_RECORDS.map((record) => [record.id, record]))
const eventMap = new Map(POLICE_EVENTS.map((event) => [event.id, event]))
export const POLICE_SOURCES = [...sourceMap.values()]
const historyErrors = validatePoliceHistory({ records: POLICE_RECORDS, events: POLICE_EVENTS, sources: POLICE_SOURCES, families: POLICE_FAMILIES })
if (historyErrors.length) throw new Error(`Invalid police history:\n${historyErrors.join('\n')}`)
export const POLICE_COUNTS = {
  municipal: municipalRecords.filter((entry) => entry.category === 'municipal').length,
  municipalities: new Set(municipalRecords.flatMap((entry) => entry.municipalities)).size,
  indigenous: municipalRecords.filter((entry) => entry.category === 'indigenous').length,
  rcmpDirectory: rcmpRecords.length,
  rcmpReferrals: rcmpRecords.filter((entry) => entry.status === 'directory-referral').length,
  specialized: specializedRecords.filter((entry) => entry.category === 'specialized').length,
  integrated: specializedRecords.filter((entry) => entry.category === 'integrated').length,
  historical: POLICE_RECORDS.filter((entry) => entry.category === 'historical').length,
  events: POLICE_EVENTS.length,
  servicesWithHistory: POLICE_RECORDS.filter((record) => record.history.length).length,
  artworkLinked: POLICE_RECORDS.filter((entry) => entry.artwork.armsHolder).length
}
export const policeRecordById = (id) => recordMap.get(id) ?? null
export const policeSources = (record) => unique(record?.sources ?? []).map((id) => sourceMap.get(id)).filter(Boolean)
export const policeEventById = (id) => eventMap.get(id) ?? null
export const policeEventSources = (event) => (event.sourceIds ?? []).map((id) => sourceMap.get(id)).filter(Boolean)
export const policeFamiliesFor = (serviceId) => POLICE_FAMILIES.filter((family) => (family.focusIds ?? family.serviceIds).includes(serviceId))
export const searchPoliceEvents = (filters = {}) => filterPoliceEvents(POLICE_EVENTS, POLICE_RECORDS, {
  ...filters, family: POLICE_FAMILIES.find((family) => family.id === filters.familyId)
})

// Fold smart apostrophes and accents so names such as Stl’atl’imx and N’Quatqua remain searchable
// with an ordinary keyboard. Search text never becomes HTML or a regular expression.
const fold = (value) => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[’'`]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const indexed = new Map(POLICE_RECORDS.map((record) => [record.id, fold([
  record.name, record.shortName, record.legalName, ...record.aliases, ...record.municipalities,
  ...record.communities, record.district, record.boardName, record.jurisdictionSummary,
  ...record.jurisdictionNotes, record.parentUnitName
].filter(Boolean).join(' '))]))
export function searchPoliceRecords({ query = '', category = 'all', art = 'all' } = {}) {
  const words = fold(query).split(/\s+/).filter(Boolean)
  return POLICE_RECORDS.filter((record) => (!category || category === 'all' || record.category === category)
    && (art === 'all' || (art === 'reconstruction' ? reconstructionFor(record) : artworkKind(record) === art))
    && words.every((word) => indexed.get(record.id).includes(word)))
}

// CSV cells are quoted and formula prefixes neutralized for spreadsheet applications.
const csvCell = (value) => {
    const text = String(value ?? '')
    const safe = /^[\s]*[=+@-]/.test(text) ? `'${text}` : text
    return `"${safe.replaceAll('"', '""')}"`
}
export function policeCsv(records = POLICE_RECORDS) {
  const header = ['id', 'name', 'category', 'status', 'record_kind', 'municipalities', 'published_communities', 'jurisdiction', 'jurisdiction_notes', 'governance', 'website', 'checked_at', 'source_urls', 'history_event_ids', 'history_coverage', 'history_gaps', 'artwork', 'gallery', 'heraldry', 'artwork_source']
  const rows = records.map((record) => [record.id, record.name, record.category, record.status,
    record.recordKind ?? record.type ?? '', record.municipalities.join('; '), record.communities.join('; '),
    record.jurisdictionSummary, record.jurisdictionNotes.join(' | '), record.boardName ?? '', record.website,
    record.checkedAt, policeSources(record).map((source) => source.url).join(' | '),
    record.historyEventIds.join(' | '), record.historyCoverage, record.historyGaps.join(' | '),
    ARTWORK_LABELS[artworkKind(record)], record.artwork.galleryCollection, record.artwork.armsHolder, record.artwork.url])
  return [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n'
}

export function policeExport(records = POLICE_RECORDS) {
  const sourceIds = new Set(records.flatMap((record) => record.sources))
  const ids = new Set(records.map((record) => record.id))
  const history = policeHistoryExport(POLICE_EVENTS.filter((event) => event.participants.some((participant) => ids.has(participant.id))))
  return {
    schemaVersion: 2, asOf: POLICE_AS_OF, scopeNotes: POLICE_SCOPE_NOTES,
    boundaryReference: POLICE_BOUNDARY_REFERENCE,
    records, historyEvents: history.events, contextEvents: history.contextEvents, historyFamilies: history.families,
    linkedServices: history.services.filter((service) => !ids.has(service.id)),
    sources: POLICE_SOURCES.filter((source) => sourceIds.has(source.id) || history.sources.some((entry) => entry.id === source.id))
  }
}

export function policeHistoryExport(events = POLICE_EVENTS) {
  const eventIds = new Set(events.map((event) => event.id))
  const contextEvents = unique(events.map((event) => event.resolvedBy).filter((id) => id && !eventIds.has(id))).map(policeEventById).filter(Boolean)
  const included = [...events, ...contextEvents]
  const families = POLICE_FAMILIES.filter((family) => family.eventIds.some((id) => eventIds.has(id)))
  const participants = new Set(included.flatMap((event) => event.participants.map(({ id }) => id)))
  // Family focus records can have an explicitly unverified connection, such as
  // Prince George's municipal force and present RCMP unit. Retain the caveat even
  // when no dated succession edge can be asserted between them.
  for (const family of families) for (const id of family.focusIds) participants.add(id)
  if (POLICE_EVENTS.every((event) => eventIds.has(event.id))) {
    for (const gap of POLICE_HISTORY_GAPS) participants.add(gap.serviceId)
  }
  // An exported unit's parent remains resolvable without pulling in that parent's
  // unrelated events or all other communities served by the same organization.
  for (const id of participants) {
    const parentId = recordMap.get(id)?.parentId
    if (parentId) participants.add(parentId)
  }
  const gaps = POLICE_HISTORY_GAPS.filter((gap) => participants.has(gap.serviceId))
  const sourceIds = new Set([...included.flatMap((event) => event.sourceIds), ...gaps.flatMap((gap) => gap.sourceIds ?? [])])
  return {
    schemaVersion: 1, asOf: POLICE_AS_OF, scope: lineage.scope, events, contextEvents,
    services: POLICE_RECORDS.filter((record) => participants.has(record.id)).map(({ id, name, aliases, category, status, type, parentId, artwork }) => ({ id, name, aliases, category, status, type, parentId, artwork })),
    families: families.map((family) => ({ ...family, eventIds: family.eventIds.filter((id) => eventIds.has(id)), serviceIds: family.serviceIds.filter((id) => participants.has(id)), focusIds: family.focusIds.filter((id) => participants.has(id)) })),
    gaps,
    sources: POLICE_SOURCES.filter((source) => sourceIds.has(source.id))
  }
}

export function policeHistoryCsv(events = POLICE_EVENTS) {
  const header = ['id', 'date', 'date_precision', 'type', 'status', 'title', 'area', 'summary', 'reason', 'participants_json', 'source_urls', 'outcome', 'resolved_by', 'outcome_note', 'previous_name', 'new_name']
  const rows = events.map((event) => [event.id, event.date, event.datePrecision, event.type, event.status, event.title, event.area, event.summary, event.reason ?? '', JSON.stringify(event.participants), policeEventSources(event).map((source) => source.url).join(' | '), event.outcome ?? '', event.resolvedBy ?? '', event.outcomeNote ?? '', event.previousName ?? '', event.newName ?? ''])
  return [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n'
}
