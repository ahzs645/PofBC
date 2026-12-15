// Draw the faces of three objects in Canada Modern's catalogue, at the listed sizes.
// Only the lettering on the stamp and the button needs a font. Outline it here so that
// the finished SVGs also work offline and in applications without TeX Gyre Heros.
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { openSync } from 'fontkit'
import { dieLine, metal } from '../src/pins/expo-86/outline.js'
import { prefixIds } from '../src/pins/prefixIds.js'
import { objects } from '../src/gallery/designObjects.js'

const font = openSync(fileURLToPath(new URL('../src/fonts/stand-in/texgyreheros-bold.ttf', import.meta.url)))
const round = n => +n.toFixed(5)

// Fit the ink, including the overhangs, to a line or an arc measured on the object.
// Angles go clockwise from twelve o’clock. The lower inscription runs in reverse.
function lettering(text, width, height, x, y, arc = 0, tracking = 0) {
  const { glyphs, positions } = font.layout(text)
  const left = glyphs[0].bbox.minX
  const right = glyphs.at(-1).bbox.maxX + positions.slice(0, -1)
    .reduce((sum, p) => sum + p.xAdvance + tracking, 0)
  const scaleX = width / (right - left)
  const scaleY = height / font.capHeight
  let pen = -left
  const paths = glyphs.map(({ path, bbox }, i) => {
    const start = pen
    pen += positions[i].xAdvance + tracking
    if (!path.commands.length) return ''
    const centre = arc ? (bbox.minX + bbox.maxX) / 2 : 0
    const along = (start + centre) * scaleX
    const angle = arc && (along - width / 2) * 180 / (Math.PI * arc)
    const place = arc
      ? `rotate(${round(angle)}) translate(${round(-centre * scaleX)} ${height / 2 - arc})`
      : `translate(${round(along)} 0)`
    return `    <path transform="${place} scale(${round(scaleX)} -${round(scaleY)})" d="${path.toSVG()}"/>`
  }).filter(Boolean)
  return `  <g aria-label="${text}" transform="translate(${x} ${y})">
${paths.join('\n')}
  </g>`
}

// The perforations are actual cut-outs in the outline, including a quarter-hole
// at each corner. The horizontal and vertical pitches differ slightly.
function perforatedPaper() {
  const edge = (n, size, dx, dy) => Array.from({ length: n }, (_, i) => {
    const run = size / n - 20
    const cut = i < n - 1 ? `a10 10 0 0 0 ${dx * 20} ${dy * 20}` : ''
    return `l${round(dx * run)} ${round(dy * run)}${cut}`
  }).join('')
  return `M10 0${edge(24, 820, 1, 0)}A10 10 0 0 0 820 10${edge(15, 500, 0, 1)}A10 10 0 0 0 810 500${edge(24, 820, -1, 0)}A10 10 0 0 0 0 490${edge(15, 500, 0, -1)}A10 10 0 0 0 10 0Z`
}

function stamp() {
  // The B consists of two stacks of stripes with round ends. The C opens to
  // the right, with four inset colours and the same 30-unit inner stripe.
  const bands = (x, y, end, radii, inks) => radii.map((r, i) =>
    `  <path fill="${inks[i]}" d="M${x} ${y - r}H${end}a${r} ${r} 0 0 ${end > x ? 1 : 0} 0 ${r * 2}H${x}Z"/>`
  ).join('\n')
  return `  <path fill="#faf7f0" d="${perforatedPaper()}"/>
  <g fill="#221f21">
${lettering('Canada', 310, 69, 50, 121, 0, -28)}
${lettering('7', 50, 72, 720, 119)}
  </g>
${bands(50, 206, 354, [73, 43, 15], ['#70216e', '#ef590d', '#152782'])}
${bands(50, 352, 354, [73, 43, 15], ['#0084c6', '#a8bb07', '#ee4389'])}
${bands(770, 279, 563, [146, 114, 81, 48, 15], ['#b43117', '#102f1d', '#ffda19', '#0078b7', '#ed5310'])}
  <g fill="#221f21" stroke="#221f21" stroke-width="25" stroke-linejoin="round">
${lettering('BRITISH COLUMBIA', 194, 14, 50, 450, 0, 42)}
    <circle cx="259" cy="442.5" r="3.6" stroke="none"/>
${lettering('CONFÉDÉRATION 1871', 222, 14, 271, 450, 0, 40)}
    <circle cx="506" cy="442.5" r="3.6" stroke="none"/>
${lettering('COLOMBIE-BRITANNIQUE', 252, 14, 518, 450, 0, 40)}
  </g>`
}

function button() {
  // Three equal rings on a square grid. The diagonal is tangent to the
  // upper-left quarter of the six and terminates in a square cut.
  return `  <defs>
    <linearGradient id="brass" x2="1" y2=".23">
      <stop stop-color="#fff9d9"/><stop offset=".15" stop-color="#d8cea5"/>
      <stop offset=".42" stop-color="#c5b98c"/><stop offset=".78" stop-color="#afa577"/>
      <stop offset="1" stop-color="#807849"/>
    </linearGradient>
    <radialGradient id="roll">
      <stop offset=".88" stop-color="#faf5d7" stop-opacity="0"/>
      <stop offset=".956" stop-color="#fffce5" stop-opacity=".09"/>
      <stop offset=".98" stop-color="#fcf6cf" stop-opacity=".28"/>
      <stop offset=".993" stop-color="#2b2718" stop-opacity=".42"/>
      <stop offset="1" stop-color="#14120a" stop-opacity=".9"/>
    </radialGradient>
    <linearGradient id="light" x1="0" y1="0" x2="1" y2=".3">
      <stop stop-color="#fffef3" stop-opacity=".95"/>
      <stop offset=".24" stop-color="#fffef3" stop-opacity="0"/>
      <stop offset=".9" stop-color="#1a160c" stop-opacity="0"/>
      <stop offset="1" stop-color="#1a160c" stop-opacity=".44"/>
    </linearGradient>
  </defs>
  <circle cx="375" cy="375" r="375" fill="url(#brass)"/>
  <g id="legend" fill="#14140f" stroke="#14140f" stroke-width="12" stroke-linejoin="round">
${lettering('THE 1986 WORLD EXPOSITION', 1068, 52, 375, 375, 319, 22)}
${lettering('VANCOUVER CANADA', 794, 53, 375, 375, -317, 55)}
    <g stroke="none">
      <circle cx="63" cy="434" r="9.2"/><circle cx="687" cy="434" r="9.2"/>
    </g>
    <g transform="translate(717 411) rotate(99)">
${lettering('TM', 25, 12, 0, 12, 0, 45)}
    </g>
${lettering('TM', 26, 12, 562, 538, 0, 70)}
  </g>
  <g id="numerals" stroke="#006c84" stroke-width="49" fill="none">
    <circle cx="310" cy="309" r="98"/>
    <circle cx="310" cy="448" r="98"/>
    <circle cx="449" cy="448" r="98"/>
    <path d="M379.7 378.7 539 219.4"/>
  </g>
  <circle cx="375" cy="375" r="375" fill="url(#roll)"/>
  <circle cx="375" cy="375" r="375" fill="url(#light)"/>`
}

function lapel() {
  // The small enamel version has broader strokes, rounded openings and a solid
  // white junction. Draw the counters separately, including the two tiny slots.
  return `  <defs>
    <linearGradient id="bevel" x2=".93" y2=".36">
      <stop stop-color="#fdf3da"/><stop offset=".18" stop-color="#866740"/>
      <stop offset=".45" stop-color="#efdeb9"/><stop offset=".8" stop-color="#725534"/>
      <stop offset="1" stop-color="#d3b17b"/>
    </linearGradient>
    <linearGradient id="blue" x2=".85" y2="1">
      <stop stop-color="#2573d6"/><stop offset=".5" stop-color="#165bbe"/><stop offset="1" stop-color="#134ea3"/>
    </linearGradient>
  </defs>
  <g id="body">
    <path fill="${metal}" d="${dieLine}"/>
    <path fill="none" stroke="url(#bevel)" stroke-width="10" transform="translate(6 6) scale(.977 .982)" d="${dieLine}"/>
    <path fill="url(#blue)" stroke="url(#bevel)" stroke-width="5" d="M82 42Q49 42 49 71V174Q49 199 80 199C26 254 13 326 42 387Q45 393 42 401C0 533 115 633 235 602C374 663 519 486 444 371Q426 341 391 324L453 265Q468 251 454 237L418 199C481 143 455 42 372 42Z"/>
  </g>
  <g id="expo" fill="none" stroke="${metal}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" aria-label="EXPO">
    <path d="M129 82H89V161H129M89 121H129M165 82L217 162M217 82L165 162M253 169V82H273C311 82 311 132 273 132H253"/>
    <circle cx="373" cy="124" r="43"/>
  </g>
  <g id="numerals">
  <path fill="#fafaff" stroke="${metal}" stroke-width="6" fill-rule="evenodd" stroke-linejoin="round" aria-label="86" d="
    M77 388C31 302 92 196 184 196C243 196 287 231 306 283L380 214Q385 209 392 215L418 241Q428 251 417 262L342 337
    C407 352 454 418 433 494C413 571 325 611 243 568Q238 565 232 568C114 605 26 491 77 388Z
    M120 339C107 296 140 257 183 257C226 257 260 296 249 337Q186 310 120 339Z
    M124 439Q151 449 185 451Q185 484 196 516C153 518 115 488 124 439Z
    M309 395C347 395 381 428 381 463C381 505 343 536 295 528Q327 468 309 395Z"/>
  <path fill="${metal}" d="M164 388Q186 375 209 386Q187 398 164 388ZM253 438Q266 461 246 483Q236 458 253 438Z"/>
  </g>
`
}

const drawings = {
  'cm347.jpg': [41, 25, 820, 500, 'bcs-', 'Edward R. C. Bethune. Outlined lettering adapted from TeX Gyre Heros Bold.', stamp],
  'cm165.jpg': [75, 75, 750, 750, 'exb-', 'Ian MacLeod and Frank Mayrs. Outlined lettering adapted from TeX Gyre Heros Bold.', button],
  'cm351.jpg': [11, 14, 517, 658, 'exp-', 'Ian MacLeod and Frank Mayrs. Die line and metalwork estimated from the front photograph.', lapel]
}

export function drawObject({ file, label, source }) {
  const [width, height, w, h, prefix, credit, render] = drawings[file]
  return prefixIds(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${width}mm" height="${height}mm" role="img" aria-labelledby="title desc">
  <title id="title">${label} · Vector reconstruction</title>
  <desc id="desc">${credit} Based on ${source.title}, ${source.url} Colours and proportions are approximate.</desc>
${render()}
</svg>
`, prefix)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const item of objects) {
    const output = new URL('../public/' + item.art, import.meta.url)
    mkdirSync(new URL('.', output), { recursive: true })
    writeFileSync(output, drawObject(item))
  }
}
