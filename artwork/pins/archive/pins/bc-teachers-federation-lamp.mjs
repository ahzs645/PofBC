const BLUE = '#15178c'
const WHITE = '#f8f6ef'
const LAMP = 'M72 133.500Q72 128 77.500 128H97Q102 128 104 131.500Q107 138.500 112 141Q116 141.500 121 138Q124 136.500 128 136.500H164Q169.500 136.500 172 140Q174 142.500 178 142.500H216Q222 142.500 222.500 147Q222.500 151 217 153.500Q210 156.500 206.500 158.500Q197 172 182 176.500Q168 179.500 161 182.500V186Q162 188.500 160 191.500H130Q128.500 188.500 130.500 185.500V181Q115 175.500 104 164.500Q98 167.500 90 167.500Q80 166.500 75.500 156Q71 146 72 133.500Z'
  + 'M79 137Q77 137.500 77 141Q78 151 82.500 157Q86.500 161.500 91.500 161.500Q97.500 161.500 99 157.500Q100 154.500 98 149L93.500 139Q92.500 137 90 137Z'
  + 'M121 132.500Q117.500 132.500 117.500 129.200Q117.500 126 121 126H128.500Q131 118.500 143.500 113.500Q145 109 149.500 109Q154.500 109 156 113.500Q165.500 118.500 169 127H174Q177 127 177 129.800Q177 132.500 174 132.500Z'
  + 'M121 196H172Q175 196 175 199Q175 202 172 202H121Q118 202 118 199Q118 196 121 196Z'
  + 'M202.500 99.500Q213 102 214.500 111Q215 117.500 211.500 123.500Q209.500 129.500 213 137Q199 135 196.500 125.500Q195.500 119.500 200.500 113Q203.500 107 202.500 99.500Z'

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
      k.layer('Lamp', k.p(LAMP, k.metal))
    ]
  }
}
