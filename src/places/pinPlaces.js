// A location is what the piece is about, where the event took place, or the route it depicts.
// Use only complete registry labels/aliases or reviewed IDs. Search words include manufacturers,
// passing references, teams, lookalike frames and common words such as "golden" and "trail".
const key = name => name.trim().toLowerCase().replaceAll('’', "'")

// Subject slugs omit the common municipality- prefix. The same pin ID can appear under two places.
export const reviewedArchivePlaces = {
  'langley-township-crest': ['langley-township'],
  'langley-where-city-and-country-meet': ['langley-city'],
  'langley-days-1977': ['langley-city', 'langley-township'],
  'fort-langley-may-day-1985': ['langley-township'],
  'capilano-suspension-bridge-made-it-across': ['north-vancouver-district'],
  'grouse-mountain-get-groused': ['north-vancouver-district'],
  'north-vancouver-lion-of-the-north': ['north-vancouver-city'],
  'chemainus-festival-of-murals': ['north-cowichan'],
  'rutland-may-days-1993': ['kelowna'],
  'sealand-orcas': ['victoria', 'oak-bay'],
  'duncan-north-cowichan-forestry-capital': ['duncan', 'north-cowichan'],
  'quesnel-billy-barker-days-1990': ['quesnel', 'prince-george'],
  'osoyoos-oliver-winter-games-1985': ['osoyoos', 'oliver'],
  'ridge-meadows-summer-games-1998': ['maple-ridge', 'pitt-meadows'],
  'royal-sealink-flying-cats': ['victoria', 'vancouver'],
  'transit-100-years-1990': ['vancouver', 'victoria'],
  'invictus-games-2025-bmo-bear': ['vancouver', 'whistler'],
  'vancouver-whistler-2025-invictus-atco': ['vancouver', 'whistler'],
  'vancouver-whistler-2010-bid-volunteer': ['vancouver', 'whistler'],
  'vancouver-whistler-2010-bring-the-games-home': ['vancouver', 'whistler'],
  'saanich-commonwealth-games-1994': ['saanich', 'victoria'],
  'surrey-vancouver-2010': ['surrey', 'vancouver'],
  'bc-host-province-were-next': ['vancouver'],
  'bc-hydro-accountability': ['vancouver'],
  'bc-hydro-integrity': ['vancouver'],
  'bc-hydro-safety-2010': ['vancouver'],
  'bc-hydro-sprouting-bulb': ['vancouver'],
  'bc-lottery-corporation-vancouver-2010': ['vancouver'],
  'bclc-vancouver-2010': ['vancouver'],
  'vancouver-2010-british-columbia': ['vancouver']
}

// The existing objectLinks town associations are consumed in addition to these.
export const additionalPhotoPlaces = {
  'vpd-arms': ['vancouver'], 'vpd-city': ['vancouver'], vpd: ['vancouver'], 'board-7': ['vancouver'],
  'west-van': ['west-vancouver'], 'board-5': ['west-vancouver'], surrey: ['surrey'],
  falklands: ['victoria'], coquihalla: ['hope', 'merritt']
}

const idsOf = slugs => (slugs ?? []).map(slug => 'municipality-' + slug)

export function pinPlaces(subjects, objectsFor) {
  const byLabel = new Map()
  const photos = new Map()
  for (const { id, label, aliases } of subjects) {
    for (const name of [label, ...(aliases ?? [])]) {
      const normalized = key(name)
      const same = byLabel.get(normalized)
      byLabel.set(normalized, same === undefined || same === id ? id : null)
    }
    for (const photo of objectsFor({ view: 'gallery', logos: 'collected-' + id })) {
      if (!photos.has(photo)) photos.set(photo, [])
      photos.get(photo).push(id)
    }
  }
  return {
    archive: ({ id, place }) => Object.hasOwn(reviewedArchivePlaces, id)
      ? idsOf(reviewedArchivePlaces[id])
      : [byLabel.get(key(place ?? ''))].filter(Boolean),
    photo: id => [...new Set([...(photos.get(id) ?? []), ...idsOf(additionalPhotoPlaces[id])])]
  }
}
