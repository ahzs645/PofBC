import { gamesMark } from './canada-games-1993-volunteer.mjs'

const BLUE = '#1f379a'

export default {
  id: 'canada-games-1993-gold-oval',
  title: '1993 Canada Games in gold, Kamloops B.C.',
  place: 'Kamloops',
  topic: 'games',
  listings: ['276737594116'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [222, 300], mm: 20, sizeFrom: 'usual', ground: BLUE, when: '1993',
  blurb: 'The Games mark in raised gold, inside a deep blue band.',
  about: [
    'Here the 1993 Canada Games mark has no colour at all. It stands up in bright gold from a grained gold panel, with a blue band all the way round.',
    'The band gives the host city, Kamloops B.C., in a curve along the foot.'
  ],
  details: [
    { part: 'Games mark', label: 'The Games mark', words: 'The striped hills, the sun with its maple leaf and the name in both languages are all struck in relief.' },
    { part: 'Kamloops', label: 'Kamloops B.C.', words: 'The host city is named in raised capitals that follow the lower curve.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M111 0A111 111 0 0 1 222 111V189A111 111 0 0 1 0 189V111A111 111 0 0 1 111 0Z',
  draw(k) {
    const g = k.metal
    const inner = 'M111 33A74 78 0 0 1 185 111V185A74 78 0 0 1 37 185V111A74 78 0 0 1 111 33Z'
    const mark = gamesMark(k, { x: 55, y: 62, scale: 0.63, ink: { year: g, bars: g, hills: g, water: g, disc: g, leaf: '#b98f38', up: g, down: g }, weight: 2 })
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Panel', k.p(inner, '#b98f38', g, 5)),
      k.layer('Games mark', mark.year, mark.bars, mark.hills, mark.sun, mark.words),
      k.layer('Kamloops', k.arcText('KAMLOOPS B.C.', { cx: 111, cy: 189, r: 99, h: 16, inside: true, span: 132, font: 'arimo-700', fill: g })),
      k.layer('Rim', k.p(this.cut, 'none', g, 13))
    ]
  }
}
