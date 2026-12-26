const GREEN = '#0c4517'
const HILL = '#2c8a51'
const EARTH = '#4b2112'
const SKY = '#4a8ade'

export default {
  id: 'bc-forest-service-kamloops-region',
  title: 'BC Forest Service, Kamloops Region',
  place: 'Kamloops',
  topic: 'public',
  listings: ['405112986431'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [222, 300], mm: 16, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'Lightning strikes beside the tree on the Kamloops region’s own oval.',
  about: ['The Kamloops region took the Forest Service’s tree and mountains and added something it knew all too well: a bolt of lightning.', 'Kamloops sits in some of the driest forest country in the province, where summer storms start fires.'],
  details: [
    { part: 'Tree', label: 'The evergreen', words: 'A tall tree on a bare trunk, as on the service’s emblem, here with a lake and brown hills at its foot.' },
    { part: 'Lightning', label: 'The lightning', words: 'The dark bolt is not on the usual emblem. It comes down right beside the tree.' },
    { part: 'Name', label: 'Kamloops Region', words: 'The service’s name runs over the top of the oval and the region’s runs underneath.' }
  ],
  links: [{ label: 'BC Forest Service identity', to: { view: 'gallery', logos: 'collected-sub-bc-forest-service' } }, { label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  maker: 'Dapper Sports',
  backing: { pattern: 'smooth', fitting: 'bare-post', boxes: [{ x: 0, y: -0.26, w: 0.5, h: 0.2 }], text: [{ lines: ['DAPPER SPORTS'], style: 'sunk' }] },
  backSeen: true,
  cut: 'M111 0A111 150 0 0 1 111 300A111 150 0 0 1 111 0Z',
  draw(k) {
    const gold = [k.metal, 2.2]
    const name = { font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.7 }
    // The scene is drawn past the oval and trimmed to it.
    const oval = k.ellipse(113, 149, 71.500, 112)
    const within = (...shapes) => `<clipPath id="scene"><path d="${oval}"/></clipPath><g clip-path="url(#scene)">${shapes.join('')}</g>`
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Sky and hills', within(k.p(oval, SKY),
        k.p('M36 191L58 184L68 190L82 191L96 180L106 173L118 179L129 188L144 184L155 193L167 190L190 201V270H36Z', HILL, ...gold),
        k.p('M36 210L52 206L64 202L74 208L90 205L99 200L110 206L128 203L145 201L163 206L190 211V270H36Z', EARTH, ...gold),
        k.p('M36 228H190V270H36Z', SKY, ...gold),
        k.p('M36 226L62 230L72 240L88 236L102 239L124 236L142 241L158 238L166 230L190 226V270H36Z', GREEN, ...gold)), k.p(oval, 'none', k.metal, 3)),
      k.layer('Lightning', k.p('M161 90L147 110L142.500 133L150.500 130L140 164L149 160.500L147 188L156 165L166.500 130L158 134L164 113L157 115.500Z', EARTH, ...gold)),
      k.layer('Tree', k.p('M110 140H117.500L120 240H113Z', GREEN, ...gold), k.p(k.traced(this.id, 'tree'), GREEN, k.metal, 2.4), k.l('M88 84Q93 90 100 85M104 78Q110 84 116 79M97 112Q104 118 110 112M116 104Q121 110 127 106M118 124Q124 130 130 125M94 136Q100 141 106 136', k.metal, 2)),
      k.layer('Name', k.arcText('B.C. FOREST SERVICE', { cx: 111, cy: 150, r: 82, ry: 119, h: 17.500, at: 0, span: 156, ...name }),
        k.arcText('KAMLOOPS REGION', { cx: 111, cy: 150, r: 99, ry: 137, h: 17.500, at: 180, inside: true, span: 147, ...name })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
