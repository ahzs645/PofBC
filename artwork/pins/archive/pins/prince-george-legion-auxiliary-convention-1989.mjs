const [GREEN, WHITE] = ['#1f5a34', '#f1ece2']

export default {
  id: 'prince-george-legion-auxiliary-convention-1989',
  title: 'Legion Ladies’ Auxiliary convention, 1989',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['820454268696'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 271], mm: 28, sizeFrom: 'usual', ground: GREEN, when: '1989',
  blurb: 'A tall green A stands behind the convention ribbon.',
  about: [
    'The Ladies’ Auxiliary to Pacific Command of the Royal Canadian Legion met in convention in Prince George in 1989.',
    'The A is for Auxiliary. It fills the white middle of the pin, and a white ribbon crosses in front of it and runs out past the edge on both sides.'
  ],
  details: [
    { part: 'A', label: 'The big A', words: 'Its feet have neat serifs, and the ribbon passes just where the crossbar would be.' },
    { part: 'Ribbon', label: 'Convention', words: 'The ends are folded back and cut in swallowtails that break the round outline.' },
    { part: 'Ring', label: 'L.A. to Pacific Command', words: 'The organisation is named over the top, and Prince George, B.C. along the bottom.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin', text: [{ lines: ['SASKATOON SK', 'TAIWAN'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M147 0A135.500 135.500 0 0 1 282.300 127.300L300 132L278 149L290 171L278.600 167.300A135.500 135.500 0 0 1 15.700 169L8 171L18 151L0 135L11.600 132A135.500 135.500 0 0 1 147 0Z',
  draw(k) {
    const m = k.metal
    const word = { cx: 147, cy: 135.5, font: 'jost-500', fill: m, stroke: m, strokeWidth: 0.5 }
    const front = 'M41 118Q148 80 256 119L250 156Q148 118 46 156Z'
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Ring', k.c(147, 134.5, 96.5, WHITE, m, 4),
        k.arcText('L.A. TO PACIFIC COMMAND', { ...word, r: 105, h: 20, at: 3, span: 152 }), k.arcText('PRINCE GEORGE, B.C.', { ...word, r: 124, h: 20, inside: true, at: 177, span: 138 })),
      k.layer('A', k.p('M147 38L219 173Q221 178 226 180H179Q187 177 185 170L170 136H124L108 171Q106 177 115 180H69Q77 178 80 173Z', GREEN, m, 3.500), k.p('M147 79L137 100H157Z', WHITE, m, 3)),
      k.layer('Ribbon',
        k.p('M44 120L0 135L18 151L8 171L48 159ZM253 120L300 132L278 149L290 171L247 158Z', WHITE, m, 3.500), k.p(front, WHITE, m, 4),
        k.pathText('CONVENTION', { along: 'M50 141Q148 111 246 141', h: 21, w: 184, font: 'jost-500', fill: m, stroke: m, strokeWidth: 1.2 })),
      k.layer('Year', k.text('1989', { x: 148, y: 209, h: 27, w: 57, font: 'jost-500', fill: m, stroke: m, strokeWidth: 0.8 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
