import { contour } from '../contours.mjs'
import { published } from './native.mjs'

async function paddle({ drawing: { native } }) {
  const words = published('paddle-bc-wordmark', 'paddle', {
    count: 11, grid: [900, 144], fit: [152.730555, 154.190918, 1.933276, 1.936423],
    colours: { '#00424f': '#0d4150', '#d99038': '#da9139' },
  })
  const line = await contour(native, (r,g,b,x,y,a) => y > 550 ? a / 255 : 0,
    { id: 'wild-and-wonderful-waterways', fill: '#176a7c', scale: 2, corner: .82, tolerance: .39 })
  return words + '\n' + line
}

function patch() {
  const type = (name, select, fit) => published('paddle-bc-wordmark', name, {
    count: 11, grid: [900, 144], select, fit, colours: { '#00424f': '#166a7c' },
  })
  const name = [
    '<path id="p" fill="#166a7c" d="M14.4 124L38 123.5C53.2 123.5 53.3 145 38.4 145L19.3 145.5V173.8L14.7 174.5ZM19.2 129L19.6 140.8L38.4 140.5C46.7 140.4 46.6 128.5 38 128.5Z"/>',
    type('a', i => i === 10, [9.772466, 123.013749, .363192, .36413]),
    type('dd', i => i === 8 || i === 9, [8.016629, 123.08314, .364957, .362768]),
    type('le', i => i === 1 || i === 2, [14.538555, 122.916133, .349792, .364112]),
    type('bc', i => i >= 3 && i <= 5, [7.723193, 122.865182, .354834, .365675]),
  ].join('\n')
  return `<path id="cloth" fill="#edf1e8" d="M0 71.5Q170 -71.5 340 71.5V180C340 270 265 344 170 344S0 270 0 180Z"/>
<path id="sky" fill="#edc257" d="M12.3 76.9L24.1 66.3L50.2 97H12.3ZM32.4 59.2C116.7 -9.1 245 0 328 76.9V97H65.2Z"/>
<path id="trees" fill="#299c77" d="M54.3 84L61.7 60.7L73.3 97H65.2ZM78 97L85 74.9L92.5 97ZM119.5 97L129 66L138.8 97ZM154.6 97L170.2 31.2L185.6 97ZM219.4 97L231.6 58.6L241.3 89.1L252.6 42.5L265.4 97ZM284.9 97L294.9 65.6L305.1 97Z"/>
${name}
<path id="water" fill="#79bfc0" d="M14.5 199.8H138.5L162.9 228.9L167.6 242H28.5Q18.8 224 14.5 199.8ZM153 199.8H325.5Q321 224 311.5 242H211.4L177.7 225Q174.6 224 172.2 221.2Z"/>
<path id="waves" fill="#166a7c" d="M25.5 237Q42.9 238.8 55.3 223Q83.5 252.5 112.2 223Q136.2 248.3 162.4 229L165.2 234.8C177.5 287 193 292.3 217.6 324.7C137.3 349.3 55.9 306.7 25.5 237ZM199.7 237.6Q216.3 236.8 226.7 223Q254.7 252.5 283.5 223Q298.2 239 314.5 237Q298.5 277.3 261.1 303.1C267.1 292.1 248.4 283.7 233.2 262.5Q218.5 246.2 199.7 237.6Z"/>`
}

async function marker({ drawing: { native }, id }) {
  const winery = id.endsWith('wr002')
  const ink = '#ba2e31'
  const width = winery ? 459 : 441
  const piece = (name, select, fit, grid) => published('bc-wine-route-burgundy-winery-2016', name, {
    count: 25, grid, fit, colours: { '#6d0020': ink }, select: i => i <= 1 || select(i),
  })
  const vine = piece('bunch', i => i >= 11, winery ?
    [2.650242, -8.866755, .504408, .505008] :
    [3.526634, -37.663121, .479263, .480006], [900, 1123])
  const top = winery ? 36 : 27.5, height = winery ? 78.25 : 64.2
  const bounds = winery ?
    [[46.8,123],[137.6,153.1],[172.3,223.1],[242.2,285.4],[304.45,349.6],[359.2,410.8]] :
    [[115.4,181.2],[195.7,208.7],[227.4,270.7],[289,327.1]]
  const lines = [[38.915,45.565],[46.682,47.969],[49.64,53.877],[55.485,59.14],[60.499,64.825],[65.245,69.839]]
  const letters = bounds.map(([left, right], index) => {
    // WR-002 has a square shoulder and a smaller upper counter on R.
    if (index === 4) return '<path id="square-r" fill="#ffffff" d="M304.45 114.2V36H331C345 36 349.5 41.9 349.5 52.8V59C349.5 67 346.4 70.3 339.3 72C346 74.1 348.1 78.3 348.1 86.7V104.5Q348.1 112 350.5 114.2H334.7Q333 112 333 104.8V87.2Q333 79.8 325 79.8H319.5V114.2ZM319.5 46.4V69.1H325.8Q333.8 69.1 333.8 61.2V54Q333.8 46.4 325.9 46.4Z"/>'
    const [x, xmax] = lines[index]
    const sx = (right - left) / (xmax - x)
    const sy = height / 6.718
    return piece('winery-' + index, i => i === index + 4,
      [left - sx * (x - 35.114), top - sy * (292.953 - 289.32), sx, sy])
  })
  if (!winery) {
    letters.push(await contour(native, (r, g, b, x, y) => x > 72 && x < 375 && y > 451 && y < 535 ? (g-46)/209 : 0,
      { id: 'route', scale: 3, fill: '#ffffff', corner: .74, tolerance: .65 }))
  }
  return `<rect id="edge" x=".4" y=".4" width="${width - .8}" height="550.2" rx="28.5" stroke="#231f20" stroke-width=".8" fill="#ffffff"/>
<rect id="red" x="9.7" y="9.7" width="${width - 19.4}" height="531.6" rx="18.5" fill="${ink}"/>
<rect id="white" x="${winery ? 71.5 : 70.7}" y="${winery ? 144.8 : 111}" width="${winery ? 316 : 299.6}" height="${winery ? 360 : 329.3}" rx="16.6" fill="#ffffff"/>
${vine}
${letters.join('\n')}`
}
const note = 'The thirteen round grapes and curling stem use the Winery guide’s outlines. The red panel and white frame follow the road marker drawing.'

export const wayfinding = {
  'paddle-bc-appendix-2024': {
    notes: 'All eleven main paths come from the Paddle BC website wordmark. The paddle shaft crosses the lettering.',
    fidelityNote: 'The separately drawn line reads WILD AND WONDERFUL WATERWAYS. The colours come from this printing.',
    body: paddle,
  },
  'paddle-bc-round-patch-2024': {
    notes: 'The patch uses the A, two Ds, L, E, B and C of the published wordmark. Its P has a closed bowl. The diagonal paddle passes through the water.',
    fidelityNote: 'The green peaks, scalloped waterline and cloth edge were compared with the standalone website patch.',
    body: patch,
  },
  'bc-wine-route-wr001': {
    notes: note,
    fidelityNote: 'The four original letters of WINE fit in a single line above the grapes. ROUTE follows the lower line of WR-001.',
    body: marker,
  },
  'bc-wine-route-wr002': {
    notes: note,
    fidelityNote: 'Five letters use the original guide outlines. The R has a squarer shoulder in WR-002. Its white panel extends farther down than on WR-001.',
    body: marker,
  },
}
