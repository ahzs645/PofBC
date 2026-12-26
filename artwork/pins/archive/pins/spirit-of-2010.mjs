const SITE = 'public/identity-display/initiative-spirit-of-2010-spirit-of-2010.light.svg'
const NAVY = '#1b2080'

export default {
  id: 'spirit-of-2010',
  title: 'Spirit of 2010',
  place: 'British Columbia',
  topic: 'games',
  listings: ['255305871987'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 300], mm: 22, sizeFrom: 'usual', ground: NAVY,
  blurb: 'Four bright numerals in a navy frame, from the years before the 2010 Winter Games.',
  about: [
    'Spirit of 2010 was a British Columbia program that spread the excitement of the coming Winter Games to communities all over the province. This little square is its mark, worn whole.',
    'The words are quiet and bookish. All the colour goes into the year.'
  ],
  details: [
    { part: 'Mark', label: 'Spirit of 2010', words: 'Tall roman capitals, a leaning “of” between two rules, and a year in blue, yellow, green and red.' }
  ],
  uses: [SITE],
  links: [{ label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M2 0H298Q300 0 300 2V298Q300 300 298 300H2Q0 300 0 298V2Q0 0 2 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, NAVY), k.p(k.rect(281, 281, 0, 9.500, 9.500), '#fbfbf8')),
      k.layer('Mark', k.reuse(SITE, { x: 0, y: 0, w: 300, h: 300, colours: { '#005584': NAVY, '#0081c4': '#1c6fd0', '#fcb02e': '#f6be1a', '#019d58': '#1c8f3c', '#ee304c': '#e0242b' } })),
      k.layer('Frame', k.l(k.rect(290.500, 290.500, 0, 4.750, 4.750), NAVY, 9.500))
    ]
  }
}
