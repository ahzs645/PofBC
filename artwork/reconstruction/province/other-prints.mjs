import { contour, draw } from '../contours.mjs'
import { removePaper } from '../arm-fits.mjs'
import { inscription } from './print-mottos.mjs'
import boxes from './print-mottos.json' with { type: 'json' }
import { print } from './printing.mjs'

function clearWords({ info, data }, n) {
  for (const [, x, y, angle, width, height] of boxes[n]) {
    const a = angle * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
    for (let j = Math.floor(y - 18); j < y + 18; j++) {
      for (let i = Math.floor(x - 18); i < x + 18; i++) {
        const dx = i + .5 - x, dy = j + .5 - y
        if (Math.abs(dx * c + dy * s) > Math.max(width / 2, 4) + 2.7 || Math.abs(dy * c - dx * s) > height / 2 + 2.15) continue
        const k = (j * info.width + i) * 4
        const [r, g, b] = data.subarray(k, k + 3)
        if (n === 18 && r - g > 80) continue
        data.set(n === 18 ? [252, 242, 215, 255] : [255, 255, 255, 255], k)
      }
    }
  }
}

async function yearBook(input) {
  const { native } = input.original
  const working = { ...native, data: Buffer.from(native.data) }
  clearWords(working, 12)
  const ink = '#18171a'
  const contourPath = await contour(working, (r, g, b, x) => x < 10 ? 0 : (249 - g) / 228,
    { id: 'year-book-ink', fill: ink, scale: 4, threshold: 111, dust: 8, corner: .91, tolerance: .25 })
  return print(input,
    'Canada Year Book 1943–44. Retains the high crown, striped Union Flag, long lion and turned ends of this print. The rule at the page edge is outside the drawing. The motto uses fitted Arimo outlines.',
    `<g fill-rule="evenodd">${contourPath}</g>
    ${inscription(12, ink, .48)}`)
}

function flag() {
  return `<g id="union-flag" transform="rotate(-.55 294 279)">
    <defs><clipPath id="flag-border"><path d="M199 235H388V323H199Z"/></clipPath></defs>
    <g clip-path="url(#flag-border)">
    <path fill="#061e76" d="M199 235H388V323H199Z"/>
    <path fill="none" stroke="#fffcf0" stroke-width="14" d="M193 232L394 326M193 326L394 232"/>
    <path fill="#ef1415" d="M199 237L263 266H244L199 246ZM318 266L383 235H388V240L338 266ZM205 319L256 295H268L211 323H205ZM334 295H354L380 307L375 314Z"/>
    <path fill="none" stroke="#fffcf0" stroke-width="27" d="M199 279H388M293 235V323"/>
    <path fill="none" stroke="#e91816" stroke-width="20.5" d="M199 279H388M293 235V323"/>
    <path fill="none" stroke="#472c25" stroke-width="1.5" d="M199 235H388V323H199Z"/>
    </g>
    <g id="antique-crown" stroke="#593915" stroke-width="1" stroke-linejoin="round">
      <path fill="#886726" d="M280 294L273 265L281 276L282 263L288 274L292 262L296 274L302 263L302 276L310 265L305 294Z"/>
      <path fill="none" d="M279 285Q292 282 305 285M280 291H304M281 277L285 283M288 274L290 283M296 274L295 283M302 276L299 283"/>
      <path stroke="#d6ad66" d="M278 277L275 270M284 268L285 277M292 267V277M300 268L298 277M303 278L307 270M283 288H285M289 288H291M295 288H297M301 288H303"/>
    </g>
  </g>`
}

function sun() {
  // Grid at 3× the print. Straight and flamed rays alternate. The half disc
  // reaches the pointed foot of the shield between the two ribbon returns.
  const shield = 'M20 3L585 0L594 299C592 353 558 380 492 381Q358 380 314 446Q250 384 130 385Q27 388 23 302Z'
  const waves = [53, 151, 252].map(y =>
    `<g transform="translate(0 ${y})">
      <path fill="#082b8c" stroke="none" d="M12 0Q65 8 103 0T207 0T311 0T415 0T519 0T614 0V52Q567 60 519 52T415 52T311 52T207 52T103 52T12 52Z"/>
      <path fill="none" stroke="#fffef3" stroke-width="5" d="M12 11Q65 19 103 11T207 11T311 11T415 11T519 11T614 11"/>
    </g>`).join('')
  return `<g id="lower-shield" transform="translate(192 318) scale(.333333333)" stroke="#523917" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <defs><clipPath id="inside-field"><path d="${shield}"/></clipPath></defs>
    <path fill="#fffcf0" d="${shield}"/>
    <g clip-path="url(#inside-field)">
      ${waves}
      <g id="rays" fill="#967e34">
        <path d="M201 387Q123 383 62 351Q112 366 201 364ZM197 379L26 314L207 353ZM202 370C135 274 109 346 73 289Q57 258 35 255C74 238 86 285 127 297Q182 312 226 338ZM227 352L60 173L251 331ZM223 328C221 235 146 242 140 188Q132 163 112 149C152 159 145 199 190 222Q231 243 248 310ZM251 322L165 91L277 311ZM269 302C273 221 235 211 243 158Q246 127 222 91C279 142 245 157 274 205Q293 241 294 294ZM287 311L304 41L322 311ZM326 297Q344 249 339 183C338 148 378 153 372 81C395 151 350 149 357 212Q350 251 349 305ZM348 317L464 63L372 329ZM365 318C435 265 391 237 459 196Q493 180 502 126Q504 189 474 201C413 236 445 281 388 335ZM381 338L555 163L405 356ZM393 338C480 326 470 283 521 271Q567 255 580 223Q569 260 526 283Q489 297 479 325Q463 344 417 360ZM402 357L589 303L416 381ZM428 364Q509 364 556 340Q516 380 421 387Z"/>
      </g>
      <path id="setting-sun" fill="#948133" d="M183 388A128 121 0 0 1 439 389L440 451H180Z"/>
    </g>
    <path fill="none" d="${shield}"/>
  </g>`
}

function ribbon() {
  return `<g id="folded-ribbon" transform="translate(49 443) scale(.5)" stroke="#dc201c" stroke-width="4.8" stroke-linejoin="round">
    <path fill="#f09a53" d="M346 89Q353 46 421 70Q438 91 412 123L420 140H358ZM545 64L589 48L615 85V130L562 135Q554 112 541 95Z"/>
    <path fill="#f5e3c2" d="M26 84C31 163 290 -14 381 9Q393 12 410 14Q407 45 426 75C383 25 159 176 87 174Q73 175 71 161C57 130 17 122 26 84ZM545 77C560 52 549 21 566 14C660 -13 879 139 929 94Q939 88 940 60C966 95 917 116 903 146Q899 160 889 162C786 168 593 21 545 77Z"/>
    <path fill="#f5e3c2" d="M364 74C322 125 649 185 604 71C634 96 605 120 613 163Q621 186 576 193Q488 202 389 186Q347 181 352 153Q355 129 351 111Q348 81 364 74Z"/>
  </g>`
}

async function colour(input) {
  const result = await draw({ id: input.id, title: input.title, source: input.source,
    note: 'Independent colour reproduction. The arms have a pointed foot and red ribbon edges. Fitted Arimo lettering with a serif I and the stippling of the supporters are approximate.',
    settings: {
      size: 1960, inks: 'fffdf1 fbf0d7 fbd2a3 e1d9c6 b2aa8d 645e4d 403831 392415 805526 a87439 e99756 f33516 b51009 082b94 947f2e'.split(' ').map(c => '#' + c),
      dust: 13, tolerance: .5, alpha: 144, isolate(native) {
        removePaper(native, [[308,126], [335,127], [75,164], [402,279], [184,284], [412,381], [169,387], [504,382], [486,443], [89,446], [281,482], [302,53], [319,70]])
        const { data } = native
        for (let y = 0; y < 556; y++) for (let x = 0; x < 556; x++) {
          const p = (y * 556 + x) * 4
          if ((y < 118 && (x < 219 || x > 366)) || (x > 535 && y > 235) || y > 545 ||
            (y > 235 && y < 440 && x > 214 && x < 372 && (y < 422 || (x > 234 && x < 346)))) data[p + 3] = 0
        }
        clearWords(native, 18)
        // Remove isolated flecks on the scanned paper without eroding
        // the thin antler tips or the shapes enclosed by the horns.
        const { width, height } = native.info
        const seen = new Uint8Array(width * height)
        for (let i = 0; i < seen.length; i++) {
          if (seen[i] || data[4 * i + 3] < 144) continue
          const region = [i]
          seen[i] = 1
          for (const point of region) {
            for (const p of [point - width, point + width, point - 1, point + 1]) {
              if (seen[p] || !(data[p * 4 + 3] >= 144)) continue
              seen[p] = 1
              region.push(p)
            }
          }
          if (region.length < 40) for (const p of region) data[4 * p + 3] = 0
        }
      }
    }
  })
  // The front hooves cross both upper corners. Keep their original shapes
  // above the fitted straight lines and the alternating rays.
  const clip = 'M197 232L390 231V290L375 304L373 340L382 375L394 388L394 419L369 448L320 454L296 472L270 454L221 448L193 419L199 377L212 359V309L196 297Z'
  result.svg = result.svg.replace('</svg>', `  <defs><clipPath id="behind-hooves"><path d="${clip}"/></clipPath></defs>
  <g clip-path="url(#behind-hooves)">${flag()}${sun()}</g>
  ${ribbon()}
  ${inscription(18, '#43341d')}
</svg>`)
  return result
}

export const otherPrints = { 12: { build: yearBook }, 18: { build: colour } }
