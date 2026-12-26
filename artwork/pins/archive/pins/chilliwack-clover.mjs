const DARK = '#14251b'

export default {
  id: 'chilliwack-clover',
  title: 'District of Chilliwack clover',
  place: 'Chilliwack',
  topic: 'towns',
  listings: ['195857163904'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 20, sizeFrom: 'ruler', ground: DARK,
  blurb: 'A four-leaf clover in a ring, in dark green on polished gold.',
  about: ['A four-leaf clover fills the middle of this District of Chilliwack pin, each leaf a perfect heart.', 'The colours are turned about: the ground is bare polished gold, and the clover, ring and lettering are the enamel.'],
  details: [
    { part: 'Clover', label: 'Four-leaf clover', words: 'Four heart-shaped leaves meet at the centre of the pin. The district’s flag carried a clover too.' },
    { part: 'Name', label: 'District of Chilliwack', words: 'Broad capitals run round the edge, reading the same way up above and below.' }
  ],
  links: [
    { label: 'Flag of the District of Chilliwack', to: { view: 'flags', flag: 'cha-1690-flag-2' } },
    { label: 'Chilliwack identity', to: { view: 'gallery', logos: 'collected-municipality-chilliwack' } }
  ],
  backing: { pattern: 'stippled', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['MADE IN TAIWAN'], style: 'raised' }] }, backSeen: true,
  draw(k) {
    const leaf = 'M0 -8.500C-12 -24 -39.500 -52 -39.500 -70C-39.500 -80 -32 -86 -23 -86C-12 -86 -5 -81 0 -76C5 -81 12 -86 23 -86C32 -86 39.500 -80 39.500 -70C39.500 -52 12 -24 0 -8.500Z'
    const round = { cx: 150, cy: 150, h: 20.5, font: 'arimo-700', fill: DARK }
    return [
      k.layer('Ground', k.c(150, 150, 150, k.metal)),
      k.layer('Ring', k.c(150, 150, 101.5, 'none', DARK, 13)),
      k.layer('Clover', k.repeat(4, (i) => k.p(k.shift(leaf, { turn: 90 * i, x: 150, y: 150 }), DARK))),
      k.layer('Name', k.arcText('DISTRICT OF', { ...round, r: 118.5, at: 0, span: 140 }), k.arcText('CHILLIWACK', { ...round, r: 139, inside: true, span: 134 }))
    ]
  }
}
