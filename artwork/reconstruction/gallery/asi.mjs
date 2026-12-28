import { contour } from '../contours.mjs'
import { published } from './native.mjs'
import { place } from './layers.mjs'
import { capitals } from './lettering.mjs'

function square(name, fit, symbol) {
  return published('asi-exchange-square', name, {
    grid: [500, 850], fit, count: 8, select: i => (i < 5) === symbol,
    colours: { '#b2b3b2': '#cc66cb' },
  })
}

function stepped() {
  const row = (name, y, boxes) => capitals(name, y, 10.95, boxes, 'arimo-400i')
  return [
    square('square', [-2.03, 23.43, .078642, .080868], true),
    '<path fill="#cc66cb" d="M56.2 71.3H177V75H56.2Z"/>',
    '<g id="stepped-name" aria-label="BC Advanced Systems Institute" stroke="#000000" stroke-width="20" stroke-linejoin="round">',
    row('BC', 4.35, '37-44.6 46.8-54.5'),
    capitals('A', 0, 19.2, '53.4-72.2', 'tinos-700i'),
    row('DVANCED', 4.35, '73.5-81.7 85-92.8 92.2-99.5 102.1-110.8 113-121.2 122-130.4 131.4-139.5'),
    capitals('S', 20.3, 19.8, '74.8-89.7', 'tinos-700i'),
    row('YSTEMS', 25.1, '91.1-99.1 99.4-107.2 110.2-117.5 118.3-126 126.6-138.2 139.4-147.3'),
    capitals('I', 40.4, 19.4, '93.9-106.8', 'tinos-700i'),
    row('NSTITUTE', 45.8, '106.1-114.6 116.8-124.8 127.1-134.2 135.2-139.1 141.6-149 149.8-158.1 161.1-168.4 168.5-177'),
    '</g>',
  ].join('\n')
}

function fullName() {
  const shapes = (name, fit, figures) => published('asi-nextphase-linx-vector', name, {
    grid: [500, 218], count: 10, fit, select: i => (i >= 3) === figures,
    colours: { '#004fa3': '#333399', '#8391c8': '#9999cc', '#7cc242': '#66cc00' },
  })
  const title = '<g id="institute" aria-label="Advanced Systems Institute of BC" fill="#333399">' + [
    capitals('A', 41.8, 7.1, '47.15-53.5', 'arimo-700'),
    capitals('ddS', 40.8, 8, '54.8-60.6 93.3-99.1 103.2-108.4', 'arimo-700'),
    capitals('vance', 42.9, 5.95, '61.6-67.3 68.1-73.2 74.7-79.8 81-85.5 86.8-92', 'arimo-700'),
    capitals('y', 42.9, 7.55, '109.5-114.6', 'arimo-700'),
    capitals('sems', 42.9, 5.95, '115.6-119.9 125.2-130.3 131.9-139.6 141.3-145.9', 'arimo-700'),
    capitals('tttt', 41.5, 7.35, '120.7-124.2 166-169.4 174-177.6 185.4-188.9', 'arimo-700'),
    capitals('Ii', 41, 7.85, '150.3-152.3 170.8-172.6', 'arimo-700'),
    capitals('nsueo', 42.9, 5.95, '154.6-159.5 160.8-165 178.7-183.8 189.9-194.9 199-204.7', 'arimo-700'),
    capitals('fBC', 40.9, 7.95, '205.7-209.7 213.6-219.2 220.8-226.3', 'arimo-700'),
  ].join('\\n') + '</g>'
  return [shapes('three-figures', [3.139, 6.126, .182794, .181488], true),
    shapes('asi', [3.1, 5.555, .179101, .181635], false), title].join('\n')
}

// The UVic printing preserves the tiny open strokes between 1986 and
// 2001. Both versions use this lettering at the size of the UVic image.
function dates() {
  return `<g id="years" aria-label="1986 2001" fill="none" stroke="#000000" stroke-width="2.7">
  <path d="M25 146.2Q35 146.2 35 139.7V166.2 M43.3 164.4Q45 169 50.5 170.4 M62 151C62 161.3 43.2 162.5 43.2 149.3C43.2 137.6 62.5 136 62.5 152.1V166 M85.1 154.8C72 162 64 140.4 79.2 140.4C88 140.4 90.3 149.7 85.1 154.8 M78 170.6C65.2 169.9 67 154.7 79 154.7Q92.5 154.7 87.2 166.2 M114 148C114 139.1 95.5 136.3 95.5 155.9C95.5 164.6 98 172 108.6 172 M95.6 157C95.6 142.4 118.2 144.2 113.8 166.7"/>
  <path d="M27.5 185C28.2 171 45.1 172.9 45.1 184.3C45.1 193.8 26.4 194 26.4 205.8H46 M52.5 191C52.5 169.8 71.5 169.8 71.5 191Q71.5 206.3 62 206.3Q52.5 206.3 52.5 191Z M80.4 191C80.4 169.8 99.5 170.2 99.5 191Q99.5 206.3 90 206.3Q80.4 206.3 80.4 191Z M105 182.8Q114.5 182.8 114.5 175.3V207.5"/>
</g>`
}

async function anniversary({ drawing }, web) {
  const initials = square('asi', web ? [3.84, -83.28, .183, .18346] : [3.81, -147.6, .3329, .3417], false)
  const triangles = []
  for (let row = 0; row < 5; ++row) for (let col = row; col < 5; ++col) {
    const x = 131 + col * 22.1, y = 43.1 + row * 23.05, w = 9.6 + (col - row) * 2.15
    triangles.push(`M${x.toFixed(2)} ${y.toFixed(2)}h-${w.toFixed(2)}l${w.toFixed(2)} ${(w * .99).toFixed(2)}Z`)
  }
  const numeral = `<g id="fifteen">
  <path fill="none" stroke="#000000" stroke-width="1.37" d="M56.5 11V63 M145 11.6H85.5V49.5C181.2 51.8 188.8 218.6 86.2 224.5"/>
  <path d="${triangles.join('')}" fill="${web ? '#da95b7' : '#000000'}"/>
</g>`
  if (web) return [initials, place(numeral.replace('56.5 11V63', '53.9 10V63').replace('1.37', '2.15')
    .replace('fill="#da95b7"', 'fill="#da95b7" transform="translate(-4 -1) scale(1.02 1)"'), [2.92, -4.9, .545, .541]),
  place(dates().replace('2.7', '3.05'), [7.3, 10.97, .4739, .4427])].join('\n')
  const phrase = await contour(drawing.native, (r, g, b, x) => x > 410 ? (255 - r) / 255 : 0,
    { id: 'fifteen-years-building-bcs-high-technology-sector', fill: '#000000', scale: 3, dust: 6, tolerance: .82 })
  return [numeral, initials, dates(), phrase].join('\n')
}

export const asi = {
  'asi-stepped-name': {
    notes: 'The same square and five paths as the Exchange printing, fitted to the magenta web version. The name steps down from A to S to I.',
    fidelityNote: 'Tinos and Arimo approximate the italic letters. The 177-pixel image clips the lower edge of the rule.',
    body: stepped,
  },
  'asi-full-name-2004': {
    notes: 'The three figures and ASI are ten original outlines from the Linx signature. The archived website places the expanded name below the initials.',
    fidelityNote: 'Arimo Bold approximates the small blue letters. The soft drop shadow around the mark is omitted.',
    body: fullName,
  },
  'asi-anniversary-web': {
    notes: 'The 15, ASI and dates share their construction with the anniversary signature in the university proposal. The website has pink triangles and narrower dates.',
    fidelityNote: 'The thin strokes of 1986 and 2001 are approximate. The trailing black image border below the drawing is excluded.',
    body: ctx => anniversary(ctx, true),
  },
  'asi-fifteen-years': {
    notes: 'The Exchange printing supplies the three original initials. Fifteen black triangles form the upper corner of the 5. The four italic lines follow the university proposal.',
    fidelityNote: 'The dates and fine strokes are drawn from the printed impression. Compare the website for a colour version without the four lines.',
    body: ctx => anniversary(ctx, false),
  },
}
