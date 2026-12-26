const GREEN = '#14502e'
const PETAL = '#e8d695'
const LEAF = '#cfc6ae'

export default {
  id: 'bc-eagles',
  title: 'BC Eagles',
  place: 'British Columbia',
  topic: 'public',
  listings: ['275233393735'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [240, 300], mm: 25, sizeFrom: 'usual', ground: GREEN,
  blurb: 'An eagle flies across a green British Columbia with a dogwood in its hair.',
  about: ['The pin is cut to the shape of the province, bare gold islands and all, with a big dogwood blooming over the northern border.', 'A gold eagle with its wings up crosses the middle, between “B.C.” and “Eagles”.'],
  details: [
    { part: 'Flower', label: 'The dogwood', words: 'The provincial flower, in pale enamel with its leaves behind, sticks up past the top of the map.' },
    { part: 'Eagle', label: 'The eagle', words: 'The bird is drawn in gold line, wings high and claws down.' },
    { part: 'Coast', label: 'The coast', words: 'A strip of plain gold stands for the islands, Haida Gwaii down to Vancouver Island.' }
  ],
  links: [],
  backing: { pattern: 'pebbled' }, backSeen: true,
  cut: 'M5.54 42.07Q9.96 40.96 38.75 42.07L47.6 31V11.07Q52.03 2.21 60.89 0 69.74 6.64 76.38 16.61L91.88 14.39 105.17 17.71Q114.02 8.86 126.2 6.64 129.52 19.93 127.31 31L121.77 39.85 125.09 53.14 133.95 56.46 154.98 60.89Q159.41 64.21 158.3 75.28L156.09 123.99 164.94 130.63 167.16 143.91 176.01 158.3 184.87 179.34 187.08 188.19 182.66 197.05 193.73 214.76 220.3 245.76 222.51 259.04 236.9 271.22Q241.33 275.65 240.22 295.57 239.11 301.11 231.37 300H211.44L204.8 292.25 118.45 290.04Q102.95 287.82 91.88 276.75 74.17 254.61 67.53 230.26L56.46 202.58 45.39 174.91Q38.75 141.7 31 108.49L18.82 73.06 3.32 66.42Q-1.11 59.78 0 50.92Z',
  draw(k) {
    const s = 300 / 271
    const at = (...shapes) => k.move(-5 * s, -12 * s, shapes.join(''), s)
    const gold = [k.metal, 2.4]
    const petal = 'M83 52Q70 46 71 35Q74 27 82 30Q88 25 94 30Q102 30 102 38Q100 48 83 52Z'
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Land', at(k.p('M12 55H112L117 66L141 70L143 126L149 130L150 140L154 150L164 165L168 180L166 190L176 208L199 236L203 250L216 262L217 274Q216 280 212 280H199L190 271L111 269L104 258L97 250L92 240L85 230L76 227L70 221L68 200L62 194L61 185L60 170L50 160V146L55 134L53 124L45 110L25 68L11 69Q9 61 12 55Z', GREEN))),
      k.layer('Coast', at(k.p('M26 74L42 108L50 124L51 134L46 146L39 124ZM47 166L56 174L57 188L52 183ZM70 229L83 234L90 246L100 258L106 268Q92 268 84 252Z', k.metal, k.struck, 1.300))),
      k.layer('Flower', at(k.p('M76 40Q60 48 49 40V23Q53 16 60 13Q72 20 76 32ZM96 38Q98 26 118 19Q121 31 119 40L104 52ZM60 62L48 78Q46 62 50 54ZM98 66L106 84Q112 72 114 60Z', LEAF, ...gold),
        [0, 72, 144, 216, 288].map((turn) => k.rot(turn + 4, 82, 55, k.p(petal, PETAL, ...gold))).join(''), k.c(82, 55, 4.500, k.metal))),
      k.layer('Letters', at(k.text('B.', { x: 67, y: 123, h: 29, w: 27, align: 'left', font: 'archivo-narrow-700', fill: k.metal }), k.text('C.', { x: 103, y: 123, h: 29, w: 27, align: 'left', font: 'archivo-narrow-700', fill: k.metal }), k.text('EAGLES', { x: 146.500, y: 244.500, h: 18, w: 82, font: 'archivo-narrow-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.6 }))),
      k.layer('Eagle', at(k.p('M61 141Q66 140 72 149L89 157L103 165L107 168L98 170L87 168Q75 161 70 153Z', k.metal, k.metal, 1),
        k.p('M83 185Q85 174 96 172L88 168L100 171L108 175L116 171L122 176L119 184L108 186Q97 180 90 184Q87 184 83 185Z', k.metal, k.metal, 1),
        k.p('M114 172Q116 158 126 148L148 137L139 152Q131 164 119 174Z', GREEN, k.metal, 3.400), k.l('M118 170Q128 162 132 148', k.metal, 2.400), k.e(115, 178, 4.500, 2.600, GREEN),
        k.l('M119 180L145 186L140 191L122 186M121 183L143 187.500M119 184L127 195M116 185L123 194', k.metal, 3), k.c(105, 193, 6, 'none', k.metal, 2.600), k.l('M101 187L97 196M104 199L100 201M109 186L111 196', k.metal, 2.600))),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
