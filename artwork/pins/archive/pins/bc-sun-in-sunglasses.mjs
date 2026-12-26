const INK = '#152a22'
const RED = '#a8201a'
const ORANGE = '#d97f17'
const YELLOW = '#f0ac18'
const GREEN = '#13694a'

export default {
  id: 'bc-sun-in-sunglasses',
  title: 'British Columbia, sun in sunglasses',
  place: 'British Columbia',
  topic: 'public',
  listings: ['384952311224'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 214], mm: 25, sizeFrom: 'ruler', ground: '#d6aa51',
  blurb: 'A sun in dark glasses peeks over the word british, under a rainbow arch.',
  about: [
    'The sun is on holiday too. It wears dark glasses and a small smile, and it leans on the word british as if it were a garden fence.',
    'A band of red, orange, yellow and green sweeps up from the foot of the pin and disappears behind the sun’s rays.'
  ],
  details: [
    { part: 'Sun', label: 'The sun', words: 'Round face, big dark lenses and a neat ring of rays that nibbles the edge of the pin.' },
    { part: 'Arch', label: 'The arch', words: 'Four colours in a row, with red at the ground and green at the top.' },
    { part: 'Name', label: 'british columbia', words: 'The name is all lower case, built from circles and straight strokes in the fashion of the seventies.' }
  ],
  links: [],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M3 214Q0 214 0 209C-1 118 42 0 148 0Q168 0 181 6L185 1L189 3L188 9L198 16L205 11L208 14L204 21L213 29L224 26L226 29L222 35L224 43L231 44L232 49L228 54L233 59H261Q264 59 264 63V74Q300 68 300 106V194Q300 198 296 198H33V210Q33 214 29 214Z',
  draw(k) {
    const M = k.metal
    const pen = (d, colour, width) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="butt" stroke-linejoin="miter"/>`
    const ring = (x, y, r) => k.ellipse(x, y, r)
    const big = 'M70.500 66V138' + ring(94, 109.5, 24.500) + 'M132 83V138M132 104Q134 87 150 87.500M158 83V138M179 66V138M166 87.500H191M202 83V138M202 67V76' +
      'M242 94Q238 84.500 229 84.500Q219 84.500 219 94Q219 101 230 105.500Q243 110 243.500 120Q243 133 230 133.500Q218 133 217.500 120M257 62V138M257 104Q259 85 275 85Q291 86 291 106V138'
    const small = 'M85 169A13.500 13.500 0 1 0 85 193' + ring(106, 181, 13.500) + 'M130 154V196M141 165V181Q142 193 150 193Q159 192 159.500 181M160.500 165V196M169.500 165V196M169.500 180Q171 168 180 168Q189 168 189.500 180V196M189.500 180Q191 168 200 168Q209 169 209.500 181V196' +
      'M222 154V194' + ring(235, 181, 13) + 'M258 165V194M258 153V159' + ring(279, 179, 13) + 'M292 164V194'
    const band = 'M16.500 214C16 126 54 15 148 11.500Q168 11 184 18'
    const slice = (from, to, colour) => k.p(k.polygon([150, 200], from, to), colour)
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Arch', `<clipPath id="arch"><path d="M-2 216C-2 118 42 -2 148 -2Q176 -2 192 12V24Q172 18 148 21C70 26 31 122 31 216Z"/></clipPath><g clip-path="url(#arch)">${slice([-200, 320], [-60, -14], RED)}${slice([-60, -14], [32, -80], ORANGE)}${slice([32, -80], [135, -80], YELLOW)}${slice([135, -80], [280, -80], GREEN)}${k.l('M150 200L-60 -14M150 200L32 -80M150 200L135 -80', M, 3)}</g>`, k.l('M31 214C31 122 70 26 148 21Q172 18 192 24', M, 3.200)),
      k.layer('Sun',
        k.p('M112 86Q116 70 113 62Q118 54 113 50Q122 44 120 34L132 26L140 27L147 22L157 23L165 14L173 21L181 11L190 22L198 24L203 32L213 36L217 45L222 50L223 60L232 68L228 84Z', YELLOW, M, 3),
        k.l('M133 84Q129 62 136 50M152 31Q170 24 184 30M203 41Q212 60 209 84M141 53Q146 65 160 66Q176 66 183 53M160 53Q159 58 163 58M147 74Q157 78 166 76', k.struck, 2),
        k.l('M92 41Q108 48 121 46M80 60Q98 64 113 57Q110 50 96 51M82 79Q100 78 112 69Q108 64 96 66M89 37Q104 26 121 22', k.struck, 2),
        k.l('M131 21Q134 25 139 21Q141 26 146 20Q151 23 155 16M188 12Q187 21 193 23Q199 22 199 17M203 21Q199 28 206 32Q212 33 213 30M214 37Q213 45 219 47Q225 46 224 43M221 53Q222 62 228 62Q232 60 230 56', k.struck, 1.800),
        k.p('M136 41Q136 33 145 33L163 36.500Q160 47 150 48.500Q137 49 136 41ZM167 38Q168 30 180 29.500Q192 31 191 40Q188 49 180 48Q170 46 167 38Z', INK, M, 2.400), k.l('M143 46L148 35M176 45L179 31', M, 2)),
      k.layer('Name', pen(big, M, 17), pen(small, M, 11.500), pen(big, INK, 10.600), pen(small, INK, 6)),
      k.layer('Rim', k.p(this.cut, 'none', M, 6))
    ]
  }
}
