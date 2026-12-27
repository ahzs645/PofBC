// This is the same colour illustration in the period plate, the Legislature's
// web copy and the centre of the supplied Ambulance Service badge. Keep the
// original badge intact and use its colour detail at native resolution.
import { readFileSync } from 'node:fs'
import { draw, hash } from '../contours.mjs'
import { removePaper } from '../arm-fits.mjs'
import { typeface } from '../gallery/lettering.mjs'
import letters from './scroll-1987.json' with { type: 'json' }

const original = new URL('../../../public/identity-recovered/bc-ambulance-service/circular-badge.svg', import.meta.url)
const badge = readFileSync(original, 'utf8')
const centre = Buffer.from(badge.match(/data:image\/png;base64,([^"]+)"/)[1], 'base64')
if (hash(centre) !== 'f15adbba6686769f7fe57d69ba4538d97e17cb9c860efd0b2da6e79711530bae') {
  throw Error('Check the supplied colour plate')
}
const motto = 'SPLENDOR SINE OCCASU'

function isolate(image) {
  const { data, info: { width, height } } = image
  for (let i = 0; i < data.length; i += 4) {
    if (!data[i + 3]) data.fill(255, i, i + 4)
  }
  // The openings between the legs, the scrolls, the compartment and the
  // crest are paper. The ram, the flowers and the white ribbon are ink.
  removePaper(image, [[115,403], [359,396], [214,497], [230,439], [174,484], [162,364], [398,434],
    [136,311], [357,315], [248,77], [316,379], [154,246], [429,425], [342,301], [150,174], [263,28]])
  for (const [, cx, cy, angle, w, h] of letters) {
    const a = angle * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
    for (let y = Math.floor(cy - 17); y < Math.min(height, cy + 17); y++) {
      for (let x = Math.floor(cx - 17); x < cx + 17; x++) {
        const dx = x + .5 - cx, dy = y + .5 - cy
        if (Math.abs(dx * c + dy * s) > w / 2 + 1.3 || Math.abs(dy * c - dx * s) > h / 2 + 1.3) continue
        const p = (y * width + x) * 4
        if (data[p + 2] > data[p] + 8 && data[p] < 215) data.fill(255, p, p + 4)
      }
    }
  }
  // Leave one clean field for the rebuilt shield. Its top centre is behind
  // the helm. The supporter hooves retain their own edges.
  for (let y = 244; y < 427; y++) {
    const radius = y < 300 ? 83 : Math.max(0, Math.sqrt(Math.max(0, 137 ** 2 - (y - 300) ** 2)) - 54)
    for (let x = Math.ceil(245 - radius); x < 245 + radius; x++) {
      if (y < 257 - Math.abs(x - 236) * .84) continue
      const p = (y * width + x) * 4
      data.fill(255, p, p + 4)
    }
  }
}

function inscription() {
  if (letters.map(a => a[0]).join('') !== motto.replaceAll(' ', '')) throw Error('Review motto')
  const face = typeface('tinos-400')
  const paths = letters.map(([char, x, y, angle, w, h, spread], i) => {
    const glyph = face.glyphForCodePoint(char.codePointAt(0))
    const { minX, maxX, minY, maxY } = glyph.bbox
    const d = glyph.path.mapPoints((a, b) => [
      w * ((a - minX) / (maxX - minX) - .5), h * (.5 - (b - minY) / (maxY - minY))
    ]).toSVG()
    const stroke = Math.max(.2, Math.min(.58, spread * 1.7))
    return `  <path id="motto-${i + 1}-${char}" transform="translate(${x} ${y}) rotate(${angle})" stroke-width="${+stroke.toFixed(3)}" d="${d}"/>`
  })
  return `<g id="motto" aria-label="${motto}" fill="#203d72" stroke="#203d72" stroke-linejoin="round">\n${paths.join('\n')}\n</g>`
}

const border = 'M42 38H218Q238 65 264 74Q287 74 321 38H536V200C536 392 411 520 291 583C143 511 42 383 42 200Z'
const wave = 'M27 238C94 302 117 197 186 244S272 200 344 244S405 197 470 240Q509 268 550 221V263C508 316 464 282 442 274C406 261 389 318 329 282S250 316 194 287S129 286 91 292Q54 295 27 269Z'
const rays = [
  'M265 480L292 214 315 479Z',
  'M234 480L136 249 272 472Z', 'M314 470L447 247 350 484Z',
  'M189 522L87 397 230 488Z', 'M360 492L496 391 393 523Z',
  'M266 468C259 424 264 408 243 385C205 344 246 283 205 245C269 303 215 329 272 388L288 425L281 475Z',
  'M223 490C184 421 174 451 135 397C113 365 131 340 90 316C145 335 131 370 170 404Q203 424 209 425L243 479Z',
  'M304 477C320 425 342 422 328 371C311 305 391 310 357 235C404 290 342 317 349 361Q354 393 344 429L319 479Z',
  'M357 486C413 436 397 443 418 388C436 346 479 366 495 307C495 367 444 353 433 410Q426 446 380 484Z'
]

function shield() {
  return `<g id="shield" transform="translate(145 228) scale(.344827586)" stroke="#552f29" stroke-width="4.2" stroke-linejoin="round">
  <defs>
    <clipPath id="shield-edge"><path d="${border}"/></clipPath>
    <linearGradient id="sun-gold" x1="0" y1="0" x2=".55" y2="1">
      <stop offset="0" stop-color="#fff1a1"/><stop offset=".56" stop-color="#efb540"/><stop offset="1" stop-color="#b76426"/>
    </linearGradient>
    <linearGradient id="rays-gold"><stop stop-color="#ad5624"/><stop offset=".47" stop-color="#ffda60"/><stop offset="1" stop-color="#e49a24"/></linearGradient>
  </defs>
  <path fill="#ffffff" d="${border}"/>
  <g clip-path="url(#shield-edge)">
    <g id="union-flag">
      <path fill="#064374" stroke="#162b4c" d="M43 38H536V208H43Z"/>
      <path fill="#ffffff" stroke="none" d="M42 38H131L267 86 435 38H536V65L367 123 536 179V208H455L290 153 123 208H42V183L208 125 42 68Z"/>
      <path fill="#c53a27" stroke-width="2.8" d="M43 43L204 96H151L43 61ZM317 96L482 38H535L372 96ZM43 208L208 151H259L96 208ZM535 205L375 151H429L535 187Z"/>
      <path fill="#ffffff" d="M255 27H322V95H544V152H322V211H255V152H34V95H255Z"/>
      <path fill="#c53526" d="M266 24H312V104H540V143H312V208H266V143H39V104H266Z"/>
      <path stroke="#f18a6d" fill="none" stroke-width="3" d="M48 139V111H244M272 201V158M327 110H528"/>
      <path fill="url(#sun-gold)" d="M255 111L275 122 273 99 284 117 291 91 298 117 309 99 307 122 320 110 310 143Q291 157 265 145Z"/>
      <path fill="none" d="M265 142Q290 130 311 142M263 133Q290 122 314 133"/>
    </g>
    <g id="waves" fill="#1163a0" stroke="#142b47" stroke-width="5">
      ${[0, 76, 151].map(y => '<path transform="translate(0 ' + y + ')" d="' + wave + '"/>').join('\n      ')}
    </g>
    <g id="sun" fill="url(#rays-gold)">
      ${rays.map(d => '<path d="' + d + '"/>').join('\n      ')}
      <path fill="url(#sun-gold)" stroke-width="6" d="M180 538C225 444 353 444 401 541L292 601Z"/>
      <path fill="none" stroke="#ffe577" stroke-width="6" d="M202 523Q281 427 384 520"/>
    </g>
  </g>
  <path fill="none" stroke-width="5.4" d="${border}"/>
</g>`
}

export async function achievement() {
  const settings = {
    size: 1750, tolerance: .48, dust: 7, isolate,
    inks: 'ffffff f2ede6 b6d0e6 7095ba 185888 233355 3a1e21 7e3928 c34022 903029 d78b36 f3bf60 fde0a0 9e582e 0f7751 003a30 e78558'.split(' ').map(s => '#' + s)
  }
  const note = 'Colour detail from the supplied Ambulance Service badge, compared with the period plate and the Legislature’s copy. The helmet, supporters and flowers retain approximate shading. The shield is redrawn and the scroll uses fitted Tinos outlines.'
  const result = await draw({ source: centre, title: 'British Columbia · complete arms', id: 'full-1987-period-report', note, settings })
  result.svg = result.svg.replace('</svg>', shield() + '\n' + inscription() + '\n</svg>')
  return result
}

export function ambulance(art) {
  const body = art.slice(art.indexOf('<g id="artwork"'), art.lastIndexOf('</svg>'))
  return badge.replace(/<desc>[^]+?<\/desc>/, '<desc>Preliminary reconstruction. Original project paths for the navy surround and both lines of lettering. The colour centre shares the project’s editable reconstruction of the period illustration, with approximate fine detail.</desc>')
    .replace(/<image [^>]+\/>/, `<g id="coat-of-arms" data-master-sha256="${hash(art)}" transform="translate(160 123)">\n${body}</g>`)
    .replace(' xmlns:xlink="http://www.w3.org/1999/xlink"', '')
}
