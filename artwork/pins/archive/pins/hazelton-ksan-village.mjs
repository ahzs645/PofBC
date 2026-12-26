const [GREEN, BROWN, RED, BLACK] = ['#3f6b31', '#a5643a', '#b3231f', '#1d1c1c']
const ID = 'hazelton-ksan-village'

export default {
  id: ID,
  title: '’Ksan, Hazelton', place: 'Hazelton',
  topic: 'north',
  listings: ['336721734327'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [267.7, 300], mm: 25, sizeFrom: 'usual', ground: BLACK,
  blurb: 'Carved poles and painted houses stand against the trees at ’Ksan.',
  about: [
    'This is ’Ksan, the historical village and museum at Hazelton. Tall poles rise in front of a row of long houses, and the pin is cut so that they reach up past the treetops.',
    'The name fills the lower half in big red letters. Eyes, faces and rounded forms are worked into the letters themselves, all in fine gold line.'
  ],
  details: [
    { part: 'Poles', label: 'The poles and houses', words: 'The tallest pole runs from above the trees right down into the black.' },
    { part: 'Trees', label: 'The trees', words: 'A green wood stands behind the village, with its top edge cut into the pin.' },
    { part: 'Name', label: '’Ksan', words: 'Two eyes look out from between the S and the A.' },
    { part: 'Place', label: 'Hazelton, B.C.', words: 'Plain gold capitals along the foot.' }
  ],
  links: [
    { label: '’Ksan Historical Village & Museum identity', to: { view: 'gallery', logos: 'collected-ksan-historical-village' } },
    { label: 'Hazelton identity', to: { view: 'gallery', logos: 'collected-municipality-hazelton' } },
    { label: 'The Hazeltons tourism identity', to: { view: 'gallery', logos: 'collected-hazeltons-tourism' } }
  ],
  cut: 'M0 298L2 45Q3 40 8 39Q16 36 21 42Q25 50 30 48.500Q38 43 50 45.500Q58 48 61 53.500Q68 56 69 62Q72 66 75.500 69.500Q80 68 84.500 66Q88 61 94 63Q99 63 102 60L104 50Q105 46.500 109 46.500H120.400V13Q121 7 124 5Q124 0 129 0H133Q137.500 0 137.700 5L140 40L143 91Q152 91 156 97Q163 100 165 107Q171 112 178 110.500Q180 100 184 94L184.500 72Q186 64 191 63.500Q197 64 198 72L199 92Q205 92 208 96Q214 98 218.500 96Q220 91 226 91Q232 91 233.500 96.500Q242 100 246 107Q253 111 255 119Q260 125 261 133Q265 140 266.500 149L267.700 296Q267.700 300 264 300H3Q0 300 0 298Z',
  draw(k) {
    const m = k.metal
    const line = (d, w = 3) => k.l(d, m, w)
    const cell = (d, w = 3) => k.p(d, BLACK, m, w)
    const words = { h: 14.500, font: 'questrial-400', fill: m, stroke: m, strokeWidth: 0.9 }
    return [
      k.layer('Ground', k.p(this.cut, m), k.p('M4 197L21 197Q90 187 124 185.500V200H149V184Q200 179 263 177.500V296H4Z', BLACK)),
      k.layer('Trees', k.p(k.traced(ID, 'green'), GREEN)),
      k.layer('Poles', k.p(k.traced(ID, 'brown'), BROWN),
        // The tops of the two tallest poles.
        k.p('M129.500 2H133.500V4.500H129.500ZM131 8H137V17H134V11H131ZM134.500 22.500H137.500V26H134.500ZM134 29H138V32H134ZM189 72L191 67L193.200 72ZM189.700 76H194.200V86H189.700Z', BROWN)),
      k.layer('Name', k.p('M16.4 199Q11.4 199.9 10.9 204.5Q10.7 209.1 13.5 211.2Q18.9 212.9 24.8 219.2L26.1 214.6Q26.1 206.6 24 203.7Q21 199.5 16.4 199Z', RED, m, 3), k.p('M24 268.6L28.2 266.2Q31.1 263.7 31.1 257.8L30.7 227.6Q30.3 218.4 32.4 214.2Q34.2 210 38.2 210L55 209.8L49.6 210.6Q45 215.8 44.1 221.7L42.9 234.7L44.3 232Q51.7 231 57.6 228.9Q61.3 226.8 62.2 221.7Q62.6 215.8 66 212.1Q67.8 209.3 71.8 209.1L128.8 208.2L197.7 207.7Q201.9 208.8 204 216.8Q206.1 209.2 211.2 208L232.2 208Q241.4 208.4 243.9 218.5L244.8 250.4Q245.2 262.2 253 267.5L236.4 266.8Q233.4 264.7 232.2 250.4Q230.9 233.6 228 226.9Q225.4 224.4 220.4 224.4Q208.6 225.2 206.1 233.6Q204.9 242 204.9 254.6Q206.1 262.2 209.1 266.4L217 267.6L170 268.2Q167.9 267.2 165.4 264.5Q163.3 268 159.5 268.2L128.8 268.7Q126.4 266.2 125.2 263.3Q121 264.1 117.2 268.6L71.8 268.8Q67.8 265.4 66.8 252.8Q66 241.5 55.9 241.2Q45 241 44.1 252.8Q43.7 265.4 39.9 268.6Z', RED, m, 3.200),
        cell('M78.1 210.8Q77.3 219.2 76.2 225.1Q75.2 230.1 71 231Q74.4 234.3 76.9 238.5Q78.6 246.1 79.4 256.2Q79.8 261.2 83.6 262.5L108 262.5Q111.3 261.2 111.1 252.8Q110.9 244.4 107.1 243.6Q92 241 88.6 239.4Q82.8 235.2 82.8 225.1L83.2 210.8Z'), cell('M107.1 216Q97.9 216.7 97.9 225.1Q98.7 231 101.2 232.2L115.5 233.9Q121.4 235.2 126.9 242.3Q130.5 236.1 137.2 231.9Q141.4 229.4 149 230.7L160.6 232.8Q158.7 221 154 216.8Q148.2 215.5 140.6 216Q134.7 218.1 132.2 226Q129.3 229.4 125.5 230.4Q120.6 230.1 118 220.9Q113.8 216 107.1 216Z'), cell('M146.9 241.2Q153.2 241.2 157 243.7Q161.6 247 161.2 254.6Q159.9 262.2 148.2 262.6Q133 262.6 132 255.4Q130.9 247 135.6 243.3Q139.8 241.2 146.9 241.2Z'), cell('M171 213Q178.4 213.4 183.4 215.5Q191.8 221.8 191.8 235.3L192.3 257.1Q193.9 263.8 196.9 267.2L188.5 266.5Q175 262.2 174.2 250.4L173.8 221Z'),
        cell('M62.2 214.2Q50.8 214.6 48.3 220Q47.1 223.4 47.1 227.3L50 224.4Q57.1 222.6 57.7 219.2Q58.4 216.3 62.2 214.2Z', 2.600), cell('M101.1 226.3Q102.5 220.7 108.4 220.4Q114.3 222.1 116.4 227.4L107.1 228Z', 2.800), cell('M137.1 226.5Q140.6 219.2 146.1 218.3Q151.5 220.2 154.2 227Z', 2.800), cell('M146.1 246Q155.7 246.2 155.7 252.1Q155.3 257.5 146.1 257.5Q136 257.1 136 252.5Q136 246.6 146.1 246Z', 2.600), k.p('M125.2 214.2Q125.6 211.8 128.1 211.8Q131.1 211.8 131.3 214.2Q131.1 220 129.8 225.1Q128.1 226.3 126.6 225.1Q125.8 220 125.2 214.2Z', m),
        line('M45 268.3Q47.5 265.4 47.9 257.8Q48.3 246.2 54.6 245.9Q60.9 247.8 62.2 254.5Q63 263.7 66.8 268.3M55 246.5Q55.5 252 55 256.2Q53.4 260.4 53.8 264.4L45.8 268.3M48.7 256.2L55 256.2M53.8 264.4L58.8 267.9', 2.200), line('M82.8 243.7L86.1 246.5L101.2 246.5Q105.9 247.8 105.9 252.8Q105.4 258.4 101.2 258.4L86.1 258.7Q83.2 257.4 83.3 254.1M84 244.4L87 252L100.4 252', 2.400), line('M178.4 216L177.7 233.6L182.2 239.3L178.4 239.9L178.4 250.4Q180.1 258 186.8 260.6L192.3 260.6M180.5 216.8Q186 221.8 186.5 231.9L187.8 260.1', 2.600), line('M220 239.5L219.6 252.1Q218.3 259.2 214.9 259.6Q211.2 259.2 210.3 247Q209.9 229.4 217 229Q224.6 229.4 226.7 240.3Q228 253.8 231.7 265.4L226.3 262.8Q222.1 259.6 219.8 252.9', 2.800)),
      k.layer('Place', k.text('HAZELTON,', { x: 65.500, y: 291.500, w: 111, ...words }), k.text('B.C.', { x: 150.500, y: 291.500, w: 37, ...words }), k.text('CANADA', { x: 221, y: 291.500, w: 81, ...words })),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
