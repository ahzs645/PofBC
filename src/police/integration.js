// Connect the police catalogue to existing organization and identity records. An RCMP
// detachment remains part of the RCMP; directory entries do not create autonomous bodies.
import { POLICE_RECORDS, POLICE_AS_OF, policeSources, policeFamiliesFor } from './catalogue.js'

export const POLICE_IDENTITY_FAMILY = {
  id: 'police-services',
  label: 'Police services',
  description: 'Municipal, Indigenous, provincial and specialized police services, with documented predecessors. Transit Police also retains its established place in the transit family.'
}

const TRANSIT_ID = 'metro-vancouver-transit-police'
const mainRecords = POLICE_RECORDS.filter((record) => !['rcmp', 'oversight'].includes(record.category) && !record.type?.startsWith('rcmp-historical-'))
const byId = new Map(mainRecords.map((record) => [record.id, record]))
const current = (record) => record.status !== 'historical' && record.category !== 'historical'
const PROGRAM_TYPES = new Set(['transit-security', 'transit-special-constable-unit', 'indigenous-security-program', 'indigenous-peacekeeping-program', 'indigenous-policing-pilot'])
const kindOf = (record) => PROGRAM_TYPES.has(record.type) ? 'historical-policing-program'
  : record.category === 'integrated' || record.type === 'integrated-policing-unit' ? 'police-unit' : 'police-service'

// These are existing source employer slugs, already linked in the heraldic holder catalogue.
// Links preserve the salary files and do not merge employer names or individual observations.
const EMPLOYERS = {
  'vancouver-police': 'vancouver-police',
  'victoria-police': 'victoria-police',
  'surrey-police': 'surrey-police',
  'saanich-police': 'saanich-police',
  'new-westminster-police': 'new-west-police',
  'port-moody-police': 'port-moody-police',
  'central-saanich-police': 'central-saanich-police',
  'nelson-police': 'nelson-police',
  'delta-police': 'delta-police'
}
const salarySlugs = (record) => EMPLOYERS[record.id] ? [EMPLOYERS[record.id]] : []
const notesOf = (record) => [record.jurisdictionSummary, ...(record.jurisdictionNotes ?? [])].filter(Boolean).join(' ')
const identityRelationType = (connection) => {
  if (!connection.eventId || connection.status !== 'completed') return 'related-to'
  const forward = connection.fromRole === 'predecessor' && ['successor', 'continuing', 'established'].includes(connection.toRole)
  const reverse = connection.toRole === 'predecessor' && ['successor', 'continuing', 'established'].includes(connection.fromRole)
  if (connection.type === 'amalgamation') return forward ? 'amalgamated-into' : 'amalgamated-with'
  if (connection.type === 'split') return forward ? 'split-into' : reverse ? 'split-from' : 'related-to'
  if (['service-transfer', 'reestablishment'].includes(connection.type)) return forward ? 'transferred-operations-to' : reverse ? 'received-operations-from' : 'related-to'
  if (connection.type === 'integration') return 'integrated-with'
  if (connection.type === 'rename') return forward ? 'renamed-to' : reverse ? 'renamed-from' : 'related-to'
  return 'related-to'
}
const connectionsOf = (record) => {
  const grouped = new Map()
  for (const connection of record.relatedServices ?? []) {
    if (connection.id === record.id || !byId.has(connection.id)) continue
    const identityType = identityRelationType(connection)
    const key = `${identityType}:${connection.id}`
    const value = grouped.get(key) ?? { ...connection, identityType, policeEvents: [] }
    if (connection.eventId) value.policeEvents.push({ id: connection.eventId, type: connection.type, date: connection.date, status: connection.status, sourceIds: connection.sourceIds })
    grouped.set(key, value)
  }
  return [...grouped.values()]
}

export const POLICE_IDENTITY_SUBJECTS = mainRecords.filter((record) => record.id !== TRANSIT_ID).map((record) => ({
  id: record.id,
  label: record.name,
  name: record.name,
  kind: kindOf(record),
  family: POLICE_IDENTITY_FAMILY.id,
  policeService: record.id,
  policeHistoryFamily: policeFamiliesFor(record.id)[0]?.id,
  armsHolder: record.artwork?.armsHolder,
  current: current(record),
  graphNode: current(record) ? record.id : record.id === 'bc-provincial-police' ? record.id : null,
  ...(record.id === 'bc-provincial-police' ? { graphYear: 1949 } : {}),
  aliases: [...new Set(record.aliases ?? [])],
  collectionIds: record.artwork?.galleryCollection ? [record.artwork.galleryCollection] : [],
  salaryEmployers: salarySlugs(record),
  priority: 2,
  scope: 'institution',
  sources: policeSources(record),
  note: notesOf(record),
  nextAction: record.artwork?.armsHolder
    ? 'Review the existing heraldic holdings and collect additional official logo versions with their own sources and dates.'
    : 'Locate dated official badges, seals and wordmarks; preserve each historical version and its source separately.',
  relations: connectionsOf(record).map((connection) => ({
    subject: connection.id,
    type: connection.identityType,
    ...(connection.policeEvents.length ? { policeEvents: connection.policeEvents } : {}),
    ...(connection.relation ? { label: connection.relation } : {})
  }))
}))

export const POLICE_RELATED_BODIES = mainRecords.filter((record) => current(record) && record.id !== TRANSIT_ID).map((record) => ({
  id: record.id,
  name: record.name,
  shortName: record.name,
  kind: kindOf(record),
  aliases: [...new Set(record.aliases ?? [])],
  officialUrl: record.website,
  policeService: record.id,
  policeHistoryFamily: policeFamiliesFor(record.id)[0]?.id,
  checked: POLICE_AS_OF,
  description: notesOf(record),
  sources: policeSources(record),
  salaryEmployers: salarySlugs(record).map((slug) => ({ slug, label: record.name })),
  relationships: connectionsOf(record).map((connection) => ({
    id: connection.id,
    label: byId.get(connection.id).name,
    description: connection.relation || 'Connected police service',
    ...(connection.policeEvents.length ? { policeEvents: connection.policeEvents } : {}),
    ...(!current(byId.get(connection.id)) ? { register: true } : {})
  }))
}))
