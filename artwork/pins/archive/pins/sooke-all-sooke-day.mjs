const WHITE = '#f7f6f1'
const MAROON = '#7d141a'
const ID = 'sooke-all-sooke-day'

export default {
  id: ID,
  title: 'All Sooke Day',
  place: 'Sooke', topic: 'festivals',
  listings: ['255848549670'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Two loggers try to spin each other off a floating log.',
  about: [
    'All Sooke Day was the town’s big summer gathering, famous for its loggers’ sports. The pin shows the best of them: birling, where two people run on a floating log until one falls in.',
    'The pair are plain white shapes with gold edges, caught in mid step on a deep red ground.'
  ],
  details: [
    { part: 'Birlers', label: 'The birlers', words: 'Knees bent and arms out, each one watches the other’s feet.' },
    { part: 'Log', label: 'The log', words: 'One cut end shows, and ripples run along the bottom where it floats.' },
    { part: 'Lettering', label: 'All Sooke Day', words: 'The gold letters are polished level with the white enamel of the ring.' }
  ],
  links: [
    { label: 'Sooke identity', to: { view: 'gallery', logos: 'collected-municipality-sooke' } },
    { label: 'Flag of the District of Sooke', to: { view: 'flags', flag: 'cha-36-flag-2' } }
  ],
  backing: { fitting: 'butterfly-clutch' }, backSeen: false,
  draw(k) {
    const type = { cx: 150, cy: 150, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 1.300 }
    const edge = (name) => k.p(k.traced(ID, name), WHITE, k.metal, 5.500) + k.p(k.traced(ID, name), WHITE)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), WHITE)),
      k.layer('Centre', k.c(151, 150, 95, MAROON, k.metal, 5)),
      k.layer('Birlers', edge('left'), edge('right')),
      k.layer('Log', edge('log'), k.l('M116 211Q131 212 130 226', k.metal, 2.500)),
      k.layer('Lettering',
        k.arcText('ALL', { ...type, r: 106, h: 29, at: -58, span: 34 }), k.arcText('SOOKE', { ...type, r: 106, h: 30, at: -1, span: 67 }), k.arcText('DAY', { ...type, r: 106, h: 29, at: 59, span: 36 }),
        k.arcText('SOOKE, B.C.', { ...type, r: 134, h: 27, at: 174, span: 106, inside: true })),
      k.layer('Rim', k.c(150, 150, 150, 'none', k.metal, 9))
    ]
  }
}
