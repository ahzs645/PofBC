import { games2010 } from './vancouver-2010-british-columbia.mjs'

const CREAM = '#e4e0bb'
const NAVY = '#1c2746'
const INK = '#31332f'
const [SKY, FIELD, HILL, SHADE, NEAR] = ['#c6cb5e', '#adcb3b', '#6fae2c', '#579a1e', '#7dba3e']
const SITE = 'artwork/bclc/bclc-legacy-symbol.svg'

export default {
  id: 'bc-lottery-corporation-vancouver-2010',
  title: 'British Columbia Lottery Corporation, Vancouver 2010',
  place: 'British Columbia',
  topic: 'games',
  listings: ['325669821737'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 168], mm: 34, sizeFrom: 'ruler', ground: SKY, maker: 'Artiss Aminco',
  blurb: 'The 2010 Games emblem beside the lottery corporation’s striped sun, over green hills.',
  about: [
    'On this pin for the 2010 Winter Games, the British Columbia Lottery Corporation signs its full name beside the Games emblem. The cream tile on the left stands a step taller than the rest.',
    'Behind it runs a landscape in lime and leaf green, each hill edged with a line of silver.'
  ],
  details: [
    { part: 'Emblem', label: 'The Games emblem', words: 'Each of the five stones is a small pool of colour with a bright metal edge.' },
    { part: 'Symbol', label: 'The striped sun', words: 'A spiky sun rides on rippling bands, all in navy. It was the lottery corporation’s mark for many years.' },
    { part: 'Name', label: 'The full name', words: 'British Columbia Lottery Corporation, in four short leaning lines.' },
    { part: 'Hills', label: 'The hills', words: 'Several greens meet along silver lines, from pale sky to dark leaf.' }
  ],
  links: [
    { label: 'BCLC identity', to: { view: 'gallery', logos: 'bclc' } },
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } }
  ],
  uses: [SITE],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.48, h: 0.28 }], text: [{ lines: ['VANOC/COVAN', 'ARTISS AMINCO®'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M22 1.9Q66 -1.5 112 1.9Q146 5.1 152 15.9Q210 14.9 256 19.1Q277 22.4 281 33.6Q290 65.3 296 104.5Q300 130.7 300 149.3Q299 162.4 286 163.8Q200 168.5 110 168Q60 167.5 22 164.3Q8 162.4 5 153.1Q0 130.7 0 102.7Q1 56 8 20.5Q11 4.7 22 1.9Z',
  draw(k) {
    const m = k.metal
    const land = (d, fill) => k.p(d, fill, m, 1.9)
    const mark = games2010(k, { x: 71.5, y: 23.8, s: 0.655, sy: 0.635, ringSize: 0.93, line: m, width: 2.2, ink: INK, rings: INK, ringWidth: 1.7, bold: 0.3, colours: { head: '#1f7a35', arms: NAVY, body: '#5d82a6', left: '#c9333c', right: '#e08a1c' } })
    const words = [['British', 179, 92, 36.5], ['Columbia', 177.5, 101.3, 53.5], ['Lottery', 176.3, 110.7, 41], ['Corporation', 175, 120, 68.5]]
    return [
      k.layer('Ground', k.p(this.cut, SKY)),
      k.layer('Hills', land('M140 42.5L182 49.5V74.7H140Z', SHADE), land('M140 64.4L182 70.9V78.4H140Z', HILL), land('M183 57.9H240Q257 67.2 276 72.3L183 75.1Z', HILL), land('M190 74.7L300 71.9V97.1Z', HILL),
        land('M130 76.5L198 74.2L300 97.1V122.3L120 135.3Z', FIELD), land('M0 130.7L120 135.3L300 121.8V145.6L70 150.3L0 156.3Z', NEAR), land('M0 156.3Q30 152.6 70 150.5L128 148.4L300 145.1V169.9H0Z', HILL)),
      k.layer('Symbol', `<g transform="matrix(1 0 -0.08 1 4.4 0)">`, k.reuse(SITE, { x: 176.5, y: 33, w: 73, h: 46, all: NAVY, outline: [m, 2.8] }), '</g>'),
      k.layer('Name', words.map(([line, x, y, w]) => k.text(line, { x, y, h: 7.3, w, align: 'left', font: 'libre-franklin-800i', fill: NAVY }))),
      k.layer('Tile', k.p('M25 4.7Q70 0.9 114 5.1Q150 8.4 149.5 21.5L145 60.7L139.5 98L133 136.3Q131 146.1 119 146.5Q80 147.9 38 144.2Q10 140.9 6.5 131.6Q2 102.7 5 60.7Q8 28 11 15.9Q14 6.1 25 4.7Z', CREAM, m, 6)),
      k.layer('Emblem', mark.figure, mark.name, mark.rings),
      k.layer('Rim', k.p(this.cut, 'none', m, 11))
    ]
  }
}
