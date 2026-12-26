const PAPER = '#e8d09c'
const INK = '#2a2c29'

export default {
  id: 'prince-george-mr-pee-gee-spruce-capital',
  title: 'Mr. Pee Gee, Spruce Capital of the World',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['336366257495'],
  kind: 'round',
  size: [300, 300], mm: 36, sizeFrom: 'ruler', ground: PAPER,
  blurb: 'A plain, stick-legged Mr. PG reaches out to a spruce tree.',
  about: ['This is Prince George’s log man at his very simplest: a round capped head, a post for a body and two long sticks for legs.', 'His name is spelled out as he says it, “Mr. Pee Gee”, and the button claims the title of Spruce Capital of the World for his city. It was sold in a bag from The Buttoneer, on Tabor Boulevard in Prince George.'],
  details: [
    { part: 'Mr. Pee Gee', label: 'Mr. Pee Gee', words: 'He has one hand on his hip and P and G down his front.' },
    { part: 'Spruce', label: 'The spruce', words: 'The tree is as tall as he is, and he reaches out to it like an old friend.' },
    { part: 'Title', label: 'Spruce Capital of the World', words: 'The city’s boast runs round the lower half of the button.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backSeen: true,
  draw(k) {
    const ring = { cx: 150, cy: 150, font: 'marcellus-400', fill: INK, stroke: INK, strokeWidth: 2.200 }
    const hand = (words, x, y, h) => k.text(words, { x, y, h, font: 'comic-neue-700', fill: INK, stroke: INK, strokeWidth: 1.800 })
    const limb = (d, w) => k.p(d, 'none', INK, w).replace('/>', ' stroke-linejoin="miter" stroke-linecap="butt"/>')
    return [
      k.layer('Ground', k.p(k.rect(300, 300), PAPER)),
      k.layer('City', k.arcText('PRINCE GEORGE, B.C.', { ...ring, r: 119, h: 16, at: 0, span: 122 })),
      k.layer('Title', k.arcText('SPRUCE CAPITAL OF THE WORLD', { ...ring, r: 137, h: 16, inside: true, span: 190 })),
      k.layer('Spruce', k.p('M205 61L227 106L213 104L240 137L217 130L244 165L219 155L246 187L216 176V236H202V176L169 189L190 159L170 165L187 138L171 145L190 112L183 113Z', INK)),
      k.layer('Mr. Pee Gee',
        limb('M121 105L101 129L121 152', 11), limb('M150 104L170 120L196 97', 10),
        k.p('M119 176H134L120 242L108.500 238ZM137 176H151.500L159 240L147 242.500Z', INK),
        k.p('M117 94H152.500V178H117Z', INK), k.p('M122.500 108H136.500V160H122.500Z', PAPER), k.l('M139.500 107V177', PAPER, 1.200),
        k.p('M125.500 112H133.500V121H128.500V126.500H125.500ZM128.500 114.500V118.500H130.800V114.500ZM133.500 137V140H128.500V149.500H130.800V146.500H129.500V144H133.500V152.500H125.500V137Z', INK),
        k.p('M117 75Q115 58 130 54.500Q144 53 150 64L148 68Q154 78 149 86L141 91H128Q118 87 117 75Z', INK),
        k.p('M133 67Q138 62 147 67Q137 67 133 71ZM136 73L142 70L143 73L137 76ZM144 70L147 70V73L144 73ZM128 77Q138 84 149 75Q146 87 137 86Q130 84 128 77Z', PAPER)),
      k.layer('Name', hand('Mr.', 76, 104, 15), ...[['P', 127], ['e', 144], ['e', 159], ['G', 182], ['e', 196], ['e', 211]].map(([letter, y]) => hand(letter, 73, y, 16)))
    ]
  }
}
