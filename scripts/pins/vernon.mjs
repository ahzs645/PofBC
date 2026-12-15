// The clearest reverse is frame 62. Use the two rules as registration
// landmarks. Each backing has its own available printing area.
import { g, layer, move, p, l, svg } from './drawing.mjs'

const paper = '#fff9ed'
const glyphs = {
  A: 'M0 10L4 0H6L10 10M2 6H8',
  B: 'M0 0H7Q10 0 10 2.5T7 5H0V0M7 5Q10 5 10 7.5T7 10H0V5',
  C: 'M10 2Q10 0 8 0H2Q0 0 0 2V8Q0 10 2 10H8Q10 10 10 8',
  D: 'M0 0H7Q10 0 10 3V7Q10 10 7 10H0Z',
  E: 'M10 0H0V10H10M0 5H8',
  F: 'M10 0H0V10M0 5H8',
  G: 'M10 2Q10 0 8 0H2Q0 0 0 2V8Q0 10 2 10H8Q10 10 10 8V5H6',
  H: 'M0 0V10M10 0V10M0 5H10',
  I: 'M0 0V10',
  K: 'M0 0V10M10 0L0 6M5 3L10 10',
  L: 'M0 0V10H10',
  M: 'M0 10V0H1L5 7L9 0H10V10',
  N: 'M0 10V0H1L9 10H10V0',
  O: 'M2 0H8Q10 0 10 2V8Q10 10 8 10H2Q0 10 0 8V2Q0 0 2 0Z',
  P: 'M0 10V0H8Q10 0 10 2V4Q10 6 8 6H0',
  R: 'M0 10V0H8Q10 0 10 2V3.5Q10 5.5 8 5.5H0M5 5.5L10 10',
  S: 'M10 2Q10 0 8 0H2Q0 0 0 2Q0 5 2 5H8Q10 5 10 7V8Q10 10 8 10H2Q0 10 0 8',
  T: 'M0 0H10M5 0V10',
  V: 'M0 0L4 10H6L10 0',
  0: 'M2 0H8Q10 0 10 2V8Q10 10 8 10H2Q0 10 0 8V2Q0 0 2 0Z',
  1: 'M0 2L3 0V10',
  2: 'M0 2Q0 0 2 0H8Q10 0 10 2V3Q10 4 8 5L2 6Q0 6 0 8V10H10',
  3: 'M0 0H8Q10 0 10 2V3Q10 5 7 5H4H8Q10 5 10 7V8Q10 10 8 10H0',
  4: 'M8 10V0H6L0 6V7H10',
  5: 'M10 0H0V5H8Q10 5 10 7V8Q10 10 8 10H0',
  6: 'M10 0H2Q0 0 0 2V8Q0 10 2 10H8Q10 10 10 8V6Q10 4 8 4H0',
  7: 'M0 0H10V1L4 10',
  8: 'M2 0H8Q10 0 10 2V3Q10 5 8 5H2Q0 5 0 3V2Q0 0 2 0ZM2 5Q0 5 0 7V8Q0 10 2 10H8Q10 10 10 8V7Q10 5 8 5',
  '.': 'M0 9V10',
  ',': 'M1 9L0 12',
  '-': 'M0 5H5'
}
function lettering(s, x, y, w, h, col, weight = 2.1) {
  let cursor = 0
  const paths = Array.from(s, (ch) => {
    if (ch === ' ') {
      cursor += 8
      return ''
    }
    const path = glyphs[ch]
    if (!path) throw Error('Unknown imprint glyph ' + ch)
    const stroke = move(cursor, 0, l(path, col, weight))
    cursor += { I: 0, 1: 3, '.': 0, ',': 1, '-': 5 }[ch] ?? 10
    cursor += 5.5
    return stroke
  }).join('')
  return layer(s, move(x, y, paths, w / (cursor - 5.5), h / 10))
}
function leafMark(ink) {
  return layer(
    'Gold Leaf monogram',
    p(
      'M41 38L42 28L46 29L50 21L54 23L60 13L68 23L73 21L77 29L80 28L81 38Q61 29 41 38Z' +
        'M31 47L17 42L19 53L16 55L20 62L18 66L28 74L24 89L35 87L35 92L54 90C35 82 27 67 31 47Z' +
        'M60 93L63 93L65 103H59Z',
      ink
    ) +
      p(
        'M77 49L84 42L89 46L103 42L100 53L104 56L98 64L101 66L92 76L96 86L85 85L83 91L66 89C83 81 89 70 89 60H63V69H76Q74 77 65 79H52Q40 74 41 60Q41 42 60 41Q70 41 77 49Z',
        ink
      ) +
      p('M50 51H57V72H65V77H50Z', paper)
  )
}
export function vernon(d) {
  const ink = d.imprint === 44 ? '#af3535' : '#663d2b'
  // Origin is the left end of the upper rule. The normalized reverse
  // keeps the clasp above the print even when a photo is upside down.
  const [x, y, sx, sy] = {
    44: [45, 123.5, 0.284, 0.267],
    62: [20.1, 120, 0.3, 0.299],
    28: [22.5, 123.5, 0.283, 0.277]
  }[d.imprint]
  const stamp =
    l('M0 0H546M42 119H453', ink, 4) +
    leafMark(ink) +
    lettering('THE GOLD LEAF IMPRINTERS', 88, 15.5, 447, 15, ink, 2.25) +
    layer(
      '2603-41ST STREET',
      lettering('2603-41', 117, 50, 79, 8.5, ink) +
        lettering('ST', 201, 53, 14, 5.5, ink) +
        lettering('STREET', 226, 50, 77, 8.5, ink)
    ) +
    lettering('PHONE 542-7831', 334, 50, 173, 8.5, ink) +
    lettering('VERNON, B.C.', 231, 74, 157, 12.5, ink, 2.35) +
    lettering('POSTAL CODE V1T 6K3', 216, 98, 189, 7, ink)
  return svg(
    d.w,
    d.h,
    'Vernon imprint',
    move(d.w, 0, p(d.edge, paper), -1, 1) +
      move(x, y, g('translate(0 0)', stamp, 'stroke-linejoin="round" stroke-linecap="square"'), sx, sy)
  )
}
