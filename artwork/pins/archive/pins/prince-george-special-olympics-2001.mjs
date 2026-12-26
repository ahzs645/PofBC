const ID = 'prince-george-special-olympics-2001'
const [FLAME, YELLOW, RED, INK] = ['#d8421a', '#f5ae1e', '#a01f0f', '#2a1508']

export default {
  id: ID,
  title: 'Special Olympics Summer Games, 2001',
  place: 'Prince George',
  topic: 'games',
  listings: ['236611301927'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [275, 300], mm: 28, sizeFrom: 'usual', ground: '#d6aa51', when: '2001',
  blurb: 'A sun and a flame rise together out of one wide torch bowl.',
  about: [
    'Prince George was host to the British Columbia Special Olympics Summer Games in 2001.',
    'The torch is printed straight onto mirror gold, so the metal shines between the rays. The left side of the flame curls round into a sun, with the provincial organisation’s maple leaf in the middle of it.'
  ],
  details: [
    { part: 'Sun', label: 'Sun into flame', words: 'Hooked rays run down one side of the circle. On the other, the rays stretch out into the flame.' },
    { part: 'Emblem', label: 'British Columbia Special Olympics', words: 'Small round letters circle a red maple leaf with a stack of arrowheads on it.' },
    { part: 'Lettering', label: 'Prince George 2001', words: 'The host city follows the curve of the bowl, in orange letters edged with red and black.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M163 0Q167 0 166 6Q160 24 161 44Q161 55 164 60Q180 64 194 74Q219 92 219.500 118Q219 140 203 154Q190 163 187 172Q186 183 197 184Q234 184 258 206Q275 221 275 243Q275 266 240 281Q202 300 137 300Q72 300 35 281Q0 264 0 240Q1 214 36 197Q58 186 84 184Q91 181 87 174Q61 152 58 118Q58 92 77 70Q94 55 118 51Q126 47 128 36Q138 12 163 0Z',
  draw(k) {
    const t = (name) => k.traced(ID, name)
    const chevron = (y) => `M124 ${y - 4}L128.300 ${y}V${y + 4}L124 ${y}ZM134 ${y - 4}L129.700 ${y}V${y + 4}L134 ${y}Z`
    const bowl = 'M40 218Q38 207 47 206Q90 217 138 216Q190 214 230 204Q237 204 236 215Q190 228 138 228Q84 228 40 218Z'
    const leaf = k.shift(LEAF, { x: 104.500, y: 91, scale: 0.49, sy: 0.485 })
    const line = (words, along, w) => [[INK, INK, 7], [YELLOW, FLAME, 3.600]].map(([fill, stroke, strokeWidth]) =>
      k.pathText(words, { along, h: 18, w, font: 'tinos-700', fill, stroke, strokeWidth }))
    const ring = { cx: 129.500, cy: 115.500, h: 8.200, font: 'jost-500', fill: INK, stroke: INK, strokeWidth: 0.500 }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Flame', k.p(t('flame') + SIDE, INK, INK, 3), k.p(t('flame') + SIDE, FLAME)),
      k.layer('Sun', k.p(t('yellow'), YELLOW), k.p('M168 72L173 74L175 82L170 80ZM173 84L177 89L177 95L173 93ZM118 172L122 160L129 167L121 178Z', INK), k.p(t('dark'), RED)),
      k.layer('Bowl', k.p(bowl, FLAME, INK, 2.200), k.p('M52 211Q95 221 138 220.500Q190 219 226 208Q190 226 138 225Q92 225 52 211Z', RED)),
      k.layer('Emblem',
        k.p(leaf, FLAME, FLAME, 2), k.p(k.shift(LEAF, { x: 108, y: 95.500, scale: 0.420 }), RED),
        k.p(chevron(109) + chevron(115) + 'M124 119L129 122.500L134 119V123L131.500 125L134 127V130H131.500L129 127.500L126.500 130H124V127L126.500 125L124 123Z', YELLOW),
        k.arcText('british columbia', { ...ring, r: 27, at: 1, span: 128 }), k.arcText('special olympics', { ...ring, r: 34.500, inside: true, at: 181, span: 140 })),
      k.layer('Lettering', line('PRINCE GEORGE 2001', 'M12 234Q138 282 264 230', 254), line('SUMMER GAMES', 'M40 275Q138 300 240 272', 202)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
const SIDE = 'M160 59C190 70 213.500 92 213.500 118C213.500 141 196 152 184.500 164L170 130Z'
const LEAF = 'M49 0L59 20L69 15L65 44L79 31L82 39L100 35L95 53L100 58L71 81L75 90L52 87L53 104L47 104L48 87L24 90L28 81L0 58L7 53L1 35L18 39L20 31L35 44L31 15L41 20Z'
