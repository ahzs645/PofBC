import test from 'node:test'
import assert from 'node:assert/strict'
import {
  POLICE_AS_OF, POLICE_EVENTS, POLICE_FAMILIES, POLICE_HISTORY_GAPS, POLICE_RECORDS, POLICE_SOURCES,
  policeEventById, policeEventSources, policeExport, policeFamiliesFor, policeHistoryCsv,
  policeHistoryExport, policeRecordById, searchPoliceEvents
} from './catalogue.js'
import { policeEventSides, policeRelationshipLabel, validatePoliceHistory } from './historyModel.js'
import { POLICE_IDENTITY_SUBJECTS, POLICE_RELATED_BODIES } from './integration.js'
import { policePlaceForRecord } from './place.js'

const event = (id) => {
  const found = policeEventById(id)
  assert.ok(found, `Missing historical event ${id}`)
  return found
}
const record = (id) => {
  const found = policeRecordById(id)
  assert.ok(found, `Missing service ${id}`)
  return found
}
const roles = (entry) => Object.fromEntries(entry.participants.map(({ id, role }) => [id, role]))
const ids = (entries) => entries.map(({ id }) => id)

function validationErrors(patch) {
  return validatePoliceHistory({
    records: [{ id: 'a' }, { id: 'b' }, { id: 'c' }],
    sources: [{ id: 'evidence' }],
    events: [{
      id: 'fixture', type: 'establishment', date: '1906', datePrecision: 'year', status: 'completed',
      title: 'Documented appointment', summary: 'The source records an appointment.', area: 'Local service area',
      participants: [{ id: 'a', role: 'established' }], sourceIds: ['evidence'], ...patch
    }]
  })
}

function assertHistoryExportClosed(exported) {
  const services = new Map(exported.services.map((service) => [service.id, service]))
  const events = new Map([...exported.events, ...exported.contextEvents].map((entry) => [entry.id, entry]))
  const sources = new Set(exported.sources.map((source) => source.id))
  for (const service of services.values()) {
    if (service.parentId) assert.ok(services.has(service.parentId), `${service.id}: missing parent ${service.parentId}`)
  }
  for (const entry of events.values()) {
    for (const participant of entry.participants) assert.ok(services.has(participant.id), `${entry.id}: missing participant ${participant.id}`)
    for (const source of entry.sourceIds) assert.ok(sources.has(source), `${entry.id}: missing source ${source}`)
    if (entry.resolvedBy) assert.ok(events.has(entry.resolvedBy), `${entry.id}: missing resolution ${entry.resolvedBy}`)
  }
  for (const family of exported.families) {
    for (const id of [...family.serviceIds, ...family.focusIds]) assert.ok(services.has(id), `${family.id}: missing service ${id}`)
    for (const id of family.eventIds) assert.ok(events.has(id), `${family.id}: missing event ${id}`)
  }
  for (const gap of exported.gaps) {
    assert.ok(services.has(gap.serviceId), `Missing service for qualification ${gap.serviceId}`)
    for (const source of gap.sourceIds ?? []) assert.ok(sources.has(source), `${gap.serviceId}: missing qualification source ${source}`)
  }
}

test('merged history resolves its participants, dates, sources and families', () => {
  assert.deepEqual(validatePoliceHistory({ records: POLICE_RECORDS, events: POLICE_EVENTS, sources: POLICE_SOURCES, families: POLICE_FAMILIES }), [])
  assert.ok(POLICE_EVENTS.length > 0)
  for (const entry of POLICE_EVENTS) {
    const sources = policeEventSources(entry)
    assert.equal(sources.length, entry.sourceIds.length, entry.id)
    assert.ok(sources.length, `${entry.id}: no evidence`)
    assert.equal(entry.checkedAt, POLICE_AS_OF, entry.id)
    for (const source of sources) {
      assert.ok(source.title?.trim(), `${entry.id}: untitled source`)
      assert.equal(new URL(source.url).protocol, 'https:', source.id)
      assert.equal(source.checkedAt, POLICE_AS_OF, source.id)
    }
    if (entry.resolvedBy) assert.ok(policeEventById(entry.resolvedBy), `${entry.id}: unresolved outcome link`)
  }
})

test('every current municipal department has a dated, sourced history and a discoverable family', () => {
  const municipal = POLICE_RECORDS.filter((entry) => entry.category === 'municipal')
  assert.equal(municipal.length, 12)
  for (const service of municipal) {
    assert.equal(service.status, 'current', service.id)
    assert.equal(service.historyCoverage, 'selected-sourced-events', service.id)
    assert.ok(service.history.length, service.id)
    assert.ok(policeFamiliesFor(service.id).length, service.id)
    for (const entry of service.history) {
      assert.ok(entry.participants.some(({ id }) => id === service.id), `${service.id}: unrelated event ${entry.id}`)
      assert.ok(entry.sourceIds.every((id) => service.sources.includes(id)), `${service.id}: history evidence lost`)
    }
  }
})

test('shared transitions occur once on every participant and retain each dated relationship', () => {
  for (const entry of POLICE_EVENTS) {
    for (const participant of entry.participants) {
      const service = record(participant.id)
      assert.equal(service.history.filter(({ id }) => id === entry.id).length, 1, `${service.id}: ${entry.id}`)
      assert.equal(service.historyEventIds.filter((id) => id === entry.id).length, 1, `${service.id}: duplicate event ID`)
      for (const other of entry.participants.filter(({ id }) => id !== participant.id)) {
        const connections = service.relatedServices.filter((link) => link.id === other.id && link.eventId === entry.id)
        assert.equal(connections.length, 1, `${service.id} → ${other.id}: ${entry.id}`)
        const [connection] = connections
        assert.equal(connection.date, entry.date)
        assert.equal(connection.status, entry.status)
        assert.equal(connection.type, entry.type)
        assert.equal(connection.fromRole, participant.role)
        assert.equal(connection.toRole, other.role)
        assert.deepEqual(connection.sourceIds, entry.sourceIds)
      }
    }
  }
})

test('calendar validation accepts partial precision and real leap days but rejects invented dates', () => {
  for (const [date, datePrecision] of [['1906', 'year'], ['1897-04', 'month'], ['2000-02-29', 'day'], ['2024-02-29', 'day']]) {
    assert.deepEqual(validationErrors({ date, datePrecision }), [], date)
  }
  for (const date of ['1900-02-29', '2023-02-29', '2024-04-31', '2024-00-10', '2024-13-10']) {
    assert.ok(validationErrors({ date, datePrecision: 'day' }).some((error) => /date/.test(error)), date)
  }
  assert.ok(validationErrors({ date: '1897-04', datePrecision: 'day' }).some((error) => /precision/.test(error)))
})

test('validation rejects completed proposals, unsupported splits and missing evidence', () => {
  assert.ok(validationErrors({ type: 'proposal' }).some((error) => /proposal/.test(error)))
  assert.ok(validationErrors({ type: 'split', participants: [{ id: 'a', role: 'predecessor' }, { id: 'b', role: 'successor' }] }).some((error) => /split/.test(error)))
  assert.deepEqual(validationErrors({ type: 'split', participants: [{ id: 'a', role: 'predecessor' }, { id: 'b', role: 'successor' }, { id: 'c', role: 'successor' }] }), [])
  assert.ok(validationErrors({ sourceIds: [] }).some((error) => /evidence/.test(error)))
  assert.ok(validationErrors({ sourceIds: ['missing'] }).some((error) => /unknown source/.test(error)))
  assert.ok(validationErrors({ participants: [{ id: 'missing', role: 'established' }] }).some((error) => /unknown participant/.test(error)))
})

test('municipal origins retain source precision instead of borrowing incorporation or complaint days', () => {
  const expected = [
    ['nelson-first-constable-1897', '1897-04', 'month'],
    ['oak-bay-police-origin-1906', '1906', 'year'],
    ['saanich-police-established-1906', '1906', 'year'],
    ['central-saanich-police-established-1951', '1951', 'year'],
    ['point-grey-police-origin-1908', '1908-01', 'month'],
    ['victoria-colonial-origin-1858', '1858-07', 'month'],
    ['west-vancouver-first-chief-1912', '1912-05-07', 'day']
  ]
  for (const [id, date, precision] of expected) {
    assert.equal(event(id).date, date, id)
    assert.equal(event(id).datePrecision, precision, id)
  }
  assert.ok(record('nelson-police').historyGaps.some((note) => note.includes('April 17') && note.includes('April 22')))
  assert.equal(record('police-point-grey-historical').jurisdictionNotes.some((note) => /establishment date not verified/.test(note)), false)
})

test('Matsqui periods are separated by contracted policing and 1995 is a rename plus area transfer', () => {
  const expected = [
    ['matsqui-first-municipal-force-1905', '1905', 'establishment'],
    ['matsqui-bcpp-contract-1925', '1925', 'service-transfer'],
    ['matsqui-rcmp-transfer-1950', '1950', 'service-transfer'],
    ['matsqui-reestablishment-1955', '1955-01-01', 'reestablishment'],
    ['abbotsford-police-name-1995', '1995-01-01', 'rename'],
    ['abbotsford-rcmp-area-transfer-1995', '1995-01-01', 'service-transfer']
  ]
  for (const [id, date, type] of expected) {
    assert.equal(event(id).date, date)
    assert.equal(event(id).type, type)
    assert.ok(policeEventSources(event(id)).some((source) => source.url === 'https://www.abbypd.ca/our-history'), id)
  }
  assert.equal(roles(event('matsqui-bcpp-contract-1925'))['police-matsqui-early-historical'], 'predecessor')
  assert.equal(roles(event('matsqui-reestablishment-1955'))['police-matsqui-historical'], 'established')
  assert.deepEqual(roles(event('abbotsford-police-name-1995')), { 'police-matsqui-historical': 'predecessor', 'abbotsford-police': 'successor' })
  assert.deepEqual(roles(event('abbotsford-rcmp-area-transfer-1995')), { 'bc-rcmp': 'predecessor', 'abbotsford-police': 'successor' })
  assert.equal(record('police-matsqui-early-historical').status, 'historical')
})

test('Vancouver continues through the Point Grey and South Vancouver amalgamation', () => {
  const merger = event('vancouver-three-force-amalgamation-1929')
  assert.equal(merger.type, 'amalgamation')
  assert.equal(merger.date, '1929')
  assert.equal(merger.datePrecision, 'year')
  assert.deepEqual(roles(merger), { 'police-point-grey-historical': 'predecessor', 'police-south-vancouver-historical': 'predecessor', 'vancouver-police': 'continuing' })
  assert.deepEqual(ids(policeEventSides(merger).after), ['vancouver-police'])
  assert.equal(event('vancouver-first-chief-1886').date, '1886-05-10')
})

test('Ridge Meadows separates into two RCMP units without creating independent departments', () => {
  const separation = event('ridge-meadows-split-2026')
  assert.equal(separation.type, 'split')
  assert.equal(separation.status, 'completed')
  assert.equal(separation.date, '2026-04-01')
  assert.deepEqual(roles(separation), { 'rcmp-ridge-meadows-historical': 'predecessor', 'rcmp-maple-ridge': 'successor', 'rcmp-pitt-meadows': 'successor' })
  assert.equal(record('rcmp-ridge-meadows-historical').status, 'historical')
  for (const id of ['rcmp-maple-ridge', 'rcmp-pitt-meadows']) {
    assert.equal(record(id).category, 'rcmp')
    assert.equal(record(id).parentId, 'bc-rcmp')
  }
})

test('Surrey distinguishes its original force, SPS creation, jurisdiction transfer and remaining support', () => {
  assert.equal(roles(event('surrey-original-force-established-1887'))['police-surrey-historical'], 'established')
  assert.equal(event('surrey-rcmp-service-transfer-1951').date, '1951-05-01')
  assert.equal(event('surrey-sps-established-2020').date, '2020-08-06')
  assert.equal(roles(event('surrey-sps-established-2020'))['surrey-police'], 'established')
  assert.equal(event('surrey-police-of-jurisdiction-transfer-2024').date, '2024-11-29')
  assert.equal(event('surrey-police-of-jurisdiction-transfer-2024').type, 'service-transfer')
  assert.equal(record('rcmp-surrey-sposu-historical').status, 'historical')
  assert.equal(event('surrey-sposu-role-concludes-2026').date, '2026-11-29')
  const planned = event('surrey-transition-completion-planned-2027')
  assert.equal(planned.date, '2027-03-31')
  assert.equal(planned.status, 'planned')
  assert.ok(planned.participants.some(({ id }) => id === 'bc-rcmp'))
  assert.equal(planned.participants.some(({ id }) => id === 'rcmp-surrey-sposu-historical'), false)
  assert.equal(record('surrey-police').history.find(({ id }) => id === planned.id).planned, true)
})

test('Esquimalt fire duties preserve one police lineage and the 2011 alternative has a recorded rejection', () => {
  assert.deepEqual(roles(event('esquimalt-municipal-police-origin-1912')), { 'police-esquimalt-historical': 'established' })
  const fireDuties = event('esquimalt-police-fire-duties-1943')
  assert.equal(fireDuties.type, 'operational-change')
  assert.deepEqual(roles(fireDuties), { 'police-esquimalt-historical': 'continuing' })
  assert.deepEqual(roles(event('victoria-esquimalt-amalgamation-2003')), { 'police-esquimalt-historical': 'predecessor', 'victoria-police': 'continuing' })
  const alternative = event('esquimalt-alternative-provider-review-2011')
  assert.equal(alternative.status, 'not-adopted')
  assert.equal(event(alternative.resolvedBy).date, '2012-06-27')
  assert.equal(event(alternative.resolvedBy).status, 'completed')
  assert.ok(alternative.outcomeNote)
  for (const id of ['esquimalt-supported-department-proposal-2024', 'esquimalt-policing-review-direction-2026']) {
    const proposal = event(id)
    assert.equal(proposal.status, 'proposed')
    assert.equal(proposal.type, 'proposal')
    assert.equal(proposal.participants.some(({ role }) => role === 'successor' || role === 'established'), false)
  }
})

test('operational integration and unadopted proposals do not become completed mergers or transfers', () => {
  const dispatch = event('south-island-dispatch-consolidated-2019')
  assert.equal(dispatch.type, 'integration')
  assert.ok(dispatch.participants.every(({ role }) => role === 'partner'))
  assert.deepEqual(policeEventSides(dispatch).before, [])
  assert.deepEqual(policeEventSides(dispatch).after, [])
  const alternative = event('esquimalt-alternative-provider-review-2011')
  assert.match(policeRelationshipLabel(alternative, alternative.participants[0], alternative.participants[1]), /not adopted/i)
  const proposedTransfer = { ...event('surrey-police-of-jurisdiction-transfer-2024'), status: 'proposed' }
  assert.match(policeRelationshipLabel(proposedTransfer, proposedTransfer.participants[0], proposedTransfer.participants[1]), /proposed/i)
})

test('Transit security, legal police establishment, operational transfer and names have distinct events', () => {
  assert.equal(record('police-bc-electric-security').type, 'transit-security')
  assert.equal(record('police-bc-transit-special-constables').type, 'transit-special-constable-unit')
  assert.equal(event('transit-special-constables-1985').date, '1985-12')
  assert.equal(event('transit-police-legal-establishment-2004').date, '2004-10-20')
  assert.equal(event('transit-police-legal-establishment-2004').type, 'establishment')
  const transfer = event('transit-police-operational-transfer-2005')
  assert.equal(transfer.date, '2005-12-04')
  assert.equal(transfer.type, 'service-transfer')
  assert.deepEqual(roles(transfer), { 'police-bc-transit-special-constables': 'predecessor', 'metro-vancouver-transit-police': 'successor' })
  for (const id of ['transit-police-statutory-rename-2007', 'transit-police-working-name-2008']) {
    assert.equal(event(id).type, 'rename')
    assert.deepEqual(roles(event(id)), { 'metro-vancouver-transit-police': 'continuing' })
    assert.equal(event(id).organizationalContinuity, true, id)
    assert.ok(event(id).newName, id)
  }
  assert.equal(event('transit-police-statutory-rename-2007').previousName, 'Greater Vancouver Transportation Authority Police Service')
  assert.equal(event('transit-police-working-name-2008').nameKind, 'public-working-name')
  assert.equal(event('transit-police-working-name-2008').newName, 'Transit Police')
})

test('Stl’atl’imx security and pilot stages remain distinct from independent designation and reserve regulation', () => {
  assert.equal(record('police-lillooet-band-security-program').type, 'indigenous-security-program')
  assert.equal(record('police-stlatlimx-peacekeeping-program').type, 'indigenous-peacekeeping-program')
  assert.equal(record('police-stlatlimx-pilot-project').type, 'indigenous-policing-pilot')
  assert.equal(event('stlat-security-program-1986').date, '1986')
  assert.equal(event('stlat-peacekeeping-program-1988').date, '1988')
  assert.equal(roles(event('stlat-pilot-project-1992'))['bc-rcmp'], 'partner')
  const designation = event('stlat-independent-designation-1999')
  assert.equal(designation.date, '1999')
  assert.equal(designation.datePrecision, 'year')
  assert.equal(designation.type, 'designation')
  assert.deepEqual(roles(designation), { 'police-stlatlimx-pilot-project': 'predecessor', 'stlatlimx-tribal-police': 'successor' })
  const regulation = event('stlat-service-area-regulation-1999')
  assert.equal(regulation.date, '1999-12-01')
  assert.equal(regulation.datePrecision, 'day')
  assert.deepEqual(roles(regulation), { 'stlatlimx-tribal-police': 'continuing' })
  assert.ok(policeEventSources(regulation).some(({ id }) => id === 'stlatlimx-regulation'))
})

test('history searches combine family, type, year and status without interpreting regex input', () => {
  assert.deepEqual(ids(searchPoliceEvents({ query: '1929', type: 'amalgamation', familyId: 'vancouver' })), ['vancouver-three-force-amalgamation-1929'])
  assert.deepEqual(ids(searchPoliceEvents({ status: 'not-adopted', familyId: 'victoria-esquimalt' })), ['esquimalt-alternative-provider-review-2011'])
  assert.ok(searchPoliceEvents({ query: 'Stlatlimx', familyId: 'stlatlimx' }).some(({ id }) => id === 'stlat-independent-designation-1999'))
  assert.deepEqual(searchPoliceEvents({ query: '.* [not a query]' }), [])
  for (const entry of searchPoliceEvents({ serviceId: 'oak-bay-police', type: 'integration' })) {
    assert.equal(entry.type, 'integration')
    assert.ok(entry.participants.some(({ id }) => id === 'oak-bay-police'))
  }
})

test('identity and related-body connections preserve both dated Oak Bay–Saanich integrations', () => {
  const subject = POLICE_IDENTITY_SUBJECTS.find(({ id }) => id === 'oak-bay-police')
  const body = POLICE_RELATED_BODIES.find(({ id }) => id === 'oak-bay-police')
  const relation = subject.relations.find((connection) => connection.subject === 'saanich-police' && connection.type === 'integrated-with')
  const related = body.relationships.find((connection) => connection.id === 'saanich-police' && connection.policeEvents?.some(({ id }) => id === 'oak-bay-saanich-dispatch-integration-2004'))
  const expected = ['oak-bay-saanich-dispatch-integration-2004', 'south-island-dispatch-consolidated-2019']
  assert.deepEqual(ids(relation.policeEvents), expected)
  assert.deepEqual(related.policeEvents, relation.policeEvents)
  for (const entry of relation.policeEvents) {
    assert.equal(entry.date, event(entry.id).date)
    assert.equal(entry.status, event(entry.id).status)
    assert.deepEqual(entry.sourceIds, event(entry.id).sourceIds)
  }
  assert.equal(subject.policeHistoryFamily, 'oak-bay')
  assert.equal(body.policeHistoryFamily, 'oak-bay')
})

test('former RCMP units stay in the directory without becoming autonomous identity or body records', () => {
  const historicalUnits = POLICE_RECORDS.filter((service) => service.type?.startsWith('rcmp-historical-'))
  assert.ok(historicalUnits.length >= 3)
  for (const unit of historicalUnits) {
    assert.equal(unit.status, 'historical', unit.id)
    assert.equal(unit.parentId, 'bc-rcmp', unit.id)
    assert.equal(unit.identitySubject, undefined, unit.id)
    assert.equal(POLICE_IDENTITY_SUBJECTS.some(({ id }) => id === unit.id), false, unit.id)
    assert.equal(POLICE_RELATED_BODIES.some(({ id }) => id === unit.id), false, unit.id)
  }
  assert.ok(POLICE_IDENTITY_SUBJECTS.some(({ id }) => id === 'police-surrey-historical'))
  assert.ok(POLICE_IDENTITY_SUBJECTS.some(({ id }) => id === 'bc-rcmp'))
})

test('earlier security, peacekeeping and constable programs are not labeled autonomous police services', () => {
  const types = new Set(['transit-security', 'transit-special-constable-unit', 'indigenous-security-program', 'indigenous-peacekeeping-program', 'indigenous-policing-pilot'])
  const programs = POLICE_RECORDS.filter((service) => types.has(service.type))
  assert.deepEqual(new Set(programs.map(({ type }) => type)), types)
  for (const program of programs) {
    const subject = POLICE_IDENTITY_SUBJECTS.find(({ id }) => id === program.id)
    assert.ok(subject, program.id)
    assert.equal(subject.kind, 'historical-policing-program', program.id)
    assert.equal(subject.current, false, program.id)
    assert.equal(POLICE_RELATED_BODIES.some(({ id }) => id === program.id), false, program.id)
  }
})

test('selecting a history participant clears incompatible filters without mutating the source place', () => {
  const place = { id: '', mode: 'history', query: '1929', category: 'historical', family: 'vancouver', event: 'vancouver-three-force-amalgamation-1929', change: 'amalgamation', historyStatus: 'completed' }
  const original = { ...place }
  const destination = policePlaceForRecord(place, 'vancouver-police')
  assert.deepEqual(destination, { id: 'vancouver-police', mode: 'directory', query: '', category: 'all', family: 'all', event: '', change: 'all', historyStatus: 'all' })
  assert.deepEqual(place, original)
  assert.deepEqual(policePlaceForRecord({ ...place, mode: 'directory' }, 'vancouver-police', true), destination)
  const directory = { ...place, mode: 'directory', query: 'Vancouver', category: 'municipal', event: '' }
  const selected = policePlaceForRecord(directory, 'west-vancouver-police')
  assert.equal(selected.query, 'Vancouver')
  assert.equal(selected.category, 'municipal')
  assert.equal(selected.id, 'west-vancouver-police')
})

test('a filtered Ridge Meadows export includes parent units without unrelated provincial events', () => {
  const exported = policeHistoryExport([event('ridge-meadows-split-2026')])
  assertHistoryExportClosed(exported)
  assert.deepEqual(ids(exported.events), ['ridge-meadows-split-2026'])
  assert.deepEqual(exported.contextEvents, [])
  assert.deepEqual(ids(exported.services).sort(), ['bc-rcmp', 'rcmp-maple-ridge', 'rcmp-pitt-meadows', 'rcmp-ridge-meadows-historical'])
  assert.equal(exported.events.some(({ id }) => id === 'bc-provincial-rcmp-transfer-1950'), false)
})

test('proposal exports retain their recorded resolution as context with evidence', () => {
  const proposal = event('esquimalt-alternative-provider-review-2011')
  const exported = policeHistoryExport([proposal])
  assertHistoryExportClosed(exported)
  assert.deepEqual(ids(exported.events), [proposal.id])
  assert.deepEqual(ids(exported.contextEvents), [proposal.resolvedBy])
  assert.equal(exported.contextEvents[0].date, '2012-06-27')
  assert.equal(exported.contextEvents[0].status, 'completed')
})

test('family focus services and source-qualified gaps survive filtered and complete exports', () => {
  const partial = policeHistoryExport([event('prince-george-municipal-force-1915')])
  assertHistoryExportClosed(partial)
  assert.ok(partial.services.some(({ id }) => id === 'rcmp-prince-george'))
  assert.ok(partial.gaps.some(({ serviceId }) => serviceId === 'rcmp-prince-george'))
  const complete = policeHistoryExport()
  assertHistoryExportClosed(complete)
  assert.equal(complete.gaps.length, POLICE_HISTORY_GAPS.length)
  assert.ok(complete.gaps.some((gap) => gap.sourceIds?.length), 'No sourced qualifications exercised')
  for (const gap of POLICE_HISTORY_GAPS) assert.ok(complete.services.some(({ id }) => id === gap.serviceId), gap.serviceId)
})

test('filtered directory downloads keep only selected rows but include resolvable historical context', () => {
  const exported = policeExport([record('rcmp-maple-ridge')])
  assert.deepEqual(ids(exported.records), ['rcmp-maple-ridge'])
  const services = new Set([...exported.records, ...exported.linkedServices].map(({ id }) => id))
  const sources = new Set(exported.sources.map(({ id }) => id))
  assert.ok(services.has('bc-rcmp'))
  for (const entry of [...exported.historyEvents, ...exported.contextEvents]) {
    for (const participant of entry.participants) assert.ok(services.has(participant.id), participant.id)
    for (const source of entry.sourceIds) assert.ok(sources.has(source), source)
  }
  for (const family of exported.historyFamilies) for (const id of family.focusIds) assert.ok(services.has(id), id)
})

test('history CSV preserves precision, outcomes and evidence while neutralizing formula content', () => {
  const alternative = event('esquimalt-alternative-provider-review-2011')
  const csv = policeHistoryCsv([alternative, { ...event('nelson-first-constable-1897'), title: '=HYPERLINK("test")', summary: 'Comma, quote " and\nnewline' }])
  assert.ok(csv.includes('"date_precision"'))
  assert.ok(csv.includes('"resolved_by"'))
  assert.ok(csv.includes('"1897-04","month"'))
  assert.ok(csv.includes('"not-adopted"'))
  assert.ok(csv.includes(`"${alternative.resolvedBy}"`))
  assert.ok(csv.includes('"\'=HYPERLINK(""test"")"'))
  assert.ok(csv.includes('"Comma, quote "" and\nnewline"'))
  assert.ok(csv.includes(policeEventSources(alternative)[0].url))
})
