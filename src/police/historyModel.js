// Shared transitions keep dates, evidence and participants together. A local service
// transfer is not the creation of the provincial or federal force receiving it.
export const POLICE_EVENT_TYPES = [
  { id: 'establishment', label: 'Establishment', description: 'A documented founding, appointment or beginning; the event states what the date establishes.' },
  { id: 'reestablishment', label: 'Re-establishment', description: 'A local service returns after an intervening policing arrangement.' },
  { id: 'amalgamation', label: 'Amalgamation', description: 'Police organizations combine; municipal and police changes are distinguished.' },
  { id: 'split', label: 'Separation', description: 'A shared organization or unit separates into multiple services or units.' },
  { id: 'rename', label: 'Name change', description: 'A continuing organization changes its name.' },
  { id: 'service-transfer', label: 'Service transfer', description: 'Responsibility for a stated area passes between providers.' },
  { id: 'integration', label: 'Operational integration', description: 'Organizations share operations while the event explains which identities continue.' },
  { id: 'designation', label: 'Legal designation', description: 'A legal instrument changes the service’s designation or authority.' },
  { id: 'operational-change', label: 'Operational change', description: 'A service begins operations or changes its functions or arrangements.' },
  { id: 'agreement-change', label: 'Agreement change', description: 'A documented agreement changes; this does not by itself establish an organizational split.' },
  { id: 'dissolution', label: 'Dissolution', description: 'A source establishes the ending of an organization.' },
  { id: 'proposal', label: 'Proposal or review', description: 'A proposed or reviewed arrangement, without asserting that it happened.' }
]

export const POLICE_EVENT_STATUSES = { completed: 'Recorded change', proposed: 'Proposal / review', planned: 'Planned', 'not-adopted': 'Not adopted' }
export const policeDatePrecision = (date) => date?.length === 10 ? 'day' : date?.length === 7 ? 'month' : 'year'
export const comparePoliceEvents = (a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id)
const unique = (values) => [...new Set(values)]

export function validatePoliceHistory({ records, events, sources, families = [] }) {
  const recordIds = new Set(records.map((record) => record.id))
  const sourceIds = new Set(sources.map((source) => source.id))
  const eventIds = new Set()
  const types = new Set(POLICE_EVENT_TYPES.map((type) => type.id))
  const roles = new Set(['predecessor', 'successor', 'continuing', 'established', 'affected', 'partner'])
  const errors = []
  if (recordIds.size !== records.length) errors.push('Duplicate police service IDs')
  if (sourceIds.size !== sources.length) errors.push('Duplicate police history source IDs')
  for (const record of records) if (record.parentId && !recordIds.has(record.parentId)) errors.push(`${record.id}: unknown parent ${record.parentId}`)
  for (const event of events) {
    if (eventIds.has(event.id)) errors.push(`Duplicate history event: ${event.id}`)
    eventIds.add(event.id)
    if (!types.has(event.type)) errors.push(`${event.id}: unknown change type ${event.type}`)
    if (!Object.hasOwn(POLICE_EVENT_STATUSES, event.status)) errors.push(`${event.id}: unknown status ${event.status}`)
    if (!/^\d{4}(?:-(?:0[1-9]|1[0-2]))?(?:-(?:0[1-9]|[12]\d|3[01]))?$/.test(event.date)) errors.push(`${event.id}: invalid date ${event.date}`)
    else if (event.date.length === 10 && new Date(`${event.date}T12:00:00Z`).toISOString().slice(0, 10) !== event.date) errors.push(`${event.id}: impossible calendar date ${event.date}`)
    if (event.datePrecision !== policeDatePrecision(event.date)) errors.push(`${event.id}: date precision mismatch`)
    if (event.type === 'proposal' && event.status === 'completed') errors.push(`${event.id}: a proposal cannot be a completed organizational change`)
    if (!event.title || !event.summary || !event.area) errors.push(`${event.id}: missing title, summary or area`)
    if (!event.sourceIds?.length) errors.push(`${event.id}: missing evidence`)
    for (const id of event.sourceIds ?? []) if (!sourceIds.has(id)) errors.push(`${event.id}: unknown source ${id}`)
    if (!event.participants?.length) errors.push(`${event.id}: no participants`)
    const participants = new Set()
    for (const participant of event.participants ?? []) {
      if (!recordIds.has(participant.id)) errors.push(`${event.id}: unknown participant ${participant.id}`)
      if (!roles.has(participant.role)) errors.push(`${event.id}: unknown role ${participant.role}`)
      if (participants.has(participant.id)) errors.push(`${event.id}: repeat participant ${participant.id}`)
      participants.add(participant.id)
    }
    if (event.type === 'split' && event.status === 'completed' && (event.participants.filter((p) => p.role === 'predecessor').length < 1 || event.participants.filter((p) => p.role === 'successor').length < 2)) errors.push(`${event.id}: a completed split needs its former unit and at least two resulting units`)
  }
  const familyIds = new Set()
  for (const family of families) {
    if (familyIds.has(family.id)) errors.push(`Duplicate history family: ${family.id}`)
    familyIds.add(family.id)
    for (const id of family.eventIds) if (!eventIds.has(id)) errors.push(`${family.id}: unknown event ${id}`)
    for (const id of family.serviceIds ?? []) if (!recordIds.has(id)) errors.push(`${family.id}: unknown service ${id}`)
    for (const id of family.focusIds ?? []) if (!recordIds.has(id)) errors.push(`${family.id}: unknown focus service ${id}`)
  }
  return errors
}

export function policeRelationshipLabel(event, from, to) {
  if (event.status === 'not-adopted') return 'Alternative considered but not adopted'
  if (event.status === 'proposed') return 'Proposed change involving'
  if (event.status === 'planned') return 'Planned change involving'
  const forward = from.role === 'predecessor' && ['successor', 'continuing', 'established'].includes(to.role)
  const reverse = to.role === 'predecessor' && ['successor', 'continuing', 'established'].includes(from.role)
  if (event.type === 'service-transfer') return forward ? 'Transferred local service to' : reverse ? 'Received local service from' : 'Involved in service transfer'
  if (event.type === 'amalgamation') return forward ? 'Amalgamated into' : reverse ? 'Amalgamated with former service' : 'Participated in amalgamation'
  if (event.type === 'split') return forward ? 'Separated into' : reverse ? 'Separated from shared unit' : 'Other unit from the same separation'
  if (event.type === 'reestablishment') return forward ? 'Local service replaced by re-established department' : reverse ? 'Re-established after service provided by' : 'Involved in re-establishment'
  if (event.type === 'integration') return 'Integrated operational partner'
  if (event.type === 'rename') return forward ? 'Continued under the name' : reverse ? 'Previously named' : 'Connected to the documented name change'
  if (event.type === 'dissolution') return 'Connected to the documented dissolution'
  return 'Participated in this change'
}

export function attachPoliceHistory(records, events, gaps = []) {
  const byId = new Map(records.map((record) => [record.id, record]))
  for (const record of records) {
    record.history = []
    record.historyEventIds = []
    record.historyGaps = gaps.filter((gap) => gap.serviceId === record.id).map((gap) => gap.note)
    record.sources = unique([...record.sources, ...gaps.filter((gap) => gap.serviceId === record.id).flatMap((gap) => gap.sourceIds ?? [])])
    record.historyCoverage = 'not-yet-documented'
  }
  for (const event of [...events].sort(comparePoliceEvents)) {
    for (const participant of event.participants) {
      const record = byId.get(participant.id)
      if (!record) continue
      record.sources = unique([...record.sources, ...event.sourceIds])
      record.historyEventIds.push(event.id)
      record.history.push({ ...event, event: event.summary, ...(event.status === 'planned' ? { planned: true } : {}) })
      record.historyCoverage = 'selected-sourced-events'
      for (const other of event.participants) {
        if (other.id === participant.id) continue
        record.relatedServices.push({
          id: other.id, eventId: event.id, type: event.type, date: event.date,
          fromRole: participant.role, toRole: other.role,
          status: event.status, area: event.area, sourceIds: event.sourceIds,
          relation: policeRelationshipLabel(event, participant, other)
        })
      }
    }
  }
  return records
}

const fold = (value) => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[’'`]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
export function filterPoliceEvents(events, records, { query = '', type = 'all', family, serviceId, status = 'all' } = {}) {
  const byId = new Map(records.map((record) => [record.id, record]))
  const eventIds = family ? new Set(family.eventIds) : null
  const words = fold(query).split(/\s+/).filter(Boolean)
  return events.filter((event) => {
    if (type !== 'all' && event.type !== type) return false
    if (status !== 'all' && event.status !== status) return false
    if (eventIds && !eventIds.has(event.id)) return false
    if (serviceId && !event.participants.some((participant) => participant.id === serviceId)) return false
    const haystack = fold([event.title, event.summary, event.reason, event.area, event.date, ...event.participants.flatMap(({ id }) => [byId.get(id)?.name, ...(byId.get(id)?.aliases ?? [])])].join(' '))
    return words.every((word) => haystack.includes(word))
  }).sort(comparePoliceEvents)
}

export function policeEventSides(event) {
  if (['amalgamation', 'split', 'service-transfer', 'reestablishment', 'rename', 'designation', 'operational-change'].includes(event.type)) {
    return {
      before: event.participants.filter((p) => ['predecessor', 'continuing'].includes(p.role)),
      after: event.participants.filter((p) => ['successor', 'continuing', 'established'].includes(p.role)),
      others: event.participants.filter((p) => ['affected', 'partner'].includes(p.role)),
      beforeLabel: event.type === 'service-transfer' ? 'Previous provider' : event.type === 'split' ? 'Former shared unit' : 'Before the change',
      afterLabel: event.type === 'service-transfer' ? 'New provider for this area' : event.type === 'split' ? 'Resulting units' : 'After the change'
    }
  }
  return { before: [], after: [], others: event.participants, beforeLabel: '', afterLabel: '' }
}
