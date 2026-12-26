const GOLD = '#e09512'
const GREEN = '#0a5f55'
const PAPER = '#f1f1ee'
const NAME = 'public/identity-recovered/government-communications-and-public-engagement/gcpe-estimate-notes-2024-rebuilt.svg'

export default {
  id: 'bc-child-care-month',
  title: 'May is Child Care Month',
  place: 'British Columbia',
  topic: 'public',
  listings: ['326691255586'],
  kind: 'round',
  size: [300, 300], mm: 73, sizeFrom: 'ruler', ground: GOLD,
  blurb: 'A big button lettered and drawn the way a child would do it.',
  about: ['Every May the province asks people to think of those who look after its youngest children. This button says so in a child’s own wobbly hand.', 'A tree stands in for the T of Month, and small pen drawings float around the words.'],
  details: [
    { part: 'Words', label: 'May is Child Care Month', words: 'The letters tilt and wander like a first try with a felt pen, with a fir tree for the T in the middle of Month.' },
    { part: 'Sun', label: 'The sun', words: 'A round sun with spidery rays rises over the golden edge of the button.' },
    { part: 'Drawings', label: 'Canoe and tent', words: 'Two thin pen sketches: someone paddling a canoe over choppy water, and a pointed tent.' },
    { part: 'Province', label: 'British Columbia', words: 'The provincial arms and name sign the button at the bottom.' }
  ],
  uses: [],
  backSeen: true,
  draw(k) {
    const pen = (d, width = 1.1) => k.p(d, 'none', GREEN, width)
    const rays = 'M138 26L137.500 14M150 28L152 19M159 35L167 31M125 32L115 28M123 42L109 43M122 53L112 55M153 46L168 47M128 60L125 68M149 58L156 69'
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), GOLD), k.e(150.500, 145.500, 127.500, 127, PAPER)),
      k.layer('Sun', k.c(138.500, 43, 15.800, GOLD, GREEN, 1.1), pen(rays)),
      k.layer('Drawings',
        pen('M188 86.500L190 74Q192 69 195 69Q198 70 201 73.500L212 75L233 75.500Q235 73 234 72Q235 69 237 69.500Q240 70 239.500 78Q239 86 235 87L222 89.500L200 88.500Z', 0.9),
        pen('M212 75V71L221 70L226 80M212 73L210 86M221 71L212 81M215 72L225 84', 1), pen(k.ellipse(217, 65, 3.6, 3.3), 0.9), k.p('M217.800 61.500L220 53.500L220.500 58.500Z', GREEN, GREEN, 0.8),
        pen('M180.500 93Q183 88.500 187 90L188.500 92Q191 88 194 89.500L195.500 91.500Q198 88.500 203 89L206 91Q209 88 212 90L213.500 91Q217 87 221 89L223 88M226 90Q229 86 232 88L234 89Q236 86.500 239 88.500Q241 84 244 87', 0.9),
        pen('M180.500 98Q182 94 184.500 95.500L187.500 97.500Q189 92.500 191 94L194.500 97Q196 92 198 94L203 98M206.500 93Q209 94 210 97.500Q212 92 215 95L219 94L222 96Q225 92 228 95.500Q231 92 233 95L238 93.500L240 95L243.500 93', 0.8),
        pen('M68.500 99.500L71 104L64 114Q56 132 48.500 155.500M71 104Q90 128 94 152.500M50 151.500Q70 153 94 152.500M68 152Q68.500 147 71 144.500L77 152', 1),
        pen('M63.500 131Q61 126 63 124Q66 124 65 128L62 133H65ZM68 127Q68 124.500 71 125Q73 127 70 130L74 135M70 130L68 136M75 125Q74 129 77 129.500H84M77 124.500H82M77 133H83', 0.8)),
      k.layer('Words', k.p(k.traced(this.id, 'words'), GREEN), k.p(k.traced(this.id, 'tree'), GREEN)),
      k.layer('Province', k.p(k.traced(this.id, 'arms'), GREEN), k.text('B', { x: 146, y: 232, h: 16, w: 9, align: 'left', font: 'marcellus-400', fill: GREEN }), k.text('RITISH', { x: 157, y: 232, h: 12, w: 42, align: 'left', font: 'marcellus-400', fill: GREEN }), k.text('C', { x: 133.500, y: 247, h: 16.500, w: 13, align: 'left', font: 'marcellus-400', fill: GREEN }), k.text('OLUMBIA', { x: 148, y: 247, h: 12, w: 63, align: 'left', font: 'marcellus-400', fill: GREEN }))
    ]
  }
}
