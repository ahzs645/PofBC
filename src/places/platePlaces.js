import groups from './platePlaces.json' with { type: 'json' }

// Associations are with a particular plate, not every licence issued in
// the province. In particular, CL plates of the same series are Cominco’s.
const byId = new Map(groups.flatMap(group => group.plates.map(id => [id, group])))
export const platePlaces = (id, parts) => {
  const group = byId.get(id)
  if (!group || (group.relation === 'GR specimen' && !parts?.serial?.startsWith('GR'))) return []
  return group.places
}
const labels = {
  municipal: 'Municipal licence', bicycle: 'Bicycle licence', predecessor: 'Earlier municipality',
  locality: 'Agassiz', company: 'Company licence', 'issuing office': 'Issuing office',
  'militia company': 'Militia company', station: 'Military station', 'station name': 'Station name',
  'APEC summit': 'APEC summit', 'Expo 86': 'Expo 86', centennial: 'Centennial',
  'royal visit': 'Royal visit', 'Winter Games': 'Winter Games', 'Commonwealth Games': 'Commonwealth Games'
}

export const hasLocalPlates = subject => groups.some(({ places }) => places.includes(subject))

export function localPlates(subject, formats) {
  const rows = []
  for (const [id, { places, relation }] of byId) {
    if (!places.includes(subject)) continue
    const format = formats.find(item => item.id === id)
    if (!format) continue
    const specimen = format.specimens?.find(({ parts }) => platePlaces(id, parts).length)
    if (relation === 'GR specimen' && !specimen) continue
    const serial = specimen?.parts?.serial
    const number = relation === 'GR specimen' || id === 'official-victoria-1913' || id === 'municipal-victoria-1913'
    rows.push({
      id, kind: 'plate', title: format.label, subjects: places, format, specimen,
      note: number && serial ? 'No. ' + serial : labels[relation],
      to: { view: 'plates', plate: id, ...(specimen && { specimen: specimen.id }) }
    })
  }
  return rows
}
