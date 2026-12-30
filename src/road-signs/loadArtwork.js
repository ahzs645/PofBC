import { originalPlates, plateArtwork } from './history/plateIndex.js'

// Only fetch artwork after a card approaches the viewport or a sign opens.
// Preserve source paths whenever present, including in mixed raster/PDF sections.
const sources = {
  regulatory: () => import('./artwork/regulatory.json'),
  warning: () => import('./artwork/warning.json'),
  construction: () => import('./artwork/construction.json'),
  information: () => import('./artwork/information.json'),
  parking: () => import('./artwork/parking.json'),
  pedestrian: () => import('./artwork/pedestrian.json'),
  'pedestrian-extra': () => import('./artwork/pedestrian-extra.json'),
  bicycle: () => import('./artwork/bicycle.json'),
  roundabout: () => import('./artwork/roundabout.json')
}

const drawings = {
  regulatory: () => import('./drawings/regulatory.js'),
  construction: () => import('./drawings/construction.js'),
  warning: () => import('./drawings/warning.js'),
  guide: () => import('./drawings/guide.js'),
  parking: () => import('./drawings/parking.js'),
  bicycle: () => import('./drawings/bicycle.js'),
  commercial: () => import('./drawings/commercial.js'),
  wine: () => import('./drawings/wine.js'),
  circle: () => import('./drawings/circle.js'),
  standard: () => import('./drawings/standard.js')
}

export async function loadArtwork(section, sign) {
  const source = section === 'pedestrian' && !sign.blank ? 'pedestrian-extra' : section
  if (sources[source]) {
    const original = (await sources[source]()).default[sign.id]
    if (original) return original
  }
  const archived = originalPlates.get(sign.id)
  if (archived) {
    const [w,h,body] = await plateArtwork(archived.edition, archived.code)
    // faceSVG uses the tenths-of-a-pixel scale of the catalogue crops.
    return [w/10, h/10, 'vector', body]
  }
  const key = sign.blank && section !== 'circle' ? 'standard' : section
  // Keep the existing catalogue examples available while these two
  // supplemental sets await redraws. Prefer verified native paths above.
  if (key === 'information') return (await import('./artwork/additional-information.json')).default[sign.id]
  if (key === 'service') return (await import('./artwork/additional-service.json')).default[sign.id]
  if (!drawings[key]) throw new Error('No artwork for ' + sign.id)
  const draw = (await drawings[key]()).default
  if (key !== 'standard') return draw
  const embedded = new Map()
  for (const item of sign.items) {
    const source = originalPlates.get(item.sign)
    if (source) embedded.set(item.sign, await plateArtwork(source.edition, source.code))
  }
  return embedded.size ? (sign,fields) => draw(sign,fields,embedded) : draw
}
