// Each entry returns one independent face. The assembly supplies the bolts and posts.
import { CURRENT_MARK } from '../../src/assets/currentMark.js'
import { managedForest, putnamCreek, provincialMark, putnamWarning, sooWarning } from './legacy.js'
import { channelPlate, combined, procedure } from './modern.js'

const line = (text, y, width, size, x = 600, fill = '#161616', weight = 700) =>
  `<text x="${x}" y="${y}" fill="${fill}" font-weight="${weight}" text-anchor="middle" textLength="${width}" font-size="${size}">${text}</text>`
const rect = (w, h, fill, x = 0, y = 0, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const white = '#fff'
const gold = '#ffce42'
const blue = '#12356e'
const brown = '#493930'

// Recompose the horizontal signature with the site's own sunrise and wordmark paths.
const sunrise = (x, y, scale) => {
  const colours = { sun: '#fcb927', mountains: '#4984bd', knockout: white, wordmark: white }
  return `<g transform="translate(${x} ${y}) scale(${scale})">` +
    CURRENT_MARK.en.shapes.map(({ role, d }) =>
      `<path transform="${role === 'wordmark' ? 'translate(39 -15) scale(1.25)' : ''}" fill="${colours[role]}" fill-rule="evenodd" d="${d}"/>`
    ).join('') + '</g>'
}

const brownName = (road) => rect(1200, 600, white) + rect(1182, 582, brown, 9, 9) +
  line(road, 235, road.length * 56, 109, 87 + road.length * 28, white) +
  line('Forest Service Road', 340, 1030, 108, 600, white) +
  rect(1100, 4, white, 50, 469) + sunrise(60, 495, 3.4) +
  line('Ministry of Forests and Range', 547, 675, 52, 707, white, 400)

const vernon = () => rect(1200, 600, gold) +
  line('FOREST SERVICE ROAD NOT REGULARLY', 92, 1060, 73) +
  line('MAINTAINED. UNMARKED HAZARDS MAY', 180, 1050, 73) +
  line('BE AHEAD. USE EXTREME CAUTION.', 270, 995, 73, 562) +
  rect(586, 4, '#171717', 476, 283) + line('REPORT HAZARDS TO:', 360, 557, 68, 350) +
  line('VERNON FOREST DISTRICT', 456, 820, 78, 480) + line('558-1700', 551, 408, 91, 480) +
  `<g fill="#171717">${provincialMark(940, 350, 190)}</g>`

const change = () => {
  const wine = '#862630'
  return rect(1200, 600, wine) + rect(1172, 127, white, 14, 14) +
    line('NOTICE', 119, 487, 120, 600, wine) +
    line('Harrison East FSR Channel Change', 240, 1130, 76, 600, white) +
    line('Use RR-18 starting January 15, 2018', 326, 1130, 76, 600, white)
}
const radio = (x, handheld) => `<g transform="translate(${x} 325)" fill="${blue}">
  <rect width="195" height="195" rx="17" fill="white" stroke="${blue}" stroke-width="5"/>
  ${handheld
    ? '<rect x="65" y="86" width="65" height="85" rx="8"/><path d="M112 90V18h9v72z"/><path d="M75 105h45v18H75zm2 29h6v24h-6zm12 0h6v24h-6zm12 0h6v24h-6z" fill="white"/>'
    : '<rect x="23" y="84" width="100" height="55" rx="9"/><rect x="37" y="98" width="41" height="23" fill="white"/><circle cx="102" cy="110" r="12" fill="white"/><path d="M115 117C206 181 204 56 140 50" fill="none" stroke="#12356e" stroke-width="8"/><rect x="117" y="25" width="41" height="48" rx="10"/>'}
</g>`

const notice = () => rect(1100, 1100, white) + rect(1056, 265, '#ce242b', 22, 22) +
  line('NOTICE', 240, 954, 242, 550, white) + rect(1056, 595, '#f9ae26', 22, 300) +
  line('USE OF 2-WAY RADIO SYSTEMS REQUIRED', 366, 1008, 54, 550, '#9d230e') +
  `<g transform="translate(0 72)">${radio(338, true)}${radio(567, false)}</g>` +
  line('All road users must announce the', 652, 680, 43, 550, blue, 400) +
  line('road and position in accordance with', 699, 752, 43, 550, blue, 400) +
  line('road markers posted', 744, 390, 43, 550, blue, 400) +
  line('RESOURCE ROAD CHANNEL RR-9', 812, 939, 60, 550, '#a1220a') +
  line('FREQUENCY 150.365MHz', 873, 714, 60, 550, '#a1220a') +
  rect(1056, 167, blue, 22, 911) + sunrise(60, 960, 3.5) +
  line('District Manager', 986, 207, 27, 938, white) +
  line('Okanagan Shuswap Natural Resource District', 1022, 522, 26, 781, white)

export const faces = {
  'managed-forest': { information: managedForest },
  'putnam-creek': {
    name: putnamCreek, warning: putnamWarning, vernon,
    channel: () => channelPlate({ channel: 'RR-28' }),
    stake: () => rect(380, 144, '#805b47') + line('55     6', 61, 249, 55, 190, white, 400) +
      line('2  3  3  1', 127, 300, 56, 190, white, 400)
  },
  'soo-river': {
    name: () => brownName('Soo River'), warning: sooWarning,
    channel: () => channelPlate({ channel: 'RR-12' })
  },
  'mabel-lake': { entry: () => combined({ name: 'MABEL LAKE FSR', channel: 'RR-24', call: 'MABEL LAKE-0Km-UP' }) },
  'harrison-east': {
    change,
    name: () => rect(1200, 600, '#ecaa30', 0, 0, 38) + rect(1200, 221, blue, 0, 379, 38) +
      rect(1200, 50, blue, 0, 385) + rect(1200, 15, white, 0, 370) +
      line('Harrison East', 162, 716, 110, 470) + line('Forest Service Road', 288, 978, 108) + sunrise(96, 445, 4.3),
    channel: () => channelPlate({ channel: 'RR - 18', width: 1200, height: 238, variant: 'single' }),
    call: () => procedure({ call: 'Harrison East -70 km -DOWN' })
  },
  gorge: { entry: () => combined({ name: 'GORGE FSR', channel: 'RR-9', call: 'GORGE-0Km-UP' }), notice },
  'harrison-zero': {
    name: () => brownName('Harrison East'),
    zero: () => rect(470, 440, gold, 0, 0, 33) + line('0', 258, 155, 297, 195) +
      line('KM', 182, 100, 85, 361) + '<path fill="#302b23" d="M0 395L235 251 470 395V440L235 383 0 440Z"/>' +
      line('UP', 374, 113, 74, 235, white),
    warning: () => sooWarning().replace('radios turn on', 'radio please turn on') +
      line('152.090', 425, 118, 31, 286) + line('TOLSON', 425, 125, 31, 895)
  }
}
