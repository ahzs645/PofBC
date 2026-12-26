const GREEN = '#1f5230'
const BLUE = '#1d62c4'
const WHITE = '#f1f2f6'
const NAME = 'artwork/bc-ferries/legacy-wordmark-reconstruction.svg'

export default {
  id: 'bc-ferries-dogwood-flag',
  title: 'B.C. Ferries dogwood flag', place: 'British Columbia',
  topic: 'transit',
  listings: ['325670920202'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 266], mm: 15, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'The fleet’s own flag, dogwood and all, flying on a pin the size of a fingernail.',
  about: [
    'BC Ferries flew a green house flag with a white dogwood, the province’s flower drawn in five clean petals.',
    'This tiny pin keeps the ripple of the cloth and adds a blue band below, part sea and part nameplate.'
  ],
  details: [
    { part: 'Dogwood', label: 'The dogwood', words: 'Five angular petals split by fine lines, the ferry fleet’s old emblem.' },
    { part: 'Band', label: 'The blue band', words: 'The lower third of the flag turns sea blue along a wave.' },
    { part: 'Name', label: 'B.C. FERRIES', words: 'The company’s rounded letters run along the wave, here with points in B.C.' }
  ],
  uses: [NAME],
  links: [{ label: 'BC Ferries, geometric dogwood house flag', to: { view: 'flags', flag: 'bc-ferries-geometric-dogwood' } }, { label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', text: [{ lines: ['AT'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M0 21Q0 18 3 17C35 2 70 -1 100 1C150 6 175 26 230 23C255 21 278 15 296 7Q300 5 300 10V246Q300 249 297 250C265 264 235 268 205 265C160 262 130 246 85 247C50 248 25 254 4 260Q0 261 0 257Z',
  draw(k) {
    const name = (crop, x, w) => k.reuse(NAME, { crop, x, y: 0, w, h: 27, all: k.struck })
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Band', k.p('M0 189C35 178 70 175 100 178C150 184 175 199 225 196C255 194 280 189 300 183V270H0Z', BLUE, k.struck, 3.500)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 9)),
      k.layer('Dogwood', k.p('M152 26L179 48Q184 53 181 60Q187 56 194 58.500L223 80L210 112Q208 116 203 116Q209 120 208 128L200 159H164Q155 159 152.500 152Q150 159 142 159H112L101 128Q99 120 105 116Q99 115 97 111L81 77L110 59Q117 56 123 60Q120 53 125 47Z', WHITE, k.struck, 3.6),
        k.l('M123 60L144 87M181 60L161 87M105 116L135 106M203 116L174 106M152.500 152V118', k.struck, 5), k.c(152.500, 99, 5, k.struck)),
      k.layer('Name', `<g transform="translate(21 199) rotate(2.4)">${name([0, 0, 88, 100], 0, 27)}${name([92, 0, 95, 100], 34, 29)}${k.c(31, 25.500, 2.4, k.struck)}${k.c(68, 25.500, 2.4, k.struck)}${name([222, 0, 600, 100], 77, 178)}</g>`)
    ]
  }
}
