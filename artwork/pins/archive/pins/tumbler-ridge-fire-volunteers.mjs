const [BLUE, RED, WHITE, INK] = ['#1f3aa6', '#d22c20', '#f4f2ee', '#1b1c2c']
const at = (a, r) => [150 + r * Math.sin(a * Math.PI / 180), 122 - r * Math.cos(a * Math.PI / 180)].map((v) => +v.toFixed(2)).join(' ')
/** One arm's red panel, and the white cross of four flared arms with a small step in each corner. */
const panel = (a, r, s, half) => `M${at(a - half, s)}A${s} ${s} 0 0 1 ${at(a + half, s)}L${at(a + half * 1.12, r)}A${r} ${r} 0 0 0 ${at(a - half * 1.12, r)}Z`
const cross = [0, 90, 180, 270].map((a, i) => `${i ? 'L' : 'M'}${at(a - 41, 87)}A87 87 0 0 1 ${at(a + 41, 87)}L${at(a + 37, 55)}L${at(a + 45, 59)}`).join('') + 'Z'

/** The Tumbler Ridge fire badge: a cross in a blue ring, and a gold ribbon across it. Its centre is 150, 122. */
export function fireBadge(k, { blue, words, foot }) {
  const ribbon = 'M0 107L22 111V101H29V95H271V101H278V111L300 107L288 124L299 143L278 140V145H271V151H29V145H22V140L1 143L12 124Z'
  return [
    k.layer('Ring', k.c(150, 122, 122, blue, k.metal, 6)),
    k.layer('Town', k.arcText('TUMBLER RIDGE', { cx: 150, cy: 122, r: 97, h: 16.500, span: 130, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 1.200 }), k.arcText(foot, { cx: 150, cy: 122, r: 113.500, h: 16.500, inside: true, span: 118, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 1.200 })),
    k.layer('Cross', k.p(cross, WHITE, k.metal, 4), ...[0, 90, 180, 270].map((a) => k.p(panel(a, 70, 51, 24), RED, k.metal, 3.200)), k.c(150, 122, 36, blue, k.metal, 3.600)),
    k.layer('Ribbon', k.p(ribbon + 'M67 95V151H233V95Z', k.metal), k.p('M22 107H278V141H22Z', k.metal), k.l('M22 111V140M278 111V140M29 101H66M29 145H66M234 101H271M234 145H271M30 107V141M270 107V141', k.struck, 1.800),
      k.text(words, { x: 150, y: 131.500, h: 16, w: 218, font: 'jost-500', fill: INK, stroke: INK, strokeWidth: 0.900 }))
  ]
}

const links = [{ label: 'Tumbler Ridge identity', to: { view: 'gallery', logos: 'collected-municipality-tumbler-ridge' } }, { label: 'Flag of the District of Tumbler Ridge', to: { view: 'flags', flag: 'cha-1558-flag-2' } }]

export default {
  id: 'tumbler-ridge-fire-volunteers',
  title: 'Tumbler Ridge Fire Department volunteers', place: 'Tumbler Ridge', topic: 'north',
  listings: ['307323699453'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 244], mm: 32, sizeFrom: 'usual', ground: BLUE,
  blurb: 'A red and white cross in a blue ring, for the town’s volunteer firefighters.',
  about: ['This badge belonged to the volunteers of the Tumbler Ridge Fire Department. It is built like a proper service badge, with a firefighter’s flared cross at the centre.', 'A gold ribbon crosses the front with its ends hanging past the ring.'],
  details: [
    { part: 'Cross', label: 'The cross', words: 'Four white arms flare outward, each with a red panel, round a blue centre.' },
    { part: 'Ribbon', label: 'Fire Department', words: 'Dark letters on a bright gold ribbon with forked ends.' },
    { part: 'Town', label: 'Tumbler Ridge volunteers', words: 'Raised gold capitals run over the top and under the bottom of the ring.' }
  ],
  links: [...links, { label: 'Tumbler Ridge Firefighters Association, 2 years', to: { view: 'pins', pin: 'tumbler-ridge-firefighters-2-years' } }],
  backing: { pattern: 'hammered', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M29.800 101A122 122 0 0 1 270.200 101H278V111L300 107L288 124L299 143L278 140V145H270A122 122 0 0 1 30 145H22V140L1 143L12 124L0 107L22 111V101Z',
  draw(k) { return [k.layer('Ground', k.p(this.cut, k.metal)), ...fireBadge(k, { blue: BLUE, words: 'FIRE DEPARTMENT', foot: 'VOLUNTEERS' })] }
}
