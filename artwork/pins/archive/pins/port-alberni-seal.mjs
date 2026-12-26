const WHITE = '#eef0f3'
const SKY = '#85d3e6'
const NAVY = '#17264f'
const YELLOW = '#ecc03c'
const BROWN = '#96503f'
const GREEN = '#1f7a3c'
const RED = '#cf3a35'
const ID = 'port-alberni-seal'

export default {
  id: ID,
  title: 'City of Port Alberni seal', place: 'Port Alberni', topic: 'towns',
  listings: ['137899752874'],
  kind: 'enamel', enamel: 'soft', metal: 'gold', size: [300, 300], mm: 28, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A ship under full sail heads out at sunrise, above a shield of trees, tools, fruit and fish.',
  about: ['There is a lot going on in Port Alberni’s seal. A square-rigged ship passes a red sun, with long spiky rays filling a pale blue sky.', 'Below the waves sits a white shield in four parts: a pick and hammer, an evergreen, an apple and two fish. The ribbons on either side read “Perseverance” and “Prosperity”.'],
  details: [
    { part: 'Ship and sun', label: 'Ship and sunrise', words: 'White sails, a brown hull and a sun just clearing the water.' },
    { part: 'Shield', label: 'The shield', words: 'Each quarter shows something the valley lives on: mining, forest, farm and sea.' },
    { part: 'Ribbons', label: 'The ribbons', words: 'Two yellow ribbons curl up from the shield, one for each word of the motto.' },
    { part: 'Words', label: 'City of Port Alberni', words: 'Slim gold capitals circle the white band, with a small star on each side.' }
  ],
  links: [{ label: 'Port Alberni identity', to: { view: 'gallery', logos: 'collected-municipality-port-alberni' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const m = k.metal
    const trace = (name, fill) => k.p(k.traced(ID, name), fill)
    const at = (d, fill, w = 1.800) => k.p(d, fill, m, w)
    const mirror = (markup) => k.move(287, 0, markup, -1, 1)
    const wave = (y) => `M38 ${y}` + Array.from({ length: 11 }, (_, i) => `q10 ${i % 2 ? 2.600 : -2.600} 20 0`).join('')
    const ribbon = at('M66 178Q74 164 88 162Q98 163 98 171Q98 176 94 177Q96 188 86 195Q78 196 74 190Z', YELLOW) + at('M46 172Q44 163 54 163Q64 165 66 176Q80 200 104 213V232Q64 214 46 172Z', YELLOW)
    const fish = (y) => at(`M151 ${y}Q160 ${y - 6} 172 ${y - 2}L180 ${y - 5}L178 ${y}L180 ${y + 4}L172 ${y + 2}Q160 ${y + 5} 151 ${y}Z`, GREEN, 1.400)
    const starlet = (x) => k.repeat(8, (i) => k.rot(45 * i, x, 155, k.l(`M${x} 151V143`, m, 1.500)))
    const letters = { cx: 147.500, cy: 148.500, font: 'cinzel-400', fill: m, stroke: m, strokeWidth: 0.900 }
    const over = (words, from, to, h = 18) => k.arcText(words, { ...letters, r: 115.500, h, at: (from + to) / 2, span: to - from })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Sea', k.c(147.500, 148.500, 108, m), '<clipPath id="sea"><path d="M30 146H265V270H30Z"/></clipPath><g clip-path="url(#sea)">' + k.c(147.500, 148.500, 107, NAVY) + '<clipPath id="disc"><path d="' + k.ellipse(147.500, 148.500, 107) + '"/></clipPath><g clip-path="url(#disc)">' + k.l([148.500, 152.500, 156.500, 160.500].map(wave).join(''), m, 2.100) + '</g></g>'),
      k.layer('Ship and sun', trace('sky', SKY), trace('brown', BROWN), trace('sails', WHITE), k.p('M110 51Q117 47 122 50L129 49L127 53Q119 52 112 55Z', RED, m, 1)),
      k.layer('Ribbons', ribbon, mirror(ribbon), k.pathText('PERSEVERANCE', { along: 'M51 172Q66 208 102 225', h: 6, w: 68, font: 'arimo-700', fill: m }), k.pathText('PROSPERITY', { along: 'M187 224Q222 206 237 172', h: 6, w: 60, font: 'arimo-700', fill: m })),
      k.layer('Shield',
        at('M102 165H185V234Q184 242 175 244Q152 246 143.500 254Q135 246 112 244Q103 242 102 234Z', WHITE, 2.600), k.l('M143.500 165V253M102 201H185', m, 2),
        k.l('M113 196L132 175M130 196L115 175M113 183Q114 174 125 173M129 171L139 180', m, 2), k.l('M130 172L138 179', m, 4),
        at('M165 170L171 179L168 179L174 187L170 187L177 195H167V198H163V195H153L160 187L156 187L162 179L159 179Z', GREEN, 1.200),
        at('M122 219Q130 215 135 222Q138 233 130 241Q122 246 114 240Q107 232 111 222Q115 216 122 219Z', RED, 1.600), at('M112 210Q120 203 128 212Q120 216 112 210Z', GREEN, 1.200), at('M134 219Q141 223 139 233Q133 228 134 219Z', GREEN, 1.200), k.l('M123 218Q126 212 134 216', m, 1.600),
        fish(213), fish(231)),
      k.layer('Words', over('CITY', -79, -46), over('OF', -43.500, -34.500, 12), over('PORT', -30, 7), over('ALBERNI', 17, 83), k.arcText('BRITISH COLUMBIA', { ...letters, r: 133, h: 18, inside: true, at: 180, span: 138 }), starlet(24.500), starlet(270.500)),
      k.layer('Rim', k.c(147.500, 148.500, 108, 'none', m, 3), k.p(this.cut, 'none', m, 9))
    ]
  }
}
