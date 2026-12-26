const ID = '100-mile-house-buffalo-ranch'
const [SKY, GREEN, BROWN] = ['#dcae3a', '#10391f', '#3b1c12']
const CUT = 'M3 0H297Q300 0 300 3V189Q300 192 297 192H3Q0 192 0 189V3Q0 0 3 0Z'

export default {
  id: ID,
  title: 'Albert Walters’ Buffalo Ranch',
  place: '100 Mile House',
  topic: 'north',
  listings: ['286001063234'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 192], mm: 25, sizeFrom: 'usual', ground: SKY,
  blurb: 'A shaggy bison and its calf graze under a golden sky.',
  about: ['Albert Walters’ Buffalo Ranch was at 100 Mile House, in the South Cariboo, and its pin shows what visitors came to see.', 'The bison and calf are drawn in rough dark strokes with bright gold between them, so the metal itself becomes the light on their coats.'],
  details: [
    { part: 'Bison', label: 'The bison', words: 'The great humped shoulders fill the sky, and the tufted tail swings out behind.' },
    { part: 'Calf', label: 'The calf', words: 'A calf stands nose to nose with the big animal.' },
    { part: 'Ranch', label: 'The ranch', words: 'Albert Walters has his name along the top.' },
    { part: 'Town', label: '100 Mile House', words: 'The town is named in gold on the dark green pasture.' }
  ],
  links: [{ label: '100 Mile House identity', to: { view: 'gallery', logos: 'collected-municipality-100-mile-house' } }],
  cut: CUT,
  draw(k) {
    const part = (name, colour) => k.p(k.traced(ID, name), colour)
    return [
      k.layer('Ground', k.p(CUT, SKY)),
      k.layer('Pasture', k.p('M0 86Q18 84 40 91H232Q262 80 300 86V192H0Z', GREEN)),
      k.layer('Grass', part('grass', k.metal), k.l(k.traced(ID, 'blade'), k.metal, 1.6)),
      k.layer('Calf', part('calf', k.metal), k.l(k.traced(ID, 'earth'), k.metal, 2.4)),
      k.layer('Bison', part('bison', k.metal), part('hide', BROWN), k.l(k.traced(ID, 'tail'), BROWN, 2.2), part('tuft', BROWN)),
      k.layer('Ranch', k.text('ALBERT WALTERS’ BUFFALO RANCH', { x: 150, y: 18, h: 10.500, w: 258, font: 'jost-500', track: 0.12, fill: BROWN })),
      k.layer('Town', k.text('100 MILE HOUSE, B.C.', { x: 152, y: 169, h: 13, w: 198, font: 'jost-400', track: 0.08, fill: k.metal, stroke: k.metal, strokeWidth: 0.6 })),
      k.layer('Rim', k.p(CUT, 'none', k.metal, 7))
    ]
  }
}
