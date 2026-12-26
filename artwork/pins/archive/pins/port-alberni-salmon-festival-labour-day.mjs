const TEAL = '#2d8790'
const GREEN = '#5fa81f'
const ID = 'port-alberni-salmon-festival-labour-day'

export default {
  id: ID,
  title: 'Port Alberni Salmon Festival, Labour Day weekend',
  place: 'Port Alberni', topic: 'festivals',
  listings: ['257624473922'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: TEAL,
  blurb: 'A silver salmon on teal, swimming home over a lime green island.',
  about: [
    'Port Alberni saves its Salmon Festival for the Labour Day weekend, when the fish are running. This square pin says when and where in sturdy slab letters.',
    'The salmon sweeps across the map of Vancouver Island towards a star at the head of the Alberni Inlet.'
  ],
  details: [
    { part: 'Salmon', label: 'The salmon', words: 'The fish is bare metal, with rows of teal scales along its back and rays in its fins.' },
    { part: 'Vancouver Island', label: 'Vancouver Island', words: 'The island is bright green, and a small star shows Port Alberni.' },
    { part: 'Lettering', label: 'Labour Day Weekend', words: 'All four lines are left as shining metal in the teal.' }
  ],
  links: [{ label: 'Port Alberni identity', to: { view: 'gallery', logos: 'collected-municipality-port-alberni' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M3 0H297Q300 0 300 3V297Q300 300 297 300H3Q0 300 0 297V3Q0 0 3 0Z',
  draw(k) {
    const m = k.metal
    const line = (words, x, y, h, w) => k.text(words, { x, y, h, w, font: 'rokkitt-800', fill: m, stroke: m, strokeWidth: 0.8 })
    return [
      k.layer('Ground', k.p(this.cut, TEAL)),
      k.layer('Vancouver Island', k.p(k.traced(ID, 'green'), GREEN, m, 3.4), k.p(k.traced(ID, 'green'), GREEN)),
      k.layer('Salmon', k.p('M262 151L254 154L259 156Q246 162 232 157Q216 152 200 154Q172 153 152 152L134 156L128 160L116 157L100 153.500Q86 158 81 170Q78 190 71 203H66Q58 180 58 160L48 146Q62 147 75 146Q88 137 100 126L120 111L134 101L145 87.500Q158 88 170 100Q188 104 206 108Q236 116 252 131Q260 141 262 151Z', m),
        k.p(k.traced(ID, 'spots'), TEAL), k.l('M140 100L146 91M146 99L151 91.500M152 98.500L156 93.500M158 99L161 96.500M52 148.500L64 151M54 151.500L65 155M62 163L70 160M62 170L71 166M63.500 177L73 172M65 184L74.500 179M67 191L74.500 187', TEAL, 1.800), k.c(249, 141, 2.200, TEAL)),
      k.layer('Star', k.l('M190 169L213 167L242 158M192 166Q214 158 240 176', m, 1.700), k.p(k.star(185.500, 168.500, 11, 4.500, 5, 8), TEAL, m, 2.400)),
      k.layer('Lettering', line('PORT ALBERNI', 151, 52, 24.500, 252), line('Salmon Festival', 150.500, 81, 19.500, 255), line('Labour Day', 150, 231, 24, 202), line('Weekend', 151, 264, 25, 162)),
      k.layer('Rim', k.p(this.cut, 'none', m, 17))
    ]
  }
}
