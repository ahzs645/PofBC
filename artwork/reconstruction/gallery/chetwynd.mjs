import { contour, draw } from '../contours.mjs'
import { removePaper } from '../arm-fits.mjs'
import { inscribe } from './type-on-curve.mjs'

const motto = () => inscribe('SUCCESS THROUGH EFFORT', [
  [332,556.6,19,7.4,10.6], [341.4,558.2,3,9.7,10.4], [351.8,557.7,-7,9.3,10.1],
  [362.3,555.1,-14,9.3,10.3], [372.6,553.1,-12,8.6,10.2], [381.3,551,-13,7.2,10.4], [389.8,548.9,-15,7.2,10.3],
  [401.2,546.5,-11,9.5,10.3], [413.6,545.2,-8,11,10.2], [424.9,543.6,-5,10.4,10.2],
  [435.6,542.8,-2,10.5,10.4], [447.2,543.4,5,10.6,10.2], [458.8,544.7,7,10.5,10.4], [470.6,546,8,11,10.2],
  [484.6,548.5,10,8.7,10.3], [494.7,550.4,10,8.7,10.3], [504,552.6,11,8.7,10.3],
  [514,554.2,10,10.6,10.4], [525,556.2,10,10.3,10.2], [535.2,557.7,8,9.1,10.2],
], { id: 'motto', fill: '#15202a' })

// The title and name have enough resolution to keep the district’s own
// letter shapes, including the Y and N that touch at the serifs.
async function headings(native, top) {
  return contour(native, (r, g, b, x, y) => {
    const arch = y < 265 && (x < 280 || x > 611 || y < 190)
    return (top ? arch : y > 590) ? (253 - g) / 216 : 0
  }, { id: top ? 'district-of' : 'chetwynd', fill: '#232323', scale: 3, tolerance: .42, corner: .85,
    component: ({ area }) => area > 100 })
}

const inks = ['#232831', '#ffffff', '#c3c4c6', '#798186', '#bde5f5', '#256b40', '#0c9855',
  '#e48b42', '#f9d437', '#c99d48', '#008dcc', '#753f27', '#a05a30', '#b0925e', '#d2b17a',
  '#8a6936', '#ffcf41', '#eca968']
const region = (x, y) => {
  if (y < 210 || y >= 588 || (y <= 265 && (x < 280 || x > 611))) return ''
  if (y >= 419 && x < (y < 442 ? 279 : y < 461 ? 290 : 316)) return 'locomotive'
  if (y >= 423 && x > (y < 443 ? 585 : y < 453 ? 565 : 552)) return 'logging-truck'
  if (y < 466 && x < (y < 351 ? 344 : 351)) return 'left-supporter'
  if (y < 454 && x > (y < 340 ? 532 : 521)) return 'right-supporter'
  if (y < 354 && x > 340 && x < 530 && y < 351 - Math.max(0, 16 - Math.abs(x - 435) * .48)) return 'evergreens-and-sun'
  return 'shield-and-scroll'
}

async function part(ref, name) {
  const isolate = native => {
    const { data, info: { width, height } } = native
    removePaper(native, [[336,392], [315,414], [558,412], [541,428]])
    for (let y = 0, i = 0; y < height; y++) for (let x = 0; x < width; x++, i += 4) {
      if (region(x, y) !== name) {
        data[i + 3] = 0
        continue
      }
      if (y > 524 && x > 310 && x < 556) {
        const line = 550.5 + 7.6 * Math.cos((x - 338) * .032)
        if ((x > 322 && x < 543 && Math.abs(line - y) < 8.7) ||
          (data[i + 2] > data[i] + 21 && data[i + 2] > 160 && data[i + 1] > 146)) {
          data[i] = 189
          data[i + 1] = 229
          data[i + 2] = 245
        }
      }
      if (x > 451 && x < 499 && y >= 360 && y < 421 &&
        data[i] - data[i + 2] > 55 && data[i] > 151) {
        data[i] = 255
        data[i + 1] = 207
        data[i + 2] = 65
      }
      // Keep line and paper separations on the radiator, engine and wheels.
      if ((name === 'locomotive' || name === 'logging-truck') &&
        Math.abs(data[i] - data[i + 2]) < 38 && data[i + 3] > 100) {
        const value = Math.min(250, Math.max(37, 126 + 1.8 * (data[i + 1] - 129)))
        data[i] = data[i + 1] = data[i + 2] = value
      }
    }
  }
  const { svg } = await draw({ ...ref, note: name, settings: {
    inks, isolate, size: 2631, neutral: 22, dust: 14, corner: .92, tolerance: .55,
  } })
  return svg.slice(svg.indexOf('<g id="artwork"'), svg.lastIndexOf('</g>') + 4)
    .replace('id="artwork"', `id="${name}"`).replaceAll('id="ink-', `id="${name}-ink-`)
}

export const chetwynd = {
  'source-recovered-municipal-chetwynd-website-logo': {
    notes: 'The district upload shows different antlers on either side of the shield. The steam engine is on the left, the logging truck on the right. The scroll reads SUCCESS THROUGH EFFORT.',
    fidelityNote: 'The curved title and town name follow the original outlines. Tinos Bold approximates the small motto. Grille bars, wheels, fur, trees, antler edges and the wheat binding are simplified.',
    async body(ref) {
      const layers = [await headings(ref.drawing.native, true), await headings(ref.drawing.native, false)]
      for (const name of ['evergreens-and-sun', 'left-supporter', 'right-supporter', 'shield-and-scroll', 'locomotive', 'logging-truck']) {
        layers.push(await part(ref, name))
      }
      const features = `<g id="supporter-detail" fill="#211b19">
        <path d="M282.3 315Q285.8 311 289.5 315Q286.3 318.4 282.3 315Z M576.4 302Q579.3 298.5 581.9 301.8Q579.1 304.3 576.4 302Z"/>
        <circle cx="285" cy="314.9" r=".76" fill="#fff"/>
        <circle cx="579.3" cy="301.8" r=".68" fill="#fff"/>
        <path d="M270 322.2Q283 332.2 293.2 324 M560.8 316.1Q576.6 326.9 587.9 313.7" stroke="#44291f" stroke-width=".95" fill="none"/>
      </g>`
      return [...layers, features, motto()].join('\n')
    },
  },
}
