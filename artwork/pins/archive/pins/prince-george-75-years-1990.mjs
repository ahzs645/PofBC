const GREEN = '#0f4d30'
const CREAM = '#efdfb4'

export default {
  id: 'prince-george-75-years-1990',
  title: 'Prince George, On the Go: 75 years',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['195015976432'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 150], mm: 27, sizeFrom: 'ruler', ground: CREAM, when: '1990',
  blurb: 'Three evergreens lean into a big gold 75 for the city’s anniversary in 1990.',
  about: ['Prince George turned 75 in 1990, and the city marked it with a slogan: “On the Go”.', 'Everything on the pin leans forward to match, from the row of evergreens to the numerals. The line at the foot reads “A proud past, an exciting future”.'],
  details: [
    { part: 'Evergreens', label: 'Three evergreens', words: 'The branches join from tree to tree in one long green zigzag.' },
    { part: 'Numerals', label: '75', words: 'Chunky gold numerals with a green shadow stand behind the slogan band.' },
    { part: 'On the Go', label: 'On the Go', words: 'The slogan crosses in front of the numerals in open book capitals.' },
    { part: 'Motto', label: 'A proud past', words: 'The motto and the city’s name sit on green bars above and below.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'pebbled' }, backSeen: true,
  cut: 'M0 114L22 26Q23 22 27 21L38 18Q39 4 52 4Q64 5 65 18L68 29H74V18Q75 2 88 2Q101 3 102 18V33L112 23Q116 0 134 0H296Q301 0 299 5L286 54Q291 55 289 61L281 84Q279 88 274 89L269 102Q270 104 269 107L256 146Q254 150 250 150H95Q91 150 91 146L90 143L4 120Q0 119 0 114Z',
  draw(k) {
    const m = k.metal
    const line = [m, 2.600]
    const word = (words, x, y, h, w) => k.text(words, { x, y, h, w, align: 'left', font: 'jost-500', track: 0.12, fill: m, stroke: m, strokeWidth: 0.800 })
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Panels', k.p('M130 30L287 27L275 63H132Z', CREAM, ...line), k.p('M117 87H275L266 109H106Z', CREAM, ...line)),
      k.layer('Numerals',
        k.p('M195 39H203Q205 41 203 45L195 63H186Z', m), k.p('M141 31H190Q195 31 194 37L184 62H164L173 53H156L147 60L138 56Q133 55 133 51L139 33Q140 31 141 31Z', m), k.p('M147 59Q148 47 157 46.500H176Q181 47 179 51Q172 57 161 56.500Q153 57 149 61Z', GREEN, ...line),
        k.p('M157 86H190L183 109H152Q149 101 155 95Z', m), k.p('M180 88H188L182 106H175Z', GREEN, ...line),
        k.p('M221 29H265L262 41L231 45L227 50Q247 47 258 62H204L209 47Z', m), k.p('M226 50.500L231 42.500Q244 47 256 42Q265 36 274.500 40Q271 51 259 51Q244 46 235 49.500Z', GREEN, ...line),
        k.p('M200 87H270Q266 106 238 109Q208 108 200 91Z', m), k.p('M261 88H268.500Q262 104 241 106Q256 100 261 88Z', GREEN, ...line)),
      k.layer('On the Go', k.p('M119.500 64H285L278 85H111.500Z', CREAM, ...line), k.text('ON THE GO', { x: 196, y: 82, h: 15.500, w: 154, font: 'tinos-400', track: 0.08, fill: k.struck })),
      k.layer('Evergreens',
        k.p('M9 91L22 84L25 95L40 99L43 91L49 102L59 95L58 104L70 107L74 98L82 110L95 101L92 114L101 118.500Z', CREAM),
        k.p('M49 21L46 33L33 89M46 34L29 38M42 56L23 60M37 74L17 81M48 32L62 46L82 36M43 55L56 66.500L77 56M38 75L51 88L71 78M88 20L85 32L62 101M85 37L96 54L121 34M79 57L92 77L116 57M72 80L85 98L110 78M127 20L123 32L99 112M122 42L131 62', 'none', GREEN, 4.200)),
      k.layer('Years', k.text('1915 - 1990', { x: 50, y: 122, h: 9.500, w: 82, turn: 16, font: 'rokkitt-500', track: 0.08, fill: k.struck, stroke: k.struck, strokeWidth: 0.500 })),
      k.layer('Motto',
        k.p('M137 12L292 10L287 24L136 26Z', GREEN, ...line), word('PRINCE GEORGE, B.C.', 141, 22.5, 8.6, 138),
        k.p('M106 112H261L249 146H97Z', GREEN, ...line), word('A PROUD PAST', 112, 127, 9, 100), word('AN EXCITING FUTURE', 106, 141, 9, 139)),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
