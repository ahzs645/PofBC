const ID = 'fort-st-james-lions-moose'
const [GREEN, SKY, AMBER, BLUE] = ['#174a2e', '#9dbfe6', '#b96a1d', '#1f2a86']

const MOOSE = 'M100 99Q80 98 62 95Q44 90 37 78Q34 68 37 58L41 70L45 52L50 68L58 46L59 66L66 52L67 68L76 48Q70 62 68 74Q72 86 84 92L102 94Z' +
  'M118 96Q126 92 127 85Q112 70 109 48Q118 66 128 74Q136 84 145 80Q152 70 147 56Q148 46 152 42Q150 54 156 66L157 74Q166 70 170 60Q166 48 169 36Q172 46 175 50Q172 34 176 36L178 46Q182 34 187 25Q190 40 182 58Q180 72 160 84Q146 92 134 97Z' +
  'M100 95Q86 98 82 108L64 132Q56 148 59 156Q64 160 72 157Q82 164 88 158L98 152L104 162L118 172L121 196L138 197L135 168L162 183L160 140Q158 124 160 118Q176 118 181 110Q172 100 150 97L132 98Q116 92 100 95Z'

/**
 * The Lions Clubs emblem as these pins wear it: a lion's head looking out from each side of a gold
 * wheel, with an L on blue in the middle. About 1 unit in radius, drawn round x, y at size r.
 */
export function lionsEmblem(k, x, y, r, { blue = BLUE, words = true } = {}) {
  const n = (v) => +(v * r).toFixed(2)
  const side = (s) => `M${n(s * 0.55)} ${n(-0.72)}L${n(s * 0.8)} ${n(-0.5)}Q${n(s * 0.98)} ${n(-0.36)} ${n(s * 0.94)} ${n(-0.2)}L${n(s * 1.08)} ${n(-0.02)}L${n(s * 0.98)} ${n(0.1)}L${n(s * 1.02)} ${n(0.24)}L${n(s * 0.86)} ${n(0.34)}Q${n(s * 0.84)} ${n(0.56)} ${n(s * 0.5)} ${n(0.74)}Z`
  const type = { cx: 0, cy: 0, font: 'arimo-700', fill: k.struck }
  return k.move(x, y, [
    k.p(side(-1), k.metal), k.p(side(1), k.metal), k.c(0, 0, n(0.86), k.metal), k.p(`M${n(-0.3)} ${n(0.7)}H${n(0.3)}L${n(0.12)} ${n(0.98)}H${n(-0.12)}Z`, k.metal),
    k.repeat(2, (i) => { const s = i ? 1 : -1; return k.l(`M${n(s * 0.62)} ${n(-0.42)}Q${n(s * 0.82)} ${n(-0.3)} ${n(s * 0.78)} ${n(-0.1)}M${n(s * 0.66)} ${n(-0.14)}Q${n(s * 0.78)} ${n(0.02)} ${n(s * 0.68)} ${n(0.16)}M${n(s * 0.92)} ${n(0.06)}L${n(s * 0.82)} ${n(0.12)}M${n(s * 0.72)} ${n(0.34)}Q${n(s * 0.66)} ${n(0.46)} ${n(s * 0.52)} ${n(0.54)}`, k.struck, Math.max(1.100, n(0.05))) }),
    words ? k.arcText('LIONS', { ...type, r: n(0.58), h: n(0.2), at: 0, span: 62 }) + k.arcText('INTERNATIONAL', { ...type, r: n(0.76), h: n(0.15), at: 180, inside: true, span: 88 }) : k.repeat(5, (i) => k.rot(i * 14 - 28, 0, 0, k.l(`M0 ${n(-0.62)}V${n(-0.76)}`, k.struck, 1.300)) + k.rot(i * 14 + 152, 0, 0, k.l(`M0 ${n(-0.62)}V${n(-0.76)}`, k.struck, 1.300))),
    k.c(0, 0, n(0.47), blue, k.struck, Math.max(1.200, n(0.05))), k.text('L', { x: 0, y: n(0.25), h: n(0.5), font: 'rokkitt-800', fill: k.metal })
  ].join(''))
}

export default {
  id: ID,
  title: 'Fort St. James Lions moose',
  place: 'Fort St. James',
  topic: 'north',
  listings: ['820358409560'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 210], mm: 30, sizeFrom: 'usual', ground: GREEN,
  blurb: 'A bull moose in glowing amber, wearing antlers nearly as wide as the pin.',
  about: ['The Lions Club of Fort St. James gave its pin to the local heavyweight, a bull moose with a full rack.', 'Clear amber enamel lets the metal shine through the hide. Behind him are deep forest green and patches of pale blue, and the club’s round emblem sits by his shoulder.'],
  details: [
    { part: 'Moose', label: 'The moose', words: 'Gold lines trace the antlers, the long nose and the dewlap hanging under his chin.' },
    { part: 'Emblem', label: 'The Lions emblem', words: 'An L on blue inside a gold wheel, with a lion looking out on each side.' },
    { part: 'Lettering', label: 'The club', words: 'The club’s name follows the top edge, with B.C. and Canada on either side of the dewlap.' }
  ],
  links: [{ label: 'Fort St. James identity', to: { view: 'gallery', logos: 'collected-municipality-fort-st-james' } }],
  backing: { pattern: 'ribbed', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M0 105a150 105 0 1 0 300 0a150 105 0 1 0 -300 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), k.metal, k.metal, 4.500) + k.p(k.traced(ID, name), fill)
    const type = { cx: 150, cy: 105, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.400 }
    return [
      k.layer('Ground', k.p(this.cut, GREEN)),
      k.layer('Sky', t('sky', SKY)),
      k.layer('Moose', k.p(MOOSE, AMBER, k.metal, 2.800), k.l('M46 62L52 80Q60 90 78 94M58 58L60 78M68 62L64 80M112 60Q118 76 132 86M152 56Q154 72 146 84M178 50Q178 64 160 78M80 128Q92 128 92 140Q86 148 80 146M62 154Q76 158 84 150M86 160Q98 152 110 148Q120 142 124 132M100 122Q98 138 104 146M140 104Q156 100 168 106Q160 112 148 112M133 166L138 190', k.metal, 2.500), k.e(110, 111, 5, 3.600, k.struck, k.metal, 2)),
      k.layer('Emblem', lionsEmblem(k, 240, 145, 28, { words: false })),
      k.layer('Lettering', k.arcText('FORT ST. JAMES LIONS CLUB', { ...type, r: 134.500, ry: 89.500, h: 12, at: -3, span: 130 }), k.arcText('B.C.', { ...type, r: 142, ry: 97, h: 13.500, at: 206, inside: true, span: 21 }), k.arcText('CANADA', { ...type, r: 142, ry: 97, h: 13, at: 160, inside: true, span: 42 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
