// Common features drawn once. Measurements refer to the individual register
// illustrations. Keep changes of tincture, shading and surrounding ornament.
import { decode, draw, hash, escapeXml } from './contours.mjs'
import { policeInscription } from './police-lettering.mjs'
import { fromMaster } from './arm-shares.mjs'
import { portMoody } from './port-moody.mjs'
import { mottoScroll } from './arm-scrolls.mjs'
import { simonFraser } from './fraser.mjs'
import { municipalDevice } from './municipal-devices.mjs'
import { conservation } from './conservation.mjs'

const repeat = (n, render) => Array.from({ length: n }, (_, i) => render(i)).join('\n')
const group = (id, transform, art) => '  <g id="' + id + '" transform="' + transform + '">\n' + art + '\n  </g>'

function hearts(x, y, scale, highlights) {
  // Chilliwack. The large badge has additional white brush highlights.
  const arc = 'M-9 -11C-29 -30 -47 -48 -39 -82C-55 -72 -72 -57 -84 -39C-56 -47 -30 -28 -9 -11Z' +
    'M-15 -87Q-6 -84 0 -74Q6 -84 15 -87Q0 -90 -15 -87Z'
  const gloss = '<path fill="#f8f9ee" d="M-29 -41C-46 -72 -35 -93 -14 -81C-35 -84 -36 -73 -29 -41ZM3 -71Q11 -91 24 -86Q12 -84 3 -71Z"/>'
  return group('four-hearts', 'translate(' + x + ' ' + y + ') scale(' + scale + ')',
    '<circle r="106" fill="#1d4b03" stroke="#101309" stroke-width="1.8"/>\n' +
    repeat(4, i => '<g transform="rotate(' + i * 90 + ')"><path fill="#fff" stroke="#141709" stroke-width="1.6" d="' +
      arc + '"/></g>') + (highlights ? '\n' + gloss +
      '<g transform="rotate(-90)">' + gloss + '</g>\n' +
      '<path fill="#f8f9ee" d="M-104 10Q-105 -87 -10 -104Q-102 -82 -104 10ZM-38 72Q-41 51 -4 8Q-37 52 -38 72Z' +
      'M10 -9Q46 -51 74 -37Q47 -46 10 -9Z"/>' : ''))
}

function chilliwackFlag() {
  return `  <g id="chilliwack-flag" stroke="#0c0b0a" stroke-width="2.4">
    <path fill="#1c4902" d="M29 20H376.5V223H29Z"/>
    <path fill="#fff" stroke="none" d="M30 23H373V26H33.5V220H30Z"/>
    <path fill="#ffffff" d="M137.1 20H180V69A57 57 0 0 1 213 100H376V142H214A57 57 0 0 1 180 175V223H137V174Q115 166 106 143H29V100H106Q114 80 137 69Z"/>
    <path fill="none" d="M18.2 241 16.4 20.3H29L28.7 240"/>
  </g>
` + hearts(159.4, 122, .471, false)
}

// The swan in Creston’s two blue flag fields. The two long-necked
// supporters in the full arms are in a different pose.
function swan(transform) {
  return group('swan', transform, `    <path fill="#c1c7d2" stroke="#533a36" stroke-width="3" stroke-linejoin="round" d="M155 144Q163 132 168 127C172 103 205 102 212 121C224 144 193 151 168 181C198 158 235 169 251 174Q274 187 281 185Q279 200 256 208L263 216Q238 211 200 214C179 217 157 218 152 198C146 173 178 156 194 138C200 133 195 123 190 128L183 133L176 133Z"/>
    <path fill="#fff" d="M167 187C175 158 235 166 264 184L251 188L264 192L240 194Q250 198 253 201Q231 190 216 198Q240 195 247 205Q227 201 195 207Q149 215 160 182Q169 162 192 149Q172 168 167 187Z"/>
    <path fill="#fff" d="M172 124C180 108 214 105 208 134C204 148 171 156 162 187Q175 170 198 176Q159 182 158 198C151 165 197 156 199 129Q197 118 188 127L181 133L175 132Z"/>
    <path fill="#252636" stroke="#533a36" stroke-width="2.1" d="M154 144 169 126 182 123 176 132Z"/>
    <path fill="none" stroke="#71646a" stroke-width="2.6" d="M164 189Q178 179 191 178M219 198Q237 193 259 208M248 190L273 185Q262 196 245 194"/>
    <path fill="#9aa4b5" d="M186 188Q203 177 225 181Q210 175 198 180L201 177ZM166 206Q180 210 217 206L183 213Z"/>
    <circle cx="179.5" cy="125.5" r="2.9" fill="#352c2b"/>`)
}

// University of the Fraser Valley. Use the badge’s coordinate system.
// The whole bird is fitted independently to the shield and the banner.
function hummingbird(transform) {
  return group('hummingbird', transform, `  <g stroke="#63352b" stroke-width="2.1" stroke-linejoin="round">
    <path fill="#ffab48" d="M145 78C166 37 197 34 177 62L175 78L157 96Z"/>
    <path fill="#ffdb38" d="M82 68Q84 64 117 65Q133 53 143 67L153 80L159 92C164 99 172 106 166 120C166 148 157 191 149 203Q144 202 149 181Q141 184 148 166Q139 167 148 153Q140 152 153 139Q126 117 124 91L113 72Q90 71 82 68Z"/>
    <path fill="#ffda34" d="M148 100Q185 60 203 53C214 48 218 57 207 68Q212 79 201 84Q203 95 190 96Q185 104 174 105Q172 112 161 116L154 108"/>
    </g>
    <path fill="#d6652c" d="M129 77Q139 64 151 88Q139 76 129 77ZM150 126L162 133L164 114L169 112L163 159L151 191L157 142L151 137Z"/>
    <path fill="#fff" d="M114 68Q133 52 147 76Q134 61 122 67ZM120 71L129 89Q131 120 155 137Q147 145 146 151Q147 143 151 139Q125 117 124 91L116 75Z
      M149 153L154 149Q147 161 145 165ZM149 168L156 161L146 181ZM158 171Q146 202 148 198Q146 186 158 171ZM152 100Q194 50 208 54Q189 60 152 100Z
      M149 74Q160 47 178 46Q164 53 149 74ZM85 67L111 67 115 70Z"/>
    <path fill="none" stroke="#63352b" stroke-width="2.3" d="M82 68Q85 70 113 72L124 91Q126 117 153 139Q140 152 148 153Q139 167 148 166Q141 184 149 181Q144 202 149 203M146 72Q129 52 113 65L82 67"/>
    <path stroke="#63352b" stroke-width="1.9" fill="none" d="M154 72L178 62M176 73Q196 72 208 67M172 85Q189 88 202 83M164 96Q179 101 191 96M161 105Q166 109 176 105M159 146L147 154M158 156L147 167M158 165L148 183M115 69L112 71"/>
    <circle fill="#ffffff" stroke="#67352c" stroke-width=".8" cx="125.5" cy="70.4" r="4"/>
    <circle fill="#211c26" cx="126.6" cy="70.7" r="2.3"/><circle fill="#ffffff" cx="125.4" cy="69.6" r=".8"/>`)
}

function canoe() {
  return `  <g id="stolo-canoe">
    <path fill="#39a347" stroke="#20221a" stroke-width="2.5" d="M10 180Q157 244 288 178L291 184L257 201L232 246Q145 258 59 248Z"/>
    <path fill="#ced52c" d="M18 185Q156 245 288 180L289 183Q158 253 24 192L61 247Z"/>
    <path fill="none" stroke="#276a34" stroke-width="1.1" d="M51 211Q140 240 248 209M57 217Q134 244 243 218M62 224Q135 246 233 225M76 237Q138 248 224 238"/>
  </g>`
}

// The College of New Caledonia badge. Each point and flame has a different
// bend or taper in the register. These measurements apply to both prints.
const sunPoints = [
  // Left base, tip, right base, end of highlight and shadow
  [[131, 89], [147.8, 7], [164, 89], [139, 81], [157, 81]],
  [[179, 98], [249.3, 49.1], [200, 118], [189, 102], [199, 112]],
  [[202, 135], [294.9, 148.5], [202, 163], [210, 141], [211, 157]],
  [[197, 174], [250.3, 252], [175, 196], [196, 184], [182, 196]],
  [[161, 201], [145.5, 298.4], [132, 201], [157, 207], [137, 205]],
  [[120, 196], [49.8, 248.7], [96, 177], [112, 199], [98, 183]],
  [[90, 162], [3.2, 147.6], [91, 133], [82, 157], [83, 139]],
  [[97, 113], [45.4, 44.2], [118, 94], [96, 107], [112, 96]]
]
const sunFlames = [
  ['M163 90Q163 75 171 66C162 42 197 45 191 17C209 42 198 50 187 62Q200 86 182 97Z',
    'M187 24C192 44 165 44 174 66L166 82L174 68Q171 54 183 45Q196 35 193 24Z',
    'M195 29Q201 50 183 61Q193 80 182 92Q196 84 185 62Q205 45 195 29Z'],
  ['M197 116Q204 106 227 106C235 87 268 100 273 84Q281 110 239 119Q232 134 208 137Z',
    'M204 117L227 111Q234 95 255 96Q266 96 270 90Q265 99 251 99Q234 99 229 113Z',
    'M210 133Q232 132 236 114Q262 112 271 98Q269 110 238 118Q230 134 210 135Z'],
  ['M207 160Q218 160 227 172C253 164 255 201 285 190C276 208 249 210 230 190Q211 194 198 181Z',
    'M210 164Q219 164 226 177C250 167 263 205 279 194C257 201 251 165 227 174Q221 165 210 164Z',
    'M204 178Q217 193 231 185Q256 211 279 195C268 206 248 206 230 189Q218 194 205 184Z'],
  ['M180 196Q192 204 190 225C208 230 194 266 210 277Q182 276 176 237Q156 229 159 201Z',
    'M163 206Q158 224 178 234Q181 253 193 265Q184 252 181 233Q161 221 163 206Z',
    'M181 201Q191 213 184 226C205 232 192 262 205 273C194 258 204 230 188 226Q191 207 181 201Z'],
  ['M132 203Q136 216 126 225C133 250 96 253 104 283C85 276 88 253 104 234Q99 209 117 197Z',
    'M113 205Q102 213 107 234C94 252 87 264 100 278Q92 260 110 234Q106 216 113 205Z',
    'M128 205Q137 216 121 225C131 245 98 253 101 276C97 253 129 250 124 225Q135 215 128 205Z'],
  ['M99 179Q93 188 81 189C71 208 35 191 29 214C18 178 52 182 65 174Q74 158 90 161Z',
    'M81 165Q74 169 67 177Q29 181 29 205C34 184 52 186 69 179Z',
    'M95 180L77 185C69 204 36 191 29 208Q40 199 57 199Q74 199 80 188L93 185Z'],
  ['M89 134Q77 132 70 126C37 134 46 97 16 104C21 88 44 85 60 103Q74 105 81 104Q92 104 99 112Z',
    'M21 100Q36 87 57 106Q61 109 81 106L59 106Q36 83 21 100Z',
    'M32 104C41 111 48 130 71 120L87 131L70 124Q50 129 32 104Z'],
  ['M115 94Q107 88 106 76C86 65 107 34 82 25C101 15 117 30 117 56Q134 61 134 85Z',
    'M87 26C106 37 90 64 109 74L112 86L109 71C94 58 107 37 87 26Z',
    'M102 26Q114 39 111 60Q127 61 132 80Q132 65 116 57Q115 34 102 26Z']
]

// The pale ink stays inside the contour. Painting the key line last keeps
// the very tip visible on both the white paper and the smaller blue flag.
function ray(id, d, light, shade) {
  return `<g id="${id}">
    <clipPath id="${id}-clip"><path d="${d}"/></clipPath>
    <g clip-path="url(#${id}-clip)">
      <path fill="#f8dc87" d="${d}"/>
      <path fill="#fff5d2" d="${light}"/>
      <path fill="#cf8615" d="${shade}"/>
    </g>
    <path fill="none" stroke="#353722" stroke-width="3.55" stroke-linejoin="round" d="${d}"/>
  </g>`
}

function sun(transform) {
  const points = sunPoints.map(([a, tip, b, light, shade], i) => {
    const inset = (p, f) => p.map((n, j) => +(n + f * (tip[j] - n)).toFixed(2))
    const innerTip = inset([148, 146], .91)
    return ray('points-' + (i + 1), `M${a}L${tip} ${b}Z`,
      `M${inset(a, .19)}L${innerTip} ${light}Z`, `M${inset(b, .08)}L${innerTip} ${shade}Z`)
  }).join('\n')
  const waves = sunFlames.map((spec, i) => ray('flames-' + (i + 1), ...spec)).join('\n')
  return group('sun-and-cross', transform, points + waves + `
    <ellipse cx="147.3" cy="144.3" rx="59.2" ry="59.6" fill="#f9dc83" stroke="#363414" stroke-width="4.4"/>
    <path fill="#edb643" d="M89.7 148C84 67 211 65 204.1 154C197 69 92 73 89.7 148Z"/>
    <path fill="#fff9e1" d="M120 100C89 121 91 165 121 187C93 162 97 124 120 100Z"/>` +
    cross('translate(148.6 144.7)'))
}
function cross(transform) {
  return '<g transform="' + transform + '"><path fill="#d8270a" stroke="#4a341a" stroke-width="2.8" d="M-5 -49H5V-40H16V-28H6V-15H16V-26H28V-15H36V-3H28V6H16V-3H8V31L0 48L-8 31V-3H-17V6H-28V-3H-35V-15H-28V-26H-17V-15H-6V-28H-16V-40H-5Z"/>' +
    '<path fill="#ff902e" d="M-3 -47H0V-36H-13V-38H-3ZM-4 -25H-2V-12L-31 -11V-13H-4ZM-6 0L-2 27L0 40L-6 29Z"/></g>'
}

// A precise ellipse in the source grid is also the clearance around an
// inserted group. It leaves the neighbouring objects in the illustration.
const ellipse = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1
const clear = (test, ink) => ({ data, info }) => {
  for (let k = 0; k < data.length; k += 4) {
    if (!test(k / 4 % info.width + .5, Math.floor(k / 4 / info.width) + .5)) continue
    if (ink) data.set(ink, k)
    else data[k + 3] = 0
  }
}

const blue = [52, 91, 206]
const green = [60, 178, 76]
const swanMask = ellipse(213.1, 166, 77.5, 80)
const birdMask = (a, b, sx, sy) => (x, y) => {
  const u = (x - a) / sx, v = (y - b) / sy
  if (sy > 1 && Math.abs(x - 202.8) > 116 - (y - 35) * .612) return false
  if (sy < 1 && (Math.abs(x - 245.5) > 67 - (y - 322) * .425 || y < 333)) return false
  return (u > 78 && u < 167 && v > 53 && v < 84) ||
    (u > 137 && u < 220 && v > 39 && v < 103) ||
    (u > 111 && u < 198 && v > 81 && v < 125) ||
    (u > 128 && u < 177 && v > 115 && v < 169) ||
    (u > 139 && u < 168 && v > 164 && v < 207)
}

const shieldBird = birdMask(134, 302.25, .752, .731)
const parts = {
  'cha-1690-badge-3': { full: hearts(150.6, 153.7, 1, true) },
  'cha-1690-flag-2': { full: chilliwackFlag() },
  'cha-1690-arms-1': {
    remove: clear(ellipse(231.6, 275.5, 45.2, 45), [255, 255, 255]),
    add: hearts(231.6, 275.5, .414, false)
  },
  'cha-1321-flag-3': {
    remove: clear(swanMask, blue), add: swan('translate(0 0)')
  },
  'cha-1321-flag-2': {
    remove: clear(ellipse(211, 174, 68, 68), blue),
    add: '<ellipse cx="211" cy="174" rx="70.2" ry="70.5" fill="#345bce" stroke="#1e2c4a" stroke-width="2.8"/>' +
      swan('translate(43 36) scale(.815 .82)')
  },
  'cha-2903-badge-3': { full: hummingbird('translate(0 0)') + '\n' + canoe() },
  'cha-2903-flag-2': {
    remove: clear(birdMask(42, -1, 1.057, 1.042), green),
    add: hummingbird('translate(42 -1) scale(1.057 1.042)')
  },
  'institution-ufv-full-arms-colour-2019-source': {
    // Use the large print. The smaller register and web versions fit that
    // complete drawing to their different grounds and margins below.
    remove: clear((x, y) => shieldBird(x * .749442 - 41.769, y * .749804 + 32.639), [53, 151, 68]),
    add: hummingbird('translate(234.533 359.575) scale(1.00341 .97492)')
  },
  'cha-616-badge-3': { full: sun('translate(0 0)') },
  'cha-616-flag-2': {
    remove: clear(ellipse(225, 138, 93, 95), [1, 59, 160]),
    add: sun('matrix(.6159 .01167 -.00759 .60224 135.91 43.47)')
  }
}

export async function drawArm(options) {
  const { id, source, title, note, settings } = options
  const component = options.master ? fromMaster(id, options.master)
    : parts[id] ?? municipalDevice(id) ?? simonFraser(id) ?? conservation(id) ?? mottoScroll(id) ?? policeInscription(id) ?? portMoody(id, options.motto)
  if (!component) return draw(options)
  if (component.full) {
    const { native, bytes, width, height } = await decode(source, {})
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height +
      '" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-labelledby="title desc">\n' +
      '  <title id="title">' + escapeXml(title) + ' · preliminary reconstruction</title>\n' +
      '  <desc id="desc">PofBC study based on the published image. ' + escapeXml(note) + '</desc>\n' +
      '  <g id="artwork" data-source="' + id + '" data-sha256="' + hash(bytes) + '">\n' +
      component.full + '\n  </g>\n</svg>\n'
    return { native, width, height, svg, colours: new Set(svg.match(/#[0-9a-f]{6}/gi)).size }
  }
  const drawing = await draw({ ...options, settings: {
    ...settings,
    isolate(image) {
      settings.isolate?.(image)
      component.remove(image)
    }
  } })
  drawing.svg = drawing.svg.replace('</svg>', component.add + '\n</svg>')
  return drawing
}
