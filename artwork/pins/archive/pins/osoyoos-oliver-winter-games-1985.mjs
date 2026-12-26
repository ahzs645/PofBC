const WHITE = '#eef2f6'
const GREEN = '#12804f'
const RED = '#d2202a'

export default {
  id: 'osoyoos-oliver-winter-games-1985',
  title: 'B.C. Winter Games, Osoyoos-Oliver 1985',
  place: 'Osoyoos and Oliver',
  topic: 'games',
  listings: ['357507700718'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'ruler', ground: WHITE, when: '1985',
  blurb: 'Two South Okanagan towns share a torch and a dogwood.',
  about: [
    'Osoyoos and Oliver sit a short drive apart at the south end of the Okanagan, and they hosted the 1985 B.C. Winter Games together. Their names share the foot of the pin with a hyphen between them.',
    'The badge above is the one the Games used at the time: a torch in front of a green flag, and a dogwood flower.'
  ],
  details: [
    { part: 'Torch', label: 'The torch', words: 'The red flame stands clear of the flag, and its slim gold handle runs down the green.' },
    { part: 'Flag', label: 'The dogwood flag', words: 'The provincial flower has five petals here, with veins and a ring of dots at its heart.' },
    { part: 'Lettering', label: 'The two hosts', words: 'Osoyoos and Oliver curve round the bottom, with the name of the Games over the top.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Osoyoos identity', to: { view: 'gallery', logos: 'collected-municipality-osoyoos' } },
    { label: 'Oliver identity', to: { view: 'gallery', logos: 'collected-municipality-oliver' } }
  ],
  backing: { pattern: 'waffle', fitting: 'bar-pin', text: [{ lines: ['TAIWAN'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const five = (d) => Array.from({ length: 5 }, (_, i) => k.shift(d, { x: 165, y: 165, turn: 72 * i })).join('')
    const word = { font: 'jost-500', fill: g, stroke: g, strokeWidth: 1.4 }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Flag', k.p(k.rect(174, 105, 0, 55, 112), GREEN, g, 4), k.p(five('M0 0L-15 -15C-18 -24 -10 -32 0 -41C10 -32 18 -24 15 -15Z'), WHITE, g, 6), k.p(five('M0 0L-15 -15C-18 -24 -10 -32 0 -41C10 -32 18 -24 15 -15Z'), WHITE), k.l(five('M-6 -18L-8 -26M0 -19V-30M6 -18L8 -26'), g, 2.200), k.p(Array.from({ length: 7 }, (_, i) => k.ellipse(165 + (i ? 7 * Math.sin(i * 1.047) : 0), 165 - (i ? 7 * Math.cos(i * 1.047) : 0), 1.700)).join(''), g)),
      k.layer('Torch',
        k.p('M84 131H92V214H84Z', g), k.p('M78 125H101V131H78Z', g), k.l('M80 118H108', g, 3),
        k.p('M80 113C72 100 72 90 76 80C80 84 80 86 82 88C84 76 90 72 92 61C100 70 98 76 102 84L106 78C112 92 110 104 104 113Z', RED, g, 3),
        k.p('M84 108C82 100 84 94 87 91C89 95 88 98 90 101C92 96 91 93 94 88C98 93 96 97 98 100L101 96C103 102 101 105 99 108H94V103L91 108Z', RED, g, 2.200)),
      k.layer('Lettering',
        k.arcText('B.C.', { cx: 150, cy: 150, r: 117, h: 23, span: 24, at: -66, ...word }), k.arcText('WINTER', { cx: 150, cy: 150, r: 117, h: 23, span: 56, at: -15, ...word }), k.arcText('GAMES', { cx: 150, cy: 150, r: 117, h: 23, span: 52, at: 48, ...word }),
        k.text('1985', { x: 157, y: 100, h: 25, w: 84, ...word }),
        k.arcText('OSOYOOS-OLIVER', { cx: 150, cy: 150, r: 137, h: 22, span: 138, at: 180, inside: true, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', g, 8))
    ]
  }
}
