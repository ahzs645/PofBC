// A photograph is filed by object type. Only the cloth and badge records need
// an organization on the Patcher shelves. Keep the photo id on every shelf.
export const insignia = {
  'matsqui-badge': ['badges', 'matsqui-police'],
  'matsqui-cloth': ['patches', 'matsqui-police'],
  deputy: ['patches', 'bc-sheriff-service'],
  delta: ['patches', 'delta-police'],
  'vpd-arms': ['patches', 'vancouver-police'],
  'vpd-city': ['patches', 'vancouver-police'],
  vpd: ['patches', 'vancouver-police'],
  abbotsford: ['patches', 'abbotsford-police'],
  surrey: ['patches', 'surrey-police'],
  'west-van': ['patches', 'west-vancouver-police'],
  'prince-rupert': ['patches', 'prince-rupert-fire'],
  centennial: ['patches', 'matsqui'],
  courtenay: ['patches', 'courtenay-fire'],
  'school-34': ['patches', 'school-district-34']
}

export const objectPlace = (id) => Object.hasOwn(insignia, id)
  ? { view: insignia[id][0], patch: id }
  : { view: 'pins', pin: id }

// The previous catalogue and its individual links have been shared publicly.
export function movedPinPlace({ view, pin, kind }) {
  if (view !== 'pins') return null
  if (pin === 'collection') {
    if (kind === 'Patch') return { view: 'patches' }
    if (kind === 'Badge') return { view: 'badges' }
    return { view: 'pins' }
  }
  return Object.hasOwn(insignia, pin) ? objectPlace(pin) : null
}

export function movedPinUrl(href) {
  const url = new URL(href)
  const target = movedPinPlace(Object.fromEntries(url.searchParams))
  if (!target) return null
  for (const key of ['pin', 'kind']) url.searchParams.delete(key)
  for (const [key, value] of Object.entries(target)) url.searchParams.set(key, value)
  return url
}

export function reviewStatus(item) {
  const checks = item.board
    ? [item.listing]
    : [...item.views.map((v) => v.outline), item.listing, item.otherCopy].filter(Boolean)
  return ['Review outline', 'Low contrast', 'Visual only', 'Mixed support'].find((status) =>
    checks.some((o) => o.status === status)
  )
}

export function searchWords(item) {
  return [
    item.title, item.series, item.edition, item.review.shape, item.review.finding,
    ...item.comparisons.map((c) => c.title), item.profile.construction, item.profile.fastening,
    item.size + ' mm', item.org, item.group, item.family, item.id, item.era, item.quality, item.maker,
    item.kind, item.notes, ...item.views.map((v) => '#' + v.ref[0])
  ].join(' ').toLowerCase()
}

export const widths = ['Under 40 mm', '40 to under 55 mm', '55 mm and up', '90 mm and up']
export const widthBand = (size, value) => {
  const index = widths.indexOf(value)
  return [size < 40, size >= 40 && size < 55, size >= 55, size >= 90][index] ?? false
}
export const photoFormat = (item) => ({
  Button: item.profile.circular ? 'Round button' : 'Square button',
  Plastic: 'Moulded plaque', Brooch: 'Brooch', Enamel: 'Enamel pin',
  Patch: 'Cloth patch', Badge: 'Metal badge'
})[item.kind]

const seriesNames = {
  'Public services': 'Police insignia',
  'Provincial marks & events': 'Provincial marks and events',
  Campaigns: 'Tourism British Columbia',
  'Places & travel': 'Places and travel',
  '1989 display': 'Municipal police display, 1989'
}

export const photoFields = item => ({
  format: photoFormat(item), size: item.size, construction: item.profile.construction,
  evidence: item.scale === 'Illustrative width' ? 'Illustrative width' : 'With size evidence',
  outline: reviewStatus(item) ? 'Review outline' : 'Checked', family: item.series,
  search: searchWords(item)
})

// Generate the normal shelf cards from the same metadata as the comparison viewer.
export function photoPinShelf(data, base) {
  const items = {}
  const thumbnails = {}
  const groups = new Map()
  const pins = data.items.filter(item => objectPlace(item.id).view === 'pins')
  for (const item of pins) {
    const { id, title, group, era, quality } = item
    if (!groups.has(group)) groups.set(group, {
      id: 'pins-' + group.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: seriesNames[group] ?? group,
      kind: item.board ? 'Miniature studies' : [...new Set(pins.filter(o => o.group === group).map(photoFormat))].join(' · '),
      pins: []
    })
    const series = groups.get(group)
    series.pins.push(id)
    items[id] = {
      ...photoFields(item), id, title, series: series.id, topic: series.title,
      when: era || quality, blurb: item.notes, photo: item, made: 'vector',
      view: { x: 0, y: 0, w: item.w, h: item.h },
      // The export page is ten inches along its longer side, as the other pins' are, not the pin's size.
      page: { w: 10 * item.w / Math.max(item.w, item.h), h: 10 * item.h / Math.max(item.w, item.h) }
    }
    thumbnails[id] = base + 'pins/svg/' + id + '.svg'
  }
  return { series: [...groups.values()], items, thumbnails }
}

// The photo catalogue owns the vector and registered crops. The patch viewer
// digitizes that same drawing on demand, without a second copy in Patcher.
export const photoSources = item => item.views.map(({ name, ref, width, height }) => ({
  id: name, size: [width, height], crop: 'pins/photos/' + name + '.jpg',
  kind: 'photo', medium: 'Frame ' + ref[0]
}))

export function addPhotoInsignia(sectors, collection, data, base) {
  const result = sectors.map(({ sector, orgs }) => ({
    sector, orgs: orgs.map(o => ({ ...o, patches: [...o.patches] }))
  }))
  for (const item of data.items) {
    const { id, org, title } = item
    if (objectPlace(id).view !== collection) continue
    const orgId = insignia[id][1]
    const community = ['centennial', 'school-34'].includes(id)
    const sectorId = community ? 'community' : 'justice'
    let section = result.find(({ sector }) => sector.id === sectorId)
    if (!section) {
      section = { sector: { id: sectorId, name: community ? 'Events and societies' : 'Justice and public safety' }, orgs: [] }
      result.push(section)
    }
    let owner = section.orgs.find(o => o.id === orgId)
    if (!owner) {
      owner = { id: orgId, name: org, patches: [] }
      section.orgs.push(owner)
    }
    const previewUrl = base + 'pins/svg/' + id + '.svg'
    owner.patches.push({
      id, orgId, collection, label: title.replace(' • ', ' — '),
      medium: photoFormat(item), finish: item.quality, search: searchWords(item),
      previewUrl, photo: item,
      fileUrl: previewUrl, sha256: item.hash, sources: photoSources(item)
    })
  }
  return result
}
