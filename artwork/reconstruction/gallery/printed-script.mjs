import { capitals } from './lettering.mjs'
import { contour } from '../contours.mjs'

// Isolate the ink on the printed sheet. These are edge measurements in the
// selected reference rectangles. Photographs and adjoining captions stay out.
function single(id, fill, measure, notes, fidelityNote, options, caption) {
  return {
    notes, fidelityNote,
    async body({ drawing: { native } }) {
      const lettering = await contour(native, measure, { id, fill, ...options })
      return caption ? lettering + '\n<g fill="' + fill + '">' + caption() + '</g>' : lettering
    }
  }
}

function travel(upper, lower, notes, fidelityNote, yellow = '#ffca05') {
  return {
    notes, fidelityNote,
    async body({ drawing: { native } }) {
      const a = await contour(native, upper, { id: 'headline', fill: '#ffffff', corner: .7 })
      const b = await contour(native, lower, { id: 'caption', fill: yellow, corner: .7 })
      return a + '\n' + b
    }
  }
}

export const script = {
  'bcer-script-wordmark-1915': single('electric', '#171619',
    (r, g) => (192 - g) / 169,
    'The loops in B.C. Electric, the two stops, the returning stroke joining the capitals and the short crossbar on the t follow the printed advertisement.',
    'The ink in the print spreads at several joins. The outline leaves the small white counter in the E open.',
    { tolerance: .85, dust: 75, corner: 1.15 }),
  'hawkair-script-2015': single('hawkair', '#003767',
    (r, g) => (165 - g) / 111,
    'The descending stroke of the H continues directly into the full underline. The hooked k and separate dot follow the guide.',
    'This isolates the blue script. The pale drawing underneath it is part of the printed ground.',
    { tolerance: .7, dust: 56 }),
  'visit-robson-valley-2015': single('robson', '#c5282b',
    (r, g, b, x, y) => x > 698 || y < 4 ? 0 : (.53 * r - g + 135) / 200,
    'The Robson Valley lettering follows the hand and the punctuation on the postcard, including the low loop on the R and the detached dot.',
    'The card frame, mountain photograph and address are separate from the red line of lettering.'),
  'visit-masset-script-2013': single('masset', '#09080c',
    (r, g, b, x, y) => (x > 198 && y > 108) || (x > 136 && y > 132) || (x > 451 && y > 74) ? 0 : (219 - g) / 209,
    'The two sloping words and the smaller HAIDA GWAII and QUEEN CHARLOTTE ISLANDS lines follow the print, including the sweeping initial M.',
    'The caption uses the historical wording visible in this edition. Its small serifs are approximated with outlined Tinos Bold.',
    { dust: 25, tolerance: .6 }, () =>
      capitals('HAIDA GWAII', 112.4, 14.8, '228-244 244-260 260-267 268-283 283-298 303-319 320-340 341-357 356-364 364-372') +
      capitals('QUEEN CHARLOTTE ISLANDS', 136.9, 14.8, '145-161 162-176 177-190 191-204 205-219 225-240 241-257 257-272 272-288 288-301 301-317 318-331 332-345 346-359 365-372 373-385 385-398 399-414 414-429 429-444 445-456')),
  'cassiar-cannery-historic-resort-2015': single('cannery', '#574437',
    (r, g, b, x, y) => y > 66 ? 0 : (217 - g) / 148,
    'Both large Cs, the angled terminal of each R, the rule and the line WHERE HISTORY AND NATURE MEET follow the guide.',
    'The small capitals below the rule are fitted outlines in Cinzel Bold.',
    { corner: .8 }, () => '<g transform="translate(-7 -37)">' +
      capitals('WHERE HISTORY AND NATURE MEET', 108, 14, '70-92 95-109 112-122 125-139 140-149 158-172 176-182 184-193 194-208 209-225 227-242 240-254 259-274 274-291 293-308 317-333 333-348 348-362 362-377 379-394 394-403 411-430 432-442 445-454 454-468', 'cinzel-700') + '</g>'),
  'bulkley-nechako-map-pin-callout-2015': travel(
    (r, g, b, x, y) => y < 134 ? (r - 13) / 242 : 0,
    (r, g, b, x, y) => y > 140 && y < 175 ? (r - 2) / 253 : 0,
    'Both lines of white type keep the leading hash sign. The gold caption reads IN THE HEART OF BC!',
    'The photograph and the address below the caption are outside this callout.'),
  'bulkley-nechako-picture-it-2015': travel(
    (r, g, b, x, y) => y >= 52 && y < 174 && !(x > 67 && x < 113 && y < 75) && b > 180 ? (r - 1) / 254 : 0,
    (r, g, b, x, y) => (x > 18 && x < 141 && y < 53) || (x > 67 && x < 113 && y < 75) || (x > 363 && y > 177)
      ? (r - b + 121) / 371 : 0,
    'The yellow WELCOME and the small TO THE above the u are set separately. The hyphen, the descending y and PICTURE IT! follow the same advertisement.',
    'The map labels and the shadow behind the main white line are omitted.'),
  'alaska-highway-house-journey-2015': travel(
    (r, g, b, x, y) => y > 77 && y < 161 ? (Math.min(r, g, b) - (x + 5 * y > 1160 ? 222 : 140)) / (x + 5 * y > 1160 ? 33 : 115) : 0,
    (r, g, b, x, y) => y < 72 && x < 563 ? (g - b + (r - b) / 2 - 9) / 340 : 0,
    'The lower-case invitation and the rounded white capitals of JOURNEY HERE follow the campaign page.',
    'The diagonal change of background crosses the last four letters. The white edges there are less distinct.',
    '#ffde00'),
  'stewart-cassiar-red-2015': {
    notes: 'The two rows of slab capitals and lower-case letters keep the printed red edge and the second thin white line in the offset shadow.',
    fidelityNote: 'The drawing isolates the two-line name. The surrounding travel slogans and Highway 37 ribbon are visible on the full page.',
    async body({ drawing: { native } }) {
      const red = await contour(native, (r, g, b) => (r - 83) / 158, { id: 'red-offset', fill: '#f15635', corner: .65 })
      const white = await contour(native, (r, g, b) => (g - 88) / 166, { id: 'white-face', fill: '#ffffff', corner: .67, dust: 5 })
      return red + '\n' + white
    }
  }
}
