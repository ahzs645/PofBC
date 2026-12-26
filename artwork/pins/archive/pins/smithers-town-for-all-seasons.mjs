const ID = 'smithers-town-for-all-seasons'
const [WHITE, BLUE] = ['#eceeea', '#17408f']

export default {
  id: ID,
  title: 'Smithers, A Town For All Seasons', place: 'Smithers', topic: 'north',
  listings: ['226125588535'],
  kind: 'plaque', size: [280, 300], mm: 19, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Raised blue lettering on a tiny white plastic pin that bulges round the words.',
  about: ['Smithers calls itself a town for all seasons, and here the slogan climbs across a circle in quick blue handwriting.', 'The pin is moulded white plastic. Its edge swells wherever a line or a letter breaks out of the ring, so the shape follows the words.'],
  details: [
    { part: 'Smithers', label: 'Smithers', words: 'Tall, narrow capitals sit between two rules, and both the first S and the last curl under the line.' },
    { part: 'Slogan', label: 'A Town For All Seasons', words: 'The script runs uphill, and the tail of the F hangs right out of the circle.' }
  ],
  links: [{ label: 'Smithers identity', to: { view: 'gallery', logos: 'collected-municipality-smithers' } }, { label: 'Tourism Smithers identity', to: { view: 'gallery', logos: 'collected-tourism-smithers' } }],
  backSeen: true, backStory: 'The back is smooth white plastic with a butterfly clutch over the post.',
  cut: 'M38.6 45A140 145 0 0 1 241.4 45H259A9 9 0 0 1 259 63H254Q250 64 250 69V97Q250 104 257 105Q271 105 275.4 108A140 145 0 0 1 72.4 272Q66 273 65 280L64 287Q62 300 50 300Q37 300 37 287L39 266Q39 257 31 254Q21 249 20 238Q20 232 25 227A140 145 0 0 1 4.6 108Q8 105 14 105H18Q24 104 24 98V69Q24 64 19 63A9 9 0 0 1 19 45Z',
  draw(k) {
    const line = (d) => k.l(d, BLUE, 4)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Ring', line('M42.500 52A133 135 0 0 1 233 52M22 54H254M54 115.500H204M28 116H13.500Q8 132 7 146Q7 168 13 191M21 208Q25 216 31 223M235 116H264Q268 124 269 133M257 204A133 135 0 0 1 66 256')),
      k.layer('Smithers', k.p(k.traced(ID, 'name'), BLUE)),
      k.layer('Slogan', k.p(k.traced(ID, 'slogan'), BLUE))
    ]
  }
}
