const BLACK = '#14120f'
const BLUE = '#1c74b8'
const RED = '#b01520'
const ORANGE = '#e2532a'
const YELLOW = '#e3ab1c'
const GREEN = '#1d6b34'
const ID = 'penticton-summer-games-1995'
const SITE = 'public/identity-recovered/municipalities/penticton/municipal-penticton-annual-report-2016.svg'

export default {
  id: ID,
  title: 'BC Summer Games Participant, Penticton 1995',
  place: 'Penticton',
  topic: 'games',
  listings: ['227642450349'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 219], mm: 32, sizeFrom: 'usual', ground: '#d6aa51', when: '1995',
  blurb: 'Penticton’s blossom, script and lake burst out of a gold oval.',
  about: [
    'Penticton had the BC Summer Games in 1995 and put its own signature right across the middle of the participants’ pin. The name is so long that it hangs over both sides of the oval.',
    'The last letter sweeps round into a little view of the city: a beach, pines, sails and Okanagan Lake.'
  ],
  details: [
    { part: 'Blossom', label: 'The blossom', words: 'Red petals and a scatter of berries stand for the orchards.' },
    { part: 'Penticton', label: 'Penticton', words: 'The brush lettering of the city’s logo, in black.' },
    { part: 'Lake', label: 'The lake', words: 'A blue strip runs behind the name and joins the water in the round picture.' },
    { part: 'Lettering', label: 'Participant', words: 'The event and the wearer’s part in it are in slim black capitals on the gold.' }
  ],
  links: [
    { label: 'Penticton identity', to: { view: 'gallery', logos: 'collected-municipality-penticton' } },
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } }
  ],
  uses: [SITE],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M157 0C205 0 247 24 267 64Q275 68 284 78C294 90 300 106 300 118Q298 138 283 149Q273 156 260 158C246 196 204 219 157 219C115 219 80 203 62 178Q48 180 40 167L37 157Q28 159 22 154Q8 156 3 145Q0 138 4 130Q-1 122 3 112L8 108Q0 104 0 94Q2 76 36 74C56 28 104 0 157 0Z',
  draw(k) {
    const g = k.metal
    const at = (part, fill) => k.p(k.traced(ID, part), fill, g, 2.6) + k.p(k.traced(ID, part), fill)
    const place = (...marks) => `<g transform="matrix(1.555 0 0 1.55 0.500 76)" fill-rule="evenodd">${marks.join('')}</g>`
    const word = { font: 'oswald-600', fill: BLACK }
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Lake', place(at('water', BLUE), at('strips', BLUE), at('yellow', YELLOW), at('green', GREEN))),
      k.layer('Blossom', place(at('red', RED), at('orange', ORANGE), at('centre', YELLOW))),
      k.layer('Penticton', place(k.p(k.traced(ID, 'black'), BLACK))),
      k.layer('Lettering', k.text('1995', { x: 158, y: 38, h: 18, w: 48, ...word }), k.text('BC SUMMER GAMES', { x: 158, y: 67, h: 17, w: 200, ...word }), k.text('PARTICIPANT', { x: 156, y: 192, h: 18, w: 134, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
