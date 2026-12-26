import { traced } from '../../../../scripts/pins/archive/kit.mjs'

const ID = 'surrey-i-love'
const GREEN = '#0f3b22'
const RED = '#bd1a16'
const FIELD = '#b0852f'
const trace = new Proxy({}, { get: (_, name) => traced(ID, name) })
const HOLE = 'M147 52C145 42 154 32 167 32C176 32 182 36 187 42C193 34 204 23 216 22C225 22 226 31 224 40C221 53 211 66 206 78C202 87 200 98 193 100C184 98 170 82 160 73C153 66 148 60 147 52Z'

export default {
  id: ID,
  title: 'I Love Surrey', place: 'Surrey', topic: 'towns',
  listings: ['384952312349'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 203], mm: 25, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'A brushed red heart, open right through the middle, over a slab-lettered Surrey.',
  about: [
    'The oldest way to say it, spelled out for Surrey: a green letter I, a red heart and the name in stout slab letters.',
    'The heart is drawn like two strokes of a brush and it is a real opening, so whatever the pin is worn on shows through.'
  ],
  details: [
    { part: 'Heart', label: 'The heart', words: 'Two sweeps of red meet at the point. The right one ends in a dry, split brush mark.' },
    { part: 'Letters', label: 'I and Surrey', words: 'Dark green enamel fills typewriter-style letters, each with its own gold edge.' }
  ],
  links: [{ label: 'Surrey identity', to: { view: 'gallery', logos: 'collected-municipality-surrey' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: trace.cut, openings: [HOLE], post: { x: -0.02, y: -0.08 },
  draw(k) {
    const outlined = (d, fill) => k.p(d, k.metal, k.metal, 5) + k.p(d, fill)
    return [
      k.layer('Ground', k.p(this.cut, FIELD)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6), k.p(HOLE, 'none', k.metal, 5)),
      k.layer('Heart', outlined(trace.heart, RED)),
      k.layer('Letters', outlined(trace.letters, GREEN))
    ]
  }
}
