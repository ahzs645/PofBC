import volunteers, { fireBadge } from './tumbler-ridge-fire-volunteers.mjs'
const BLUE = '#121a78'

export default {
  id: 'tumbler-ridge-firefighters-2-years',
  title: 'Tumbler Ridge Firefighters, 2 years', place: 'Tumbler Ridge', topic: 'north',
  listings: ['820332869638'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 32, sizeFrom: 'usual', ground: BLUE,
  blurb: 'The town’s fire badge with a gold tab below for two years of service.',
  about: ['The Tumbler Ridge Firefighters Association used the same flared cross and gold ribbon as the fire department’s volunteer badge, in a darker blue.', 'A plain gold tab hangs under the ring, engraved for two years.'],
  details: [
    { part: 'Cross', label: 'The cross', words: 'White arms with red panels round a midnight blue centre.' },
    { part: 'Ribbon', label: 'Association', words: 'One long word, spread across the whole ribbon.' },
    { part: 'Service tab', label: '2 years', words: 'The years are cut thinly into bare gold.' }
  ],
  links: [...volunteers.links.slice(0, 2), { label: 'Tumbler Ridge Fire Department volunteers', to: { view: 'pins', pin: 'tumbler-ridge-fire-volunteers' } }],
  backing: { pattern: 'woven', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M29.800 101A122 122 0 0 1 270.200 101H278V111L300 107L288 124L299 143L278 140V145H270A122 122 0 0 1 244 199L276 243Q222 300 150 300Q78 300 24 243L56 199A122 122 0 0 1 30 145H22V140L1 143L12 124L0 107L22 111V101Z',
  draw(k) {
    const words = (text, at, span) => k.arcText(text, { cx: 150, cy: 85, r: 200, h: 17, inside: true, at, span, font: 'jost-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.8 })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Service tab', k.p('M56 199L24 243Q78 300 150 300Q222 300 276 243L244 199Z', k.metal), words('2', 194), words('YEARS', 174, 20)),
      ...fireBadge(k, { blue: BLUE, words: 'ASSOCIATION', foot: 'FIREFIGHTERS' }),
    ]
  }
}
