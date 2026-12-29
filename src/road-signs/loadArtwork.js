// Load a section once, when a card nears the viewport or its detail page is opened directly.
// The site search only needs the index.
const sections = {
  'additional-regulatory': () => import('./artwork/additional-regulatory.json'),
  'additional-warning': () => import('./artwork/additional-warning.json'),
  'additional-construction': () => import('./artwork/additional-construction.json'),
  'additional-guide': () => import('./artwork/additional-guide.json'),
  'additional-information': () => import('./artwork/additional-information.json'),
  'additional-service': () => import('./artwork/additional-service.json'),
  'additional-bicycle': () => import('./artwork/additional-bicycle.json'),
  'additional-parking': () => import('./artwork/additional-parking.json'),
  'additional-commercial': () => import('./artwork/additional-commercial.json'),
  'additional-wine': () => import('./artwork/additional-wine.json'),
  'additional-roundabout': () => import('./artwork/additional-roundabout.json'),
  'additional-circle': () => import('./artwork/additional-circle.json'),
  regulatory: () => import('./artwork/regulatory.json'),
  warning: () => import('./artwork/warning.json'),
  construction: () => import('./artwork/construction.json'),
  guide: () => import('./artwork/guide.json'),
  information: () => import('./artwork/information.json'),
  service: () => import('./artwork/service.json'),
  parking: () => import('./artwork/parking.json'),
  pedestrian: () => import('./artwork/pedestrian.json'),
  'pedestrian-extra': () => import('./artwork/pedestrian-extra.json'),
  bicycle: () => import('./artwork/bicycle.json'),
  roundabout: () => import('./artwork/roundabout.json'),
  commercial: () => import('./artwork/commercial.json'),
  circle: () => import('./artwork/circle.json'),
  wine: () => import('./artwork/wine.json')
}
const loaded = new Map()
export const loadArtwork = (section) => {
  if (!loaded.has(section)) {
    const request = sections[section]().then(module => module.default)
    loaded.set(section, request)
    request.catch(() => loaded.delete(section))
  }
  return loaded.get(section)
}
