import { TRANSIT } from './bc-transit-stacked.mjs'

const BLUE = '#0b8ec4'
const WHITE = '#f1f5f4'
const SKIN = '#cd8f66'
const ID = 'bc-transit-earth-day-1990'

export default {
  id: ID,
  title: 'Earth Day Festival, free transit', place: 'Vancouver',
  topic: 'transit', when: 'April 21, 1990',
  listings: ['326706976220'],
  kind: 'round', size: [300, 300], mm: 56, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'The planet wears a sticking plaster, and the button itself was your bus fare.',
  about: [
    'This button was a ticket. Anyone wearing it on April 21, 1990 rode B.C. Transit free from 10 in the morning to 6 at night.',
    'The picture makes the point of the Earth Day Festival in one look: the globe has been hurt, and someone has put a bandage on it.'
  ],
  details: [
    { part: 'Bandage', label: 'The bandage', words: 'A huge sticking plaster runs right across the planet and past it on both sides.' },
    { part: 'Offer', label: 'Free B.C. Transit', words: 'The terms of the ride are printed on the bandage: 10 a.m. to 6 p.m. with this button.' },
    { part: 'Globe', label: 'The globe', words: 'Brown land and dark seas show under white cloud.' },
    { part: 'Festival', label: 'EARTH DAY FESTIVAL', words: 'Heavy white capitals bend round the top in two rows.' }
  ],
  links: [TRANSIT],
  backing: {}, backSeen: true,
  draw(k) {
    const bold = { font: 'arimo-700', fill: WHITE, stroke: WHITE, strokeWidth: 1.4 }
    const line = (words, y, h, w, x = 154) => k.text(words, { x, y, h, w, ...bold })
    return [
      k.layer('Ground', k.p(k.rect(300, 300), BLUE)),
      k.layer('Globe', k.c(154, 165, 66, WHITE), k.p(k.traced(ID, 'land'), '#c07b3c'), k.p(k.traced(ID, 'sea') + k.traced(ID, 'south'), '#3b4369')),
      k.layer('Festival', k.arcText('EARTH DAY', { cx: 152, cy: 163, r: 113.500, h: 28.500, at: -2, span: 133, ...bold }), k.arcText('FESTIVAL', { cx: 154, cy: 164, r: 74, h: 26.500, at: -1, span: 138, ...bold })),
      k.layer('Bandage', k.p(k.rect(256, 65, 30, 24, 144), SKIN, '#7a5140', 1.6),
        `<g stroke-dasharray="0 6.400">${k.repeat(18, (i) => k.l(`M${i % 2 ? 37 : 40.2} ${149 + i * 3.2}H267`, '#e2b592', 2.7))}</g>`),
      k.layer('Offer', line('FREE B.C. TRANSIT', 165.500, 15.500, 206), line('10 a.m.—6 p.m.', 185.500, 14.500, 158, 156), k.text('WITH THIS BUTTON', { x: 154, y: 204.500, h: 12.500, w: 146, font: 'arimo-700', fill: WHITE })),
      k.layer('Date', k.arcText('APRIL  21,  1990', { cx: 152, cy: 163, r: 112, h: 19, inside: true, at: 181, span: 92, ...bold, strokeWidth: 0.8 }))
    ]
  }
}
