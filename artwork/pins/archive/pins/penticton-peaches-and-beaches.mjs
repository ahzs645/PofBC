const CREAM = '#ebe7d2'
const INK = '#17161a'
const YELLOW = '#f2b41f'
const ORANGE = '#e5742b'
const LEAF = '#1f6549'
const BARK = '#4b2a22'
const HILL = '#bb9280'
const SCRUB = '#746f3f'
const LAKE = '#4f94c4'
const SAND = '#b98d76'
const ID = 'penticton-peaches-and-beaches'

export default {
  id: ID,
  title: 'Penticton Peach Festival, Peaches & Beaches', place: 'Penticton', topic: 'festivals',
  listings: ['820241765756'],
  kind: 'plaque', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: CREAM,
  blurb: 'Three ripe peaches hang over Okanagan Lake, between dry hills and warm sand.',
  about: [
    'Penticton sums up its summer in two words that rhyme: peaches and beaches. This badge for the Peach Festival has plenty of both.',
    'The fruit hangs from a leafy branch, painted in yellow and orange. Below it are the brown Okanagan hills, a band of blue lake and a strip of sand.'
  ],
  details: [
    { part: 'Peaches', label: 'The peaches', words: 'Three of them, each with a deep orange crease and a blush round the edge.' },
    { part: 'Hills', label: 'Okanagan hills', words: 'They are bare and brown, dotted with olive green scrub.' },
    { part: 'Lake and beach', label: 'Peaches & Beaches', words: 'The slogan floats on the lake in loose brush capitals, quotation marks and all.' }
  ],
  links: [
    { label: 'Penticton identity', to: { view: 'gallery', logos: 'collected-municipality-penticton' } },
    { label: 'Flag of the City of Penticton', to: { view: 'flags', flag: 'cha-158-flag-2' } }
  ],
  maker: 'The Gold Leaf Imprinters, Vernon, B.C.',
  backing: { text: [{ lines: ['THE GOLD LEAF IMPRINTERS', '2603-41ST STREET  PHONE 542-7831', 'VERNON, B.C.', 'POSTAL CODE V1T 6K3'], x: 0, y: -0.3, style: 'printed' }] }, backSeen: true,
  cut: 'M150 0C232.800 0 300 67.200 300 150S232.800 300 150 300S0 232.800 0 150S67.200 0 150 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const brush = (words, x, w) => k.text(words, { x, y: 227.2, h: 11.6, w, slant: 9, align: 'left', font: 'boogaloo-400', fill: INK })
    const inRing = (markup) => `<clipPath id="peach-ring"><circle cx="150" cy="150" r="140.500"/></clipPath><g clip-path="url(#peach-ring)">${markup}</g>`
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Hills', inRing(t('hills', HILL) + t('scrub', SCRUB) + k.l('M14 171Q50 154 74 149Q86 151 101 164Q125 154 148 143Q166 156 172 171Q178 154 188 153.500Q204 153 213 164.500L220 167Q240 152 266 144Q280 147 292 160', SCRUB, 2.200))),
      k.layer('Lake and beach', inRing(k.p('M0 204.500H300V250H0Z', LAKE) + k.p('M0 243Q60 249 130 247.500Q220 244 300 246V300H0Z', SAND)),
        brush('"', 38, 5.4), brush('PEACHES', 46, 82), brush('&', 142, 13.5), brush('BEACHES', 170.5, 79), brush('"', 254, 5.4)),
      k.layer('Leaves', k.p('M107 56Q114 50 124 51Q138 46 152 53Q164 58 168 66L150 76Q140 90 128 84L108 72Q104 64 107 56Z', YELLOW), t('leaves', LEAF)),
      k.layer('Peaches', t('peach', YELLOW), t('flush', ORANGE)),
      k.layer('Branch', t('branch', BARK)),
      k.layer('Lettering', k.arcText('PEACH FESTIVAL', { cx: 150, cy: 150, r: 110.5, h: 19.4, at: -0.5, span: 157, font: 'alfa-slab-one-400', fill: INK, stroke: INK, strokeWidth: 1.1 }),
        k.arcText('PENTICTON, B.C.', { cx: 150, cy: 150, r: 129, h: 12.6, at: 177.5, span: 95, inside: true, font: 'michroma-400', fill: INK, stroke: INK, strokeWidth: 0.9 }),
        k.c(216.400, 153, 3.700, 'none', INK, 0.9), k.text('C', { x: 216.500, y: 155, h: 4, font: 'arimo-700', fill: INK })),
      k.layer('Ring', k.c(150, 150, 140.200, 'none', INK, 2.900))
    ]
  }
}
