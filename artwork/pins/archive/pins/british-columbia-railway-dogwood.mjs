const GREEN = '#17402a'
const YELLOW = '#f4b513'
const WHITE = '#eceff0'
const SITE = 'public/identity-collected/bc-railway-company/bcr-dogwood-dark-lettering.svg'

export default {
  id: 'british-columbia-railway-dogwood',
  title: 'British Columbia Railway dogwood', place: 'British Columbia',
  topic: 'transit',
  listings: ['127053641486'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 155], mm: 28, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'The railway’s green and gold dogwood, with its full name spelled out in white.',
  about: [
    'Before it was BC Rail, the line was the British Columbia Railway, and its trains wore the provincial flower on a yellow disc.',
    'This polished pin sets the dogwood beside the whole name, white letters let into three gold strips, with a fine white line running round the edge like a coach stripe.'
  ],
  details: [
    { part: 'Dogwood', label: 'The dogwood', words: 'Five gold petals tipped with white, five green leaves between them and a yellow heart.' },
    { part: 'Name', label: 'British Columbia Railway', words: 'Broad modern capitals, stacked in three lines.' },
    { part: 'Border', label: 'The border', words: 'A white line set between two gold ones.' }
  ],
  uses: [SITE],
  links: [{ label: 'BC Rail identity', to: { view: 'gallery', logos: 'collected-bc-railway-company' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M14 0H286Q300 0 300 14V141Q300 155 286 155H14Q0 155 0 141V14Q0 0 14 0Z',
  draw(k) {
    const g = k.metal
    const strip = (d) => k.p(d, g, g, 3)
    const word = (crop, y, w) => k.reuse(SITE, { crop, x: 112, y, w, h: 18, all: WHITE })
    const round = (turn, d, fill, line, width) => k.repeat(5, (i) => k.move(58, 77.500, k.rot(turn + i * 72, 0, 0, k.p(d, fill, line, width))))
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Field', k.p(k.rect(272, 127, 1, 14, 14), GREEN)),
      k.layer('Border', k.p(k.rect(287, 142, 9, 6.500, 6.500), 'none', WHITE, 4)),
      k.layer('Dogwood', k.c(58, 77.500, 41, YELLOW, g, 4.5), round(36, 'M-15 -14L-11.500 -30L0 -38L11.500 -30L15 -14Z', g),
        k.c(58, 77.500, 14, g), round(0, 'M0 -4Q-15 -12 -13 -23Q-8 -30 0 -28Q8 -30 13 -23Q15 -12 0 -4Z', g), round(0, 'M-9.500 -19Q-7 -26.500 0 -25Q7 -26.500 9.500 -19Q8 -16 5 -17.500Q0 -20 -5 -17.500Q-8 -16 -9.500 -19Z', WHITE), round(36, 'M0 -34L-6.500 -27.500L-5 -20.500H5L6.500 -27.500Z', GREEN), k.c(58, 77.500, 5.500, YELLOW)),
      k.layer('Name', strip('M108 32H236V56H108Z'), strip('M108 66H160V80H172V66H274L282 90H108Z'), strip('M108 100H252L240 124H108Z'),
        word([416, 11, 716, 105], 35, 120), word([416, 133, 1010, 114], 69, 166), word([416, 260, 856, 110], 103, 135))
    ]
  }
}
