const [WHITE, YELLOW, ORANGE, BLUE, RED] = ['#efeef0', '#d9c637', '#de8c22', '#25247a', '#6e1a20']

export default {
  id: 'prince-george-sunrise-handshake',
  title: 'Prince George sunrise and handshake',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['233453781944'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 255], mm: 16, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'Two hands shake in front of a rising sun with wild orange flames.',
  about: ['A big yellow sun comes up behind a handshake, and Prince George, B.C. is written across it.', 'It is a friendly picture packed into a pin only as wide as a thumbnail, yet the maker still drew every finger, each knuckle and the stitches on both cuffs.'],
  details: [
    { part: 'Sun', label: 'The sun', words: 'Ten curling orange flames, and the city’s name in fine gold letters.' },
    { part: 'Hands', label: 'The handshake', words: 'White hands and cuffs, drawn with thin gold lines.' },
    { part: 'Base', label: 'LA43', words: 'The blue crescent carries the letters LA43.' },
    { part: 'Rosette', label: 'The rosette', words: 'A tiny round window of dark red and gold is tucked under one cuff.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  cut: 'M1 113L16 92Q62 5 160 0Q240 4 296 58Q298 60 297 63L281 100Q287 130 299 156Q301 160 298 164L287 170Q294 193 270 206Q240 252 178 255Q128 252 92 208L82 214Q77 216 74 210Q58 180 57 143L2 118Q-1 116 1 113Z',
  draw(k) {
    const m = k.metal
    const flame = (d) => k.p(d, ORANGE, m, 2.600)
    const line = (d) => k.l(d, m, 2.600)
    const word = { font: 'jost-400', fill: m, stroke: m, strokeWidth: 0.600 }
    return [
      k.layer('Ground', k.p(this.cut, WHITE), k.p('M70 196H300V256H70Z', m)),
      k.layer('Sun',
        ['M18 101Q40 105 46 115Q56 122 84 120L76 139Q48 135 36 117Q28 104 18 101Z', 'M37 73Q45 85 52 92L58 100Q75 99 90 103L84 116Q60 113 54 108Q48 90 37 73Z', 'M58 48Q65 65 72 72Q80 85 90 98L102 88Q95 72 82 64Q72 58 58 48Z', 'M74 32Q85 48 95 55Q100 72 108 81L124 72Q118 50 102 43Q90 40 74 32Z', 'M110 14Q109 32 120 42Q127 55 125 70L147 64Q146 45 132 33Q121 27 110 14Z', 'M159 5Q150 25 158 35Q158 50 150 62H176Q176 45 170 30Q162 20 159 5Z', 'M211 16Q195 25 200 38Q195 52 181 62L204 70Q215 55 213 40Q212 28 211 16Z', 'M243 31Q232 38 232 48Q225 58 212 67L228 79Q242 65 243 50Q246 42 243 31Z', 'M260 42Q252 52 257 62Q250 75 232 76L240 88Q258 82 263 72Q262 55 260 42Z', 'M280 58Q272 65 273 78Q265 85 244 87L256 99L268 96Q280 80 280 58Z'].map(flame),
        k.p('M75 140Q85 90 125 74Q165 54 210 74Q240 88 254 101V140Z', YELLOW, m, 2.800), k.pathText('PRINCE GEORGE', { ...word, along: 'M100 120Q152 65 226 95', h: 12.500, fit: true }), k.text('BC.', { ...word, x: 162, y: 101, h: 14, w: 24, turn: -8 })),
      k.layer('Base', k.p('M94 196H264Q255 238 178 246Q130 243 94 200Z', BLUE, m, 3), k.text('LA43', { ...word, x: 201, y: 230, h: 19, w: 60, turn: -13, font: 'jost-500', strokeWidth: 1 })),
      k.layer('Hands',
        k.p('M60 143Q105 140 145 119Q178 103 205 103L276 99Q283 132 295 160L262 163L256 182Q238 192 226 195Q220 204 212 201L186 193L160 200L108 193L92 200L80 208Q64 178 60 143Z', WHITE, m, 2.800),
        [[120, 184], [138, 191], [156, 194], [173, 195]].map(([x, y]) => k.rot(35, x, y, k.e(x, y, 9, 17.500, WHITE, m, 2.800))),
        line('M206 103Q165 110 152 130Q144 143 160 142Q184 128 222 132M204 134Q214 145 244 152Q260 158 262 166M226 159L258 170M206 168L246 183Q244 190 236 191M194 177L226 194'),
        k.p(k.ellipse(207, 148, 4.200) + k.ellipse(195, 161, 4.200) + k.ellipse(186, 172, 3.800), m), k.p([[62, 149], [64, 159], [67, 169], [70, 179], [74, 189], [78, 199], [273, 106], [274, 117], [276, 127], [279, 137], [283, 147], [287, 156]].map(([x, y]) => k.ellipse(x, y, 1.800)).join(''), m)),
      k.layer('Rosette', k.c(269, 187, 19, m), k.repeat(6, (i) => k.e(269 + 11.500 * Math.sin(i * 1.0472 + 0.3), 187 - 11.500 * Math.cos(i * 1.0472 + 0.3), 4.400, 4.400, RED)), k.c(269, 187, 4.200, RED)),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
