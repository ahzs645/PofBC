// The reviewed list contains associations with existing records, including
// former municipalities, event hosts and shared services. The larger pin
// catalogue is joined by place at read time to avoid copying its shelf.
import objects from './localObjects.json' with { type: 'json' }
import { objectPlace } from '../pins/photoRecords.js'
import { placesForPin, placeLinks } from './municipalities.js'

export const localObjects = id => objects.filter(({ subjects }) => subjects.includes(id))

export function placesForRecord(view, key, id) {
  if (!id) return []
  return [...new Set(objects.filter(({ to }) => to.view === view && to[key] === id).flatMap(row => row.subjects))]
}

// An airport’s connection applies to every edition of its identity, while a
// single local design in a larger collection does not tie the whole set to a town.
export function placesForLogo(collection, mark) {
  if (!collection) return []
  if (collection.startsWith('collected-school-district-')) {
    return placesForRecord('school-districts', 'district', collection.slice('collected-'.length))
  }
  return [...new Set(objects
    .filter(({ kind, to }) => to.view === 'gallery' && to.logos === collection &&
      (!mark || !to.mark || kind === 'airport' || to.mark === mark))
    .flatMap(row => row.subjects))]
}

// Posters, signs, stickers and the hand-written pin series share a reading
// panel. Archive pins and photographs already carry their own links.
export function withLocalPanel(view, field, id, piece) {
  const ids = placesForRecord(view, field, id)
  const overview = piece.parts?.overview
  if (!ids.length || !overview?.panel) return piece
  const blocks = [
    ...(overview.panel.blocks ?? []),
    { h: 'Municipal collections' },
    { links: placeLinks(ids) }
  ]
  const panel = { ...overview.panel, blocks }
  return { ...piece, parts: { ...piece.parts, overview: { ...overview, panel } } }
}

export function pinObjects(id, { archive = [], items = [] }) {
  const rows = []
  for (const record of archive) {
    const subjects = placesForPin.archive(record)
    if (!subjects.includes(id)) continue
    const { id: pin, title, when } = record
    rows.push({ id: pin, kind: 'pin', title, subjects, note: when && !title.includes(when) ? when : undefined,
      thumb: 'public/pins/archive/' + pin + '.svg', to: { view: 'pins', pin } })
  }
  for (const item of items) {
    const subjects = placesForPin.photo(item.id)
    if (!subjects.includes(id)) continue
    const to = objectPlace(item.id)
    const kind = { pins: 'pin', patches: 'patch', badges: 'badge' }[to.view]
    rows.push({ id: item.id, kind, subjects, to, title: item.title.replaceAll(' • ', ' · '),
      thumb: 'public/pins/svg/' + item.id + '.svg' })
  }
  return rows
}
