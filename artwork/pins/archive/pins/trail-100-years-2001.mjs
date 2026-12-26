const ID = 'trail-100-years-2001'
const CREAM = '#e6dfb8'
const ORANGE = '#c8641f'
const BLACK = '#161412'

export default {
  id: ID,
  title: 'City of Trail, 100 years', place: 'Trail', topic: 'towns',
  listings: ['227569045140'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 229], mm: 28, sizeFrom: 'usual', ground: CREAM, when: '2001',
  blurb: 'A centennial 100 made from a smokestack and two bridge arches.',
  about: [
    'Trail became a city in 1901 and wore this oval pin for its hundredth birthday in 2001.',
    'The number is built from the town itself. The 1 is a striped smokestack from the smelter on the hill. Each zero is half a bridge, an arch with its hangers above the deck and an orange curve reflected below.'
  ],
  details: [
    { part: 'Hundred', label: 'The 100', words: 'A leaning stack with black and orange bands stands beside two arched bridge spans.' },
    { part: 'Trail', label: 'City of Trail', words: 'Trail is in bold slanted black letters, with small silver capitals tucked in above.' },
    { part: 'Years', label: '1901 to 2001', words: 'The two years run along the foot in raised silver figures.' },
    { part: 'Ring', label: 'The ring', words: 'An orange line circles the cream enamel inside the broad silver edge.' }
  ],
  links: [{ label: 'Trail identity', to: { view: 'gallery', logos: 'collected-municipality-trail' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 114.500A150 114.500 0 0 1 300 114.500A150 114.500 0 0 1 0 114.500Z',
  draw(k) {
    const S = k.metal
    const zero = (x, rx) => {
      const id = `trail-zero-${x}`
      const inner = k.ellipse(x, 129, rx - 10, 23.5)
      const bars = k.repeat(6, (i) => `M${(x - rx + 17 + i * (2 * rx - 27) / 6).toFixed(1)} 128L${(x - rx + 22 + i * (2 * rx - 27) / 6).toFixed(1)} 100`)
      return `<clipPath id="${id}"><path d="${inner}"/></clipPath><clipPath id="${id}-low"><path d="M0 129H300V200H0Z"/></clipPath>` +
        k.p(k.ellipse(x, 129, rx, 32.5), S, ...edge) + `<g clip-path="url(#${id}-low)">${k.e(x, 129, rx - 5, 28, 'none', ORANGE, 6)}</g>` +
        k.p(inner, CREAM) + `<g clip-path="url(#${id})">${k.l(bars, S, 2)}${k.l('M60 128H250', S, 2.6)}</g>`
    }
    const edge = [k.struck, 1.600]
    const slab = { font: 'rokkitt-800', fill: S, stroke: k.struck, strokeWidth: 1.300 }
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Ring', k.e(150, 114.5, 129, 93.5, 'none', S, 13.500), k.e(150, 114.5, 129, 93.5, 'none', ORANGE, 8.500)),
      k.layer('Rim', k.p(this.cut, 'none', S, 17)),
      k.layer('Trail', k.text('CITY OF', { x: 157.500, y: 66.500, h: 10.500, w: 73, ...slab }), k.p(k.traced(ID, 'trail'), S, k.struck, 5.800), k.p(k.traced(ID, 'trail'), S, S, 4.600), k.p(k.traced(ID, 'trail'), BLACK)),
      k.layer('Hundred', zero(126.5, 35.5), zero(200, 37.5), k.p('M83 99.500H99L81.500 162.500H62Z', S, ...edge), k.p('M86 102H96.500L94 111.800H82.500ZM80 121.500H91.500L89.800 126.200H78Z', BLACK), k.p('M81.800 114H93.800L92.500 119.300H80.500Z', ORANGE)),
      k.layer('Years', k.text('1901', { x: 101.500, y: 176, h: 10.500, w: 71, ...slab }), k.e(150.500, 169.500, 5, 3.500, S, k.struck, 0.7), k.text('2001', { x: 199.500, y: 176, h: 10.500, w: 75, ...slab }))
    ]
  }
}
