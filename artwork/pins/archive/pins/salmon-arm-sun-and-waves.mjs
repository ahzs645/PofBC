import { traced } from '../../../../scripts/pins/archive/kit.mjs'

const ID = 'salmon-arm-sun-and-waves'
const BLUE = '#182a92'
const GREEN = '#23893a'
const SKY = '#3685cf'
const BLACK = '#14130f'
const trace = new Proxy({}, { get: (_, name) => traced(ID, name) })

export default {
  id: ID,
  title: 'Salmon Arm, sun and hills', place: 'Salmon Arm', topic: 'towns',
  listings: ['325231721154'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 214], mm: 24, sizeFrom: 'ruler', ground: BLUE, maker: 'Lasting Creations, Peachland',
  blurb: 'A gold sun over green hills and a curl of blue lake.',
  about: [
    'One green line draws the hills above Salmon Arm. Look again and the lake below them has the long back and pointed tail of a fish.',
    'The town’s name dashes underneath in quick black brush letters, and the edge of the pin follows every stroke.'
  ],
  details: [
    { part: 'Sun', label: 'The sun', words: 'Half a sun and four rays in raised gold, coming up behind the ridge.' },
    { part: 'Hills', label: 'The hills', words: 'A band of green rises to one peak and runs from edge to edge of the oval.' },
    { part: 'Lake', label: 'The lake', words: 'A pale blue wave with a tapering end, so it can be read as water or as a salmon.' },
    { part: 'Name', label: 'Salmon Arm', words: 'The name is written fast with a long loop under the S.' }
  ],
  links: [{ label: 'Salmon Arm identity', to: { view: 'gallery', logos: 'collected-municipality-salmon-arm' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['Lasting Creations', 'Peachland, B.C.', '1-800-499-6899'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: trace.cut,
  draw(k) {
    const line = [k.metal, 5]
    const over = (name, fill) => k.p(trace[name], fill, ...line) + k.p(trace[name], fill)
    const sun = 'M100 76C96 60 104 44 120 39.500C136 35 151 41 160 56C150 45 138 41.500 124 44.500C108 48 100 58 103 76Z'
    const rays = 'M130 14.500L126 34.500L136 35ZM172 27L156.500 37.500L161.500 43.500ZM83.500 36.500L107 45L101.500 50.500ZM79.500 65L93 61.500L94 66Z'
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Oval', k.e(154, 72, 139, 66, BLUE)),
      k.layer('Sun', k.p(sun + rays, k.metal, k.metal, 0.6)),
      k.layer('Hills', `<clipPath id="salmon-arm-oval"><path d="${k.ellipse(154, 72, 139, 66)}"/></clipPath><g clip-path="url(#salmon-arm-oval)">${over('green', GREEN)}</g>`),
      k.layer('Lake', over('wave', SKY)),
      k.layer('Name', 
        k.l('M98 130.500C84 133 66 139 53 146C39 155 28 165 26 171C30 173 38 168 46 168.500C56 169 59 173 57 179C52 188 38 197 25 203C14 208 4 210 5 203C8 195 20 187 40 184', BLACK, 5.600),
        k.l('M87 156C78 153 64 168 62 177C66 181 80 165 88 156C83 164 78 173 78 177Q81 178 86 173M122 136.500C108 150 90 168 86 176Q90 177 97 170M121 148Q112 157 103 170M105 167Q116 154 122 151Q126 152 114 169M116 166Q127 153 134 150Q138 151 126 168Q129 170 135 166M153 151C146 151 137 162 139 168C144 171 157 160 156 152Q155 149 151 153M170 151Q163 160 156 169M159 167Q172 153 181 150Q186 151 176 163Q165 174 165 179Q178 172 189 161C205 150 224 143 244 138', BLACK, 4.500),
        k.l('M243 139C225 151 208 168 200 180Q199 184 206 183L240 181.500L250 184.500', BLACK, 5.200),
        k.l('M187 170C202 164 224 157 247 156.500Q236 162 231 172Q236 173 246 163M260 161Q252 168 246 177M249 173Q260 163 269 162Q271 164 261 176M263 173Q274 163 286 163.500C278 171 264 183 260 190Q264 193 289 187', BLACK, 4.500))
    ]
  }
}
