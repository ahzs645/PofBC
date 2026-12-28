// Keep the 205 full records out of the arms and gallery views and the two
// artwork catalogues out of the fire department directory.
const centre = (fire, place, title, mark = 'municipal-' + place + '-fire-badge-arms', kind = 'crest') => ({
  emblem: { title, to: { view: 'fire-departments', fire, specimen: fire + '-' + kind } },
  links: [{
    title: place === 'port-hardy' ? 'Compare the district crest reconstruction'
      : place === 'victoria' ? 'Royal arms from this seal' : 'Civic arms from this badge',
    to: { view: 'gallery', logos: 'collected-municipality-' + place, mark },
  }],
})

export const portMoodyArms = { view: 'arms', holder: 'city-of-port-moody', specimen: 'port-moody-simplified-colour-2024' }
export const portMoodyPlan = { view: 'police', police: 'port-moody-police' }

// Identify the exact impression where two municipalities share a name or
// the shield is shown without the surrounding figures. These are comparisons.
const civic = (fire, title, holder, number, detail, kind = 'crest') => ({
  emblem: { title, to: { view: 'fire-departments', fire, specimen: fire + '-' + kind } },
  links: [{
    title: 'Compare ' + detail,
    to: { view: 'arms', holder, specimen: 'cha-' + number + '-arms-1' },
  }],
})

export const fireArtwork = [
  centre('district-of-north-vancouver-fire-and-rescue-services', 'north-vancouver-district', 'Full District of North Vancouver fire badge'),
  centre('esquimalt-fire-rescue-services', 'esquimalt', 'Full Esquimalt Fire Rescue badge'),
  centre('fort-st-john-fire-department', 'fort-st-john', 'Full Fort St. John fire badge'),
  centre('kamloops-fire-rescue', 'kamloops', 'Full Kamloops Fire Rescue badge'),
  centre('port-hardy-fire-rescue', 'port-hardy', 'Port Hardy Fire Rescue · source of the central crest', 'district-of-port-hardy-crest'),
  centre('victoria-fire-department', 'victoria', 'Full Victoria Fire Department seal', 'municipal-victoria-fire-badge-arms', 'seal'),
  civic('delta-fire-and-emergency-services', 'Delta fire crest without the motto', 'city-of-delta', 3026, 'the horses and ship’s wheel on the City of Delta arms'),
  civic('langford-fire-rescue', 'Langford Fire Rescue patch', 'city-of-langford', 474, 'the three roundels on the City of Langford arms', 'patch'),
  civic('langley-city-fire-rescue-service', 'Langley City Fire Rescue crest', 'city-of-langley', 1812, 'the gold cross and star on the City of Langley arms'),
  civic('merritt-fire-rescue-department', 'Sun and motto on the Merritt fire crest', 'city-of-merritt', 447, 'the sun on the Merritt shield'),
  civic('new-westminster-fire-and-rescue-services', 'New Westminster fire crest', 'city-of-new-westminster', 1606, 'the quartered shield on the New Westminster arms'),
  civic('port-coquitlam-fire-and-emergency-services', 'Port Coquitlam fire crest in outline', 'city-of-port-coquitlam', 1644, 'the two beavers on the Port Coquitlam arms'),
  {
    emblem: {
      title: 'Port Moody Fire Rescue centre in red',
      to: { view: 'fire-departments', fire: 'port-moody-fire-rescue', specimen: 'port-moody-fire-rescue-crest' },
      shared: true,
    },
    links: [
      { title: 'Civic arms used in the reconstruction', to: portMoodyArms },
      { title: 'Source of the ship on the police plan cover', to: portMoodyPlan },
    ],
  },
  civic('sidney-fire-department', 'Sidney fire crest without the supporting birds', 'town-of-sidney', 652, 'the ship and waves on the Sidney shield'),
  civic('taylor-fire-rescue', 'Taylor Fire Rescue crest', 'district-of-taylor', 2277, 'the winged supporters on the Taylor arms'),
  civic('township-of-langley-fire-department', 'Township of Langley fire shield', 'township-of-langley', 748, 'the dogwoods and waves on the Township of Langley arms'),
  civic('tumbler-ridge-fire-department', 'Tumbler Ridge fire crest', 'district-of-tumbler-ridge', 1558, 'the diamonds on the Tumbler Ridge shield and flag'),
]

export const linksForFireEmblem = id => fireArtwork.find(row => row.emblem.to.specimen === id)?.links ?? []
export const fireEmblemsForMark = mark => fireArtwork.filter(row => row.links.some(link => link.to.mark === mark)).map(row => row.emblem)
export const fireEmblemsForArms = id => fireArtwork.filter(row => row.links.some(link => link.to.view === 'arms' && link.to.specimen === id)).map(row => row.emblem)
