const NAVY = '#101d6b'
const SITE = 'public/identity-collected/northern-bc-travel-guides/fort-st-john-energetic-black-2012.svg'

export default {
  id: 'fort-st-john-energetic-city',
  title: 'Fort St. John, The Energetic City',
  place: 'Fort St. John',
  topic: 'north',
  listings: ['296872241070'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 204], mm: 25, sizeFrom: 'ruler', ground: NAVY,
  blurb: 'The city’s sunrise mark in gold on navy, with its slogan underneath.',
  about: ['Fort St. John calls itself “The Energetic City”, and its pin says so in gold on deep blue.', 'The arched top follows the rising sun in the city’s mark.'],
  details: [
    { part: 'Sunrise', label: 'Sunrise', words: 'Two broad arcs open over a peaked sun, the emblem the city used on its signs and guides.' },
    { part: 'Name', label: 'Fort St. John', words: 'The name is set in capitals with a tall J that drops below the line.' },
    { part: 'Slogan', label: 'The Energetic City', words: 'The slogan sits under a thin gold rule, in leaning letters.' }
  ],
  uses: [SITE],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M0 104Q0 101 3 101H36Q42 101 43.5 95A107.2 107.2 0 0 1 256.500 95Q258 101 264 101H297Q300 101 300 104V201Q300 204 297 204H3Q0 204 0 201Z',
  draw(k) {
    const cut = this.cut
    const mark = (crop, box) => k.reuse(SITE, { crop, ...box, all: k.metal })
    return [
      k.layer('Ground', k.p(cut, NAVY)),
      k.layer('Rim', k.p(cut, 'none', k.metal, 7)),
      k.layer('Sunrise', mark([0.45, 4, 64.8, 32.4], { x: 72, y: 22, w: 156, h: 78 })),
      k.layer('Name', mark([67.3, 9, 90.3, 16.6], { x: 22, y: 117, w: 256, h: 43 })),
      k.layer('Rule', k.p(k.rect(260, 2.6, 0, 20, 162), k.metal)),
      k.layer('Slogan', mark([79, 27.4, 65, 9], { x: 45, y: 170, w: 217, h: 22 }))
    ]
  }
}
