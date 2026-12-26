const RED = '#6f1a2c'
const WHITE = '#eef1f3'

export default {
  id: 'castlegar-crossroads',
  title: 'Castlegar, Crossroads of the Kootenays',
  place: 'Castlegar',
  topic: 'towns',
  listings: ['227512352185'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: RED,
  blurb: 'An airliner climbs across a highway in the city’s Crossroads of the Kootenays emblem.',
  about: ['Castlegar sits where the roads of the West Kootenay meet, beside the region’s airport. Its pin puts both into one round picture: an airliner climbing to the right, and a highway sweeping underneath it.', 'The maroon ring carries the slogan “Crossroads of the Kootenays”.'],
  details: [
    { part: 'Airliner', label: 'The airliner', words: 'The plane is left in bare metal, with one maroon panel at the root of its wing.' },
    { part: 'Highway', label: 'The highway', words: 'Two curving edges and a dashed centre line pass behind the plane.' },
    { part: 'City', label: 'City of Castlegar', words: 'The city’s name goes over the top in tall slab capitals.' },
    { part: 'Slogan', label: 'Crossroads of the Kootenays', words: 'The slogan runs along the bottom, with a small “of the” in the middle.' }
  ],
  links: [
    { label: 'Castlegar identity', to: { view: 'gallery', logos: 'collected-municipality-castlegar' } },
    { label: 'West Kootenay Regional Airport identity', to: { view: 'gallery', logos: 'collected-airport-cycg' } }
  ],
  backing: {},
  draw(k) {
    const M = k.metal
    const slab = { cx: 150, cy: 150, font: 'besley-700', fill: M }
    const dash = (x, y) => k.p(k.shift(k.rect(8, 4.6, 1.6, -4, -2.3), { x, y, turn: 32 }), M)
    return [
      k.layer('Ground', k.c(150, 150, 150, RED)),
      k.layer('Field', k.c(156, 149, 96, WHITE, M, 4)),
      k.layer('Highway', k.l('M92.4 86.2C96.5 88 104.8 91.7 111.3 95.8C117.8 99.8 125.1 104.8 131.4 110.3C137.8 115.7 145.4 124.3 149.3 128.6', M, 4), k.l('M75.2 109.8C79.2 111.3 87.3 114.4 93.5 118.1C99.7 121.8 108.2 128.7 112.5 132.1', M, 4), k.l('M195 173.2C198.9 175.1 206.8 178.8 214 181.7C221.3 184.6 232.8 188.6 238.6 190.6', M, 4), k.l('M154.2 182.1C157.8 185.1 165 190.9 171.6 195.1C178.2 199.3 185.9 203.7 193.9 207.4C201.9 211 213.7 215 219.6 217', M, 4),
        dash(83, 98.500), dash(98.500, 106), dash(111, 114.500), dash(122, 123), dash(133, 133.500), dash(180.500, 182.500), dash(195, 190.500), dash(209.500, 197), dash(225, 203),
        k.l('M59 178L69 175', M, 6), k.l('M242 122.500L252 119', M, 6)),
      k.layer('Airliner', k.p('M86.3 137.1C89.2 135.3 94.9 131.8 99.1 132.1C103.2 132.5 106.7 137.4 111.3 139.3C116 141.1 121 143.4 127 143.3C132.9 143.2 142.3 140.3 147.1 138.8C152.2 136.8 162.5 132.8 171.6 129.9C180.7 127 194.3 122.8 201.7 121.4C207.5 120.4 211.6 120.9 216.2 121.9C220.9 122.8 227.1 125.2 229.6 127C231.6 128.4 232.2 130.5 231.4 132.6C230.7 134.6 228.3 137.3 225.2 139.3C221.2 141.8 213.2 144.9 207.3 147.8C201.4 150.6 193.8 154.4 189.9 156.2C190.3 157.4 191 159.6 190.4 161.6C189.7 163.6 188.9 166.8 186.1 168.3C183 170 177.5 170.9 171.6 171.6C165.5 172.4 155.5 172.5 149.3 172.8C143.2 173.1 137.1 173.3 134.1 173.4C133.9 172.3 133.6 170.1 131.9 169.4C129.4 168.5 122.6 168.1 119.2 167.9C115.2 169.4 107.4 172.6 101.3 173.2C95.2 173.8 86.6 172.4 82.3 171.6L96.8 161.6C96.8 160.2 96.8 157.4 95.7 154.9C94 150.8 88.9 141.6 86.3 137.1Z', M),
        k.p('M113.6 157.1L147.5 143.7L156 143.3L162 147.5L154.9 152.2L127 162.9L125.8 159.4Z', RED), k.p('M166.5 139.3L167.1 135.3L173.8 133.9L216.2 127L218 129.5L187.2 138.8L173.8 142.4Z', WHITE),
        k.p('M144.8 168.3L170.5 149.3L180.5 148.2L175.6 154.9L158.2 166.5L149.3 169.2Z', WHITE), k.p('M161.6 166.5L180.5 157.1L187.2 155.4L188.6 158.9L182.8 165.6L171.6 167.9Z', WHITE), k.p('M91.2 170.5L103.5 164.3L118 161.6L101.3 170.5Z', WHITE)),
      k.layer('City', k.arcText('CITY', { ...slab, r: 110, h: 18.5, at: -51, span: 29 }), k.arcText('of', { ...slab, r: 111, h: 15, at: -23, span: 8, font: 'arvo-700i' }), k.arcText('CASTLEGAR', { ...slab, r: 110, h: 18.5, at: 25, span: 72 }), k.c(41, 118, 3.8, M), k.c(268, 108, 3.8, M)),
      k.layer('Slogan', k.arcText('CROSSROADS', { ...slab, r: 129, h: 17, inside: true, at: 233.5, span: 81, track: 0.4, font: 'rokkitt-500', stroke: M, strokeWidth: 0.7 }), k.arcText('of the', { ...slab, r: 128, h: 14.5, inside: true, at: 173, span: 27, font: 'arvo-700i' }), k.arcText('KOOTENAYS', { ...slab, r: 129, h: 18.5, inside: true, at: 118, span: 73 })),
      k.layer('Rim', k.c(150, 150, 144, 'none', M, 12))
    ]
  }
}
