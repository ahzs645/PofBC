import { contour } from '../contours.mjs'
import { inscribe } from './type-on-curve.mjs'

// The annual report crops the line of small type. Use the width of each
// impression for the fitted lettering and keep the ridges in their own frame.
async function coast({ drawing: { native } }) {
  const short = native.info.width === 210 && native.info.height === 160
  const capitals = [
    [23, 37], [48, 64], [75, 90], [100, 106], [118, 131], [142, 158], [170, 187],
    [0, 15], [25, 43], [54, 61], [72, 85], [96, 110], [121, 137], [148, 163], [173, 180], [191, 210],
    [49, 63], [74, 90], [100, 117], [127, 137], [146, 161],
  ]
  const serif = short ? inscribe('CARIBOO CHILCOTIN COAST', capitals.map(([l, r], i) =>
    [(l + r) / 2, i < 7 ? 88.1 : i < 16 ? 113.6 : 139, 0, r - l - .36, 16.34]),
    { id: 'cariboo-chilcotin-coast', type: 'tinos-400', fill: '#000000' })
    : await contour(native, (r, g, b, x, y, a) => y > 210 && y < 382 ? (255 - r) * a / 65025 : 0,
      { id: 'cariboo-chilcotin-coast', fill: '#000000', scale: 6, corner: .85, dust: 15, tolerance: .68 })
  const boxes = short ? [
    [12.27, 17.73, 6], [22.27, 26.73, 4], [34.27, 37.73, 4], [44.27, 47.73, 4], [54.27, 55.73, 6], [62.27, 65.73, 4], [72.27, 78.73, 4],
    [93.27, 98.73, 6], [105.27, 107.73, 4], [115.27, 117.73, 4], [124.27, 128.73, 4], [135.27, 139.73, 4], [145.27, 146.73, 6], [154.27, 157.73, 4], [164.27, 166.73, 5], [173.27, 174.73, 6], [181.27, 185.73, 4], [192.27, 196.73, 4]
  ] : [
    [53, 64, 14], [75, 84, 10], [98, 106, 10], [121, 128, 10], [141, 144, 13], [158, 164, 10], [178, 191, 10],
    [221, 234, 14], [247, 253, 10], [267, 273, 10], [287, 296, 10], [310, 317, 10], [331, 334, 13],
    [348, 356, 10], [368, 375, 12], [388, 391, 13], [405, 415, 10], [429, 436, 10],
  ]
  const small = inscribe('Tourism Association', boxes.map(([l, r, h]) => [(l + r) / 2, (short ? 160 : 404) - h / 2, 0, r - l, h]),
    { type: 'arimo-700', id: 'tourism-association', fill: '#000000' })
  const landscape = short ? 'translate(20.8 0) scale(.342 .338)' : 'scale(1)'
  return `<g transform="${landscape}">
<g fill="#cdb97e" id="mountains">
  <path d="M12 134Q122 80 165 19C179 1 228 51 278 26C258 40 242 49 232 59C227 61 221 44 217 45C213 46 210 70 205 70C201 70 185 37 180 41Q147 72 12 134Z"/>
  <path d="M0 146C119 114 256 89 317 7C337-24 426 67 492 145C414 78 394 69 389 73L380 85C371 85 352 43 335 46C319 47 299 75 270 85C214 106 89 125 0 146Z"/>
</g>
<g id="ridges" fill="#6b301e">
  <path d="M15 153C135 136 262 89 330 89C379 89 448 126 490 158C432 127 374 108 327 108C261 108 113 153 15 153Z"/>
  <path d="M43 160C155 151 251 120 326 120C395 120 448 149 478 170C402 143 347 131 302 131C214 131 131 161 43 160Z"/>
</g>
<path id="river" fill="#004360" d="M64 170C137 164 202 158 247 143C233 169 242 174 264 172Q302 170 337 151C325 170 318 178 364 181Q402 186 468 175C370 201 293 201 312 172C278 202 210 197 228 164Q183 171 64 170Z"/>
</g>
${serif}
${small}`
}

async function farOut({ drawing: { native } }) {
  const script = await contour(native, (r, g, b, x, y) => y > 118 && (y < 154 || r < 178) ?
    (253 - (2 * r + g) / 3) / 156 : 0,
    { id: 'nelson-kootenay-lake', fill: '#645550', scale: 8, dust: 50, tolerance: .45 })
  const line = await contour(native, (r, g, b, x, y) => y > 154 && x > 141 && (x < 219 || x > 240) ?
    (r - b) / 185 : 0, { id: 'far-out-for-real', fill: '#dac100', scale: 10, dust: 38, corner: .82 })
  return `<defs>
  <clipPath id="print"><path d="M60 5H265L265.5 32L264.9 60L265.6 116L264 117H59.7L59.2 86L59.8 61L59.1 25Z"/></clipPath>
  <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
    <stop stop-color="#c6d3db"/><stop offset=".4" stop-color="#d5dad3"/>
    <stop offset=".78" stop-color="#ffecb0"/><stop offset="1" stop-color="#ffe7ac"/>
  </linearGradient>
  <linearGradient id="lake" x1="0" x2="0" y1="0" y2="1">
    <stop stop-color="#d7bc94"/><stop offset=".72" stop-color="#b5b6b0"/><stop offset="1" stop-color="#aeb3b6"/>
  </linearGradient>
  <linearGradient id="reflections" x1="0" x2=".14" y1="0" y2="1">
    <stop stop-color="#82919f"/><stop offset=".25" stop-color="#407487"/>
    <stop offset=".74" stop-color="#045c75"/><stop offset="1" stop-color="#005a72"/>
  </linearGradient>
  <linearGradient id="shore" x1="0" x2=".06" y1="0" y2="1">
    <stop stop-color="#83746f"/><stop offset="1" stop-color="#423538"/>
  </linearGradient>
</defs>
<g id="panorama" clip-path="url(#print)">
  <path d="M58 4H267V62H58Z" fill="url(#sky)"/>
  <path fill="#91b6c9" d="M94 35C112 36 133 40 145 48L159 61H94Z"/>
  <path fill="#5396b3" d="M58 24C80 30 114 41 134 55L145 62H58Z"/>
  <path fill="#007494" d="M108 61L126 57Q140 49 144 48L162 47L158 62H108Z"/>
  <path fill="#016284" d="M144 61C155 51 154 48 162 47Q171 44 178 39L189 35L201 31L218 26L228 21L247 14L265 4H267V62Z"/>
  <path fill="#040407" d="M59 52L77 51L82 54L91 53L104 55Q113 57 113 61H59ZM185 61L186 59L201 55L222 51L237 46L252 39L266 34V62H185Z"/>
  <path fill="url(#lake)" d="M58 61H268V118H58Z"/>
  <path fill="#969ca7" d="M60 61H148V74Q120 88 98 87L60 97Z"/>
  <path fill="#7c8fa0" d="M58 61H137Q109 84 59 98Z"/>
  <path fill="#6e8da3" d="M112 61H161V75L143 74Z"/>
  <path fill="url(#reflections)" d="M144 61H266V118L247 109L225 101L215 96L194 90L179 86L160 75Z"/>
  <path fill="url(#shore)" d="M59 61H113Q112 69 59 71ZM185 61H266V87Q227 68 185 61Z"/>
</g>
${script}
${line}`
}

async function fish({ drawing: { native } }) {
  const letters = await contour(native, (r, g, b, x, y) => y > 154 ? (255 - g) / 245 : 0,
    { id: 'vancouver-island-north', fill: '#390d14', scale: 5, dust: 20, corner: .92, tolerance: .38 })
  return `<g id="mountains-in-fish">
  <path fill="#506c72" d="M155 51L213 89L160 120Q167 86 155 51Z M381 49Q458 57 470 89Q470 99 450 108L416 92Z"/>
  <path fill="#994d1b" d="M293 41L327 9L363 41Q327 37 293 41Z"/>
  <path fill="#204031" d="M219 115L287 47Q328 44 372 50L399 80L351 62L309 90L291 82L236 119Z"/>
  <path fill="#14213e" d="M248 118L289 94L344 127Q291 125 248 118Z"/>
  <ellipse fill="white" cx="428.4" cy="81" rx="4.7" ry="4.25"/>
  <g fill="none" stroke="#390d14" stroke-width="4.9" stroke-linejoin="miter">
    <path d="M149 131Q167 84 149 42Q188 62 217 89Q173 111 149 131Z"/>
    <ellipse cx="327.6" cy="86" rx="146.2" ry="44.1"/>
    <path d="M197 143Q263 55 324 3Q383 42 434 117M197 143L290 88Q325 105 355 129M309 98L353 63L449 109"/>
  </g>
</g>
${letters}`
}

function choices({ drawing: { native } }) {
  return contour(native, (r, g, b, x, y) => ((y >= 45 && y < 185 && Math.abs(x-167) < (y < 98 ? 30 : 93))
    || (y > 196 && y < 255 && Math.abs(x-167) < 82)) ? (r - 42) / 210 : 0,
    { id: 'arrows-and-type', fill: '#ffffff', scale: 6, corner: .83, dust: 60, tolerance: .55 }).then(ink =>
    `<defs><linearGradient id="sign-green" x1=".4" x2=".22" y1="0" y2="1">
    <stop stop-color="#30652e"/><stop offset=".54" stop-color="#255528"/><stop offset="1" stop-color="#2a4824"/>
  </linearGradient></defs>
<g transform="rotate(45 167.6 166.6)">
  <rect x="41.7" y="40.7" width="251.8" height="251.8" rx="26" fill="url(#sign-green)" stroke="#dededb" stroke-width="1.6"/>
  <rect x="53.3" y="52.3" width="228.6" height="228.6" rx="16" fill="none" stroke="#eff1e9" stroke-width="3.9"/>
</g>
${ink}`)
}

async function colourTota({ drawing: { native } }) {
  const name = await contour(native, (r, g, b, x, y) => y > 123 && x < 222 ? (251 - r) / 153 : 0,
    { id: 'name', fill: '#64635e', scale: 9, corner: .85, dust: 35 })
  return `<path id="first-t" fill="#c8721b" d="M58 12V22Q58 25 62 25H77Q80 25 80 28V92H40Q30 92 33 82L48 23Q51 14 58 12ZM97 92V28Q97 25 101 25H116Q120 25 120 22V12H145Q129 20 129 42V62Q129 84 145 92Z"/>
<path id="o" fill="#7d746b" d="M145.5 42C145.5 18 175 18 175 42V65C175 86 145.5 86 145.5 65Z M176 12H201V22Q201 25 205 25H221Q225 25 225 28V111Q225 115 222 112L208 92H176Q192 84 192 62V42Q192 20 176 12Z"/>
<path id="second-t" fill="#abb030" d="M241 28Q241 25 245 25H260Q264 25 264 22V12H289L245 132Q241 137 241 131Z"/>
<path id="a" fill="#68c0c1" d="M304 12H350Q359 12 357 23L343 82Q341 89 333 92Z M286 66L296 36L306 66Z M277 92L281 80H311L316 92Z"/>
${name}`
}

export const tourismPictures = {
  'cccta-mountains': {
    notes: 'Two ochre peaks sit above brown ridges and a blue wave. The name breaks into CARIBOO, CHILCOTIN and COAST.',
    fidelityNote: 'The ridge tips follow the annual report. Tinos approximates the serif capitals in the 210-pixel copy. The lower edge cuts through Tourism Association. The fitted Arimo outlines on this line are approximate.',
    body: coast,
  },
  'nelson-kootenay-lake-tourism-far-out-2013': {
    notes: 'The lake reflects two overlapping banks above the handwritten name and FAR OUT. FOR REAL. The later framed lettering is a different design.',
    fidelityNote: 'The landscape is simplified into colour fields. The irregular strokes of the name follow the 2012–13 report.',
    body: farOut,
  },
  'vancouver-island-north-fish-2016': {
    notes: 'The early mark places two peaks inside a fish, with the lower peak breaking through the belly. The handwritten name comes from the application.',
    fidelityNote: 'The eye, crossings and white gaps between colour fields follow the 620-pixel impression. The later coastline mark has a different silhouette.',
    body: fish,
  },
  'nbcta-choices-ahead-2015': {
    notes: 'The three arrows and two lines of white letters belong to the green road sign. The page image includes the post, photograph and surrounding green banner.',
    fidelityNote: 'The rounded corners and green shading are approximate. The two mounting bolts are omitted.',
    body: choices,
  },
  'tota-multicolour-2017': {
    notes: 'This cutaway TOTA has two orange panels, a grey oval and green and turquoise wedges. It predates the solid-colour initials in the other signatures.',
    fidelityNote: 'The negative spaces and rounded panel corners are reconstructed from the 2017 newsletter. The small association name follows the same specimen.',
    body: colourTota,
  },
}
