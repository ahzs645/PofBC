const PAPER = '#ece3d2'
const BLUE = '#1b86a9'
const INK = '#17140f'
const SITE = 'public/identity-municipal/victoria/property-tax-sheet-2025-logo.svg'

export default {
  id: 'victoria-city-wave',
  title: 'The City of Victoria', place: 'Victoria',
  topic: 'towns',
  listings: ['137789764448'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 162], mm: 21, sizeFrom: 'ruler', ground: PAPER,
  blurb: 'The city’s rolling blue V, on a pin cut to follow the wave.',
  about: ['Victoria’s mark is a V that turns into waves: two blue ribbons rise out of its point and roll away to the right.', 'The pin is shaped to match. Its top edge lifts and dips with the ribbons and runs out past the corner with the last of them.', 'This version reads “The City of Victoria”, with a tall first V in the name.'],
  details: [
    { part: 'Wave', label: 'The V and the waves', words: 'The left side is the letter V, and the right side is open water.' },
    { part: 'Name', label: 'The City of Victoria', words: 'Black capitals that swell a little at the ends of their strokes.' }
  ],
  uses: [SITE],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M8 33.500Q14 31 22 32L76 35.500C94 31 108 21 124 20C140 20 141 33.500 154 34C169 34 176 22 190 13.500C201 5 212 0 223 0C236 0 246 5 256 8L290 18.500Q300 22 300 31Q297 39 287 40L279 41Q273.500 44 273.500 52L279 148Q279 158 269 159L200 161L30 162Q20.500 161 20 152L24 92Q24 84 19.500 76L1.500 44Q-2 36.500 8 33.500Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, PAPER)),
      k.layer('Wave', k.reuse(SITE, { crop: [22.488, 733.918, 58.2, 26.9], x: 11, y: 9.5, w: 276, h: 126.5, drop: ['#000000'], all: BLUE })),
      k.layer('Name', k.p(k.traced('victoria-city-wave', 'words'), INK)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
