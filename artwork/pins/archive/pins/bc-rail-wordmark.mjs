const RED = '#a81f22'
const BLUE = '#16254f'
const WHITE = '#eef0ec'

// The railway's name as it was drawn for its pins: broad letters that touch, the R standing on a
// line that runs under all of them. Letters are 38 tall, leaning about their baseline.
const LETTERS = {
  B: 'M0 0H36Q46 0 46 9V12Q46 17 42 18.500Q47 20 47 26V29Q47 38 37 38H0ZM18 8.500V13H32Q34 13 34 10.700Q34 8.500 32 8.500ZM18 24V28.500H32Q34.500 28.500 34.500 26.200Q34.500 24 32 24Z',
  C: 'M60 0H86Q96 0 96 10V15H81V14Q81 10.500 77.500 10.500H68Q64 10.500 64 14.500V24Q64 28 68 28H77.500Q81 28 81 24.500V23H96V28Q96 38 86 38H60Q50 38 50 28V10Q50 0 60 0Z',
  R: 'M99 0H131Q141.500 0 141.500 10V13Q141.500 20 136 22Q140 24 140 29V38H126.500V30Q126.500 26.500 123 26.500H112V38H99ZM112 9V15.500H125Q128 15.500 128 12.200Q128 9 125 9Z',
  A: 'M138 38L154 4Q156 0 160.500 0H173Q177.500 0 178.500 4L189 38H174L172 30.500H157.500L154 38ZM161 22.500H170L167.300 11.500H166Z',
  I: 'M191 0H204V38H191Z',
  L: 'M207 0H220V27.500H243V38H207Z'
}
// On the badges the leg of the R runs down into the right half of the rule.
const LEG = 'M99 0H131Q141.500 0 141.500 10V13Q141.500 20 136 22Q140 24 140 29V41H243V51H126.500V30Q126.500 26.500 123 26.500H112V38H99ZM112 9V15.500H125Q128 15.500 128 12.200Q128 9 125 9Z'

/** The letters in a box whose top left is x, y; `lean` in degrees. `gap` opens BC from RAIL. */
export function railName(k, { x, y, sx = 1, sy = sx, lean = 7, red = RED, blue = BLUE, line = k.metal, width = 2.6, gap = 0, rule = true }) {
  const t = Math.tan(lean * Math.PI / 180)
  const put = (letters, at, fill) => letters.map((d) => `<g transform="matrix(${[sx, 0, -t * sy, sy, x + t * 38 * sy + at * sx, y].map((v) => +v.toFixed(4)).join(' ')})">${k.p(d, fill, line, width)}</g>`).join('')
  return put([LETTERS.B, LETTERS.C], 0, red) + put([LETTERS.A, LETTERS.I, LETTERS.L, ...rule ? ['M-2 41H122.500V51H-2Z', LEG] : [LETTERS.R]], gap, blue)
}

export default {
  id: 'bc-rail-wordmark',
  title: 'BC Rail in red and blue', place: 'British Columbia',
  topic: 'transit',
  listings: ['298369006225'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 102], mm: 20, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'The provincial railway’s leaning name, in red and blue on a slanted white bar.',
  about: [
    'BC Rail’s name fills this narrow lapel pin: BC in red, RAIL in blue, and a blue rule under the lot like a length of track.',
    'The ends of the bar are cut on the same slant as the letters, so even the pin seems to be moving.'
  ],
  details: [
    { part: 'Name', label: 'BC RAIL', words: 'The broad letters touch one another, and the leg of the R runs straight down into the line beneath.' },
    { part: 'Rim', label: 'Slanted frame', words: 'A wide polished gold border holds the white enamel.' }
  ],
  links: [{ label: 'BC Rail identity', to: { view: 'gallery', logos: 'collected-bc-railway-company' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M16 0H298Q300.500 0 300 2L287 99Q286.500 102 284 102H2Q-0.500 102 0 100L13 3Q13.500 0 16 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p('M18 4.500H295L282.500 97.500H5Z', 'none', k.metal, 10)),
      k.layer('Name', railName(k, { x: 29, y: 26 }))
    ]
  }
}
