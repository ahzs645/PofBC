import { center, drawing, fit, hung, lettering, path, plate, put, rect, split, styled, towns, white } from './layout.js'
import { bc } from '../../../vendor/sheetmetalsigns/src/bc.ts'
import { curved } from './lettering.js'
import { mark } from './icons/marks.js'
import { raven } from './raven.js'
import { maru } from './komagata.js'
import { guideArrows } from './icons/arrows.js'

// The city places a round honorary marker above the street blade. Only the marker
// appears in this photograph. Its two names follow opposite arcs.
const hudlin = ({ name, name2 = '' }) => {
  const d = drawing(405, 405, .405)
  rect(d, 0, 0, 405, 405, 202.5, '#0f172c')
  mark(d, 'baseball', 202.5, 202.5, 265)
  curved(d, lettering(name.toUpperCase(), 'Arimo Medium', 35, .065), white, 'hudlin-name',
    'M56 202.5a146.5 146.5 0 0 1 293 0', 394)
  curved(d, lettering(name2.toUpperCase(), 'Arimo Medium', 35, .046), white, 'hudlin-way',
    'M21 202.5a181.5 181.5 0 0 0 363 0', 458)
  return d
}

const victoriaTile = (key) => ({ name, block = '' }) => {
  const road = split(name)
  const pale = key === 'douglas'
  const main = lettering(road.street, 'Tinos', 108, -.02, pale ? 1 : .87)
  const type = lettering(road.full, 'Tinos', pale ? 52 : 37)
  const number = lettering(String(block), 'Tinos', 53)
  const w = Math.max(pale ? 1020 : 810, 335 + main.width + Math.max(type.width, number.width))
  const d = plate(w, 200, .2, pale ? '#334c68' : '#12191c', 15)
  if (pale) rect(d, 39, 20, 160, 160, 8, '#e3e8e8')
  mark(d, key, pale ? 119 : 102, 100, pale ? 157 : 171, pale ? 157 : 183)
  put(d, main, pale ? 232 : 218, pale ? 141 : 155, white)
  put(d, type, w - (pale ? 52 : 81), 79, white, 'right')
  put(d, number, w - (pale ? 52 : 43), 163, white, 'right')
  return d
}

// The presentation photograph shows relief lettering inside a carved frame.
const oaklynn = ({ name }) => {
  const { street, full } = split(name)
  const upper = lettering(street, 'Tinos Bold', 94, -.02, .86)
  const lower = lettering(full, 'Tinos Bold', 69, -.02, .86)
  const d = plate(Math.max(580, upper.width + 94, lower.width + 104), 237, .237, '#a65536', 5)
  rect(d, 13, 13, d.width - 26, 211, 3, '#663325')
  rect(d, 16, 17, d.width - 32, 207, 2, '#86442d')
  for (const [run, bottom] of [[upper, 116], [lower, 201]]) {
    put(d, run, d.width / 2 + 4, bottom + 4, '#53251c', 'center')
    put(d, run, d.width / 2, bottom, '#cc8252', 'center')
  }
  return d
}

const royal = (privateRoad) => (input) => {
  const d = towns[privateRoad ? 'view-royal-private' : 'view-royal'](input)
  const width = privateRoad ? 103 : 107
  const x = privateRoad ? 105 : 74
  const y = privateRoad ? 78 : 76
  rect(d, x - width / 2, y - width / 2, width, width, 0, white)
  mark(d, 'view-royal', x, y, width)
  return d
}

const capitals = (input) => {
  const d = towns['vancouver-capitals'](input)
  // A sample-specific imprint. The bracket partly obscures it. The Expo example
  // does not establish the same mark.
  if (input.name?.trim().toLowerCase() === 'robson street') mark(d, 'robson-crest', d.width - 33, 27, 37)
  return d
}

const pointGrey = (input) => {
  const d = towns['ubc-vancouver'](input)
  // Put the figure above the russet field and below both lines of type.
  const first = d.items.findIndex((item) => item.kind === 'text')
  mark(d, 'musqueam', d.width - 164, 225, 250, 160)
  if (first >= 0) d.items.splice(first, 0, d.items.pop())
  mark(d, 'ubc', 72, 75, 87, 111)
  return d
}

// SS-R62 gives the advance arrow a long, shallow shaft. Reserve its full width
// even when a one-word name would otherwise permit a short blank.
const advance = styled({
  field: '#00529b', ink: white, face: 'guide-wide', types: 'full', height: 300,
  minWidth: 600, pad: 62, radius: 34, plate: { color: white, inset: 20, radius: 16 },
  rows: [
    { cells: [{ text: 'street', cap: 120, y: 162, track: -.072, stretch: .94 }], left: 170, right: 170 },
    { cells: [{ text: 'type', cap: 50, y: 249.5 }], align: 'left', left: 310, right: 236 }
  ],
  art: (d) => mark(d, 'arrow-kelowna-advance', d.width - 143, 225, 171, 90)
})

// Fifth Street, Lytton. The historical view shows the name inside a rail car.
// Keep that name editable and omit the post and hardware between the signs.
const fifth = ({ name, name2 = '' }) => {
  const yellow = '#edb51e'
  const upper = plate(672, 144, .144, yellow, 12)
  const lower = plate(672, 144, .144, yellow, 12)
  mark(upper, 'baskets', 80, 71, 116, 108)
  put(upper, fit(lettering(name2, 'Arimo', 57, .015, 1.14), 462), 176, 102, '#211c18')
  mark(lower, 'train', 335, 77, 666, 146)
  center(lower, fit(lettering(name, 'Tinos Bold', 72, -.025), 327), 103, yellow, 212)
  return hung(upper, lower, 36)
}

export const illustrated = {
  'lytton-fifth': fifth,
  'skin-tyee': oaklynn,
  'victoria-douglas': victoriaTile('douglas'),
  'victoria-bastion': victoriaTile('bastion'),
  'victoria-hudlin': hudlin,
  'kitamaat-village': raven,
  'vancouver-maru': maru('doves'),
  'vancouver-maru-passengers': maru('passengers'),
  'vancouver-capitals': capitals,
  'view-royal': royal(false),
  'view-royal-private': royal(true),
  'ubc-vancouver': pointGrey,
  'kelowna-advance': advance,
  'kelowna-oversize': (input) => guideArrows(towns['kelowna-oversize'](input), ['arrow-kelowna-large']),
  'bc-ministry-directions': (input) => guideArrows(bc['bc-ministry-directions'](input), ['arrow-bc-left', 'arrow-bc-right']),
  'bc-ministry-ahead-directions': (input) => guideArrows(bc['bc-ministry-ahead-directions'](input), ['arrow-bc-left', 'arrow-bc-right'])
}
