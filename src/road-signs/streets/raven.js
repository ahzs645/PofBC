import { drawing, path, lettering, fit, put, white } from './layout.js'
import { placeIcon } from './icons/marks.js'

// From the photograph of Teresa Windsor holding the Raven Crescent sign. The
// projection uses the letter stems and blue lower edge. Units are illustrative.
const rail = '#17382e'
const hull = 'M8 76L16 69C54 99 94 123 133 134V143C238 181 338 196 439 195.5C580 195.5 741 160 887 112V102C928 83 967 58 1009 9L1042 10Q990 96 966 180L737 353C639 362 526 370 426 370C337 370 241 365 181 352L165 264L45 189Q37 124 8 76Z'
const rim = 'M18 83C139 177 295 206 438 206C604 206 868 142 947 87Q997 57 1035 16M51 185L167 259'

// Repeated letters share a single outline. The macrons have their own lengths
// and positions, including the extension to the right of the x.
const a = 'M2 7Q10 0 20 0C29 0 32 6 32 18V52Q32 56 34.5 59L29 66Q25 66 23.5 60C14 73 0 68 0 49C0 31 8 26 23 23V18C23 9 16 8 4 16ZM23 33C13 35 9 38 9 47C9 58 16 61 23 51Z'
const e = 'M10 39Q11 65 30 53L32 63C14 77 0 65 0 34C0 12 6 0 19 0C32 0 37 12 36 39ZM10 29H26C26 18 24 11 18 11C13 11 10 17 10 29Z'
const haisla = [
  // ḡ
  'M228 243L230 238H237V306Q237 329 220 329Q211 329 205 322L209 312Q227 322 228 308V296C215 312 203 298 203 270C203 244 215 228 228 243ZM228 257C224 243 212 246 212 270C212 295 222 297 228 284ZM211 229.5H236V235H211Z',
  // aa
  [a, 250, 237.5], [a, 295.5, 237],
  // x̄
  'M339 238H349L355 257L362 238H372L361 270L372 303H362L355 281L348 303H337.5L349 270ZM362 229H388V234.5H362Z'
]
const english = [
  'M415 223H434C452 223 456 254 443 268L451 303H440L433.5 273H425V303H415ZM425 234V260H433C442 260 443 234 433 234Z',
  [a, 461, 236.5],
  'M505 237H515L523 283L531 237H541L529 303H517Z',
  [e, 550, 235],
  'M599.5 236H608L609 241C617 229 633 232 633 251V302H624V259C624 242 613 244 609 254V302H599.5Z'
]
const abbreviated = [
  'M696 225L692 232C675 212 670 265 683 268Q688 269 693 262L696 269C687 285 668.5 278 668.5 248C668.5 220 685 210 696 225Z',
  'M704 229H710L711 234Q715 227 721 228L720 236Q711.5 237 711.5 245V275H704Z',
  [e, 726.5, 227.4, .725],
  'M779 237C768 230 763 239 774 246C791 257 782 286 759 272L762 264C773 271 780 262 771 255C752 244 761 218 782 229Z',
  'M814 230L811 237C794 222 793 281 812 263L815 270C800 284 790 269 790 249C790 228 802 220 814 230Z',
  'M826 262.5C832 262.5 832 274.5 826 274.5C819 274.5 819 262.5 826 262.5Z'
]

const letters = (d, glyphs, shift = 0) => {
  for (const glyph of glyphs) {
    const [data, x = 0, y = 0, scale = 1] = Array.isArray(glyph) ? glyph : [glyph]
    path(d, data, white, 0, x + shift, y, scale)
  }
}

export const raven = ({ name, name2 = '' }) => {
  const d = drawing(1052, 410, .41)
  // Keep the visible blue strip separate. Its construction is unknown.
  path(d, 'M178 345H739V407.5H178Z', '#035791')
  path(d, hull, '#009d65')
  path(d, hull, rail, 6.5)
  path(d, rim, rail, 2.3)
  placeIcon(d, 'raven-left', [.41972, -.01154, .05793, .42899, 6.54, 70.99])
  placeIcon(d, 'raven-right', [.42135, -.01159, -.01288, .43528, 860, 27.56])

  const [, street, type = ''] = /^(.*?)(?:\s+(Cresc\.?|Crescent))?$/i.exec(name)
  const dx = (name2 ? 0 : -106) + (type ? 0 : 76)
  if (name2) {
    if (name2.normalize('NFC') === 'ḡaax̄') letters(d, haisla, dx)
    else put(d, fit(lettering(name2, 'Noto Sans', 80, .01, .68), 175), 371 + dx, 303, white, 'right')
    path(d, 'M382 261H400.5V275H382Z', white, 0, dx)
  }
  if (street === 'Raven') letters(d, english, dx)
  else put(d, fit(lettering(street, 'Noto Sans', 80, .01, .68), 232), 415 + dx, 303, white)
  if (type === 'Cresc.') letters(d, abbreviated, dx)
  else if (type) put(d, fit(lettering(type, 'Noto Sans', 58, .01, .71), 167), 668 + dx, 276, white)
  return d
}
