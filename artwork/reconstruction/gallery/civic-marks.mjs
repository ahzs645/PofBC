import { contour } from '../contours.mjs'
import { published } from './native.mjs'

const website = place => 'source-recovered-municipal-' + place + '-website-logo'
export const civicMarks = {
  [website('alert-bay')]: {
    notes: 'The whale and the three lines beneath it use the 42 outlines from the village’s active transportation plan. The larger brush lettering follows the website header.',
    fidelityNote: 'The published emblem is printed in black here. The brush edges and the gap between the two parts are fitted to the header.',
    async body({ drawing: { native } }) {
      const scale = native.info.width / 2500
      const whale = published('municipal-alert-bay-active-transportation-plan-2024-logo', 'village-emblem', {
        grid: [570, 670], fit: [-1.04, -.938, 1.009622, 1.008721], count: 42,
        colours: { '#333333': '#000000' },
      })
      const name = await contour(native, (r, g, b, x, y, a) => x > 640 * scale ? a / 255 : 0,
        { id: 'brush-lettering', fill: '#000000', scale: 2, dust: 40, tolerance: .85 })
      return `<g transform="scale(${scale})">${whale}</g>\n${name}`
    },
  },
  [website('chase')]: {
    notes: 'The village’s annual report supplies the seal on page 1 and both lines of lettering on page 66. The website sets CHASE BC larger in proportion to A Shuswap Experience.',
    fidelityNote: 'The seal and each line of lettering are positioned independently to match the website header. The printed paths retain their original colours.',
    body({ drawing }) {
      const seal = published('municipal-chase-annual-report-2024-civic-seal', 'civic-seal', {
        grid: [600, 600], fit: [-2.23, -2.29, .996937, .997268], count: 214,
      })
      const top = [0, 1, 3, 4, 6, 7, 8]
      const line = (id, fit, upper) => published('municipal-chase-annual-report-2024-white-wordmark', id, {
        grid: [1200, 338], count: 13, fit, select: i => top.includes(i) === upper,
      })
      const signature = [seal, line('chase-bc', [660.132, 30.518, 1.7505, 1.731772], true),
        line('a-shuswap-experience', [651.664, 46.926, 1.596939, 1.598564], false)].join('\n')
      return `<g transform="scale(${drawing.width / 2560})">${signature}</g>`
    },
  },
  [website('coldstream')]: {
    notes: 'The towered crown, shield, lake, mountains and NULLI SECUNDUS scroll come from the second page of the Central Coldstream neighbourhood plan. The website places the district name to the right.',
    fidelityNote: 'The 2024 report confirms the ribbon lettering. The two lines beside the shield follow the small web image, with approximate letter edges.',
    async body({ drawing: { native } }) {
      const arms = published('municipal-coldstream-neighbourhood-plan-2011-stacked', 'shield-and-scroll', {
        grid: [360, 442], fit: [-.503, -12.942, .24654, .236636], count: 107,
        select: i => (i >= 11 && i <= 93) || i === 104 || i === 105,
        colours: { '#221f20': '#151518', '#39c2d2': '#7bc2e2', '#55c5d0': '#7bc2e2' },
      })
      const letters = await contour(native, (r, g, b, x, y, a) => x > 93 ? a / 255 : 0,
        { id: 'district-name', fill: '#000000', scale: 10, corner: .9, tolerance: .75 })
      return arms + '\n' + letters
    },
  },
  [website('gibsons')]: {
    notes: 'The town’s annual report supplies the ring, white lettering and salmon. The teal border and black fish follow the website file.',
    fidelityNote: 'The print has a white outer edge. The website has a second white rule inside the name. The two inks, the inner rule and the fit follow the web image.',
    body: ({ drawing }) => `<g transform="scale(${drawing.width / 512})">\n` + published('municipal-gibsons-annual-report-salmon-seal', 'salmon-seal', {
      grid: [512, 523], fit: [-3.63, -3.42, 1.01505, .9921], count: 31,
      colours: { '#231f20': '#000000' },
      adapt(doc, paths) {
        paths[0].setAttribute('fill', '#003b49')
        paths[1].parentNode.removeChild(paths[1])
      },
    }) + '\n<circle id="inner-rule" cx="256" cy="256" r="178.75" fill="none" stroke="#ffffff" stroke-width="2"/>\n</g>',
  },
}
