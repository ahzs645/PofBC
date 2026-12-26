const WHITE = '#fbfbf7'
const NAVY = '#121a86'
const GREEN = '#2f7d3b'
const YELLOW = '#f7dd1d'
// The print runs from green to navy across the hills; here in even steps.
const mix = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - u) + parseInt(b.slice(i, i + 2), 16) * u).toString(16).padStart(2, '0')).join('')
const STEPS = Array.from({ length: 18 }, (_, i) => i < 9 ? mix('#459a4a', '#1c5a38', i / 9) : mix('#1c5a38', '#121a86', (i - 9) / 9))

export default {
  id: 'kootenay-boundary-sunrise',
  title: 'Regional District of Kootenay Boundary', place: 'Kootenay Boundary', topic: 'towns',
  listings: ['236557832419'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 221], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Sun comes up over a long wave of green and blue.',
  about: [
    'The regional district runs from the Columbia at Trail west along the border to Big White, and its emblem keeps all that country to one rolling line and a sunrise.',
    'The hills shade from green on the left into deep blue on the right, as land turns into water.'
  ],
  details: [
    { part: 'Hills', label: 'Hills and water', words: 'One wave does for both. It crests in green and dips into blue.' },
    { part: 'Sun', label: 'The sun', words: 'Nine sharp rays fan out from half a yellow disc on the horizon.' },
    { part: 'Name', label: 'The name', words: 'Regional District of sits small and green in the dip of the wave, and Kootenay Boundary runs the full width below.' }
  ],
  links: [{ label: 'Regional District of Kootenay Boundary identity', to: { view: 'gallery', logos: 'collected-regional-district-kootenay-boundary' } }],
  backing: { pattern: 'brushed' }, backSeen: true,
  cut: 'M2 0H298Q300 0 300 2V219Q300 221 298 221H2Q0 221 0 219V2Q0 0 2 0Z',
  draw(k) {
    const font = 'jost-500'
    return [
      k.layer('Ground', k.p(this.cut, k.metal), k.p(k.rect(284, 204, 0, 8, 8.500), WHITE)),
      k.layer('Border', k.p(k.rect(281, 201, 0, 9.500, 10), 'none', NAVY, 1.500), k.p(k.rect(273, 193, 0, 13.500, 14), 'none', NAVY, 1.500)),
      k.layer('Hills',
        k.p(k.rect(246, 124, 0, 27, 40), NAVY),
        STEPS.map((fill, i) => k.p(k.rect(i ? 7.500 : 54, 124, 0, i ? 80 + (i - 1) * 7 : 27, 40), fill)),
        k.p('M26 39H274V51.500C255 63 232 79 200 79C145 79 135 42 88 42C72 42 48 47 26 62Z', WHITE)),
      k.layer('Sun', k.p('M75 164L36 152L77 150L46 120L83 135L65 97L99 121L95 78L115 113L124 73L133 113L153 76L151 119L187 90L165 131L206 117L173 146L218 151L180 164Z', YELLOW)),
      k.layer('Name',
        k.text('Regional', { x: 157, y: 42, h: 13.500, w: 82, align: 'left', font, fill: GREEN, stroke: GREEN, strokeWidth: 0.7 }),
        k.text('District of', { x: 157, y: 65.500, h: 13.500, w: 87, align: 'left', font, fill: GREEN, stroke: GREEN, strokeWidth: 0.7 }),
        k.text('Kootenay Boundary', { x: 150, y: 191.500, h: 18.500, w: 247, font, fill: NAVY, stroke: NAVY, strokeWidth: 0.9 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
