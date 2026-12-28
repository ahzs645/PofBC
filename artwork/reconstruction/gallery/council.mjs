import { contour, decode } from '../contours.mjs'
import { held } from './native.mjs'
import { layers, place } from './layers.mjs'

const gold = '#ffc20f'
const crowned = 'hocbc-crest-full'
// Preserve the white channels between the four primaries. In the Senate
// JPEG two of these gaps have almost closed up.
const wing = `<path d="M26 366 C97 385 225 340 266 371 C300 393 294 436 395 441 V461
 C327 459 303 437 282 408 C255 369 247 365 174 374 C105 381 53 393 26 366Z
 M69 385 C162 382 238 355 269 397 C201 381 111 420 69 385Z
 M130 403 C191 400 224 390 272 400 L288 419 C251 406 165 433 130 403Z
 M204 420 C242 416 270 415 291 423 L308 437 C281 430 238 446 204 420Z"/>`
const serpentHead = `<path d="M353 409 Q343 390 375 383 L376 386 L368 399 L378 390 Q374 404 363 409Z"/>
<ellipse fill="#fff" cx="362" cy="395" rx="3.1" ry="1.45" transform="rotate(-31 362 395)"/>`

const caduceus = `<g id="caduceus" fill="${gold}">
  <g id="wings">${wing}<g transform="translate(792 0) scale(-1 1)">${wing}</g></g>
  <g id="serpents" fill="#146038">
    ${serpentHead}<g transform="translate(792 0) scale(-1 1)">${serpentHead}</g>
    <path stroke="#146038" fill="none" stroke-width="10" d="M358 404 C347 446 361 453 396 469 C448 492 442 526 400 548 C351 573 355 606 393 628"/>
    <path d="M390 632 Q425 647 429 670 Q439 642 395 623Z"/>
    <path fill="${gold}" d="M383 377 H409 L402 670 H391Z"/>
    <path fill="none" stroke="#146038" stroke-width="10" d="M433 404 C445 443 430 454 393 471 C344 493 345 528 389 551 M405 553 C441 578 433 609 393 629"/>
    <path d="M396 633 Q364 649 361 670 Q350 644 391 624Z"/>
    <path d="M392 623 L399 620 L404 629 L394 634Z M383 470 L407 459 L411 468 L387 479Z M384 551 L405 539 L410 548 L389 560Z"/>
  </g>
</g>`

async function emblem() {
  const { bytes, sha } = held(crowned)
  const { native } = await decode(bytes, {})
  const band = async (id, fill, start, end, ink) =>
    contour(native, (r, g, b, x, y) => y >= start && y < end ? ink(r, g, b) : 0,
      { id, fill, scale: 3, dust: 10, tolerance: .8 })
  const yellow = (r, g, b) => Math.min((r - b) / 222, (g - b) / 145)
  const red = (r, g) => (r - g) / 144
  const [velvet, crown, ribbon] = await Promise.all([
    band('cap', '#ae1f28', 35, 190, (r, g) => Math.min(red(r, g), (210 - g) / 167)),
    band('crown', gold, 35, 190, yellow),
    contour(native, (r, g, b, x, y) => y > 443 && (x < 334 || x > 454 || y > 674) ? yellow(r, g, b) : 0,
      { id: 'inscribed-ribbons', fill: gold, scale: 3, dust: 12, tolerance: .75 }),
  ])

  // This small flag is peculiar to the Council. Both red diagonals run
  // through the central cross. Four blue stripes show around the sun.
  const waves = [0, 1, 2, 3].map(i =>
    `<path transform="translate(0 ${i * 20.1})" d="M261 274 C277 273 291 280 316 276 S355 273 380 275 S425 280 448 275 S475 274 492 275 H527 V285 H493 C471 285 473 281 449 285 S414 290 381 286 S339 283 316 286 S283 284 261 285 Z"/>`)
  return place(`<g id="council-emblem" data-source="${crowned}" data-sha256="${sha}">
  ${velvet}
  ${crown}
  <g id="shield">
    <path fill="${gold}" d="M256.5 196H534V327Q534 357 503 360H420C411 360 405 370 395 370S379 360 369 360H288Q256.5 358 256.5 327Z"/>
    <defs><clipPath id="jack"><rect x="267" y="206" width="257" height="57.5"/></clipPath>
      <clipPath id="base"><path d="M267 273H524V327Q524 351 501 351H289Q267 351 267 327Z"/></clipPath></defs>
    <g clip-path="url(#jack)">
      <rect fill="#1d244d" x="267" y="206" width="257" height="58"/>
      <path fill="#fff" fill-rule="nonzero" d="M265 223H372V203H417V223H527V247H417V266H372V247H265Z M259 199L307 199L536 265H483Z M259 268L487 200H532L305 268Z"/>
      <path fill="#ad1f28" fill-rule="nonzero" d="M263 227H381V201H408V227H528V243H408V268H381V243H263Z M258 201H293L534 267H500Z M260 267L495 201H526L292 267Z"/>
    </g>
    <g clip-path="url(#base)" fill="#325699">
      <path fill="#fff" d="M265 273H525V353H265Z"/>
      ${waves.join('\n      ')}
      <path id="sun" fill="${gold}" d="M337 354L295 334L349 343L309 307L357 332L333 288L371 325L360 277L386 321L395 272L402 321L429 277L417 325L456 288L431 333L479 307L440 343L493 334L451 354Z"/>
    </g>
  </g>
  ${ribbon}
  ${caduceus}
</g>`, [-2.748, -13.597, .309461, .370992])
}

async function device({ drawing: { native } }) {
  // The two rings of type in the November file have different colours.
  // Do not carry the September file's apostrophe over to the later name.
  const circle = await layers('hocbc-herons-september', 'landscape', {
    crop: [310, 312, 1940, 1940], size: 1980, dust: 12, tolerance: .55, underlay: true,
    inks: ['#34452b', '#f79c1d', '#164e87', '#658e6c', '#455728', '#060707', '#000000',
      '#3b3b3b', '#f4fafb', '#fce370', '#7d9f49', '#647f3c', '#efa232', '#89d6f4', '#fef2bf', '#fdd097'],
  })
  const arc = (top, id, fill) => contour(native, (r, g, b, x, y, a) =>
    Math.hypot(x - 303, y - 304) > 242 && (g > 65) === top ? a / 255 : 0,
  { id, fill, scale: 4, dust: 8, tolerance: .75 })
  return [
    place(circle, [73.3971, 73.9629, .236939, .236778]),
    await arc(true, 'society-and-year', '#1c93b8'),
    await arc(false, 'name', '#000000'),
  ].join('\n')
}

export const council = {
  'hocbc-crowned-emblem-2017': {
    notes: 'The Council’s larger website illustration supplies the crown, winged staff and ribbons. The proportions follow the March 2017 letter to the Senate.',
    fidelityNote: 'The flag and sun are drawn to the website grid. The edges of the crown, serpent heads and lettering are approximate. The Public Health Service badge carries a different inscription.',
    body: emblem,
  },
  'hocbc-herons-and-dogwood': {
    notes: 'The herons, dogwood and landscape use the Council’s larger September 2025 illustration. The wording, punctuation and founding year follow its November file.',
    fidelityNote: 'The two circular pictures align after scaling. Fine lines on the feathers, petals and water are approximate. The earlier inscription is retained in a separate source file.',
    body: device,
  },
}
