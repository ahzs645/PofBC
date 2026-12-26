const CREAM = '#efdf98'
const NAVY = '#14233f'
const ID = 'prince-rupert-seafest-1987'

export default {
  id: ID,
  title: 'Seafest ’87, Prince Rupert', place: 'Prince Rupert', topic: 'festivals',
  listings: ['336935665379'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 184], mm: 25, sizeFrom: 'usual', ground: CREAM, when: '1987',
  blurb: 'A cruise ship drawn in fine gold lines glides past the mountains.',
  about: [
    'Seafest is Prince Rupert’s summer party by the harbour. For 1987 the pin showed a cruise ship steaming out past dark hills, with the bow wave curling away in front.',
    'Almost everything is bare gold line on a pale yellow sea and sky. Only the name and the year are filled with navy blue.'
  ],
  details: [
    { part: 'Seafest ’87', label: 'Seafest ’87', words: 'The letters are thick and loose, as if they were painted with a loaded brush.' },
    { part: 'Cruise ship', label: 'The cruise ship', words: 'A tall funnel, a row of lifeboats and a long sharp bow, all in one thin line.' },
    { part: 'Mountains', label: 'The coast', words: 'The hills behind the harbour are left as solid shining metal.' }
  ],
  links: [
    { label: 'Prince Rupert Seafest identity', to: { view: 'gallery', logos: 'collected-prince-rupert-seafest' } },
    { label: 'Prince Rupert identity', to: { view: 'gallery', logos: 'collected-municipality-prince-rupert' } }
  ],
  backing: { pattern: 'smooth', fitting: 'bar-pin', text: [{ lines: ['192', '500'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M15 0H285Q300 0 300 15V169Q300 184 285 184H15Q0 184 0 169V15Q0 0 15 0Z',
  draw(k) {
    const m = k.metal
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Mountains', k.p('M0 133.500Q14 130 25 125L41 118.500Q47 116 52 121L58 123.500L70 123.500L84 128.500L96 127.500L106 133V160.500H0Z', m), k.p('M247 131Q253 136 260 134Q270 128 279.500 128.500Q287 133 300 135V161H229Q236 146 247 131Z', m)),
      k.layer('Cruise ship', k.p('M81.500 163.500L77.500 158.500L77 153L82 149L83 144L87 141L100 135L108 130L128 118L137 111V106L139 97L160 91L164 63L171 62L180 65L185 90L212 95L215 101Q250 96 282 96L247.500 131Q236 146 229 162L215 167L140 166Z', CREAM),
        k.p(k.traced(ID, 'ship'), m, m, 0.8)),
      k.layer('Seafest ’87', k.p(k.traced(ID, 'name'), m, m, 2.600), k.p(k.traced(ID, 'name'), NAVY)),
      k.layer('Prince Rupert', k.text('Prince Rupert, B.C.', { x: 71.500, y: 105.500, h: 8, w: 124, slant: 12, font: 'questrial-400', fill: m, stroke: m, strokeWidth: 0.5 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 10))
    ]
  }
}
