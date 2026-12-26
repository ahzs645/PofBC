import { traced } from '../../../../scripts/pins/archive/kit.mjs'

const ID = 'surrey-i-love'
const GREEN = '#0f3b22'
const RED = '#bd1a16'
const FIELD = '#b0852f'
const trace = new Proxy({}, { get: (_, name) => traced(ID, name) })
const HOLE = 'M147 52C145 42 154 32 167 32C175 32 179 34 182 37Q187 41.500 192 36.500C197 30 206 23 216 22C225 22 226 31 224 40C221 53 211 66 206 78C202 87 200 98 193 100C184 98 170 82 160 73C153 66 148 60 147 52Z'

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
    const heart = 'M181 20C173 13 157 10 146 15C130 22 126 38 129 53C134 74 161 98 196 116L209 108Q208 92 218 74C227 58 235 45 236 35C236 27 232 22 226 18L230 14C223 6 212 2 203 4C193 6 186 12 181 20Z'
    const strokes = [
      ['M79 35.500H99M81 101H102.500', 13.500], ['M90 36V100', 17],
      ['M41 117C35 110 28 109 22 110C10 112 7 126 13 134C19 142 30 142 37 147C47 154 46 168 39 174C31 181 18 179 11 170', 16.500], ['M43 109V124M6.500 162V181', 11],
      ['M56 127.500H66M83 127.500H95M97 177H106', 10.500], ['M66.500 128V163Q67 177 80 177Q94 176 95.500 163V128', 15],
      ['M112 127.500H122M115 177H137M150 127.500H165M158 176H182', 10.500], ['M124 128V176M167.500 128V175', 15], ['M126 137Q131 126 141 126M169 137Q174 126 184 126', 11], ['M141.500 129V135M184.500 129V134', 14],
      ['M206 148H233Q235 125 220.500 124.500Q206 125 205.500 148Q206 171 221 171Q231 171 234 163', 14],
      ['M245 122H260M277 122H292', 10], ['M252 125L268 164', 16], ['M286 125L269 166Q262 193 252 194', 13], ['M247 188V190', 17]
    ]
    const letters = (fill, extra) => strokes.map(([d, w]) => k.l(d, fill, w + extra)).join('')
    return [
      k.layer('Ground', k.p(this.cut, FIELD)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6), k.p(HOLE, 'none', k.metal, 5)),
      k.layer('Heart', k.p(heart, RED, k.metal, 3), k.l('M207 11Q218 11 227 16', k.metal, 2)),
      k.layer('Letters', letters(k.metal, 4.500), letters(GREEN, 0))
    ]
  }
}
