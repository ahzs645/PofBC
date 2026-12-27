// A pin drawn from the collector's photographs, as the viewer opens every other pin
// (src/posters/PosterViewer.jsx): its drawing, its construction, and three parts in the words of
// photoPinCopy.js. They are about the whole object, not places on the drawing, so none is a hotspot.

import { photoConstruction } from './photoPin.js'
import { diameterWords, faceView } from './construction.js'
import { placesForPin, withPlaceLinks } from '../places/municipalities.js'
import { linksFor } from './objectLinks.js'
import { PHOTO_PIN_COPY } from './photoPinCopy.js'
import { datesOf, objectPlace, photoFormat } from './photoRecords.js'

const plain = (text) => text.replace(/\s+—\s+/g, ', ').replace(/ - /g, ', ').replace(/ • /g, ', ')
// Dealers' pages helped with the drawings; a reader is sent to the histories.
const isHistory = ({ role, url, title }) => !role && !/ebay|ebayimg|1-cent/i.test(url) && !/^listing|supplier/i.test(title)

/**
 * @param {object} item  The pin's catalogue entry.
 * @param {{ data: object, svg: string, reverse?: string|null, base: string }} from  The whole
 *   catalogue, the drawings of the front and back, and the site's base path.
 */
export function photoPinModule (item, { data, svg, reverse = null, base }) {
  const construction = photoConstruction(item, svg)
  const box = faceView(construction)
  const { about, front, made } = PHOTO_PIN_COPY[item.id]
  const photo = item.views[0]
  const figures = {
    ...(photo && { 'front-photo': `${base}pins/photos/${photo.name}.jpg` }),
    ...(item.back && { 'back-photo': base + 'pins/' + item.back })
  }
  const set = data.series.find(({ name }) => name === item.series)
  const titles = new Map(data.items.map(({ id, title }) => [id, title]))
  const versions = Object.entries(set?.members ?? {}).filter(([id]) => id !== item.id)
  const listed = new Set(versions.map(([id]) => id))
  const links = [
    ...versions.map(([id, label]) => ({ label: titles.get(id), note: label, to: objectPlace(id) })),
    ...item.related.filter((id) => titles.has(id) && !listed.has(id)).map((id) => ({ label: titles.get(id), to: objectPlace(id) })),
    ...withPlaceLinks(linksFor(item.id), placesForPin.photo(item.id)).map(({ label, to }) => ({ label, to }))
  ].map((link) => ({ ...link, label: plain(link.label) }))
  const sources = item.sources.map((key) => data.sources[key]).filter((source) => source && isHistory(source))
    .map(({ title, url }) => ({ label: plain(title), href: url }))
  const maker = /The Gold Leaf Imprinters/.test(item.maker) && 'The Gold Leaf Imprinters, Vernon'
  const back = construction.evidence[1]
  const name = plain(item.title)

  const parts = {
    overview: {
      label: `Whole ${photoFormat(item).toLowerCase()}`, pad: 0.05, box,
      panel: {
        eyebrow: `${plain(item.org)} · ${photoFormat(item)}`, heading: name, lede: about,
        blocks: [
          { facts: [
            ...(made ? [['Date', datesOf(item)]] : []),
            ...(maker ? [['Maker', maker]] : []),
            ['Made of', construction.evidence[0].replace(/\.$/, '')],
            ['Size', diameterWords(construction)]
          ] },
          ...(photo ? [{ figure: 'front-photo', alt: name, caption: 'The pin itself.' }] : []),
          ...(sources.length ? [{ sources }] : []),
          ...(links.length ? [{ h: 'Related' }, { links }] : [])
        ]
      },
      story: [about]
    },
    artwork: {
      label: 'The design', box, pad: 0.05, camera: 'front',
      panel: { eyebrow: 'The front', heading: 'The design', lede: front },
      story: [front]
    },
    back: {
      label: 'Back and fastening', box, pad: 0.05, camera: 'back', storyCamera: 'back',
      panel: {
        eyebrow: 'The reverse', heading: 'Back and fastening', lede: back,
        blocks: [{ note: construction.note }, ...(item.back ? [{ figure: 'back-photo', alt: `The back of ${name}`, caption: 'The back of the pin.' }] : [])]
      },
      story: [back]
    }
  }
  return { id: item.id, svgRaw: svg, reverse, construction, parts, order: Object.keys(parts), regions: [], figures, defaultView: 'model' }
}
