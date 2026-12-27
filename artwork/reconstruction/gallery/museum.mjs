import { contour } from '../contours.mjs'
import { part } from './guide-components.mjs'
import { place } from './layers.mjs'
import { capitals } from './lettering.mjs'

async function medallion({ drawing: { native } }) {
  // The PDF carries the medallion and its two circular legends as paths,
  // but composites a photograph of a leaf into the yellow disc.
  const maple = await contour(native, (r, g, b, x, y) =>
    x > 31 && x < 78 && y > 49 && y < 94 && (y < 87 || x < 63) ? Math.min((r-b)/65, (147-g)/120) : 0,
  { id: 'leaf', fill: '#8b1b29', scale: 10, corner: .98, dust: 110, tolerance: .59 })
  return [
    place(part('museum-title'), [-1139, -1437, 3]),
    '<path d="M25.5 74A29.9 29.9 0 0 1 84 70" fill="none" stroke="#cb890b" stroke-width=".68"/>',
    maple,
    '<path id="stem" fill="#8b1b29" d="M57.5 72.6L63.7 82.4L61.7 83.6L56.2 73Z"/>',
  ].join('\n')
}

async function blue({ drawing: { native } }) {
  const navy = '#005581'
  // Work in the original measured coordinates while sampling every pixel
  // in the higher-resolution guide. Keep the figures at their own resolution.
  const sx = native.info.width / 133, sy = native.info.height / 308
  async function trace(density, options) {
    const ink = await contour(native, (r, g, b, x, y) => density(r, g, b, x / sx, y / sy), options)
    return `<g transform="scale(${1 / sx} ${1 / sy})">${ink}</g>`
  }
  const sky = await trace(
    (r,g,b,x,y) => y > 36 && y < 95 && x < 62
      ? Math.min((g-85)/66,(r-10)/44) : 0,
    { id: 'pines', scale: 4, fill: '#8aabc3', tolerance: .56, dust: 105 })
  const figures = await trace(
    (r,g,b,x,y) => y > 40 && y < 164 && x < 126 && x > 32 && !(y > 88 && y < 129 && x > 61 && x < 91) ? (r-75)/160 : 0,
    { id: 'surveyor', scale: 4, fill: '#ffffff', tolerance: .48, dust: 100, corner: .91 })
  const leaf = await trace( (r,g,b,x,y) =>
    y > 170 && y < 210 && x > 64 && x < 107 ? (r-g)/125 : 0,
    { id: 'maple', scale: 4, fill: '#a62337', tolerance: .49 })
  const line = (text, y, h, bounds) => `<g aria-label="${text}">${capitals(text.replace(',', ''), y, h, bounds, 'arimo-700')}</g>`
  return `<g transform="scale(${sx} ${sy})">\n<rect width="133" height="308" fill="${navy}"/>
<path id="sky" fill="#1e77a1" d="M5.5 6.6H128V11C84 47.4 53.3 19.7 29 14Q17 11.3 5.5 17.1Z"/>
<path fill="#528bb5" d="M5.5 24C35 4.3 64 51 128 14V24C63 66 43 11 5.5 29Z"/>
${sky}
<path fill="#8aabc3" d="M5.4 36C39 17 75 59 128.2 16.1V23C81.5 67 44 27 5.4 45Z"/>
<path fill="#8aabc3" d="M5.5 44Q21 34 54 41.8L52 44L5.5 49ZM100 39L128 20V63L125 48L123 37L122.2 38L122.1 30L120 27L118.8 24L114 33L116 34L110 42L113.5 43L110 47Z"/>
<path id="spruce" fill="${navy}" d="M12 56L17.5 53L14 50L23 46.9L20 42L24.4 40.5L26.8 32L29.1 40.2L32.1 43L30.1 45L36.4 50L34 52.2L38.9 59L20 64ZM45 62L53 56L51 53.2L56.6 49L59.7 53L61 52L63 47L60.7 46L65.8 39L69.2 45.4L73 45L72 50L75 52L79 42L83 36.2L88 40.3L85 55L65 66ZM105 49L110.1 46L109 43L115 39L111 38L116.8 34.2L114.8 32L120 26L123.4 33.5L121.1 35.8L125.2 39L124.4 40.3L127 46L123 57Z"/>
<path id="tree-tops" fill="${navy}" d="M82 42L83 35L85 35L84 32L87 31L86 28L88 28L89 16L91 28L94 26L93 32L96 35L94 39L98 42Z"/>
<path id="star" fill="#f9ce4c" d="M48 9.4L52.7 16L62.8 15.1L57.2 21.4L61.9 30.9L53 27.6L46.2 33.5L46.8 24L39.4 20.6L47.1 17.7Z"/>
${figures}
<path id="instrument-stand" fill="#ffffff" d="M68 83L61 130L62.6 128L69 98L70 101L72.4 94L75.2 101L76.1 98L78.4 136L79.6 136L79.5 98L81.4 102L81 99L89.4 129L90.7 124L82.1 85Z"/>
<path id="struts" fill="#ffffff" d="M68 93L60.4 134L61.7 134ZM78 95L87.6 126H88.6ZM73.1 94L77 135.6H78.1Z"/>
<path id="snow" fill="#ffffff" d="M5.6 185.6Q57.8 142.8 127.8 147.5V303.2H5.6Z"/>
<path id="tripod" fill="${navy}" d="M67.4 96.4L60.4 151L57.1 153.4ZM78.3 100.5L80.9 146.5L78.1 146.9ZM69.5 152.1L76.6 150L79.8 154.3L73.1 157ZM73.9 159L80.6 156.8L85.1 168.7L78.1 170.7Z"/>
${leaf}
<g fill="${navy}">
${line('ALASKA', 214, 16, '23-37 39-50 53-66 69-79 81-93 96-110')}
${line('HIGHWAY', 236, 16.6, '14-29 32-36 39-53 56-71 74-93 92-107 106-120')}
${line('HOUSE', 258.2, 16.6, '29-44 47-63 66-80 83-93 95-105')}
<path d="M13.5 281H121.5V282.4H13.5Z"/>
${line('DAWSON CREEK, BC', 285.7, 7.4, '19-25 25.4-32 32-40.5 41-47 48-55 56-62 66.5-73 74-80 81-86 87-92 93-99 102-108 109-115')}
<path d="M98.6 291.4H100.3V293L99.4 294.6H98.6L99 293.1H98.6Z"/>
</g>\n</g>`
}

export const museums = {
  'alaska-highway-house-medallion-2013': {
    notes: 'The museum heading and the Dawson Creek Historic Mile 0 medallion use the lettering and outlines from the original page. A separate blue signature appears farther down.',
    fidelityNote: 'The red leaf is the only illustration rebuilt inside the disc. The published page shows its photographic texture.',
    body: medallion,
  },
  'alaska-highway-house-blue-2015': {
    notes: 'The whole image on page 31 supplies the gold star, blue border and all three lines of the name, including the A and H missing from the first crop.',
    fidelityNote: 'The fine tripod legs and background trees are approximate. The replacement Arimo Bold lettering includes the full Dawson Creek, BC line.',
    body: blue,
  },
  'dawson-creek-art-gallery-title-2015': {
    notes: 'The script title follows the lettering in the advertisement, with its connected letters, open loops and curved final y.',
    fidelityNote: 'The two page rules and small type below the gallery name remain in the printed source.',
    body: ({ drawing: { native } }) => contour(native,
      (r,g,b,x,y) => y > 67 && x < 465 ? 0 : (251 - r)/219,
      { id: 'script', fill: '#231f20', scale: 4, dust: 90, corner: .82, tolerance: .47 }),
  },
  'north-peace-museum-2015': {
    notes: 'The three lines read Fort St. John, North Peace and Museum, with a period after St.',
    fidelityNote: 'The letters follow the white ink above the street address. The shadow and photograph are visible in the advertisement.',
    body: ({ drawing: { native } }) => contour(native,
      (r,g,b) => (r-129)/119, { id: 'museum-name', fill: '#ffffff', scale: 6, dust: 90, corner: .85, tolerance: .54 }),
  },
}
