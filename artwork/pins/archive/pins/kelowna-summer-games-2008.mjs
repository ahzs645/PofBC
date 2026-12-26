const GREEN = '#0f6b55'
const LIME = '#5ba33a'
const BLUE = '#2f5fa8'

export default {
  id: 'kelowna-summer-games-2008',
  title: 'BC Summer Games, Kelowna 08',
  place: 'Kelowna',
  topic: 'games',
  listings: ['296872249494'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 149], mm: 25, sizeFrom: 'ruler', ground: '#c3c8cc', when: '2008', maker: 'Peachland, B.C.',
  blurb: 'Seven blue rings roll downhill to spell Kelowna.',
  about: [
    'The 2008 BC Summer Games in Kelowna got a pin that is all movement. Two green circles hold “BC” and “08”, and long stripes shoot across from one to the other.',
    'Under the stripes the city’s name rolls down the slope, one letter to a ring. The bottom edge of the metal follows every ring.'
  ],
  details: [
    { part: 'BC and 08', label: 'BC and 08', words: 'The big circles anchor the two ends in dark green numerals and letters.' },
    { part: 'Stripes', label: 'The stripes', words: 'Green, lime and blue lines stream from the first circle to the last.' },
    { part: 'Kelowna', label: 'Kelowna', words: 'Each of the seven letters rides in its own overlapping blue ring.' },
    { part: 'Summer Games', label: 'Summer Games', words: 'Wide square capitals sit level above the sloping stripes.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }
  ],
  backing: { pattern: 'smooth', fitting: 'bare-post', text: [{ lines: ['PEACHLAND, B.C.'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M38 3.500A38 38 0 0 0 21 76A19 19 0 0 0 43.800 106A19 19 0 0 0 73.300 111A19 19 0 0 0 102.800 116A19 19 0 0 0 132.300 121A19 19 0 0 0 161.800 126A19 19 0 0 0 191.300 131A19 19 0 0 0 224.300 132.500A43 43 0 1 0 284 71.500V62Q289 56 285 48L282 36Q287 26 282 16V4Q282 0 278 0H196L186 7L178 0H162L152 7L144 0H80Q58 0 38 3.500Z',
  draw(k) {
    const m = k.metal
    const wide = { font: 'michroma-400', fill: GREEN, stroke: GREEN, strokeWidth: 1.8 }
    const tall = { font: 'saira-500', fill: GREEN, stroke: GREEN, strokeWidth: 0.8 }
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Stripes', k.p('M68 54Q110 63 150 70Q190 77 224 80L220 92Q180 84 140 74Q100 63 66 60Z', LIME), k.p('M62 77Q100 80 140 88Q180 97 214 100V105Q180 103 140 94Q100 84 62 77Z', BLUE), k.l('M77 51Q120 66 160 66Q196 67 221 77', GREEN, 3), k.l('M66 70Q120 78 160 86T212 93', BLUE, 1.700)),
      k.layer('BC and 08', k.c(38, 41, 34, 'none', LIME, 2.600), k.c(257, 106, 38.5, 'none', LIME, 2.600), k.text('BC', { x: 38, y: 60, h: 37, w: 50, track: 0.12, ...tall }), k.text('08', { x: 257, y: 126, h: 43, w: 60, track: 0.08, ...tall })),
      k.layer('Kelowna', [...'KELOWNA'].map((letter, i) => k.c(31 + 29.5 * i, 91.5 + 5 * i, 16, 'none', BLUE, 1.800) + k.text(letter, { x: 31 + 29.5 * i, y: 98 + 5 * i, h: 13, w: letter === 'W' ? 17 : 15, font: 'michroma-400', turn: 8, fill: BLUE, stroke: BLUE, strokeWidth: 0.7 })).join('')),
      k.layer('Summer Games', k.text('SUMMER', { x: 178, y: 31, h: 21, w: 198, ...wide }), k.text('GAMES', { x: 199, y: 58, h: 21, w: 158, ...wide })),
      k.layer('Rim', k.p(this.cut, 'none', m, 4))
    ]
  }
}
