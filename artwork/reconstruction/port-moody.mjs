// The city has published the same achievement in four different printings.
// Use the 435 × 420 colour reproduction for the supporters and compartment,
// and the 2018 report for the pigeon and the folded scroll. The register
// confirms the exact inscription. The two simplified prints omit both.
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { DOMParser } from '@xmldom/xmldom'
import { openSync } from 'fontkit'

const face = openSync(new URL('../pins/archive/fonts/tinos-700.woff2', import.meta.url))
const sizes = {
  'port-moody-full-2018': ['translate(13.86 185.41) scale(1.34737 1.33633)', 4, 'translate(0 0)'],
  'port-moody-simplified-colour-2024': ['translate(0 0)', 1],
  'port-moody-simplified-mono-2020': ['translate(20.08 19.49) scale(.91386 .89516)', 3],
  'port-moody-bailey-1988': ['translate(19.89 182.61) scale(1.10871 1.11275)', 1, 'translate(10 19) scale(.826 .846)']
}

const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('\n')
const path = (d, colour = 'none', attrs = '') => '<path fill="' + colour + '" d="' + d + '"' + attrs + '/>'
const point = (x, y, use) => '<g transform="translate(' + x + ' ' + y + ')">' + use + '</g>'
const fir = 'M0 0L-10 9L-4 8L-11 15L-6 14L-12 22L-6 20L-12 28L-6 26L-12 35L-2 31V41H2V31L12 35L6 26L12 28L6 20L12 22L6 14L11 15L4 8L10 9Z'
const forest = [
  [43,338,1],[63,327],[83,342,1],[98,312],[109,287],[121,327,1],[143,310],[156,323,1],[157,292],[173,310,1],[191,312],[139,278,1],
  [64,359],[92,371,1],[105,347],[124,365,1],[140,347],
  [268,313],[286,303,1],[299,263],[316,320],[338,291,1],[356,286],[382,296,1],[415,338,1],[287,325,1],[303,333,1],[326,318],
  [342,333,1],[366,314],[380,344,1],[320,350],[337,365,1],[357,347],[370,372,1],[398,359]
]
function terrain(p) {
  const bank = 'M32 367Q36 345 51 333Q58 317 72 318L84 310L104 301Q120 289 138 302L149 289L172 303' +
    'L185 276L233 305L288 269L304 297Q317 297 329 307L349 294L368 300L381 319Q402 318 415 342L426 362' +
    'Q420 400 379 411Q353 418 328 405L237 351L138 400Q98 426 59 398Q43 386 40 369Z'
  const trees = forest.map(([x, y, pale]) =>
    point(x, y, '<g transform="scale(' + (pale ? '.75 .9' : '.82 .97') + ')">' + path(fir, pale ? p.silver : p.forest,
      ' stroke="' + (pale ? p.silverLine : p.forestEdge) + '" stroke-width="' + (p.heavyLine ? 3.8 : 1.25) + '"') +
      path('M-1 35V8H1V35ZM-8 14L0 18L8 14L0 21ZM-9 25L0 28L9 25L0 32Z', pale ? p.silverLine : p.branch) + '</g>')).join('\n')
  const water = [4, 5, 6, 7, 8, 9, 10, 9].map((n, row) => repeat(n, i =>
    point(230 + (i - (n - 1) / 2) * 21, 331 + row * 10.95,
      path('M-10 5Q-5 5 0 -1Q6 4 10 5Q8 11 0 11Q-8 11 -10 5Z', p.water,
        ' stroke="' + p.waterEdge + '" stroke-width="' + (p.heavyLine ? .75 : 1.4) + '"') +
      (p.heavyLine ? '' : path('M-7 6Q-3 10 1 9Q-1 11 -6 9Z', p.glint))))).join('\n')
  return '<g id="compartment">' + path(bank, p.dark, ' stroke="' + p.edge + '"') + trees +
    path('M195 329L266 324L329 400L316 411H146L131 398Z', p.white) + water + '</g>'
}

function crown(p) {
  const courses = repeat(5, i => {
    const y = 86 + 7 * i, x = 169 + 1.4 * i
    return path('M' + x + ' ' + y + 'Q228 ' + (y - 13) + ' ' + (458 - x) + ' ' + y) +
      repeat(6, j => {
        const a = 179 + j * 17 + i % 2 * 7
        return path('M' + a + ' ' + (y - 13 + (a - 229) ** 2 / 580) + 'v7')
      })
  })
  const tower = path('M-13 61H13V111H-13Z', p.white) +
    repeat(7, i => path('M-13 ' + (66 + i * 6.8) + 'h26m-19 0v-6.8m13 0v6.8m-6.5 -6.8v-6.8')) +
    path('M-14 67L-18 62V50H-11V54H-4V50H4V54H11V50H18V62L14 67Z', p.white) +
    path('M-18 62H18L14 67H-14Z', p.shadow)
  return '<g id="mural-crown" stroke="' + p.edge + '" stroke-width="' + (p.heavyLine ? 2.35 : 1.45) + '">' +
    path('M158 87L163 77L176 74L184 79L191 77L191 73L200 71L202 75H210V71H219V74H239V71H248V75L256 76L258 72L267 73L267 78L274 79L282 74L296 77L299 87L283 127Q231 107 172 127Z', p.white) + courses +
    repeat(3, i => '<g transform="rotate(' + ((i - 1) * 18) + ' 229 253) translate(229 1)">' + tower + '</g>') +
    path('M163 121Q228 104 294 121L294 129Q232 115 163 129Z', p.white) + '</g>'
}

// Strategic Plan 2024–2026, page 1. The cover crest has a curved shield
// and a taller centre tree. Only the ship matches the city's straight-top
// shield. Pin the entire source before selecting its 25 paths in paint order.
const plan = 'identity-collected/police/port-moody-plan.svg'
const sha = '4a77307b8d6eedab3ee6bb6f955a022dc8e786857794a090ec43cb5b6f728eee'
let vessel
function shipPaths() {
  const source = readFileSync(new URL('../../public/' + plan, import.meta.url))
  if (createHash('sha256').update(source).digest('hex') !== sha) throw Error('Check the ship in the Port Moody police plan')
  const cover = new DOMParser().parseFromString(source.toString(), 'image/svg+xml').documentElement
  return Array.from(cover.getElementsByTagName('path')).slice(362, 387).map(node => {
    if (node.parentNode !== cover || node.hasAttribute('transform')) throw Error('Check ship paths')
    return { d: node.getAttribute('d'), ink: node.getAttribute('fill') }
  })
}
function clipper(p) {
  const colours = {
    'rgb(76.470947%, 59.608459%, 3.529358%)': p.rigging,
    'rgb(100%, 100%, 100%)': p.white,
    'rgb(0%, 40.391541%, 65.098572%)': p.blue
  }
  vessel ??= shipPaths()
  const paths = vessel.map(({ d, ink }) => {
    if (!colours[ink]) throw Error('Check ship colours')
    return path(d, colours[ink])
  })
  return `<g id="ship" data-source="${plan}" data-sha256="${sha}" fill-rule="nonzero" transform="translate(171.7 236) scale(2.65) translate(-283.8 -404.6)">
${paths.join('\n')}
</g>`
}

function shield(p) {
  const tree = p.heavyLine
    ? path('M-3 54V35L-12 39L-10 33L-12 30L-10 25L-12 21L-10 16L-12 12L0 0L12 12L10 16L12 21L10 25L12 30L10 33L12 39L3 35V54Z', p.forest)
    : path('M-2 54V34L-12 39L-11 36L-5 31L-12 30L-9 26L-5 25L-12 21L-5 16L-12 12L0 0L12 12L5 16L12 21L5 25L9 26L12 30L5 31L11 36L12 39L2 34V54Z', p.forest) +
      repeat(3, i => path('M-7 ' + (11 + 8 * i) + 'l5 4v-6Zm14 0l-5 4v-6Z', p.light))
  const edge = 'M150 130H313L310 192Q304 293 230 333Q155 297 150 198Z'
  return '<g id="shield">' + path(edge, p.white) +
    [184,230,276].map(x => point(x,135,tree)).join('') +
    path('M151 193h10v8h14v-8h12v8h13v-8h13v8h12v-8h13v8h13v-8h13v8h12v-8h13v8h12v-8h9l-5 42h-6v-8h-14v8h-12v-8h-13v8h-13v-8h-13v8h-13v-8h-13v8h-13v-8h-13v8h-13v-8h-9v8h-6Z', p.dark) +
    path('M152 208H309L308 212H152ZM153 217H307L306 222H153Z', p.stripe) +
    clipper(p) + path(edge, 'none', ' stroke="' + p.edge + '" stroke-width="' + (p.heavyLine ? 3.9 : 2) + '"') + '</g>'
}

function supporters(p) {
  const white = d => path(d, p.white)
  const shade = d => path(d, p.shadow, ' stroke="none"')
  const leaves = points => points.map(([x, y, angle]) =>
    '<g transform="translate(' + x + ' ' + y + ') rotate(' + angle + ')">' +
    path('M0 -14L4 -6L7 -8L6 -1L12 -4L10 1L14 3L6 8L7 11L1 10V15H-1V10L-8 11L-6 8L-14 3L-11 1L-12 -4L-6 -1L-7 -8L-4 -6Z', p.red, ' stroke-width=".8"') +
    path('M0 -9V7M-8 2L0 6L8 2', 'none', ' stroke="' + p.redEdge + '" stroke-width="1"') + '</g>').join('')
  return '<g id="supporters" stroke="' + p.edge + '" stroke-width="' + (p.heavyLine ? 3.2 : 1.35) + '">' +
    '<g id="mule-deer">' +
    white('M68 180Q63 237 54 241L31 249Q49 228 68 180Z M68 222L77 244L66 257L76 283L82 315L61 322L57 307L55 276L45 260L55 237Z') +
    path('M62 322L79 316L90 341L82 337L81 345Q66 338 62 322Z', p.gold) +
    white('M51 61Q41 63 32 61L13 58Q22 75 41 80Q35 101 57 135L76 154L59 214Q51 235 65 244L81 253L94 232L112 238L102 254L106 264L132 269L153 293L168 286Q151 266 126 253Q138 226 117 211L101 208L133 166Q135 161 145 154L142 139L131 122L93 106L84 101L83 97L105 100L116 80L92 72L85 72L96 53L78 54Z') +
    white('M114 140Q132 138 140 126L150 117L163 126L162 130H150L149 160L120 149Z M111 167L131 165Q140 163 136 177L128 200L143 217L127 227L107 211H90L104 203L95 201Z') +
    shade('M53 79L68 99L91 96L73 103L58 101ZM82 198L92 210L110 212Q102 225 115 238L110 247L91 230L80 252L64 246L58 232L73 242L81 242L87 227Z M98 91L111 80L106 95Z M80 66L95 54L88 69Z M119 258L144 270L153 284L135 267Z') +
    path('M121 226Q118 215 130 207L135 205L148 218L130 234L128 224Z M164 289L175 286L186 308L176 305L174 312Q162 301 164 289Z', p.gold) +
    path('M60 70L50 60Q24 64 4 49L15 51L3 20L15 32L15 15L24 28L22 39L31 49L23 28L33 38L39 49L52 59L49 42L55 28L60 56L62 68L66 55L70 29L71 46L76 42L76 20L73 8L80 16L89 2L88 25L84 39L95 25L91 39L78 56L67 70Z', p.gold) +
    path('M49 81L59 74L38 69 M83 93L98 94 M65 59L59 70M133 221L143 212M175 297L177 304M75 327L82 338M22 29L18 36L27 47L38 50M73 41L69 61M85 13L79 40M50 60L32 54M82 192L83 215L91 229M127 152L134 161') +
    path('M75 76L81 75L79 81L76 80ZM109 79L115 80L111 84Z', p.dark) +
    path('M91 87Q104 92 122 81Q114 95 91 94Z',p.red) +
    leaves([[64,137,-45],[88,121,-20],[115,111,-10]]) +
    '<circle cx="103" cy="152" r="23" fill="' + p.shadow + '"/><circle cx="103" cy="152" r="20" fill="' + p.gold + '" stroke="' + p.dark + '" stroke-width="1.8"/>' +
    // Red marks visible on the suspended whorl. Leave missing interior detail open.
    path('M115 9C94 13 82 10 62 26C27 47 12 87 19 126C24 167 63 199 100 202C148 208 184 180 200 152Q210 135 208 115Q201 112 185 120C170 109 168 96 142 105Q142 128 168 136Q169 157 151 165C128 173 132 145 114 148Q104 150 109 164Q128 184 95 181Q78 181 89 168C110 153 93 130 91 75Q78 75 79 91L79 108L69 132L67 149C51 149 42 141 48 124C79 111 44 89 58 70C89 66 89 24 108 23L115 9ZM111 23C152 -1 187 36 180 45Q178 56 165 43Q155 33 147 42C121 63 105 79 95 70C94 65 116 56 114 42ZM140 65Q169 55 177 74Q181 86 168 83Q150 79 140 65Z', p.red, ' transform="translate(85 134) scale(.16)" stroke="none"') +
    '</g>\n<g id="cougar">' +
    white('M383 219Q399 252 413 255Q439 260 433 229C429 197 395 173 426 126C396 130 391 169 406 198Q431 247 416 243Q405 240 388 199Z') +
    white('M369 122L397 119Q406 92 402 72L408 55L388 59L376 45L366 56L354 64L345 66L346 81L357 91L366 94L353 111L325 123L314 133L300 116L293 113L290 119L301 124L313 163L346 177L361 207L343 212L351 248Q351 271 380 292Q397 299 394 324L385 334Q375 344 381 349L405 352L412 331Q432 286 407 269L399 271L395 239Q399 219 389 203L378 165L389 138Z') +
    white('M358 174L336 180L327 219L318 228L305 225L303 235L318 245L335 246L338 227L351 226L355 234L351 253L333 277L309 295L295 294L285 302L300 322Q311 334 328 313L354 284L366 270L353 258L365 238L358 220L367 209') +
    shade('M357 87Q384 96 398 73L391 92L369 103L369 96Z M317 126L321 149L333 162L330 174L312 147Z M334 181L360 177L349 185Z M331 220L354 210L364 220L356 234Q362 252 390 252L395 234L396 264L391 251Q376 262 356 248L351 258L336 253Q356 255 352 233Z M322 301L306 315L304 323L324 315L348 286Z M412 278L418 293L411 325L421 314Z') +
    path('M388 73Q391 58 404 60Q398 71 388 73Z',p.blue) +
    path('M368 68L373 66L370 71L367 71Z M347 72L353 69L352 74Z',p.dark) +
    path('M362 60L378 58L382 62 M363 95L357 91L353 95L354 102M388 90Q386 106 350 133M367 205L364 220M395 245Q398 264 390 270M407 278L414 293M318 213L321 220M316 221L317 226') +
    path('M364 91Q340 82 326 73Q320 80 331 87Q342 94 364 96Z',p.red) +
    leaves([[332,113,-10],[360,118,19],[386,132,28]]) +
    '<circle cx="350" cy="152" r="23" stroke="' + p.shadow + '" stroke-width="2" fill="' + p.dark + '"/>' +
    path('M346 136L357 137L353 142L350 169Z',p.stripe, p.heavyLine ? ' stroke="none"' : '') +
    path('M303 222L328 226L332 235L323 232L322 238L314 233L311 237Z M298 301L298 312L308 311L301 320L300 329L294 317L290 324L288 312L283 314L285 302Z M378 342L386 337L400 341L402 352L397 357L395 348L389 354L388 344L378 349Z',p.gold) +
    '</g></g>'
}

function crest(p, motto) {
  const arc = 98.6
  const letters = face.layout(motto).glyphs
  const full = letters.reduce((sum, glyph) => sum + glyph.advanceWidth + 68, 0)
  let next = -arc / 2
  const title = letters.map(glyph => {
    const w = (glyph.advanceWidth + 68) / full * arc
    const angle = next + w / 2
    next += w
    if (!glyph.path.commands.length) return ''
    return path(glyph.path.toSVG(),p.letter,' transform="rotate(' + angle.toFixed(3) +
      ' 321 352) translate(321 51) scale(' + (537 / full).toFixed(6) + ' -.0133) translate(-' + glyph.advanceWidth / 2 + ' 0)"')
  }).join('\n')
  const fold = path('M78 204L87 168L152 107Q202 115 168 158C151 179 154 187 165 196Q155 223 145 201C134 183 157 155 168 141Q176 116 142 130C116 160 99 219 78 204Z',p.red) +
    path('M146 179Q179 166 176 136Q173 127 161 129Q181 141 146 179Z',p.white)
  return '<g id="crest" stroke="' + p.edge + '" stroke-width="2.4">' + fold +
    '<g transform="translate(644 0) scale(-1 1)">' + fold + '</g>' +
    path('M78 204Q48 164 72 137A329 329 0 0 1 572 138Q596 164 570 207Q551 172 533 153A294 294 0 0 0 109 152Q84 181 78 204Z',p.white) +
    '<g aria-label="' + motto + '" stroke="none">' + title + '</g>' +
    path('M264 231Q323 216 381 231Q392 242 379 249Q322 236 261 249Q252 241 264 231Z',p.white) +
    path('M275 229L296 226L313 242L292 244ZM316 224L337 224L354 242L333 241ZM356 227L376 230Q388 238 380 248L372 247Z',p.dark) +
    path('M310 224L325 203L324 189H334V204L323 218L330 222L316 221L310 226L303 223L290 224L302 220L307 217L316 201V194L320 199L318 211L312 219Z',p.gold) +
    path('M288 87Q304 82 311 91L317 109Q321 126 356 158L378 177L394 184L374 193L404 211Q423 232 391 231L344 203C315 202 281 183 278 151Q274 131 286 114L275 106L274 98Z',p.white) +
    path('M325 146Q344 170 387 172L373 177L399 185Q359 196 322 178L338 175L323 165',p.white) +
    path('M347 204L365 195L375 201L358 211Z',p.blue) +
    path('M277 97L258 102L278 108Z',p.gold) +
    '<circle cx="294" cy="99" r="3.8" fill="' + p.dark + '"/></g>'
}

const colour = {
  white:'#ffffff', silver:'#cee0da', silverLine:'#456258', shadow:'#9ec6ef', edge:'#c59743', gold:'#f9ce45', stripe:'#fff941',
  dark:'#05030e', blue:'#00559c', rigging:'#c39809', forest:'#008844', forestEdge:'#036435', light:'#6bcd93',
  water:'#005099', waterEdge:'#428ec8', glint:'#2174b2', red:'#e51a1d', redEdge:'#f27b54', letter:'#767379', branch:'#065e49'
}
// The hearing stencil and fire badge use heavier outlines and open waves.
// The Bailey print keeps the fine branches and dark hatching in the water.
const stencil = {
  white:'#ffffff', silver:'#ffffff', silverLine:'#141414', shadow:'#0f0f0f', edge:'#171717', gold:'#ffffff', stripe:'#ffffff',
  dark:'#000000', blue:'#000000', rigging:'#000000', forest:'#000000', forestEdge:'#000000', light:'#ffffff',
  water:'#000000', waterEdge:'#ffffff', glint:'#000000', red:'#111111', redEdge:'#ffffff', letter:'#040404', branch:'#ffffff'
}

function achievement(p, placement) {
  return '<g id="achievement" transform="' + placement + '">\n' + terrain(p) + '\n' + supporters(p) + '\n' + crown(p) + '\n' + shield(p) + '\n</g>'
}

// The Fire Rescue roundel is the simplified achievement printed in a single ink.
export function portMoodyFire(ink) {
  const palette = Object.fromEntries(Object.entries(stencil).map(([key, value]) => [key, value === '#ffffff' ? value : ink]))
  return achievement({ ...palette, heavyLine: true }, 'translate(0 0)')
}

export function portMoody(id, motto) {
  if (!sizes[id]) return
  const [placement, scale, top] = sizes[id]
  const p = id.endsWith('1988') ? { ...stencil, waterEdge: '#000000', glint: '#ffffff' }
    : id.endsWith('2020') ? { ...stencil, heavyLine: true } : id.endsWith('2018') ? {
    ...colour, edge:'#9d8f87', forest:'#124a38', forestEdge:'#183527', dark:'#030e1a', water:'#0e477a', blue:'#0f446d',
    light:'#699a83', red:'#dd3921', silver:'#a6b3bd', letter:'#777370'
  } : colour
  return { full: '  <g transform="scale(' + 1 / scale + ')" stroke-linejoin="round" stroke-linecap="round">\n' +
    (top ? '<g transform="' + top + '">' + crest(p, motto) + '</g>\n' : '') +
    achievement(p, placement) + '</g>' }
}
