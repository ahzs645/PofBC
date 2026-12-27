import { civicScrolls } from './civic-scrolls.mjs'

// Hand-drawn capitals in a 100-unit square. Each letter is placed on the
// original scroll. The measurements are in the source image's pixel coordinates.
export const capitals = {
  '·': 'M0 50C0 -17 100 -17 100 50C100 117 0 117 0 50Z',
  D: 'M1 4Q18 0 37 0C125 0 115 100 36 100H8V10ZM26 9V90C94 103 99 0 26 9Z',
  F: 'M0 0H99L94 10H24V44H88L84 54H24V100H6V10Z',
  J: 'M38 3 97 0V61Q98 112 1 96L6 81Q68 108 68 62V11Z',
  L: 'M0 5 25 0V90H88L100 83 94 100H7V11Z',
  Q: 'M50 0C112 0 114 64 76 84L100 100 73 98 57 89C-17 103 -16 0 50 0ZM45 8C-1 12 13 89 55 81C98 76 84 3 45 8Z',
  V: 'M0 10Q9 -1 19 1L54 76 86 3 100 0 57 99H48L9 11Z',
  X: 'M0 5 19 0 52 40 83 2 98 1 58 48 100 98 81 100 46 59 13 99 0 100 40 51Z',
  Y: 'M0 4 20 0 53 47 87 2 100 1 59 57V99H39V57Z',
  Z: 'M6 0H99L24 90H93L100 82 97 100H0L74 10H7L1 16Z',
  A: 'M0 100 44 9 40 3 57 1 100 100 82 100 69 70 26 70 12 100ZM31 60H65L49 22Z',
  B: 'M2 21Q8 0 47 0C105 -1 99 38 70 44C111 46 113 100 47 100L14 98V11Q6 13 2 21ZM33 9V42C82 46 85 3 33 9ZM33 50V90C94 99 94 47 33 50Z',
  C: 'M99 12 94 26C66 -6 17 11 17 51C17 90 67 104 98 74L94 89C54 116 0 91 0 50C0 9 60 -14 99 12Z',
  E: 'M0 0H98L93 10H23V42H88L84 52H23V90H100L94 100H5V9Z',
  G: 'M98 12 91 25C66 -3 16 9 17 50C17 81 48 99 78 88V62L66 56H95V93C56 111 0 94 0 50C0 9 56 -12 98 12Z',
  H: 'M0 4 18 0V43H81V4L98 0V100H81V53H18V100H0Z',
  I: 'M0 7 74 0V100H23V12Z',
  K: 'M0 3 18 0V46L76 0H94L39 44Q72 86 100 100Q70 107 18 51V100H0Z',
  M: 'M0 99 10 12 4 2 20 0 51 75 83 0 93 2 100 99 85 99 79 27 49 100H44L18 29 10 99Z',
  N: 'M0 4 16 0 84 77V3L96 0V100H84L16 22V100H5V12Z',
  O: 'M50 0C116 0 117 99 50 100C-16 100 -17 0 50 0ZM44 9C2 12 13 96 57 91C98 86 86 4 44 9Z',
  P: 'M0 8Q9 0 44 0C116 0 113 59 44 58L38 53C88 49 90 4 28 9V100H9V8Z',
  R: 'M0 7Q19 0 45 0C97 0 97 38 59 48Q79 87 100 100Q73 105 40 50L38 45C72 41 75 4 26 9V100H9V8Z',
  S: 'M95 13 85 26C67 6 31 5 23 18C8 43 102 37 99 72C97 99 34 110 1 86L7 72C36 102 86 91 80 73C75 54 1 58 1 29C1 3 59 -11 95 13Z',
  T: 'M4 0H100L96 10H57V100H40V10H0Z',
  U: 'M0 4 18 0V66Q18 111 80 80V4L96 0V99H81L80 90Q0 119 0 69Z',
  W: 'M0 3 15 0 34 75 48 11 60 5 75 74 90 0H100L79 100H68L52 33 36 100H25Z'
}

// [capital, centre x, centre y, clockwise angle, width, height]
const lake = [
  ['COPIA', [
    ['C', 90.87, 556.36, -35.22, 11.23, 13.3],
    ['O', 103.3, 548.24, -40.65, 12.83, 12.83],
    ['P', 115.97, 540.06, -32.51, 10.82, 13.49],
    ['I', 124.95, 534.63, -29.41, 3.8, 13.26],
    ['A', 134.28, 528.63, -32.1, 13.5, 12.9],
  ]],
  ['SUB UMBRA', [
    ['S', 185.09, 567.61, -14.77, 8.93, 14.16],
    ['U', 198.39, 564.85, -12.06, 10.18, 12.75],
    ['B', 213.22, 561.91, -10.68, 11.43, 14.01],
    ['U', 234.56, 559.64, -3.35, 10.41, 12.62],
    ['M', 251.79, 560.36, 3.93, 15.41, 12.33],
    ['B', 269.78, 561.73, 4.46, 11.8, 13.73],
    ['R', 285.15, 563.83, 11.91, 11.2, 12.29],
    ['A', 299.95, 566.86, 10.43, 13.2, 12.9],
  ]],
  ['MONTIUM', [
    ['M', 338.26, 523.7, 24.41, 14.21, 12.58],
    ['O', 353.34, 529.58, 26.65, 13.41, 13.73],
    ['N', 366.37, 537.46, 34.12, 10.97, 12.68],
    ['T', 378.66, 544.88, 32.29, 11.11, 12.69],
    ['I', 386.32, 549.6, 31.07, 3.8, 12.75],
    ['U', 396.17, 555.85, 30.98, 10.23, 12.7],
    ['M', 409.56, 563.7, 31.26, 13.7, 12.45],
  ]],
]
const port = [
  ['WORKING TOGETHER AS ONE', [
    ['W', 129.43, 452.47, 51.76, 17.5, 12],
    ['O', 141.32, 465.73, 33.81, 14.59, 12.84],
    ['R', 152.16, 475.05, 37.16, 11.81, 12.14],
    ['K', 162.82, 483.13, 30.45, 9.72, 11.77],
    ['I', 171.45, 488.24, 30.3, 3.8, 12.56],
    ['N', 181.76, 493.26, 24.95, 12.89, 11.14],
    ['G', 196.24, 499.33, 19.53, 13.5, 13.18],
    ['T', 214.49, 503.65, 11.37, 10.22, 12.44],
    ['O', 226.82, 505.78, 4.15, 13.57, 12.98],
    ['G', 241.83, 506.17, -0.24, 12.47, 13.23],
    ['E', 255.59, 506.35, -7.3, 8.46, 12.32],
    ['T', 266.31, 505.12, -8.82, 10.58, 12.39],
    ['H', 280.43, 502.65, -12.09, 11.53, 12.03],
    ['E', 294.29, 498.85, -18.63, 8.44, 12.75],
    ['R', 305.39, 494.21, -24.06, 12.3, 12.43],
    ['A', 321.42, 487.34, -34.21, 13.04, 12.9],
    ['S', 331.95, 480.24, -38.99, 8.98, 13.6],
    ['O', 346.46, 468.47, -49.07, 13.55, 12.51],
    ['N', 357.21, 457.91, -45.93, 12.89, 12.06],
    ['E', 366.92, 447.86, -52.72, 7.96, 13.06],
  ]],
]
const scrolls = { 'cha-1353-arms-1': lake, 'cha-1104-arms-1': port, ...civicScrolls }

// Paper, ink, extra stroke (in the hand-lettered capital's 100-unit grid)
// and the original paper margin allowed around each character.
const finishes = {
  'cha-756-arms-1': [[255, 255, 255], '#452c0d', 1.4, 3.8],
  'cha-1541-arms-1': [[212, 167, 102], '#190f0d', 5, 2.5],
  'cha-1663-arms-1': [[232, 225, 210], '#17131e', 3, 2.4],
  'cha-1707-arms-1': [[250, 246, 241], '#1c110f', 5.1, 2.6],
  'cha-507-arms-1': [[230, 227, 219], '#966a57', 2.8, 1.9],
  armstrong: [[255, 255, 255], '#0a0908', 0, 3],

  duncan: [[192, 190, 183], '#875e52', 1.9, 5.6]
}

// Suppress the old ink only on the lettering inside the paper scroll.
// Retain the perimeter, folds and the shadows at the ends of each panel.
export function clearLetters(id, { data, info }) {
  const [paper, , , margin] = finishes[id] ?? [[255, 255, 255], '', 0, 2.1]
  // Sayward's rectangular, ochre panel includes a small full stop in the
  // middle. Clear the complete inscription between its two dark rules.
  if (id === 'cha-1541-arms-1') {
    for (let y = 490; y < 516; y++) {
      for (let x = 109; x < 362; x++) data.set(paper, 4 * (y * info.width + x))
    }
    return
  }
  for (const [, line] of scrolls[id] ?? []) {
    for (const [, x, y, angle, w, h] of line) {
      const radians = angle * Math.PI / 180
      const cos = Math.cos(radians), sin = Math.sin(radians)
      const radius = Math.ceil(Math.hypot(w / 2 + margin + 1, h / 2 + margin))
      for (let row = Math.max(0, Math.floor(y - radius)); row <= Math.min(y + radius, info.height - 1); row++) {
        for (let col = Math.max(0, Math.floor(x - radius)); col <= Math.min(x + radius, info.width - 1); col++) {
          const dx = col + .5 - x, dy = row + .5 - y
          if (Math.abs(dx * cos + dy * sin) > w / 2 + margin + .4 || Math.abs(dy * cos - dx * sin) > h / 2 + margin) continue
          if (id === 'cha-1663-arms-1' && col < 102) continue
          const offset = 4 * (row * info.width + col)
          data.set(paper, offset)
          data[offset + 3] = 255
        }
      }
    }
  }
  // Flourishes at the start of PRIDE and VISION, and either side of
  // the middle R, extend beyond the regular cap height.
  const swashes = {
    'cha-756-arms-1': [[47, 545], [358, 637]],
    armstrong: [[33, 383], [253, 428], [167, 478], [208, 466]]
  }
  for (const [x, y] of swashes[id] ?? []) {
    for (let i = y - 4; i <= y + 4; i++) {
      data.fill(255, (i * info.width + x - 4) * 4, (i * info.width + x + 4) * 4)
    }
  }
}

const roman = {
  P: 'M0 4Q18 0 45 0C116 0 111 60 41 59H28V100H9V10ZM28 9V50C90 55 93 1 28 9Z',
  R: 'M0 5Q18 0 43 0C100 0 100 43 58 49Q86 88 100 98Q77 106 40 53H26V100H9V10ZM26 9V45C79 48 83 1 26 9Z',
  U: 'M0 0H18V57C18 99 83 99 83 57V0H98V59C98 114 0 114 0 59Z'
}

export function letterScroll(id, svg) {
  if (!scrolls[id]) return svg
  const [, ink, weight] = finishes[id] ?? [[], '#26231f', 0]
  const stroke = weight ? ' stroke="' + ink + '" stroke-width="' + weight + '" stroke-linejoin="round"' : ''
  const panels = scrolls[id].map(([label, line], j) => {
    if (line.map(row => row[0]).join('') !== label.replaceAll(' ', '')) throw Error(label)
    const letters = line.map(([letter, x, y, angle, w, h], i) => {
      const transform = 'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' +
        (w / 100).toFixed(4) + ' ' + (h / 100).toFixed(4) + ') translate(-50 -50)'
      if (!capitals[letter]) throw Error(letter)
      const outline = (civicScrolls[id] && roman[letter]) || capitals[letter]
      return '    <path id="panel-' + (j + 1) + '-' + (i + 1) + '-' + letter +
        '" transform="' + transform + '" d="' + outline + '"/>'
    })
    return '  <g aria-label="' + label + '" fill="' + ink + '" fill-rule="evenodd"' + stroke + '>\n' + letters.join('\n') + '\n  </g>'
  })
  return svg.replace('</svg>', panels.join('\n') + '\n</svg>')
}
