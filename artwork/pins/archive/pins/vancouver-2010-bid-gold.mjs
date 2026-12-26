const SATIN = '#ecd495'

/** The bid's pin in one metal: a satin panel inside a polished frame. */
export function bidPin(k, satin, sunk) {
  const g = k.metal
  return [
    k.layer('Ground', k.p('M4 0H120Q124 0 124 4V296Q124 300 120 300H4Q0 300 0 296V4Q0 0 4 0Z', g)),
    k.layer('Panel', k.p(k.rect(108, 218, 0, 8, 12), satin)),
    k.layer('Leaf and wave', `<clipPath id="panel"><path d="${k.rect(108, 218, 0, 8, 12)}"/></clipPath><g clip-path="url(#panel)">`, k.p(k.traced('vancouver-2010-bid-gold', 'mark'), g, g, 1), '</g>'),
    k.layer('2010', k.p(k.rect(108, 58, 0, 8, 235), sunk), k.text('2010', { x: 62, y: 274, h: 32, w: 102, font: 'jost-400', fill: satin })),
    k.layer('Vancouver', k.text('VANCOUVER', { x: 62, y: 289.500, h: 11, w: 100, font: 'belleza-400', fill: satin }))
  ]
}

export default {
  id: 'vancouver-2010-bid-gold',
  title: 'Vancouver 2010 bid pin, gold',
  place: 'Vancouver',
  topic: 'games',
  listings: ['820519391911'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [124, 300], mm: 12, sizeFrom: 'usual', ground: '#d6aa51', when: '2010',
  blurb: 'A maple leaf, a mountain and a wave, all in one line of gold.',
  about: [
    'Before Vancouver was chosen for the 2010 Winter Games, its bid wore this tall mark. A maple leaf grows out of a mountain ridge, and the ridge rolls down into the sea.',
    'The pin uses no colour, only satin and polished gold. It came as one of a pair, with a twin in silver.'
  ],
  details: [
    { part: 'Leaf and wave', label: 'Leaf, mountain and wave', words: 'The points of the leaf become peaks and the peaks become surf, so the whole coast fits in one drawing.' },
    { part: '2010', label: '2010', words: 'The year stands in wide open numerals under the picture.' }
  ],
  links: [
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } }
  ],
  backing: { pattern: 'stippled', text: [{ lines: ['WWW.WINTER2010.COM'], x: 0, y: 0.3 }, { lines: ['WWW.HIVER2010.COM'], x: 0, y: -0.32 }] }, backSeen: true,
  cut: 'M4 0H120Q124 0 124 4V296Q124 300 120 300H4Q0 300 0 296V4Q0 0 4 0Z',
  draw(k) { return bidPin(k, SATIN, '#8f6a28') }
}
