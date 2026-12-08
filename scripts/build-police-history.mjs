#!/usr/bin/env node
// Build the reviewed lineage snapshot without importing its generated output.
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { comparePoliceEvents, policeDatePrecision, validatePoliceHistory } from '../src/police/historyModel.js'

const root = new URL('../', import.meta.url)
const read = (path) => JSON.parse(fs.readFileSync(new URL(path, root), 'utf8'))
const research = 'research/police/2026-12-08/'
const inputs = ['municipal-lineage-research.json', 'rcmp-lineage-research.json', 'specialized-lineage-research.json'].map((name) => read(research + name))
const curation = read(research + 'lineage-curation.json')
const municipal = read('src/police/data/municipal.json')
const specialist = read('src/police/data/specialized-history.json')
const directory = read('src/police/data/rcmp.json')
const idOf = (id) => ({ 'police-metro-vancouver-transit': 'metro-vancouver-transit-police', 'police-bc-provincial-historical': 'bc-provincial-police' }[id] ?? id)
const baseIds = new Set([...municipal.departments, ...specialist.records, ...specialist.historical, ...directory.records].map((entry) => idOf(entry.id)))
baseIds.add('bc-rcmp'); baseIds.add('sub-independent-investigations-office')
const unique = (values) => [...new Set(values)]
const sources = new Map()
const organizations = new Map()
const events = new Map()
const gaps = []
for (const input of [...inputs, curation]) {
  if (input.checkedAt !== '2026-12-08') throw new Error('Review dates must match the frozen research snapshot.')
  for (const source of input.sources ?? []) {
    if (sources.has(source.id) && sources.get(source.id).url !== source.url) throw new Error(`Conflicting source ID ${source.id}`)
    sources.set(source.id, source)
  }
  for (const organization of input.organizations ?? []) {
    if (organizations.has(organization.id)) throw new Error(`Duplicate organization ${organization.id}`)
    organizations.set(organization.id, organization)
  }
  for (const event of input.events ?? []) {
    if (events.has(event.id)) throw new Error(`Duplicate event ${event.id}`)
    events.set(event.id, { ...event, datePrecision: event.datePrecision ?? policeDatePrecision(event.date), ...(event.outcome === 'not-adopted' ? { status: 'not-adopted' } : {}) })
  }
  gaps.push(...(input.gaps ?? []))
}
for (const patch of curation.eventPatches ?? []) {
  if (!events.has(patch.id)) throw new Error(`Unknown patched event ${patch.id}`)
  events.set(patch.id, { ...events.get(patch.id), ...patch })
}
for (const event of events.values()) {
  const resolution = events.get(event.resolvedBy)
  if (resolution) {
    event.sourceIds = unique([...event.sourceIds, ...resolution.sourceIds])
    event.resolutionDate = resolution.date
  }
}
const sortedEvents = [...events.values()].sort(comparePoliceEvents)
const families = curation.families.map((definition) => {
  const { prefixes = [], groups = [], areas = [], focusIds, ...family } = definition
  const matched = sortedEvents.filter((event) =>
    prefixes.some((prefix) => event.id.startsWith(prefix)) || groups.includes(event.group) || areas.includes(event.area) ||
    event.participants.some((participant) => focusIds.includes(participant.id)))
  return {
    ...family, focusIds, eventIds: matched.map((event) => event.id),
    serviceIds: unique([...focusIds, ...matched.flatMap((event) => event.participants.map((participant) => participant.id))])
  }
})
// Provincewide providers are context in local histories, not automatic members of every
// family tree. The provincial overview selects only its explicitly named events.
for (const family of families) {
  const definition = curation.families.find((entry) => entry.id === family.id)
  if (definition.explicitEventIds) {
    family.eventIds = definition.explicitEventIds
    family.serviceIds = unique([...family.focusIds, ...family.eventIds.flatMap((id) => events.get(id)?.participants.map((p) => p.id) ?? [])])
    delete family.explicitEventIds
  }
}
const recordOverrides = [...organizations.values()].filter((entry) => baseIds.has(entry.id))
const newOrganizations = [...organizations.values()].filter((entry) => !baseIds.has(entry.id))
const records = [...baseIds].map((id) => ({ id })).concat(newOrganizations)
const errors = validatePoliceHistory({ records, events: sortedEvents, sources: [...sources.values()], families })
for (const gap of gaps) {
  if (!records.some((record) => record.id === gap.serviceId)) errors.push(`Unknown gap service ${gap.serviceId}`)
  for (const id of gap.sourceIds ?? []) if (!sources.has(id)) errors.push(`Unknown gap source ${id}`)
}
for (const record of organizations.values()) for (const id of record.sources) if (!sources.has(id)) errors.push(`Unknown organization source ${id}`)
for (const event of sortedEvents) {
  if (event.resolvedBy && !events.has(event.resolvedBy)) errors.push(`Unknown resolution event ${event.resolvedBy}`)
  if (event.status === 'completed' && event.date > '2026-12-08') errors.push(`Future change marked completed ${event.id}`)
  if (!families.some((family) => family.eventIds.includes(event.id))) errors.push(`Event has no browsable history family ${event.id}`)
}
if (errors.length) throw new Error(errors.join('\n'))
const output = {
  checkedAt: '2026-12-08',
  scope: 'Selected sourced histories of BC police organizations, earlier security programs and local service arrangements. This is not an exhaustive census of historical forces. Local service transfers do not establish the creation of provincial or federal providers; proposals and planned changes remain distinct from recorded changes.',
  sources: [...sources.values()], organizations: newOrganizations, recordOverrides,
  events: sortedEvents, families, gaps
}
const file = fileURLToPath(new URL('src/police/data/lineage.json', root))
const content = JSON.stringify(output, null, 2) + '\n'
if (process.argv.includes('--check')) {
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content) throw new Error('Police history snapshot is stale. Run node scripts/build-police-history.mjs.')
} else fs.writeFileSync(file, content)
console.log(`${process.argv.includes('--check') ? 'Verified' : 'Built'} ${sortedEvents.length} history events, ${newOrganizations.length} additional historical records and ${families.length} connected histories.`)
