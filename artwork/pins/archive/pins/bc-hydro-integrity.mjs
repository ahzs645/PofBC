import { gamesMarks } from './bc-hydro-sprouting-bulb.mjs'

const WHITE = '#f3f3ee'
const GREEN = '#36962a'
const BLUE = '#0f68ab'
const PINE = '#0a7560'
const TEAL = '#1791a4'
const HYDRO = 'public/identity-collected/northern-bc-travel-guides/bc-hydro-for-generations-2012.svg'

export default {
  id: 'bc-hydro-integrity',
  title: 'BC Hydro Integrity Medal',
  place: 'British Columbia',
  topic: 'public',
  listings: ['185292649120'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [173, 300], mm: 18, sizeFrom: 'usual', ground: GREEN, when: '2010',
  blurb: 'A medal for a light bulb, ribbon and all.',
  about: ['BC Hydro gave its values their own pins for the Vancouver 2010 Winter Games. Integrity came as a medal, with an energy-saving light bulb where the champion would be.', 'It is all one piece: a striped ribbon, a silver bar and a round medal ringed in rough silver.'],
  details: [
    { part: 'Ribbon', label: 'The ribbon', words: 'Stripes of green, white and blue stand on either side of a white panel with the Games marks and BC Hydro’s name.' },
    { part: 'Medal', label: 'The medal', words: 'Bands of green, teal and blue cross the disc, with thin silver lines between them.' },
    { part: 'Bulb', label: 'The light bulb', words: 'A coiled energy-saving bulb stands upright in the middle.' },
    { part: 'Integrity', label: 'Integrity', words: 'One of the values BC Hydro named on its pins, in plain white capitals.' }
  ],
  uses: [HYDRO], links: [],
  backing: {}, backSeen: false,
  cut: 'M2 0H171Q173 0 173 2V131Q173 133 171 133H138V150.800A83.500 83.500 0 1 1 35 150.800V133H2Q0 133 0 131V2Q0 0 2 0Z',
  draw(k) {
    const cut = this.cut
    const [cx, cy, r] = [86.500, 216.500, 71]
    const stripe = (x, w, colour) => k.p(k.rect(w, 109, 0, x, 4.500), colour)
    const band = (from, to, colour) => {
      const [a, b] = [from, to].map((y) => +Math.sqrt(Math.max(0, r * r - (y - cy) ** 2)).toFixed(2))
      return k.p(`M${cx - a} ${from}H${cx + a}A${r} ${r} 0 0 1 ${cx + b} ${to}H${cx - b}A${r} ${r} 0 0 1 ${cx - a} ${from}Z`, colour)
    }
    const glass = (d) => k.p(d, WHITE, k.metal, 5)
    const tubes = ['M71 191Q67 181 74 178L104 172Q109 173 108.500 178Q108 182 103 183L82 186L90 203H82Z', 'M95 202L98 189Q102 183 105 187L102 202Z', 'M73 163L102 158Q107 159 107 164Q106 169 101 170L75 175Q69 175 68 170Q68 165 73 163Z', 'M73 151L99 146Q104 146 104.500 151Q104 156 99 157.500L75 162Q68 161 68 156.500Q68 152 73 151Z']
    return [
      k.layer('Ground', k.p(cut, k.metal)),
      k.layer('Ribbon',
        stripe(4, 20.500, GREEN), stripe(27.500, 8, WHITE), stripe(38.500, 20.500, BLUE), stripe(62, 49, WHITE), stripe(114, 20.500, BLUE), stripe(137.500, 8, WHITE), stripe(148.500, 20.500, GREEN),
        gamesMarks(k, { stones: [73.500, 9.500, 0.500], rings: [76.800, 40, 0.520], slopes: [76.500, 53.500, 0.540], sweeps: [81.500, 82, 0.560] },
          { stone: ['#0c8a4f', '#1d2a5c', '#4a5fa6', '#d2431d', '#f08c30'], slope: ['#1277bd', '#1d2a5c', '#0c8a62'], ring: '#4d5470', sweep: '#1d2a5c' }),
        k.p(k.rect(40, 1.400, 0, 66.500, 97), '#5b6167'),
        k.reuse(HYDRO, { crop: [22.579, 40.925, 78.019, 14.2], x: 70, y: 102.500, w: 33, h: 6.200 }),
        k.l('M2 117.500H171', k.struck, 2)),
      k.layer('Medal', k.c(cx, cy, 83.500, k.metal, k.struck, 1.600), k.c(cx, cy, 73.500, k.metal, k.struck, 1.800),
        band(145.600, 158, GREEN), band(161, 177, PINE), band(180, 197, TEAL), band(200, 230.500, BLUE), band(233.500, 252, TEAL), band(255, 273, PINE), band(276, 287.400, GREEN)),
      k.layer('Bulb', tubes.map(glass), glass('M72 206Q72 202 76 202H103Q107 202 106.500 206Q104 226 97 236H81Q74 226 72 206Z'), k.p('M81 236H98L96 249Q90 253 84 249Z', k.metal), k.l('M83 241L96 239.500M84 246L95 244.500', k.struck, 1.600)),
      k.layer('Integrity', k.text('INTEGRITY', { x: cx, y: 270, h: 12, w: 80, font: 'libre-franklin-500', fill: WHITE })),
      k.layer('Rim', k.p('M2 0H171V115H2Z', 'none', k.metal, 6))
    ]
  }
}
