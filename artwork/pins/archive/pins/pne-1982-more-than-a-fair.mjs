const CREAM = '#e9dfc4'
const PALE = '#d6cc82'
const YELLOW = '#fb9c0c'
const RED = '#f4481a'
const INK = '#17141a'
const ID = 'pne-1982-more-than-a-fair'

// The fair's pinwheel: four sails, each folded into a long blade and a small one. The long blade
// reaches 1 from the hub. `gap` is the width of the pale lines between the pieces.
export function pinwheel(k, { x, y, r, gap = 0.055, sharp = false, turn = 0 }) {
  const g = gap / 2
  const s = g * 2.4
  const blade = sharp
    ? `M${s} ${-g}H0.97L0.67 -0.46H${0.46 + g}Z`
    : `M${s} ${-g}H0.99L0.69 -0.36Q0.6 -0.46 0.5 -0.46Q0.45 -0.46 0.41 -0.41Z`
  const fold = `M${g} -0.46H${0.46 - g}L${g} ${-s}Z`
  return [0, 90, 180, 270].map((a) => k.shift(k.shift(blade + fold, { scale: 100, turn: a + turn }), { x, y, scale: r / 100 })).join('')
}

export default {
  id: ID,
  title: 'PNE ’82, More than a Fair', place: 'Vancouver', topic: 'expo-pne',
  listings: ['306788589510', '277763545107'], lot: true,
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: CREAM, when: '1982',
  blurb: 'Hot orange stripes and big slab letters mark the fair’s 75th anniversary.',
  about: [
    'The Pacific National Exhibition turned 75 in 1982 and promised to be “More than a Fair”.',
    'Orange and yellow stripes race across the top of the button, with a pale one kept clear for the anniversary. The red pinwheel below was the fair’s own mark all through the 1980s.'
  ],
  details: [
    { part: 'Slogan', label: 'More than a Fair', words: 'Round-cornered slab letters are stacked so tightly that their black outlines touch.' },
    { part: 'Anniversary', label: '75th Anniversary', words: 'The anniversary runs downhill along its own stripe.' },
    { part: 'Pinwheel', label: 'The PNE pinwheel', words: 'Four folded sails turn round a small hub. The same toy windmill spins on PNE pins from 1980 to 1994.' },
    { part: 'Rim', label: 'August 21 to September 6', words: 'The city and the fair’s dates follow the lower edge.' }
  ],
  links: [], backSeen: true,
  draw(k) {
    // Stripes run down to the right at 33 degrees; each is given by where it meets the left edge.
    const band = (a, b) => k.polygon([-5, a], [305, a + 201], [305, b + 201], [-5, b])
    const a = k.shift(k.traced(ID, 'a'), { x: 47.6, y: 0.4 })
    const slab = { font: 'rokkitt-500', fill: INK, stroke: INK, strokeWidth: 0.5 }
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), CREAM)),
      k.layer('Stripes', k.p(k.rect(310, 181, 0, -5, -5), YELLOW),
        ...[[-190, -96.5], [-26.5, 1], [47, 81], [109, 139]].map(([a, b]) => k.p(band(a, b), RED)),
        k.p(band(-96.5, -62), PALE), k.p(k.rect(310, 130, 0, -5, 176), CREAM)),
      k.layer('Anniversary', k.pathText('75th. Anniversary', { along: 'M139.500 21L274 118', h: 14.200, w: 164, ...slab, strokeWidth: 0.9 })),
      k.layer('Slogan', k.p(k.traced(ID, 'outline'), INK), k.p(k.traced(ID, 'letters'), CREAM), k.p(a, INK, INK, 3.4), k.p(a, CREAM)),
      k.layer('Pinwheel', k.p(pinwheel(k, { x: 79, y: 211, r: 34 }), RED)),
      k.layer('PNE 82', k.text('PNE’82', { x: 166.500, y: 246, h: 32, w: 137, font: 'arimo-700', track: -0.06, fill: INK, stroke: INK, strokeWidth: 0.8 })),
      k.layer('Rim',
        k.arcText('VANCOUVER B.C.', { cx: 150, cy: 150, r: 142.5, h: 9.6, at: 231.5, inside: true, span: 47, ...slab }),
        k.arcText('CANADA', { cx: 150, cy: 150, r: 142.5, h: 9.6, at: 193, inside: true, span: 23, ...slab }),
        k.arcText('AUGUST 21 -', { cx: 150, cy: 150, r: 142.5, h: 9.6, at: 161.3, inside: true, span: 33, ...slab }),
        k.arcText('SEPTEMBER 6', { cx: 150, cy: 150, r: 142.5, h: 9.6, at: 124, inside: true, span: 36, ...slab }))
    ]
  }
}
