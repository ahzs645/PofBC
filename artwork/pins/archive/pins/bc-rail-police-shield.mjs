import { railName } from './bc-rail-wordmark.mjs'

const NAVY = '#12305f'
const RED = '#c3202b'

/**
 * The royal crown for the railway police pins, `w` wide over its pearls, standing on x, y. `fill` shows
 * between the arches and `velvet` is the cap.
 */
export function crown(k, { x, y, w, sy = 1, fill, velvet, line = 22 }) {
  const m = k.metal
  const s = w / 800
  const pearls = [[-380, -262], [-392, -312], [-382, -362], [-352, -412], [-300, -442], [-238, -458], [-176, -458], [-118, -442]]
  return k.move(x, y, [
    k.p('M-270 0Q0 -45 270 0L325 -275Q355 -405 225 -432Q110 -445 40 -390L0 -300L-40 -390Q-110 -445 -225 -432Q-355 -405 -325 -275Z', fill, m, line),
    k.p('M-318 -285Q-160 -372 0 -372Q160 -372 318 -285L294 -150Q0 -198 -294 -150Z', velvet, m, line),
    k.l('M-300 -200Q-240 -165 -185 -200L-165 -262L-145 -205Q-70 -185 0 -240Q70 -185 145 -205L165 -262L185 -200Q240 -165 300 -200', m, line * 0.9),
    k.p('M-300 -132Q0 -180 300 -132L270 0Q0 -45 -270 0Z', m, m, line * 0.6),
    ...[-200, -100, 0, 100, 200].map((v) => k.e(v, -88 + v * v / 1800 - 8, 24, 20, k.struck)),
    ...[-150, -50, 50, 150].map((v) => k.c(v, -88 + v * v / 1800 - 8, 9, k.struck)),
    k.p('M-34 -300L-26 -440H26L34 -300L0 -250Z', m, m, line * 0.4),
    k.c(0, -478, 46, m), k.p('M-22 -500L-42 -520L-40 -540Q-82 -515 -88 -545V-600Q-82 -628 -40 -604Q-62 -640 -46 -650H46Q62 -640 40 -604Q82 -628 88 -600V-545Q82 -515 40 -540L42 -520L22 -500Z', m),
    ...pearls.flatMap(([a, b]) => [k.c(a, b, 21, m), k.c(-a, b, 21, m)])
  ].join(''), s, s * sy)
}

export default {
  id: 'bc-rail-police-shield',
  title: 'BC Rail Police, crown and blue shield', place: 'British Columbia',
  topic: 'transit',
  listings: ['265816016438'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [290, 300], mm: 25, sizeFrom: 'usual', ground: NAVY,
  blurb: 'A small navy shield with the royal crown, for the police who rode the railway.',
  about: [
    'BC Rail’s police had a badge cut to the shape of a shoulder patch: wide and arched at the top, narrow at the foot.',
    'The crown stands above POLICE on deep blue, and the railway’s red and blue name crosses below on a band of polished gold.'
  ],
  details: [
    { part: 'Crown', label: 'The crown', words: 'A royal crown with a red cap, pearls along its arches and a cross on top.' },
    { part: 'Police', label: 'POLICE', words: 'Wide, light capitals in raised gold.' },
    { part: 'Name', label: 'BC RAIL', words: 'The company’s name in its own red and blue, enamelled straight onto the gold band.' }
  ],
  links: [{ label: 'BC Rail identity', to: { view: 'gallery', logos: 'collected-bc-railway-company' } }, { label: 'BC Rail Police patch', to: { view: 'patches', patch: 'BCR-police-arch' } }],
  cut: 'M12 37Q80 0 145 0Q210 0 278 37Q292 44 289 60L250 280Q246 300 228 300H62Q44 300 40 280L1 60Q-2 44 12 37Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Band', k.p('M20.500 171H269.500L260.500 221.500H29.500Z', k.metal)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9)),
      k.layer('Crown', crown(k, { x: 147, y: 97, w: 95, sy: 1, fill: NAVY, velvet: RED })),
      k.layer('Police', k.text('POLICE', { x: 143, y: 152, h: 36, w: 216, font: 'questrial-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.6 })),
      k.layer('Name', railName(k, { x: 55, y: 178, sx: 0.735, sy: 0.67, lean: 11, red: RED, blue: '#14234c', line: k.struck, width: 1 }))
    ]
  }
}
