const ID = 'sooke-sunset-fir'
const BROWN = '#a86f10'
const GOLDEN = '#f1c23a'
const ORANGE = '#ee7a1e'
const BLACK = '#15110c'
const LINE = '#4a2c14'

// Printed dots that thin out down the sky and thicken again toward the near shore.
const dots = (k, from, to, big, small) => k.repeat(Math.round(Math.abs(to - from) / 1.8), (i) => {
  const t = i / Math.round(Math.abs(to - from) / 1.8)
  const y = from + (to > from ? 1 : -1) * 1.8 * i
  return `<path d="M${12 + (i % 2) * 0.9} ${y.toFixed(1)}H290" fill="none" stroke="${ORANGE}" stroke-width="${(big + (small - big) * t).toFixed(2)}" stroke-linecap="round" stroke-dasharray="0 1.8"/>`
})

export default {
  id: ID,
  title: 'District of Sooke', place: 'Sooke', topic: 'towns',
  listings: ['356122420867'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 196], mm: 28, sizeFrom: 'usual', ground: '#d6aa51',
  blurb: 'A tall fir stands against a sunset over Sooke’s basin and hills.',
  about: [
    'The District of Sooke pin looks out across the water at sunset. The hills lie in layers of brown, the sky and the inlet burn from orange down to gold, and two gulls cross overhead.',
    'A lone fir is too tall for the picture. Its top climbs out of the frame, and the brass follows it up into a small peak.'
  ],
  details: [
    { part: 'Fir', label: 'The fir tree', words: 'A ragged coastal conifer in black, rooted at the bottom of the scene and poking out over the top edge of the pin.' },
    { part: 'Water', label: 'Sky and water', words: 'The colour comes from fine printed dots, thick at the top for orange and sparse at the horizon for gold.' },
    { part: 'Name', label: 'District of Sooke', words: 'The name is set in heavy black Roman type on the bare brass.' }
  ],
  links: [{ label: 'Sooke identity', to: { view: 'gallery', logos: 'collected-municipality-sooke' } }, { label: 'Flag of the District of Sooke', to: { view: 'flags', flag: 'cha-36-flag-2' } }],
  backing: {}, backSeen: false,
  cut: 'M0 62Q0 48 14 48L40 47.500Q47 47.500 47.500 41C47.500 35 49 32 54 28.500C58 25.500 62 25.500 67 24.500C73 23 75 21 77 16C80 8 83 2 88 0.500Q91 -0.500 94 1.500C97 4 99 8 102 13C105 17.500 109 16.500 114 18C118 19.500 118.500 23 118.500 28C119 35 124 39 128 43Q131 47.500 137 47.500H286Q300 48 300 62V182Q300 196 286 196H14Q0 196 0 182Z',
  draw(k) {
    const panel = 'M11.500 70Q11.500 59 23 59H279Q290.500 59 290.500 70V156H11.500Z'
    const light = k.traced(ID, 'light')
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Hills', k.p(panel, BROWN)),
      k.layer('Water', k.p(light, GOLDEN), `<clipPath id="sooke-light"><path d="${light}"/></clipPath><g clip-path="url(#sooke-light)">${dots(k, 58, 90, 2.5, 0.5)}${dots(k, 147, 100, 2.5, 0.2)}</g>`, k.p(light, 'none', LINE, 0.9)),
      k.layer('Gulls', k.l('M145.500 66Q151 66.500 154 70.500Q158 68.500 162.500 71.500M161.500 78.500Q167 78 170.500 81Q174 79.500 178.500 82', BLACK, 1.1)),
      k.layer('Fir', k.p(k.traced(ID, 'tree'), BLACK)),
      k.layer('Frame', k.p('M10.500 70Q10.500 58 23 58H279Q291.500 58 291.500 70V175Q291.500 187 279 187H23Q10.500 187 10.500 175ZM10.500 157.500H291.500', 'none', BLACK, 1.900)),
      k.layer('Name', k.text('District of Sooke', { x: 149.500, y: 183, h: 19.500, w: 245, font: 'tinos-700', fill: BLACK, stroke: BLACK, strokeWidth: 0.5 }))
    ]
  }
}
