// Historical faces in 1,200 × 600 drawing units (the Sign Manual’s 12 × 6 grid).
// Brown follows BrandKit’s S13 and S18. Yellow approximates the photographed panels.
// Each function returns only the face. The assembly owns the backing and hardware.
import { PROVINCIAL_MARK } from '../../src/assets/markup.js'

const face = (ground, ink, content) =>
  `<rect width="1200" height="600" fill="${ground}"/>` +
  `<g fill="${ink}" font-family="HelveticaPofBC, Helvetica, Arial, sans-serif">${content}</g>`

// Fixed copy. Keep the line lengths even in a standalone export without the site font.
const line = (copy, x, y, size, width, weight = 700) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" textLength="${width}" lengthAdjust="spacingAndGlyphs">${copy}</text>`

export const provincialMark = (x, y, size) =>
  `<g transform="translate(${x} ${y}) scale(${size / PROVINCIAL_MARK.viewBox.width})">${PROVINCIAL_MARK.inner}</g>`

const rule = (y, height = 2) => `<rect data-part="divider" x="70" y="${y - height / 2}" width="1060" height="${height}"/>`

// Sign Manual p. 8, fig. 2. The radio-warning exemplar separates the province and ministry.
const signature = (y, ministryX) =>
  `<g data-part="signature" transform="translate(70 ${y})">` +
  provincialMark(0, 0, 66) +
  line('Province of', 78, 31, 18, 100) +
  line('British Columbia', 78, 48, 18, 147) +
  line('Ministry of Forests', ministryX - 70, 48, 46, 360, 400) +
  '</g>'

// From Xaxli’p Community Forest’s photograph, with the corners mapped to a 2:1 face.
// The photographed divider sits at about 491/600, just above the manual’s fifth grid line.
export const managedForest = () => face('#6b5b3d', '#fff',
  line('A Managed Forest', 67, 170, 121, 1056) +
  line('As part of the Ministry of Forests Intensive Forestry Program,', 69, 270, 31, 952) +
  line('much of this young forest has been thinned, leaving only selected', 68, 308, 31, 958) +
  line('best trees. Sunlight, nutrients and water are now readily available', 68, 346, 31, 957) +
  line('and the remaining trees will grow faster and increase in value.', 69, 384, 31, 907) +
  rule(491) + signature(505, 303)
)

// The onX photograph shows a two-line title. The capitalized creek name is a
// departure from the mixed-case Ranger Station example on p. 11 (S13).
export const putnamCreek = () => face('#6b5b3d', '#fff',
  '<g data-part="signature" text-anchor="middle">' +
  provincialMark(549, 31, 102) +
  line('Province of British Columbia', 600, 182, 46, 585) +
  line('Ministry of Forests', 600, 249, 69, 526, 400) +
  '</g>' + rule(300, 6) +
  '<g text-anchor="middle">' +
  line('PUTNAM CREEK', 600, 432, 92, 710) +
  line('Forest Service Road', 600, 522, 92, 858) +
  '</g>'
)

// RR-28 obscures the old frequency and part of the ministry name on this board.
// Retain the surviving label and reconstruct the signature under the plate.
export const putnamWarning = () => face('#ffce42', '#161616',
  line('Warning!', 62, 121, 112, 482) +
  line('Radio-assisted traffic control.', 60, 210, 69, 1044) +
  line('Drivers without 2-way radio please turn on', 60, 261, 49, 954) +
  line('headlights and follow radio-equipped vehicle.', 60, 308, 49, 1028) +
  line('Company road name:', 60, 374, 49, 488) +
  line('Putnam Creek', 574, 374, 49, 324) +
  line('Frequency', 60, 443, 49, 245) +
  line('in', 355, 443, 49, 42) +
  line('use:', 449, 443, 49, 99) +
  rule(480, 3) + signature(503, 329)
)

// Horizontal warning, p. 4 fig. 6. The reported Soo River divider is at 75%.
// Wording is illustrative, based on a Harrison East photograph from July 2011.
// Leave the unverified local radio details unfilled.
export const sooWarning = () => face('#ffce42', '#161616',
  line('Warning', 68, 137, 124, 494) +
  line('Radio communication system in use.', 70, 220, 50, 850, 400) +
  line('Drivers without 2-way radios turn on', 70, 278, 50, 850, 400) +
  line('headlights and proceed with extreme caution.', 69, 336, 50, 1058, 400) +
  line('Road name for radio use', 70, 388, 31, 344, 400) +
  line('Frequency', 70, 425, 31, 150, 400) +
  line('Company', 670, 425, 31, 140, 400) +
  rule(450, 3) + signature(492, 770)
)
