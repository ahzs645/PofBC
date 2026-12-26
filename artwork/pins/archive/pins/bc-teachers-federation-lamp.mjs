const BLUE = '#15178c'
const WHITE = '#f8f6ef'

export default {
  id: 'bc-teachers-federation-lamp',
  title: 'British Columbia Teachers’ Federation',
  place: 'British Columbia',
  topic: 'public',
  listings: ['138013376495'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 18, sizeFrom: 'usual', ground: BLUE,
  blurb: 'The lamp of learning, burning in gold for the province’s teachers.',
  about: ['A golden oil lamp glows on white enamel: the old sign for learning, worn here by the teachers of British Columbia.', 'The federation’s name runs all the way round it in rounded gold letters on royal blue.'],
  details: [
    { part: 'Lamp', label: 'The lamp of learning', words: 'A lidded lamp with a looped handle on one side and a small curl of flame over the spout on the other.' },
    { part: 'Name', label: 'British Columbia Teachers’ Federation', words: 'Two gold dots divide the name, with the province above and the teachers below.' }
  ],
  links: [],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M0 150A150 150 0 0 1 300 150A150 150 0 0 1 0 150Z',
  draw(k) {
    const word = { cx: 150, cy: 150, font: 'fredoka-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 }
    return [
      k.layer('Ground', k.c(150, 150, 150, BLUE)),
      k.layer('Rim', k.c(150, 150, 144.500, 'none', k.metal, 11)),
      k.layer('Centre', k.c(150, 150, 97, WHITE, k.metal, 7)),
      k.layer('Name',
        k.arcText('BRITISH COLUMBIA', { ...word, r: 108.500, h: 23, at: 0, span: 154 }),
        k.arcText('TEACHERS’ FEDERATION', { ...word, r: 131.500, h: 23, at: 180, span: 168, inside: true }),
        k.c(150 - 119.500, 141, 3.6, k.metal), k.c(150 + 119.500, 141, 3.6, k.metal)),
      k.layer('Lamp', k.p(k.traced(this.id, 'lamp'), k.metal))
    ]
  }
}
