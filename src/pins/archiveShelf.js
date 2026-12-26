// The shelf's cards for the archive pins, from their index (public/pins/archive.json), and the
// series they stand in.

import { ARCHIVE_KINDS } from './archivePin.js'

export const TOPICS = [
  { id: 'towns', title: 'Cities and towns' },
  { id: 'north', title: 'Northern British Columbia' },
  { id: 'prince-george', title: 'Prince George' },
  { id: 'games', title: 'Games and championships' },
  { id: 'festivals', title: 'Festivals and carnivals' },
  { id: 'expo-pne', title: 'Expo 86 and the PNE' },
  { id: 'parks', title: 'Provincial parks' },
  { id: 'public', title: 'Public service and Crown corporations' },
  { id: 'transit', title: 'Ferries, rail and transit' }
]

/** @param {object[]} cards  The index. */
export function archiveShelf (cards, base) {
  const items = {}
  const thumbnails = {}
  for (const card of cards) {
    const { id, kind, title, place, when, view, mm, metal, blurb, words } = card
    const topic = TOPICS.find(({ id: key }) => key === card.topic)
    const longer = Math.max(view.w, view.h)
    items[id] = {
      id, title, blurb, view, series: 'archive-' + topic.id, topic: topic.title, format: ARCHIVE_KINDS[kind], when: when ?? 'Undated', made: 'vector', size: mm,
      page: { w: 10 * view.w / longer, h: 10 * view.h / longer },
      search: [id, title, place, blurb, when, words, ARCHIVE_KINDS[kind], metal, topic.title, mm + ' mm'].filter(Boolean).join(' ').toLowerCase()
    }
    thumbnails[id] = `${base}pins/archive/${id}.svg`
  }
  const series = TOPICS.map(({ id, title }) => {
    const pins = cards.filter(({ topic }) => topic === id)
    return { id: 'archive-' + id, title, kind: [...new Set(pins.map(({ kind }) => ARCHIVE_KINDS[kind]))].slice(0, 3).join(' · '), pins: pins.map((card) => card.id) }
  }).filter(({ pins }) => pins.length)
  return { series, items, thumbnails }
}
