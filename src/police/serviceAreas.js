import names from './data/areas.json' with { type: 'json' }
import municipalSources from './data/municipalSources.json' with { type: 'json' }
import municipalLinks from './data/municipalLinks.json' with { type: 'json' }
import { policeRecordById } from './catalogue.js'

const tribalService = policeRecordById('stlatlimx-tribal-police')

// A link identifies a place named by a service. The shape is administrative.
// Preserve all regulation rows when a reserve number occurs in two schedules.
export const SERVICE_AREAS = Object.entries(names).map(([id, name]) => {
  if (id.startsWith('r-')) {
    const number = id.slice(2)
    const communities = tribalService.reserveSchedule.filter((row) => row.reserveNumbers.includes(number))
    return { id, name, number, communities, layer: 'reserves', record: tribalService, colour: 5 }
  }
  const [serviceId, evidence] = municipalLinks[id] ?? []
  const source = municipalSources[id]
  const record = policeRecordById(serviceId ?? source?.record)
  return { id, name, evidence, source, layer: 'municipalities', record, colour: !record ? 4 : record.category === 'municipal' ? 0 : 2 }
})

export const areaById = new Map(SERVICE_AREAS.map((area) => [area.id, area]))
export const areasForRecord = (id) => SERVICE_AREAS.filter((area) => area.record?.id === id)
export const areaLabel = (area) => area.number ? `${area.name} · ${area.number}` : area.name
