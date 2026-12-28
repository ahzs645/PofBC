// Both views use these addresses. Keep the 205 full records out of the
// gallery and the gallery inventory out of the fire department directory.
const centre = (fire, place, title, mark = 'municipal-' + place + '-fire-badge-arms', kind = 'crest') => ({
  emblem: { title, to: { view: 'fire-departments', fire, specimen: fire + '-' + kind } },
  links: [{
    title: place === 'port-hardy' ? 'Compare the district crest reconstruction'
      : place === 'victoria' ? 'Royal arms from this seal' : 'Civic arms from this badge',
    to: { view: 'gallery', logos: 'collected-municipality-' + place, mark },
  }],
})

export const fireArtwork = [
  centre('district-of-north-vancouver-fire-and-rescue-services', 'north-vancouver-district', 'Full District of North Vancouver fire badge'),
  centre('esquimalt-fire-rescue-services', 'esquimalt', 'Full Esquimalt Fire Rescue badge'),
  centre('fort-st-john-fire-department', 'fort-st-john', 'Full Fort St. John fire badge'),
  centre('kamloops-fire-rescue', 'kamloops', 'Full Kamloops Fire Rescue badge'),
  centre('port-hardy-fire-rescue', 'port-hardy', 'Port Hardy Fire Rescue · source of the central crest', 'district-of-port-hardy-crest'),
  centre('victoria-fire-department', 'victoria', 'Full Victoria Fire Department seal', 'municipal-victoria-fire-badge-arms', 'seal'),
]

export const linksForFireEmblem = id => fireArtwork.find(row => row.emblem.to.specimen === id)?.links ?? []
export const fireEmblemsForMark = mark => fireArtwork.filter(row => row.links.some(link => link.to.mark === mark)).map(row => row.emblem)
