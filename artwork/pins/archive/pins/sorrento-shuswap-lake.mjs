const ID = 'sorrento-shuswap-lake'
const TEAL = '#5cb8aa'
const NAVY = '#20214a'
const SKY = '#93bfdb'
const SEA = '#2a7590'
const HILL = '#1c4a37'

export default {
  id: ID,
  title: 'Sorrento, Shuswap Lake', place: 'Sorrento', topic: 'towns',
  listings: ['366730126600'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 208], mm: 28, sizeFrom: 'usual', ground: TEAL, maker: 'Artiss, Regina',
  blurb: 'Leaping fish and a dark headland in a heart, on the shore of Shuswap Lake.',
  about: [
    'Sorrento looks over the south arm of Shuswap Lake, and its pin sets the view in a heart: a dark green headland, deep water and pale sky.',
    'A fish leaps on either side. A navy ribbon ties the town’s name across the top, and the pin’s edge swells to follow it.'
  ],
  details: [
    { part: 'Heart', label: 'The view in the heart', words: 'A steep-ended headland slopes down into the lake.' },
    { part: 'Fish', label: 'The leaping fish', words: 'Two fish in solid metal stand up on their tails out of the ripples.' },
    { part: 'Ribbon', label: 'Sorrento, B.C.', words: 'The name bends with a dark blue ribbon whose forked ends fold back behind it.' },
    { part: 'Lake', label: 'Shuswap Lake, Canada', words: 'The lake’s name crosses the point of the heart in thin raised letters.' }
  ],
  links: [], backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['ARTISS-REGINA', 'TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M47.500 35Q95 0 152 0Q212 0 256 42L258 48C286 66 300 91 300 118C300 168 236 208 156 208C74 208 0 168 0 114C0 87 19 63 46 49L47 45Q45 39 47.500 35Z',
  draw(k) {
    const M = k.metal
    const thin = { font: 'archivo-narrow-400', fill: M, stroke: M, strokeWidth: 1.1 }
    const heart = 'M152.500 62C143 50 131 48 120 48C100 48 87 60 87 80C87 106 100 125 120 140C132 149 142 157 150 166C160 157 170 152 182 142C205 124 218 105 218 84C218 64 203 52 183 52C170 52 160 54 152.500 62Z'
    return [
      k.layer('Ground', k.p(this.cut, TEAL)),
      k.layer('Heart', k.p(heart, SEA), `<clipPath id="sorrento-heart"><path d="${heart}"/></clipPath><g clip-path="url(#sorrento-heart)">${k.p('M80 40H225V98.500H80Z', SKY, M, 2.6)}${k.p('M109 110.500L122 98C142 82 160 75 176 75Q191 75 194 87L198.500 112Z', HILL, M, 2.8)}</g>`, k.p(heart, 'none', M, 3)),
      k.layer('Fish', k.p(k.traced(ID, 'fish'), M)),
      k.layer('Lake', k.text('SHUSWAP LAKE', { x: 151.500, y: 154.500, h: 17, w: 160, ...thin }), k.text('CANADA', { x: 147.500, y: 189.500, h: 17.500, w: 80, ...thin })),
      k.layer('Ribbon',
        k.p('M50 46L41 68.500L56 62L58 84L70 69L88 59L86 48ZM256 50L265 73L247.500 68L248 86L235 72L214 60L213 50Z', NAVY, M, 2.8),
        k.p('M68 62L88 51L87.500 58.500ZM233 64L213.500 51L214.500 59Z', M),
        k.p('M50 37Q97 9 151 9Q209 9 254 45L251 55L233 64Q197 32 151 32Q107 32 68 62L55 50Z', NAVY, M, 2.8),
        k.pathText('SORRENTO,', { along: 'M71 47Q110 26.500 152 26.500Q172 26.500 190 31', h: 13.500, w: 108, ...thin }), k.pathText('B.C.', { along: 'M203 36.500Q222 43 240 57', h: 13.500, w: 33, ...thin })),
      k.layer('Rim', k.p(this.cut, 'none', M, 7))
    ]
  }
}
