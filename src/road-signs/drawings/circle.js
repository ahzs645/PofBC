// Section 12, pp. 1–2 (PDF 7–8). The square badge and the tab are
// separate orders. The larger tabs have a different aspect ratio.
import { CURRENT_MARK } from '../../assets/currentMark.js'
import { condensed } from './condensed.js'
import { disc, drawing, gold, layer, line, n, path, plate, rect, transform, white } from './parts.js'

const blue = '#00569f'

// Each character is upright on its own radius. The arch's C and O have
// rounded sides, unlike the straight-sided letters below the badge.
const arch = {
  C: 'M22 -42C15 -48 8 -51 -2 -51C-22 -51 -30 -31 -30 0C-30 31 -21 51 -1 51C7 51 15 48 22 42L18 25C13 31 8 34 3 34C-7 34 -11 23 -11 0C-11 -23 -7 -34 3 -34C8 -34 13 -31 18 -25Z',
  I: 'M-9 -50H9V50H-9Z',
  R: 'M-27 -50H-4C17 -50 26 -41 26 -22Q26 -3 12 3Q20 6 23 24L28 50H8L3 21Q1 10 -6 10H-8V50H-27ZM-8 -35V-5H-5C4 -5 8 -10 8 -21C8 -31 4 -35 -5 -35Z',
  L: 'M-21 -50H-2V33H24V50H-21Z',
  E: 'M-22 -50H22V-33H-3V-10H19V6H-3V33H23V50H-22Z',
  O: 'M0 -51C-20 -51 -30 -34 -30 0S-20 51 0 51S30 34 30 0S20 -51 0 -51ZM0 -35C8 -35 11 -19 11 0S8 35 0 35S-11 19 -11 0S-8 -35 0 -35Z',
  U: 'M-28 -50H-9V19Q-9 35 0 35T9 19V-50H28V18Q28 51 0 51T-28 18Z',
  T: 'M-26 -50H26V-33H9V50H-9V-33H-26Z'
}
const arcLetters = () => {
  const angles = [-60.2,-51.5,-41.3,-30.1,-21.1,-9.7,11.1,23,35.4,47.1,57.6]
  return layer('CIRCLE ROUTE', Array.from('CIRCLEROUTE', (ch,i) =>
    transform(`rotate(${angles[i]} 300 300) translate(300 54) scale(.57)`, path(arch[ch],white))).join(''))
}

function sunrise() {
  // Centre the rays on the sun. Wide fans alternate with tapered white spokes.
  const point = (angle, r) => {
    const t = angle * Math.PI/180
    return `${n(300+r*Math.sin(t))} ${n(300-r*Math.cos(t))}`
  }
  const rays = []
  for (let i=-4; i<=4; i++) {
    const a = i * 21
    rays.push(path(`M${point(a-3.5,101)}L${point(a-3.5,199)}A199 199 0 0 1 ${point(a+3.5,199)}L${point(a+3.5,101)}Z`, 'url(#cr001-light)'))
    if (i < 4) rays.push(path(`M${point(a+8.5,102)}L${point(a+10.5,191)}L${point(a+12.5,102)}Z`,white))
  }
  return layer('sunrise',
    '<defs><radialGradient id="cr001-light" gradientUnits="userSpaceOnUse" cx="300" cy="300" r="200">' +
    '<stop offset=".52" stop-color="#fff"/><stop offset=".75" stop-color="#ffd6ae"/><stop offset="1" stop-color="#f6a500"/>' +
    '</radialGradient></defs>' +
    disc(300,300,200,'#f6a500') + rays.join('') + disc(300,300,105,white) +
    path('M98 262L149 234L173 249L189 242L205 259L242 287L274 270L301 251L326 268L343 271L361 284L412 251L434 258L466 234L502 261V333C476 348 423 362 370 362C303 362 216 329 156 329Q126 329 98 334Z',blue) +
    path('M98 334Q126 329 156 329C216 329 303 362 370 362C423 362 476 348 502 333V503H98Z',white))
}

function badge() {
  const blank = 'M0 300A300 300 0 0 1 600 300V562A38 38 0 0 1 562 600H38A38 38 0 0 1 0 562Z'
  const border = 'M0 300A300 300 0 0 1 600 300V351L550 315L499 350V300A199 199 0 0 0 101 300V349L50 315L0 351Z'
  const ribbon = 'M9 335V300A291 291 0 0 1 591 300V335L550 305L507 334V300A207 207 0 0 0 93 300V334L50 305Z'
  // The printed wordmark matches the English ministry artwork. The sky and
  // mountain profile above it differ and are specific to this sign.
  const letters = CURRENT_MARK.en.shapes.filter(s => s.role === 'wordmark').map(s => path(s.d,blue)).join('')
  return drawing(600,600,layer('panel',path(blank,white) + line('M.5 300V562A37.5 37.5 0 0 0 38 599.5H562A37.5 37.5 0 0 0 599.5 562V300','#555',1)) +
    sunrise() + layer('arch',path(border,blue)+line(ribbon,gold,9,'butt','miter')) + arcLetters() +
    layer('British Columbia',transform('translate(42.5 96) scale(14.28)',letters)) + rect(106,558,388,4.5,gold))
}

// Legend, ink widths without an arrow, then widths beside an arrow.
// The historical Coast Cariboo tabs use the same equipment.
const routes = {
  a: ['HOT','SPRINGS',128,314,128,314],
  b: ['GREAT','NORTHERN',212,357,212,357],
  c: ['HERITAGE','DISCOVERY',320,354,297,350],
  d: ['COAST','CARIBOO',229,327,229,327],
  e: ['MOUNTAINS','& VINEYARDS',405,473,290,353],
  f: ['LAKES','& TRAILS',224,332,224,332],
  g: ['RANCHLANDS','& RIVERS',455,331,348,252],
  h: ['PACIFIC','MARINE',300,302,300,302],
  i: ['DISCOVERY','COAST',402,232,348,204],
  j: ['COASTAL','',432,0,342,0],
  k: ['VIA FERRY','',392],
  m: ['VIA FERRY TO','VANCOUVER',464,401],
  n: ['VIA FERRY TO','SUNSHINE COAST',398,517],
  o: ['VIA FERRY','TO VICTORIA',359,430],
  p: ['VIA FERRY TO','POWELL RIVER',467,492],
  q: ['VIA FERRY TO','TSAWWASSEN',464,480],
  r: ['VIA FERRY','TO COMOX',371,371],
  s: ['FOLLOW','HWY 99',320,325]
}

export function routeArrow(direction, color = white) {
  const shape = direction === 'A'
    ? 'M83 231V145L55 150Q39 153 48 139L98 74Q104 65 110 74L160 139Q169 153 153 150L125 145V231Z'
    : 'M170 129H121L128 103Q131 85 116 95L47 143Q38 150 47 157L116 205Q131 215 128 197L121 171H170Z'
  return layer('arrow',direction === 'R' ? transform('translate(600 0) scale(-1 1)',path(shape,color)) : path(shape,color))
}

export function routeTab(route, direction = '') {
  const [first,second,a,b,short,lower] = routes[route]
  const pos = {
    a: [300,362,370,220], b: [300,374,374,223], c: [300,381,376,228],
    e: [305,372,380,227], f: [305,373,384,227], g: [305,386,385,227],
    h: [300,361,378,227], i: [300,365,375,237], j: [300,367,377,223]
  }
  const x = pos[route]?.[' ALR'.indexOf(direction || ' ')] ?? 300
  const w1 = direction ? (route === 'e' && direction === 'A' ? 310 : short) : a
  const w2 = direction ? (route === 'e' && direction === 'A' ? 377 : route === 'a' && direction === 'A' ? 293 : lower) : b
  const height = route === 'j' && !direction ? 90 : 69
  const y = 'bmno'.includes(route) ? 54 : 'eg'.includes(route) ? 57 : 60
  return drawing(600,300, plate(600,300,blue,gold,34,11,8) +
    (direction ? routeArrow(direction) : '') +
    condensed(first,x,second ? y : (300-height)/2,w1,height,white) +
    (second ? condensed(second,x,y+111,w2,height,white) : ''))
}

export default function circle({ id }) {
  return id === 'CR-001' ? badge() : routeTab(id[8],id.slice(9))
}
