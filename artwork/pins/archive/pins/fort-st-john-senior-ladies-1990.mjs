const CREAM = '#e3d9b0'
const BROWN = '#3a2114'
const GREEN = '#1c6b43'
const GRASS = '#6f9a2a'

export default {
  id: 'fort-st-john-senior-ladies-1990',
  title: '1990 Senior Ladies Provincials, Fort St. John',
  place: 'Fort St. John',
  topic: 'games',
  listings: ['274766951786'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 168], mm: 25, sizeFrom: 'ruler', ground: CREAM, when: '1990',
  blurb: 'A long low hall, three spruces and a provincial championship.',
  about: [
    'Fort St. John hosted the Senior Ladies Provincials in 1990, and its pin gives the place of honour to a building: a long hall under a huge striped roof, with lawns in front and spruce trees at the door.',
    'It is a careful little drawing, down to the vents on the ridge.'
  ],
  details: [
    { part: 'Hall', label: 'The hall', words: 'Slanting gold lines run the whole length of the dark roof, over pale walls and small windows.' },
    { part: 'Spruces', label: 'Three spruces', words: 'Two stand beside the entrance and one shades the far corner.' },
    { part: 'Lettering', label: '1990 Senior Ladies Provincials', words: 'The event follows the upper edge and the host city the lower one.' }
  ],
  links: [{ label: 'Fort St. John identity', to: { view: 'gallery', logos: 'collected-municipality-fort-st-john' } }],
  backing: { pattern: 'smooth', boxes: [{ x: 0, y: -0.26, w: 0.3, h: 0.12 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M150 0C250 0 300 38 300 84C300 130 250 168 150 168C50 168 0 130 0 84C0 38 50 0 150 0Z',
  draw(k) {
    const g = k.metal
    const at = (d, fill, width = 2) => k.p(d, fill, g, width)
    const spruce = (x, top, foot, wide) => {
      const n = 7
      const side = (s) => Array.from({ length: n }, (_, i) => { const y = top + 7 + (foot - top - 7) * (i + 1) / n; const r = wide * (0.45 + 0.55 * (i + 1) / n); return [[x + s * r, y - 1.500], [x + s * r * 0.72, y]] }).flat()
      return at(k.polygon([x, top], ...side(1), ...side(-1).reverse()), GREEN, 1.800)
    }
    const word = { font: 'jost-400', fill: g, stroke: g, strokeWidth: 1.1 }
    const roof = 'M24 73L98 60H262V86H239V104H226L206 84H150L112 88H68L60 111H29Z'
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Lawns', at('M55 129L98 110H176L140 127Z', GRASS), at('M163 125L186 107L240 104L216 124Z', GRASS)),
      k.layer('Hall',
        at('M66 88H98V112H29V108H60ZM98 88H152V110H98ZM150 85H207L224 104H150Z', CREAM), at('M239 86H262V98L252 100L239 104Z', CREAM), at('M250 83H260V99L250 101ZM260 72H269V95L260 98Z', CREAM),
        k.p(roof, BROWN, g, 2.400), `<clipPath id="roof"><path d="${roof}"/></clipPath><g clip-path="url(#roof)">${k.l(Array.from({ length: 21 }, (_, i) => `M${40 + i * 11.500} 56L${8 + i * 11.500} 114`).join(''), g, 2)}</g>`,
        k.l('M239 62V104M245 63V85M251 63V85M257 63V85', g, 1.800),
        at('M73 59H81V63H73ZM125 55H133V60H125ZM139 55H147V60H139ZM159 56H167V60H159ZM201 56H209V60H201ZM239 56H247V61H239Z', g, 1), k.l('M177 60L179 54H181L183 60', g, 2), k.p(k.rect(8, 4, 1, 176, 50), g),
        at('M74 93H89V110H74Z', BROWN), k.l('M79 93V110M84 93V110', g, 1.600), at('M179 91H189V106H179Z', BROWN), at('M165 96H171V100H165ZM197 96H203V100H197ZM208 96H214V100H208Z', BROWN, 1.600)),
      k.layer('Spruces', spruce(38, 70, 104, 7), spruce(122, 48, 110, 9), spruce(144, 66, 108, 7)),
      k.layer('Lettering',
        k.pathText('1990 SENIOR LADIES PROVINCIALS', { along: 'M27 66C46 40 90 27 145 26C205 25 250 34 266 55', h: 12, fit: true, ...word }),
        k.pathText('FORT ST JOHN, B C', { along: 'M69 149Q138 165 207 152', h: 12, fit: true, ...word }),
        k.l('M211 140L215 134L216 141M220 137L222 134L224 137M227 137L229 134V143M233 137Q236 131 238 137M241 137Q243 131 245 137M247 134L249 138M253 133L247 145', g, 1.500)),
      k.layer('Rim', k.p(this.cut, 'none', g, 7))
    ]
  }
}
