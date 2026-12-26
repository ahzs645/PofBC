const [BLUE, PALE, WHITE, INK] = ['#0f58bf', '#a5c8ee', '#f3f5f7', '#17151a']
const [YELLOW, SKIN, OLIVE, MAROON] = ['#f1de22', '#e6b8a6', '#99a32c', '#8a1f3a']
const ID = 'vernon-winter-carnival-1990'

export default {
  id: ID,
  title: 'Vernon Winter Carnival, 30th anniversary',
  place: 'Vernon',
  topic: 'festivals',
  listings: ['225775782780'],
  kind: 'brooch',
  size: [300, 229], mm: 50, sizeFrom: 'usual', ground: WHITE, when: 'February 8 to 11, 1990', maker: 'Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'Jopo the clown in a nightcap, over a big baseball-script “Carnival”.',
  about: [
    'Vernon’s Winter Carnival turned thirty in 1990. Jopo the clown fills a blue diamond in a floppy nightcap, and the word Carnival sweeps across the front like the name on a ball team’s sweater.',
    'The tail of the C runs right back under the word and splits in two, with the anniversary on one half and the dates on the other.'
  ],
  details: [
    { part: 'Jopo', label: 'Jopo', words: 'White pompoms on his collar, a red nose and hair like a bale of straw.' },
    { part: 'Carnival', label: 'The big word', words: 'Maroon script with a thick black shadow, tipped up at the end.' },
    { part: 'Tail', label: '30th Anniversary', words: 'Black brush lettering sits on the two ribbons of the tail.' },
    { part: 'Diamond', label: 'Vernon Winter', words: 'The first two words climb one side of the diamond and slide down the other.' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }],
  backSeen: true,
  cut: 'M136 1.500Q139 -0.500 143 1.500L296 78Q301 81 298 86L279 105Q285 116 283.500 130Q282 140 277 147L282 149Q286 152 284 158Q281 167 276 172L280 175.500L256 211Q254 213.500 250 212.500Q212 207 172 213L108 227Q92 230 80 227Q60 219 40 199Q30 184 31 160Q31 150 34 143L2 126Q-1.500 123 1.500 119.500Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const flake = Array.from({ length: 6 }, (_, i) => k.shift('M0 0V-14M-4.500 -13.500L0 -9L4.500 -13.500', { x: 217, y: 94, turn: 60 * i - 3 })).join('')
    const serif = { font: 'libre-baskerville-700', fill: WHITE, h: 14.500 }
    const script = { font: 'kaushan-script-400', fill: INK, stroke: INK }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Diamond',
        k.p('M141 4.500L291 83L177 201L9 119.500Z', BLUE, INK, 1.300), k.p('M142 38L258 87L160 187L45 115Z', PALE, INK, 1.300),
        k.text('VERNON', { x: 85, y: 75, w: 112, turn: -38.500, ...serif }), k.text('WINTER', { x: 218, y: 62, w: 104, turn: 26.500, ...serif }),
        k.text('“jopo”', { x: 76, y: 100, h: 9, w: 38, font: 'nunito-900', fill: INK, turn: -39 }), k.l(flake, INK, 5), k.l(flake, WHITE, 2.600)),
      k.layer('Carnival', k.p('M62 151L108 174L62 192Q55 172 62 151ZM208 168L246 124L276 116L274 146L270 168Z', WHITE), t('white', WHITE), t('red', MAROON)),
      k.layer('Jopo', t('pale', PALE), t('yellow', YELLOW), t('skin', SKIN), t('olive', OLIVE)),
      k.layer('Outlines', t('ink', INK)),
      k.layer('Tail',
        k.p('M92 199Q104 183 132 176Q170 167 214 169.500Q248 172 271 180L259.500 195Q200 186 158 192Q122 199 92 203Z', MAROON),
        k.l('M80 206.500Q110 206.500 146 197.500Q176 190 204 189.500Q234 190 262 197.500', INK, 3.400),
        k.p('M92 208.500Q120 206.500 150 198.500Q178 192 206 191.500Q230 192 253 197.500L247 203Q200 200 160 206Q124 213.500 92 215.500Z', MAROON),
        k.l('M271 181L260 196.500L254 197.500L247.500 204Q202 200 160 206.500Q124 214 92 216', INK, 2.600),
        k.text('30', { x: 118, y: 197.500, h: 14.500, w: 26, turn: -7, ...script, strokeWidth: 0.700 }), k.text('th', { x: 136, y: 188, h: 5, w: 6, turn: -7, ...script, font: 'damion-400', strokeWidth: 0.300 }),
        k.pathText('Anniversary', { along: 'M141 192.500Q190 181.500 246 186', h: 12.500, fit: true, ...script, strokeWidth: 0.500 }),
        k.pathText('Feb 8-11 1990', { along: 'M139 207Q170 199.500 201 199', h: 7.500, fit: true, ...script, font: 'damion-400', strokeWidth: 0.200 }))
    ]
  }
}
