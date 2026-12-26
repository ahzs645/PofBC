import { cityBear } from './terrace-bear-blue-arch.mjs'
const ID = 'terrace-75-2003'
const LOGO = 'public/identity-municipal/terrace/parks-recreation-master-plan-2016-logo.svg'
const [WHITE, BLUE] = ['#f1efec', '#10528f']

export default {
  id: ID,
  title: 'Terrace 75th anniversary', place: 'Terrace', topic: 'north', when: '2003',
  listings: ['296872248209'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [191, 300], mm: 14, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'The city bear and a clever 75, stacked on a slim white pin.',
  about: ['Terrace marked its 75th anniversary in 2003 with this small upright pin, all in white, blue and silver.', 'The city’s bear leads at the top. Below the name, the 7 and the 5 share a single slanting stroke.'],
  details: [
    { part: 'Bear', label: 'The city bear', words: 'The white Kermode bear of the city’s emblem, walking through its blue arch.' },
    { part: 'Seventy-five', label: 'The 75', words: 'One bar on top, one long slope and one round bowl make both figures at once.' },
    { part: 'Year', label: '2003', words: 'Big upright numerals with a slight lean fill the foot of the pin.' }
  ],
  uses: [LOGO],
  links: [{ label: 'Terrace identity', to: { view: 'gallery', logos: 'collected-municipality-terrace' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 2Q0 0 2 0H189Q191 0 191 2V298Q191 300 189 300H2Q0 300 0 298Z',
  draw(k) {
    const year = k.traced(ID, 'year')
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Arch', k.p('M36 76Q38 48 53 32Q70 16 97 15Q124 16 140 34Q153 50 155 76Z', BLUE, k.metal, 2.500)),
      k.layer('Panel', k.p(k.rect(161, 46, 0, 16, 76.500), WHITE, k.metal, 2.200)),
      k.layer('Bear', cityBear(k, { x: 34, y: 11, s: 0.22, sy: 0.232, white: WHITE, blue: BLUE, n: 2.200 })),
      k.layer('Name', k.text('Terrace B.C.', { x: 96.500, y: 108.500, h: 17, w: 146, font: 'arimo-700i', fill: BLUE, stroke: k.metal, strokeWidth: 3 })),
      k.layer('Seventy-five', k.p('M64 128L134 126L132 135.500H106L100 149Q119 148 126 159Q133 171 128 185Q121 204 103 204Q87 203 82 194L88 183Q94 191 104 191Q117 188 118 173Q117 161 102 161Q95 161 90 165L66 203L57.500 198L95 136H64Z', BLUE, k.metal, 4.500), k.p('M64 128L134 126L132 135.500H106L100 149Q119 148 126 159Q133 171 128 185Q121 204 103 204Q87 203 82 194L88 183Q94 191 104 191Q117 188 118 173Q117 161 102 161Q95 161 90 165L66 203L57.500 198L95 136H64Z', BLUE)),
      k.layer('Anniversary', k.text('ANNIVERSARY', { x: 95.500, y: 229, h: 15.500, w: 164, font: 'besley-700', fill: BLUE, stroke: k.metal, strokeWidth: 3.600 }), k.text('ANNIVERSARY', { x: 95.500, y: 229, h: 15.500, w: 164, font: 'besley-700', fill: BLUE, stroke: BLUE, strokeWidth: 1 })),
      k.layer('Year', k.p(year, BLUE, k.metal, 4), k.p(year, BLUE)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
