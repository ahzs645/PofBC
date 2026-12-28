import { print } from './printing.mjs'
import { surface } from './relief.mjs'
import { typeface } from '../gallery/lettering.mjs'

const palette = '884029 57221c 72311f a35029 b96935 cb793e d98e4c e9a85e f6c586 ffe5ba'
const pieces = [
  ['foliage', [139,353,419,260], `M167 486Q175 479 166 458L195 425Q216 420 217 404L255 355L280 363L285 396L424 396L424 359L449 354L492 417L528 440L543 483L546 542L536 548Q537 562 551 579L554 589Q543 612 520 600L492 582L503 597L512 609L463 607Q462 612 457 609L415 602L425 610L395 608L367 601L374 608L321 610L319 605L305 610L302 605L293 604L281 611L282 604L270 610L263 607L269 598L248 611L249 603L229 608L240 596L224 594L211 609L208 600L200 600L204 592L220 580L210 580Q162 615 144 577L151 570Q168 566 173 540Q165 539 167 486Z`],
  ['crest', [286,79,135,197], `M310 113Q298 114 302 104L299 97L308 90L312 91L316 84L320 90L328 94L330 103L325 111L330 122Q343 124 349 143C372 151 382 137 395 141Q410 143 411 133Q407 123 390 132Q352 143 364 120L381 117L384 120L366 125Q362 134 380 131Q411 115 415 133Q418 145 403 152L402 185L400 204Q407 223 403 246L387 264L382 274H318L306 246L302 227L309 208Q315 197 304 178L294 155L293 128Z M327 181Q338 161 363 163L364 179Q358 183 351 197L333 196L330 206H325Z M362 207L378 185L384 168L390 177L392 201Z`],
  ['shield', [270,266,162,205], `M278 274Q349 278 425 276L427 431L416 451Q406 458 382 456Q364 455 352 464Q338 455 312 456Q289 454 281 444L277 416Z`],
  ['stag', [146,210,149,277], `M173 227Q173 217 186 216L195 221L211 220L230 230Q236 240 226 244L211 248Q204 253 220 256Q241 257 260 290L278 274L279 291L265 297L265 307Q277 311 288 318L289 352L282 363L274 359L278 352L279 329L256 327L250 363L257 363Q269 376 234 409L222 421L263 443L275 459L274 466L264 462L255 450L221 433L206 424Q178 445 168 479L163 484L163 467L173 447Q140 412 156 386L184 347Q197 322 200 302Q173 276 175 242Z`],
  ['ram', [407,215,149,270], `M490 219Q509 226 518 235Q538 220 550 245Q552 272 522 274L506 289Q506 320 530 361L552 395Q555 418 532 452L544 479L536 483Q515 461 504 432L490 425Q457 440 441 451L430 468L420 464L430 442L468 419Q436 376 444 363L454 361L444 326L428 331L430 361L419 365L415 345L417 320Q424 314 445 308L426 292L425 275L451 300Q453 287 475 282L491 274L479 273Q476 265 484 258L489 242Q495 236 490 219Z M514 253Q526 239 538 249C543 257 529 270 520 261L529 259Q535 247 514 253Z`]
]

// Read from the photograph and the Assembly’s alternate view. A light edge
// and a darker one reproduce the direction of the carving on the ribbon.
const labels = [
  ['SPLENDOR', [[176,581,-30,14],[194,568,-40,14],[211,554,-43,14],[228,535,-46,14],[247,516,-44,17],[265,500,-40,16],[284,484,-35,16],[304,473,-26,16]]],
  ['SINE', [[323,527,9,13],[340,530,3,6],[358,530,-3,15],[380,528,-9,13]]],
  ['OCCASU', [[415,478,29,15],[433,495,36,15],[450,512,43,15],[467,528,46,16],[480,546,45,14],[497,560,44,16]]]
]
function bevels() {
  const cuts = 'M290 329L347 328L417 329M290 358L311 373M295 331L339 359M362 360L409 330M391 372L417 351M288 371H342V329M362 329V371H417M343 455L342 393H279M425 393H362V456M292 457L342 418M281 442L342 406M362 406L417 443M362 421L403 454'
  return `<g id="flag-relief" fill="none" stroke-linejoin="round">
  <path stroke="#73311d" stroke-width="1.2" opacity=".72" d="${cuts}"/>
  <path stroke="#f9bc70" stroke-width="1.2" transform="translate(0 -1.3)" opacity=".62" d="${cuts}"/>
  </g>`
}

function ribbon() {
  return `<defs>
    <linearGradient id="maple" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d58a45"/>
      <stop offset=".58" stop-color="#c2773b"/>
      <stop offset="1" stop-color="#8f4927"/>
    </linearGradient>
  </defs>
  <g id="ribbon-faces" fill="url(#maple)" fill-opacity=".89" stroke-width=".8" stroke="#a75b31">
    <path d="M146 576Q163 587 190 558C234 511 293 447 316 458L331 485C306 466 229 564 195 588Q162 611 146 576Z"/>
    <path d="M296 505C306 522 389 522 402 504L403 531C387 544 312 546 296 529Z"/>
    <path d="M376 458C400 446 439 476 477 518C508 551 533 593 551 583C531 625 489 567 455 533C423 501 399 476 372 487Z"/>
  </g>`
}
function motto() {
  const f = typeface('tinos-700')
  const paths = labels.map(([word, positions]) => [...word].map((c, i) => {
    const [x, y, angle, width] = positions[i]
    const glyph = f.glyphForCodePoint(c.codePointAt(0))
    const { minX, minY, maxX, maxY } = glyph.bbox
    const path = glyph.path.mapPoints((a, b) => [
      width * ((a - minX) / (maxX - minX) - .5),
      (word === 'SINE' ? 15 : 17) * (.5 - (b - minY) / (maxY - minY))
    ]).toSVG()
    return `<path transform="translate(${x} ${y}) rotate(${angle})" d="${path}"/>`
  }).join('\n')).join('\n')
  return `<g id="carved-letters" aria-label="SPLENDOR SINE OCCASU">
    <g transform="translate(-.75 -1)" fill="#ffdb9c" opacity=".6">${paths}</g>
    <g transform="translate(.7 1)" fill="#692918" opacity=".8">${paths}</g>
    <g fill="#c57c41">${paths}</g>
  </g>`
}

export async function chair(input) {
  const wood = []
  for (const [name, bounds, shape] of pieces) {
    wood.push(await surface(input, { name, bounds, shape, inks: palette, size: name === 'foliage' ? 1220 : 766, dust: 22 }))
  }
  return print(input,
    'The visible relief carved on the Speaker’s Chair. Based on Carl Larsen’s photograph in The Blazon and the Legislative Assembly’s alternate view. The wood colours, depth, hidden edges and the fitted Tinos lettering are approximate.',
    '<path d="M315 269L385 270L382 281L318 280Z" fill="#85422b"/>' + wood.join('\n') + '\n' + bevels() + ribbon() + motto())
}
