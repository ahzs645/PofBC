import { linkedRings } from './vancouver-2010-candidate-city.mjs'
import { games2010 } from './vancouver-2010-british-columbia.mjs'

const NAVY = '#0f1a33'
const YELLOW = '#efcd1c'
const TYPE = '#e2cc2b'
const INK = '#2a1c18'

// The pin's own lettering, as the middles of its strokes: 9.74 to a unit.
const TITLE = 'M83 76V160M73 76H108Q126 78 126 93Q125 112 100 114H83M100 114Q131 116 131 137Q130 160 105 160H73M166 170V76H190Q219 78 219 98Q218 121 185 123H166M190 121L223 165M267 66V170M338 170V76M296 76H379M406 66V170M497 79Q486 75 476 75Q452 76 452 92Q454 105 476 115Q498 125 497 140Q494 160 466 160Q452 160 442 156M538 66V170M605 66V170M538 117H605M760 79Q748 75 737 75Q686 78 686 118Q688 160 738 160Q750 160 761 156M879 118A44 43 0 1 0 791 118A44 43 0 1 0 879 118ZM918 66V160H968M991 66V125Q993 160 1026 160Q1060 160 1061 125V66M1101 170L1109 96L1145 140L1181 96L1190 170M1230 76V160M1220 76H1255Q1273 78 1273 93Q1272 112 1247 114H1230M1247 114Q1278 116 1278 137Q1277 160 1252 160H1220M1324 66V170M1361 170L1396 89L1431 170M1372 139H1419'
const HOST = 'M85 269V440M193 269V440M85 352H193M340 381A46 47 0 1 0 248 381A46 47 0 1 0 340 381ZM444 336Q430 333 416 333Q392 336 391 352Q393 366 420 380Q443 394 443 408Q441 427 412 428Q394 428 382 424M504 283V406Q504 428 524 428H542M476 333H538M648 440V279H680Q722 280 723 313Q722 350 678 355H648M774 438V323M774 372Q778 336 826 335M936 381A46 47 0 1 0 844 381A46 47 0 1 0 936 381ZM968 323L1006 406L1044 323M1085 323V438M1141 438V323M1141 348Q1160 333 1184 333Q1211 335 1211 365V438M1339 337Q1325 333 1313 333Q1266 335 1265 380Q1267 426 1313 427Q1328 427 1338 423M1374 372H1445Q1443 333 1410 333Q1374 336 1373 380Q1376 427 1420 427Q1438 427 1450 422'
const NEXT_E = 'M370 772H456Q456 728 415 728Q371 730 371 775Q374 822 424 822Q446 821 464 815'
const NEXT = 'M595 837V714M595 772Q600 730 662 728M1365 666V794Q1366 821 1392 821H1419M1328 727H1417'
const NEXT_SOLID = 'M121 650H161L203 768L223 706L208 650H250L288 762L326 650H363L305 837H272L240 758L213 837H179ZM519 650Q540 650 540 674Q536 700 516 718Q506 720 505 710Q512 700 508 690Q500 680 500 668Q503 650 519 650ZM1207 712H1249L1262 750L1276 712H1312L1284 774L1318 837H1275L1260 800L1243 837H1206L1238 774ZM883 650H919L1017 757V650H1051V837H1017L920 726V837H883Z'

export default {
  id: 'bc-host-province-were-next',
  title: 'British Columbia, Host Province: We’re Next',
  place: 'British Columbia',
  topic: 'games',
  listings: ['366900885724'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [176, 300], mm: 19, sizeFrom: 'usual', ground: NAVY,
  blurb: 'The province tells the world whose turn it is to hold the Winter Games.',
  about: [
    'Each Winter Games ends by looking ahead to the next. This pin says it in two words, We’re Next, with British Columbia across the top as host province of Vancouver 2010.',
    'It is a tall panel in navy and strong yellow, laid out like a small poster.'
  ],
  details: [
    { part: 'Emblem', label: 'The Games emblem', words: 'The stone figure stands on yellow, so its blue stones turn deep and green.' },
    { part: 'Rings', label: 'The rings', words: 'The five rings are linked in colour, each passing over one neighbour and under the next.' },
    { part: 'Host Province', label: 'Host Province, We’re Next', words: 'The title is in light letters and the boast below it in heavy ones.' }
  ],
  links: [{ label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M4 0H172Q176 0 176 4V296Q176 300 172 300H4Q0 300 0 296V4Q0 0 4 0Z',
  draw(k) {
    const mark = games2010(k, { x: 87, y: 63.3, s: 0.76, ink: INK, bold: 0.4, colours: { head: '#1c8a2e', arms: '#141d33', body: '#4a6a5e', left: '#e23a1c', right: '#ec8f16' } })
    const set = (markup, dy = 0) => `<g transform="translate(10 ${14 + dy}) scale(0.10267)">${markup}</g>`
    const stroke = (d, width) => `<path d="${d}" fill="none" stroke="${TYPE}" stroke-width="${width}" stroke-linecap="butt" stroke-linejoin="miter"/>`
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Panel', k.p('M10 47.5H167V205.5H10Z', YELLOW)),
      k.layer('British Columbia', set(stroke(TITLE, 20))),
      k.layer('Emblem', mark.figure, mark.name),
      k.layer('Rings', linkedRings(k, { a: [69.8, 172.5, '#1c5f68'], b: [88.6, 172.5, INK], c: [107.4, 172.5, '#e2432a'], y: [79.3, 181, '#e39a1a'], g: [98.1, 181, '#23803a'] }, { R: 7.9, width: 1.5, gap: 2.8, reach: 0.72, ground: YELLOW })),
      k.layer('Host Province', set(stroke(HOST, 23) + k.c(1085, 279, 13, TYPE), 178),
        set(k.p(NEXT_SOLID, TYPE) + stroke(NEXT, 35) + [0, 317, 727].map((x) => k.move(x, 0, stroke(NEXT_E, 32))).join(''), 178)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 2))
    ]
  }
}
