const WHITE = '#eef0ee'
const RED = '#c2261f'
const BLUE = '#2b90b8'

export default {
  id: 'vernon-centennial-1992',
  title: 'Vernon, 100th anniversary', place: 'Vernon',
  topic: 'towns',
  listings: ['267652410136'],
  kind: 'enamel', enamel: 'soft', metal: 'gold', when: '1992',
  size: [274, 300], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Vernon turns one hundred, with a candle burning on the 1.',
  about: ['Vernon became a city in 1892, and a hundred years later it wore this little shield to the party.', 'The first figure of the 100 is a birthday candle. It stands on a red and blue block with a great V for Vernon underneath.'],
  details: [
    { part: 'Hundred', label: '100th', words: 'A flame burns at the top of the 1, and both zeros are filled with gold.' },
    { part: 'V', label: 'The V', words: 'The city’s initial, in red round a gold core, holds up the word anniversary.' },
    { part: 'Banner', label: 'Celebrate Vernon’s', words: 'A blue ribbon bends over the top, with its ends folded under.' },
    { part: 'Flames', label: 'The flames', words: 'A red flower of flames stands on each side.' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }, { label: 'Vernon', to: { view: 'flags', flag: 'commons-flag-of-vernon-british-columbia' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M137 0C169 1 189 13 204 28C229 29 259 40 274 57C264 70 257 85 257 108C257 140 261 168 259 194C254 230 229 252 189 268C165 277 148 287 137 300C126 287 109 277 85 268C45 252 20 230 15 194C13 168 17 140 17 108C17 85 10 70 0 57C15 40 45 29 70 28C85 13 105 1 137 0Z',
  draw(k) {
    const M = k.metal
    const both = (d, ...o) => k.p(d, ...o) + k.p(k.shift(d, { sx: -1, sy: 1, about: [137, 0] }), ...o)
    const zero = (x) => k.p(k.ellipse(x, 119, 17.4, 27.6), RED, M, 3) + k.p(k.ellipse(x, 119, 10.6, 23), M) + k.l(k.ellipse(x, 119, 13.6, 25), M, 1.2)
    const along = (words, d, o) => k.pathText(words, { along: d, fit: true, font: 'jost-500', fill: M, stroke: M, strokeWidth: 0.9, ...o })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p(this.cut, 'none', M, 9)),
      k.layer('Banner',
        both('M31 78L46 74V88L42 96H35.500L33.500 88Z', BLUE, M, 3), both('M36 91H42.500L41.500 96H36Z', M),
        k.p('M27 54C60 47 95 39 119 31Q137 26 155 31C179 39 214 47 247 54L243 81C212 74 180 64 155 58.500Q137 55 119 58.500C94 64 62 74 31 81Z', BLUE, M, 3.4),
        along('CELEBRATE', 'M36 71.500C68 65 102 57 134 49.500', { h: 15.5 }), along('VERNON’S', 'M146 50C176 56 208 65 240 72.500', { h: 15.5 })),
      k.layer('Hundred',
        k.p('M95 69C99 77 101 83 99 87.500Q95 91.500 91 87.500C88.500 83 92 77 95 69Z', RED, M, 2.6),
        k.p('M97 92V140L101.500 147.500H72.500L76.500 140H80V109H76.500V102Q86 99 90 92Z', RED, M, 3), k.p('M91.500 103V142H85V108Z', M),
        zero(123), zero(165), k.text('th.', { x: 196, y: 150, h: 10.5, font: 'jost-500', fill: M, stroke: M, strokeWidth: 0.6 })),
      k.layer('V',
        k.p('M62 152.500H212V156.500Q204 157.500 200 162L198 166H76L74 162Q70 157.500 62 156.500Z', RED, M, 3),
        k.p('M79 167H195V184L199 187.500V192H75V187.500L79 184Z', BLUE, M, 3),
        k.text('ANNIVERSARY', { x: 137, y: 184.500, h: 11.4, w: 105, font: 'jost-500', fill: M, stroke: M, strokeWidth: 0.9 }),
        k.p('M75 195H130Q131 200 126 203Q125 206 127 209L137 224L152 209Q155 205 150 202Q146 200 146 195H199V202Q183 203 173 213L137 250L101 213Q91 203 75 202Z', RED, M, 3),
        k.p('M91 199H118Q112 202 115 206L137 234L161 207Q164 202 158 199H180Q172 202 168 207L137 241.500L104 207Q99 201 91 200.500Z', M)),
      k.layer('Flames',
        both('M41 163C35 173 33 183 35 193Q38 203 41 209Q45 202 47.500 192C49 182 46 172 41 163Z', RED, M, 2.4), both('M41 177Q45 187 41 198Q37 187 41 177Z', M),
        both('M24 188C23 197 26 205 33.500 209.500Q35 198 24 188ZM58 188C51 190 46 199 45.500 209.500C54 208 58.500 199 58 188Z', RED, M, 2.4), both('M26 178Q32 181 30 187Q26 184 26 178ZM56 178Q50 181 52 187Q56 184 56 178Z', M)),
      k.layer('Years', k.pathText('1892 • 1992', { along: 'M82 249Q137 282 192 249', h: 16, w: 120, font: 'jost-400', fill: M, stroke: M, strokeWidth: 1.4 }))
    ]
  }
}
