const SITE = 'public/identity-collected/buy-bc/vertical-colour.svg'
const WHITE = '#f6f5f1'

export default {
  id: 'buy-bc-sunrise',
  title: 'Buy BC',
  place: 'British Columbia',
  topic: 'public',
  listings: ['116054841133'],
  kind: 'round',
  size: [300, 300], mm: 35, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'Sun, hills and sea in one small circle: the Buy BC mark on a white button.',
  about: [
    'Buy BC asks shoppers to pick food grown and made in British Columbia. Its mark is the whole province seen at a glance, with a gold sun fanning out over a green hillside and deep blue water.',
    'You will know it from grocery shelves. Here it is something to wear.'
  ],
  details: [
    { part: 'Sun', label: 'The sun', words: 'Nine separate gold rays spread over the hills, with no disc at the middle.' },
    { part: 'Land and water', label: 'Land and water', words: 'A green ridge folds over a rounded blue bowl of sea, and the two finish the circle the rays begin.' },
    { part: 'Name', label: 'buyBC', words: 'The word buy leans forward in light letters. BC stands up heavy and straight.' }
  ],
  links: [{ label: 'Buy BC', to: { view: 'initiatives', initiative: 'buy-bc' } }],
  uses: [SITE],
  backing: { text: [{ lines: ['RECYCLED PAPER'], x: 0, y: -0.32, style: 'printed' }] }, backSeen: true,
  draw(k) {
    const part = (crop, colour) => k.reuse(SITE, { crop, x: 63 + (crop[0] - 502.35) * 0.768, y: 20 + (crop[1] - 465.1) * 0.768, w: crop[2] * 0.768, h: crop[3] * 0.768, drop: ['#e11b22', '#fdb913', '#008066', '#005a9c'].filter((c) => !colour[c]), colours: colour })
    const page = [502.35, 465.1, 225.32, 321.88]
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), WHITE)),
      k.layer('Sun', part(page, { '#fdb913': '#f0ab35' })),
      k.layer('Land and water', part(page, { '#008066': '#0b7a50', '#005a9c': '#223a8c' })),
      k.layer('Name', part(page, { '#e11b22': '#df3a33' }))
    ]
  }
}
