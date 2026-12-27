import { draw } from './contours.mjs'

// The source crop encloses a complete line of lettering in its original
// coordinates. Each row places exactly those curves in another layout.
const words = {
  'esketemc-horizontal': [
    [[151, 0, 261, 150], '#ffffff', {
      'esketemc-horizontal': ['translate(151 0)'],
      'esketemc-stacked': ['translate(-8.71915 135.74646) scale(.599937 .600597)']
    }]
  ],
  'mowachaht-muchalaht-blue': [
    [[598, 0, 1718, 756], '#040707', {
      'mowachaht-muchalaht-blue': ['translate(598 0)'],
      'mowachaht-muchalaht-logo': ['translate(325.47956 25.71199) scale(.5000259 .5007018)', '#1c1517']
    }]
  ],
  'toquaht-logo': [
    [[4100, 0, 6876, 3728], '#040707', {
      'toquaht-logo': ['translate(4100 0)'],
      'toquaht-tagline': ['translate(4453.90157 230.09894) scale(.7568664 .7574767)'],
      'toquaht-stacked': ['translate(-93.08953 2716.88495) scale(.5076416 .5077511)', '#ffffff']
    }]
  ],
  'tsawout-black': [
    [[657, 0, 1843, 555], '#000000', {
      'tsawout-black': ['translate(657 0)'],
      'tsawout-logo': ['translate(615.30505 -53.82119) scale(1.080276 1.0767771)', '#ffffff']
    }]
  ],
  'tkemlups-te-secwepemc-logo': [
    [[297, 0, 443, 250], '#ffffff', {
      'tkemlups-te-secwepemc-logo': ['translate(297 0)'],
      'tkemlups-te-secwepemc-stacked': ['translate(-8.48603 154.55031) scale(.454205 .451414)', '#000000']
    }]
  ],
  'tsawwassen-logo': [
    [[323, 0, 327, 72], '#bf2938', {
      'tsawwassen-logo': ['translate(323 0)'],
      'tsawwassen-footer': ['translate(-10.90931 158.61183) scale(1.69966 1.691618)', '#7f7f73']
    }],
    [[323, 72, 327, 48], '#bf2938', {
      'tsawwassen-logo': ['translate(323 72)'],
      'tsawwassen-footer': ['translate(84.06733 280.1368) scale(1.699809 1.734483)', '#7f7f73']
    }]
  ],
  'wetsuweten-first-nation-horizontal': [
    [[124, 0, 236, 66], '#000000', {
      'wetsuweten-first-nation-horizontal': ['translate(124 0)'],
      'wetsuweten-first-nation-white': ['translate(124.42 .14346) scale(.999184 .98022)', '#ffffff'],
      'wetsuweten-first-nation-stacked': ['translate(-14.035 91.4479) scale(1.079341 1.061191)', '#ffffff']
    }],
    [[124, 66, 236, 48], '#bd1e2c', {
      'wetsuweten-first-nation-horizontal': ['translate(124 66)'],
      'wetsuweten-first-nation-white': ['translate(124.42 64.838) scale(.999184 .98022)', '#ffffff'],
      'wetsuweten-first-nation-stacked': ['translate(-.001 161.6) scale(1.079326 1.049811)']
    }]
  ],
  'spuzzum-wordmark': [
    [[0, 32, 771, 260], '#201e1e', {
      'spuzzum-horizontal': ['translate(320.86063 11.80376) scale(.333899 .331821)', '#000000']
    }]
  ]
}

const cache = new Map()
export async function lettering(layers, key, parent, source, group) {
  for (const [index, [crop, ink, uses]] of (words[parent] ?? []).entries()) {
    if (!uses[key]) continue
    const [matrix, fill = ink] = uses[key]
    const name = parent + '-' + index
    if (!cache.has(name)) {
      const settings = { crop, inks: [ink], dust: 2, size: Math.max(1320, Math.min(2700, crop[2] * 2)) }
      cache.set(name, draw({ ...source, settings }))
    }
    const line = await cache.get(name)
    const text = line.svg.match(group)[0].replace('id="artwork"', 'id="line-' + index + '"')
      .replaceAll('id="ink-', 'id="line-' + index + '-ink-')
      .replace('fill="' + ink + '"', 'fill="' + fill + '"')
    layers.push(`  <g transform="${matrix}">\n${text}\n  </g>`)
  }
}
