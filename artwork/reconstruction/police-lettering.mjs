// The ring lettering and the scroll on the badge have separate optical
// centres. Angles are measured from twelve o’clock or (negative radius)
// six o’clock. Match each line to the register, including its word order.
import { openSync } from 'fontkit'

const bold = openSync(new URL('../pins/archive/fonts/tinos-700.woff2', import.meta.url))
const roman = openSync(new URL('../pins/archive/fonts/cinzel-700.woff2', import.meta.url))
const regular = openSync(new URL('../pins/archive/fonts/tinos-400.woff2', import.meta.url))
const deg = Math.PI / 180
const ink = hex => [1, 3, 5].map(n => parseInt(hex.slice(n, n + 2), 16))
const number = n => +n.toFixed(3)
const badges = {
  'cha-2209-badge-3': {
    paper: '#ffffff', ink: '#0f2878', font: bold,
    arcs: [
      ['HONOUR', 237.9, 295, 100.3, -155.4, -81.5, 20.4],
      ['INTEGRITY', 237.9, 295, 100.3, -69, 23.6, 20.5],
      ['COMMITMENT', 237.9, 295, 100.3, 36.2, 156.2, 20.5],
      ['BRITISH COLUMBIA SHERIFF SERVICE', 237.3, 1021.3, 533, -16.4, 16.35, 12.5]
    ]
  },
  'cha-357-badge-3': {
    paper: '#ffffff', ink: '#124a91', font: bold,
    arcs: [
      ['INTEGRITY', 245.4, 307.7, 129.9, -141.8, -65.5, 20.7],
      ['SERVICE', 245.4, 307.7, 129.9, -27.7, 28.1, 20.8],
      ['PROTECTION', 245.4, 307.7, 129.9, 55.4, 146.9, 20.7],
      ['CONSERVATION', 240, 1066, 512, -21.7, -2.8, 19.4],
      ['OFFICER', 240, 1066, 512, -1.2, 9.3, 19.4],
      ['SERVICE', 240, 1066, 512, 10.7, 22, 19.4]
    ]
  },
  'cha-2322-badge-2': {
    paper: '#ffffff', ink: '#174519', font: bold,
    arcs: [
      ['HONOUR', 243.3, 355.3, 128.1, -136, -61, 19.8],
      ['INTEGRITY', 243.3, 355.3, 129.4, -39.3, 39.3, 18.4],
      ['COURAGE', 243.3, 355.3, 128.1, 60.5, 138.5, 19.8],
      ['TRUST', 243.3, 355.3, -128.1, -26.4, 26.4, 19.8],
      ['DELTA POLICE DEPARTMENT', 244, 1122, 531.2, -18.4, 18.4, 19.4]
    ]
  },
  'cha-1394-badge-2': {
    paper: '#113912', ink: '#fffaf1', font: bold,
    arcs: [
      ['PERGITE', 246, 298.8, 121.3, -45, 45.7, 22],
      ['USQUE', 246, 299.4, -120.4, -35, 36, 22],
      ['NELSON POLICE', 246, 1295, 770.3, -11.65, 11.65, 22.5]
    ]
  },
  'cha-350-badge-2': {
    paper: '#ffffff', ink: '#ffffff', outline: '#472d26', weight: 2.32, font: bold,
    arcs: [
      ['COURAGE', 253, 284, 118.3, -159, -72, 19.8],
      ['INTEGRITY', 253, 284, 117.4, -34.5, 34.5, 18.6],
      ['SERVICE', 253, 284, 118.3, 74, 158, 19.8],
      ['PORT MOODY POLICE DEPARTMENT', 250.6, 1091, 590, -20.75, 20.75, 16.7]
    ]
  },
  'cha-3642-badge-3': {
    paper: '#163662', ink: '#fffdfa', font: roman,
    arcs: [
      ['SERVING', 245, 313, 129.5, -144, -50.5, 26.1],
      ['THE', 245, 313, 128.4, -21, 21, 23],
      ['PEOPLE', 245, 313, 129.5, 58.6, 141, 26.1],
      ['SAANICH POLICE', 245, 2210, 1667.5, -6.33, 6.33, 28]
    ]
  },
  'cha-2052-badge-3': {
    paper: '#075693', ink: '#d4a65d', outline: '#382a34', weight: 1.5, font: roman,
    arcs: [
      ['HONOUR', 245, 300.5, 128.2, -145, -64, 22.8],
      ['THROUGH', 245, 300.5, 128.2, -47, 47, 22.8],
      ['SERVICE', 245, 300.5, 128.2, 63.6, 146.5, 22.8],
      ['VICTORIA POLICE', 245, 1513, 969, -11.25, 11.25, 24.7]
    ]
  },
  'cha-2275-badge-2': {
    paper: '#101f6d', ink: '#d2ac66', font: regular,
    arcs: [
      ['SERVING', 244, 260.8, 92.6, -135, -71.5, 14.2],
      ['WITH', 244, 260.8, 92.6, -20.6, 20, 14],
      ['HONOUR', 244, 260.8, 92.6, 70.5, 136.8, 14.2],
      ['WEST VANCOUVER POLICE', 245, 59, -376, -22, 22.5, 14.3]
    ]
  },
  'cha-113-badge-1': {
    paper: '#ffffff', ink: '#0d0b83', font: bold,
    arcs: [
      ['SERVAMUS', 241.2, 306.8, 114.6, -85, 85, 22.5],
      ['VANCOUVER POLICE', 243, 240.2, -358.2, -34, 34, 28.1]
    ]
  }
}

// The corresponding flags distinguish the openings from the painted
// whites. Locate each enclosed gap on the *badge* so that the same path
// can be used on white paper and against the blue of the flag.
const openings = {
  'cha-2322-badge-2': [[191,86], [291,86], [225,263], [149,365], [340,365], [104,532], [377,534]],
  'cha-1394-badge-2': [[204,68], [281,68], [215,214], [155,310], [336,310], [117,495], [365,499]],
  'cha-350-badge-2': [[210,60], [295,60], [166,300], [342,300], [218,403], [121,481], [379,484]],
  'cha-3642-badge-3': [[222,64], [269,64], [151,341], [340,341]],
  'cha-2052-badge-3': [[201,70], [282,70], [209,209], [283,210], [150,320], [340,320], [170,507], [308,506], [130,467], [364,466]],
  'cha-2275-badge-2': [[208,82], [278,82], [211,193], [172,404], [209,411], [274,411], [316,405], [357,389], [131,394]]
}
function openBadge(id, { data, info: { width } }) {
  if (!openings[id]) return
  // Victoria's left petals meet the paper at a faint pencil line.
  const threshold = id === 'cha-2052-badge-3' ? 176 : 153
  for (const [x, y] of openings[id]) {
    const stack = [y * width + x]
    let n = 0
    while (stack.length) {
      const i = stack.pop()
      const p = i * 4
      if (!data[p + 3] || Math.min(data[p], data[p + 1], data[p + 2]) < threshold) continue
      data[p + 3] = 0
      n++
      stack.push(i - width, i + width, i - 1, i + 1)
    }
    if (!n || n > 2400) throw Error('Check opening ' + [id, x, y, n])
  }
}
function clearRing(id, image, spec) {
  const { info, data } = image
  openBadge(id, image)
  const paper = ink(spec.paper)
  for (const [, cx, cy, radius, from, to, height] of spec.arcs) {
    const sign = Math.sign(radius)
    const sheriff = id === 'cha-2209-badge-3'
    const port = id === 'cha-350-badge-2' && radius < 200
    const vpd = id === 'cha-113-badge-1'
    const service = id === 'cha-357-badge-3'
    const gap = sheriff ? (radius > 300 ? 9.45 : 14.7) : service ? (radius > 200 ? 16 : 13.35) : height / 2 + (spec.weight ?? 0) / 2 + 2.3
    const escape = 3 / Math.abs(radius) / deg
    for (let row = 0; row < info.height; row++) {
      for (let col = 0; col < info.width; col++) {
        const u = col + .5 - cx
        const v = cy - row - .5
        const distance = Math.sqrt(u * u + v * v)
        const angle = Math.atan2(u, sign * v) / deg
        if (port) {
          if (distance < 102 || distance > 130 || Math.abs(angle) > 160) continue
          if (from < -100 ? angle > -71 : from > 0 ? angle < 72 : Math.abs(angle) > 60) continue
        } else {
          if (vpd && radius < 0) {
            if (distance < 336.4 || distance > 378) continue
          } else if (Math.abs(distance - Math.abs(radius)) > gap) continue
          if (angle < from - escape || angle > to + escape) continue
        }
        const x = (row * info.width + col) * 4
        // The lettering in these upper rings flanks the projecting corners
        // of the shield, which meet the inner edge of the letter band.
        if (sheriff && row >= 224 && row < 330 && col >= 167 && col <= 308 && radius < 200) continue
        if (service && row < 235 && col >= 157 && col <= 336 && row >= 202.8 && row < 230) continue
        if (port && row < 249 && col > 168 && col < 341) {
          const dx = Math.abs(col - 255)
          if (row >= 181 + .62 * dx - .0069 * dx * dx) continue
        }
        if (id === 'cha-2322-badge-2' && row >= 259 && row <= 320 && col >= 148 && col < 342) continue
        if (vpd && row >= 217 && row <= 276 && col >= 150 && col < 330) continue
        if (id === 'cha-3642-badge-3' && row >= 194 && row < 259 && col >= 150 && col < 339) continue
        data.set(sheriff && radius > 300 ? [23, 42, 131] : paper, x)
        data[x + 3] = 255
      }
    }
  }
}

// The painted Vancouver lettering varies in both width and height. In
// particular the E and U turn along the two projecting sides of the shield.
const vancouver = [
  [[129,286,-80,20,21], [139.5,249,-61,17,17.7], [179.4,210.8,-32,24.1,18.8],
    [216,195.2,-12,30.3,19.4], [261,194.8,9.5,28,19.7], [301.4,209.3,32,29.1,19],
    [343.7,249.2,60,21,18.7], [353,285.6,80,20.8,21]],
  [[52.8,545,30.8,25,26.9], [75,557,27.4,24.5,27.5], [101.8,571,23.3,27.5,28],
    [128.4,581.3,18,23.2,27.5], [154.7,588.2,13.8,27,27.4], [185.4,593.4,9.8,26.8,27.9],
    [218,597,4.2,30,27.8], [249,598.2,-.8,22.5,28.4], [279.6,596.6,-5.5,30,28.1],
    [326.4,587.4,-13,21.7,27.8], [355.8,578,-18.4,26,28], [381.6,568.9,-22,21.8,27.6],
    [395.8,560.2,-25.8,10.4,27.7], [413.8,550.4,-28.8,21.8,28], [431.9,538.4,-32.8,20.9,27.7]]
]

function type(spec, [label, cx, cy, radius, from, to, height], row) {
  const sign = Math.sign(radius)
  const glyphs = Array.from(label, c => spec.font.glyphForCodePoint(c.codePointAt(0)))
  const spaces = glyphs.map((g, i) => g.advanceWidth + (label[i] === ' ' ? 60 : 35))
  const unit = (to - from) / spaces.reduce((a, b) => a + b, 0)
  let pos = from, index = 0
  const letters = glyphs.map((glyph, i) => {
    const delta = spaces[i] * unit
    let angle = pos + delta / 2
    pos += delta
    if (label[i] === ' ') return ''
    const { minX, minY, maxX, maxY } = glyph.bbox
    let width = Math.abs(radius) * delta * deg * ((maxX - minX) / spaces[i])
    let x = cx + Math.abs(radius) * Math.sin(angle * deg)
    let y = cy - radius * Math.cos(angle * deg)
    if (spec === badges['cha-113-badge-1']) {
      const coords = vancouver[row - 1][index++]
      x = coords[0]
      y = coords[1]
      angle = sign * coords[2]
      width = coords[3]
      height = coords[4]
    }
    const outline = glyph.path.mapPoints((a, b) => [
      width * ((a - minX) / (maxX - minX) - .5),
      height * (.5 - (b - minY) / (maxY - minY))
    ]).toSVG()
    return '    <path id="inscription-' + row + '-' + (i + 1) + '" transform="translate(' + number(x) + ' ' + number(y) +
      ') rotate(' + number(angle * sign) + ')" d="' + outline + '"/>'
  })
  const colour = spec === badges['cha-2209-badge-3'] && row === 4 ? '#e3bf60' : spec.ink
  const stroke = spec.outline ? ' paint-order="stroke" stroke-linejoin="round" stroke="' + spec.outline + '" stroke-width="' + spec.weight + '"' : ''
  // A blue offset impression sits behind the white outlined capitals.
  const shade = spec === badges['cha-350-badge-2']
    ? '  <g aria-hidden="true" transform="translate(1.4 1.7)" fill="#1e61b4" stroke="#1e61b4" stroke-width="3.3">' +
      letters.join('').replace(/ id="[^"]+"/g, '') + '</g>\n'
    : ''
  return shade + '  <g aria-label="' + label + '" fill="' + colour + '"' + stroke + '>\n' + letters.filter(Boolean).join('\n') + '\n  </g>'
}

// The tops of the shields stand proud of the text bands. Follow the
// visible outline from one shoulder to the other at these intersections.
const bands = {
  'cha-113-badge-1': `  <g id="upper-ring">
    <path fill="#ffffff" d="M114.5 309A126.7 126.7 0 0 1 367.9 309H344.2V292Q340 256 328 248L328 217Q310 227 280 226Q242 193 201 226Q175 228 151 218V257Q140 274 139 309Z"/>
    <path fill="none" stroke="#0b0d7c" stroke-width="5.5" d="M180 223Q240 188 303 223"/>
    <path fill="none" stroke="#1e1823" stroke-width="2" d="M152 247 151 218Q188 235 223 218L241 205L260 218Q291 235 328 217V249"/>
  </g>`,
  'cha-350-badge-2': `  <g id="upper-ring">
    <path fill="#ffffff" d="M138 221A132.5 132.5 0 0 1 368.5 221L345 230L339 189Q301 211 255 185Q209 213 171 189L168 228Z"/>
    <path fill="none" stroke="#2164b0" stroke-width="6.6" d="M145 218A128.5 128.5 0 0 1 362 218"/>
    <path fill="none" stroke="#35262a" stroke-width="1.6" d="M202 201Q260 166 306 201Q276 202 255 186Q237 201 202 201Z"/>
    <path fill="none" stroke="#1b1a21" stroke-width="4.8" stroke-linejoin="round" d="M171 226V189Q214 218 255 186Q292 218 339 189V226L339 241M171 229V242"/>
    <path fill="#ffffff" stroke="#36242b" stroke-width="1.7" d="M129 247L153 254Q155 240 165 229L143 216Q133 228 129 247ZM361 216Q372 230 377 245L354 252Q350 239 343 230Z"/>
  </g>`,
  'cha-2322-badge-2': `  <path fill="none" stroke="#0e100a" stroke-width="4.2" d="M150 283V261Q200 279 245 261Q292 282 338 261V283"/>`,
  'cha-3642-badge-3': `  <path fill="#163662" d="M157 198Q241 144 333 198Q288 222 245 193Q205 224 157 198Z"/>`
}

export function policeInscription(id) {
  const spec = badges[id]
  if (!spec) return
  return { remove: image => clearRing(id, image, spec), add: (bands[id] ?? '') + spec.arcs.map((arc, i) => type(spec, arc, i + 1)).join('\n') }
}
