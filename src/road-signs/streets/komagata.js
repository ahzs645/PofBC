import { center, drawing, fit, lettering, path, put } from './layout.js'
import { punjabi } from './lettering.js'
import { placeIcon } from './icons/marks.js'
import { english, gurmukhi, year } from './komagataLetters.js'

// Jag Nagra’s two illustrations as printed on page 1 of Vancouver’s translation.
// The installed faces in the artist’s photographs reflect the pictures, the cut
// edge and the water. Both inscriptions remain left to right.
const edge = 'M0 291H507V347H442.5V424C432 425 425 437.5 418 437.5C411 437.5 407 426 395 426C381 426 370 436.5 357 436.5C348 436.5 342 426 332 426C323 426 313 437 304 437C294 437 287 428.5 276 428.5C263 428.5 254 437 240 437C219 437 198 425 180 425C164 425 153 436.5 138 436.5C121 436.5 110 430 95 430Q86 430 64 432V347H0Z'
const ripples = {
  doves: 'M223 423Q226 426.5 233 424C248 418 264 419 279 422M310.5 424C339 408 343 423 359 423C369 423 377 418 388 418C401 418 409 427 418 421C425 416 410 409 409 415Q409 417.5 414 417',
  passengers: 'M199.5 417C222 415 240 435 254.5 424M345.5 421C360 428 371 416 387 416C401 416 411 427 422 421C429 417 419 411 405 415'
}
const ink = '#fff'
const words = (d, outlines, dx, dy) => {
  for (const word of outlines) path(d, word, ink, 0, dx, dy)
}

export const maru = (image) => ({ name, name2 = '', block = '', published = false }) => {
  const d = drawing(507, 438, .438)
  const people = image === 'passengers'
  const shift = people ? -0.6 : 0
  const dx = people ? -8 : -6
  const face = (outline, colour, stroke, y) => {
    path(d, outline, colour, stroke, published ? 0 : 507, y)
    if (!published) d.items.at(-1).stretch = -1
  }
  face(edge, '#233e93', 0, shift)
  face(ripples[image], '#00afe5', 2, 0)
  placeIcon(d, image, [published ? 1 : -1, 0, 0, 1, published ? dx : 507 - dx, people ? -17 : -14])

  // The last curl on the right extends below the illustration crop.
  if (people) face('M451 293.1Q462 298 471.8 293.4', '#00afe5', 2, 0)

  // Each edited field falls back independently to live, shaped type.
  if (name.toUpperCase() === 'KOMAGATA MARU PLACE') words(d, english, people ? 0.25 : -0.15, people ? 0 : 0.3)
  else center(d, fit(lettering(name.toUpperCase(), 'Tinos Bold', 25, .025), 466), 329, ink, 253.5)
  if (String(block) === '1914' && name2) words(d, year, 0, shift)
  else if (block) {
    const run = fit(lettering(String(block) + (name2 ? ':' : ''), 'Tinos Bold', 24), name2 ? 87 : 250)
    if (name2) put(d, run, 87, 373, ink)
    else center(d, run, 373, ink, 253.5)
  }
  if (name2.normalize('NFC') === 'ਗੁਰੂ ਨਾਨਕ ਜਹਾਜ਼'.normalize('NFC')) words(d, gurmukhi, block ? 0 : -46, shift)
  else if (name2) center(d, fit(punjabi(name2, 44), block ? 243 : 332), 378, ink, block ? 300 : 253.5)
  return d
}
