// A photographed pin as the viewer opens every other pin (src/posters/PosterViewer.jsx): its
// drawing, its construction and four parts written from its catalogue entry. The parts are about
// the whole object, not places on the drawing, so none of them is a hotspot.

import { backingWords } from '../backs/backOptions.js'
import { diameterWords, faceView } from './construction.js'
import { linksFor } from './objectLinks.js'
import { photoConstruction } from './photoPin.js'
import { objectPlace, photoFormat } from './photoRecords.js'

const plain = (text) => text.replace(/\s+—\s+/g, ', ').replace(/ - /g, ', ')
const firstSentence = (text) => /^.*?[.!?](?=\s|$)/.exec(text)?.[0] ?? text
/** What follows the first sentence, for a panel whose lede is that sentence. */
const rest = (text) => text.slice(firstSentence(text).length).trim()

const frames = (item) => [...new Set([...item.views.map(({ ref }) => ref[0]), item.backRef?.[0], item.detailRef?.[0]].filter(Boolean))]

/**
 * @param {object} item  The pin's catalogue entry.
 * @param {{ data: object, svg: string, reverse?: string|null, base: string }} from  The whole
 *   catalogue, the drawings of the front and back, and the site's base path.
 */
export function photoPinModule (item, { data, svg, reverse = null, base }) {
  const construction = photoConstruction(item, svg)
  const box = faceView(construction)
  const front = item.views[0]
  const figures = {
    ...(front && { 'front-photo': `${base}pins/photos/${front.name}.jpg` }),
    ...(item.back && { 'back-photo': base + 'pins/' + item.back })
  }
  const set = data.series.find(({ name }) => name === item.series)
  const titles = new Map(data.items.map(({ id, title }) => [id, title]))
  const versions = Object.entries(set?.members ?? {}).filter(([id]) => id !== item.id)
  const listed = new Set(versions.map(([id]) => id))
  const links = [
    ...versions.map(([id, label]) => ({ label: titles.get(id), note: `${set.axis}: ${label}`, to: objectPlace(id) })),
    ...item.related.filter((id) => titles.has(id) && !listed.has(id)).map((id) => ({ label: titles.get(id), to: objectPlace(id) })),
    ...linksFor(item.id).map(({ label, to }) => ({ label, to }))
  ].map((link) => ({ ...link, label: plain(link.label) }))
  const sources = item.sources.map((key) => data.sources[key]).filter(Boolean)
  const cite = (list) => list.map(({ title, url }) => ({ label: plain(title), href: url }))
  const making = cite(sources.filter(({ role }) => role === 'construction'))
  const history = cite(sources.filter(({ role }) => role !== 'construction'))

  const notes = plain(item.notes)
  const finding = plain(item.review.finding)
  const dimension = plain(item.review.dimension)
  const maker = plain(item.maker)
  // The collector's own photograph of the back, or a dealer's of the same design.
  const seen = construction.fittingStatus === 'seen'
  const back = seen
    ? construction.evidence[2]
    : `Nobody has photographed the back of this pin. The model shows a usual one: ${item.profile.wire ? 'a tin back with a safety pin above centre' : 'a plated back with a post and butterfly clutch'}.`

  const overview = {
    label: `Whole ${photoFormat(item).toLowerCase()}`, pad: 0.05, box,
    panel: {
      eyebrow: `${plain(item.org)} · ${photoFormat(item)}`,
      heading: plain(item.title),
      lede: firstSentence(notes),
      blocks: [
        { facts: [
          ...(item.era ? [['Context', plain(item.era)]] : []),
          ['Maker', maker],
          ['Shape', plain(item.review.shape)],
          ['Size in 3D', diameterWords(construction)],
          ['Back in 3D', item.back ? 'from a photograph' : seen ? 'from a dealer’s photographs' : 'generic, not photographed'],
          ...(frames(item).length ? [['Photographs', `frame ${frames(item).join(', ')}`]] : []),
          ...(item.board ? [['Display position', `${item.board} of 14`]] : [])
        ] },
        ...(rest(notes) ? [rest(notes)] : []),
        ...(front ? [{ figure: 'front-photo', alt: `Photograph of ${plain(item.title)}`, caption: `The photograph the drawing was made from, frame ${front.ref[0]}.` }] : []),
        ...(history.length ? [{ sources: history }] : []),
        ...(links.length ? [{ h: 'Related' }, { links }] : [])
      ]
    },
    story: [notes]
  }
  const parts = {
    overview,
    artwork: {
      label: 'Artwork', hint: 'what the photograph shows', box, pad: 0.05, camera: 'front',
      panel: {
        eyebrow: 'The front', heading: 'Artwork', lede: firstSentence(finding),
        blocks: [
          ...(rest(finding) ? [rest(finding)] : []),
          { facts: [['Drawing', 'redrawn from the photograph'], ['Material', construction.evidence[0]]] }
        ]
      },
      story: [finding]
    },
    back: {
      label: 'Back and fastening', hint: item.back ? 'from a photograph' : seen ? 'from a dealer’s photographs' : 'not photographed', box, pad: 0.05, camera: 'back',
      panel: {
        eyebrow: 'The reverse', heading: 'Back and fastening', lede: firstSentence(back),
        blocks: [
          ...(rest(back) ? [rest(back)] : []),
          { facts: item.back || !seen ? [['Fastening', plain(item.profile.fastening)], ['Basis', plain(item.profile.basis)]] : [['Made as', backingWords(construction)]] },
          ...(item.back ? [{ figure: 'back-photo', alt: `Photograph of the back of ${plain(item.title)}`, caption: `The back, frame ${item.backRef[0]}.` }] : []),
          ...(making.length ? [{ sources: making }] : [])
        ]
      },
      story: [back]
    },
    size: {
      label: 'Size and shape', hint: diameterWords(construction), box, pad: 0.05, camera: 'side',
      panel: {
        eyebrow: 'The object', heading: 'Size and shape', lede: firstSentence(dimension),
        blocks: [
          ...(rest(dimension) ? [rest(dimension)] : []),
          { facts: [['Size', diameterWords(construction)], ['Basis', plain(item.scale)], ['Outline', plain(item.review.shape)]] },
          { note: 'The Evidence view has the outline check, the photo overlay and the tool for resizing the pin.' }
        ]
      },
      story: [dimension]
    }
  }
  return { id: item.id, svgRaw: svg, reverse, construction, parts, order: Object.keys(parts), regions: [], figures, defaultView: 'model' }
}
