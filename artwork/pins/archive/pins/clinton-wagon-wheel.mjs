const GREEN = '#10301d'

export default {
  id: 'clinton-wagon-wheel',
  title: 'Village of Clinton wagon wheel',
  place: 'Clinton',
  topic: 'towns',
  listings: ['325231721241'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 142], mm: 27, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'A broken wagon wheel makes the C of Clinton.',
  about: ['A wagon wheel with a gap in its rim stands in for the first letter of the village’s name, and the pin follows the shape: a disc for the wheel and a bar for the rest of the word.', 'The wheel suits a village that grew up beside the wagon road to the Cariboo.'],
  details: [
    { part: 'Wheel', label: 'The C', words: 'Six spokes run from the hub to a rim left open on the right, so the wheel reads as a C.' },
    { part: 'Clinton', label: 'Clinton', words: 'The other letters follow in thin leaning capitals.' },
    { part: 'Village of', label: 'Village of', words: 'The small line above finishes the name.' }
  ],
  links: [{ label: 'Clinton identity', to: { view: 'gallery', logos: 'collected-municipality-clinton' } }],
  backing: { pattern: 'waffle' }, backSeen: true,
  cut: 'M300 43Q300 40 297 40H134.900A71 71 0 1 0 130.300 110H297Q300 110 300 107Z',
  draw(k) {
    const cut = this.cut
    const at = (r, a) => [76 + r * Math.sin(a * Math.PI / 180), 74 - r * Math.cos(a * Math.PI / 180)].map((n) => n.toFixed(1)).join(' ')
    const rim = `M${at(55, 42)}A55 55 0 1 0 ${at(55, 138)}L${at(47, 140)}A47 47 0 1 1 ${at(47, 40)}Z`
    return [
      k.layer('Ground', k.p(cut, GREEN)),
      k.layer('Rim', k.p(cut, 'none', k.metal, 7)),
      k.layer('Wheel', k.p(rim, 'none', k.metal, 2.6), k.c(76, 74, 15.5, 'none', k.metal, 3.4),
        [36, -14, -60, -105, -147, -195].map((a) => k.l(`M${at(15.5, a)}L${at(47, a)}`, k.metal, 3))),
      k.layer('Clinton', k.text('LINTON', { x: 194, y: 102, h: 30, w: 186, track: 0.3, slant: 11, font: 'jost-400', fill: k.metal })),
      k.layer('Village of', k.text('VILLAGE OF', { x: 194, y: 64.5, h: 14.5, w: 104, slant: 11, font: 'jost-500', fill: k.metal }))
    ]
  }
}
