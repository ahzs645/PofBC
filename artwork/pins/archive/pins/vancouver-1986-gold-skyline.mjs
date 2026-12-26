const NAVY = '#1c1d28'
const SKY = '#81703a'
const SUN = '#c4810f'
const BROWN = '#5c3a2a'
const GREEN = '#39443a'

export default {
  id: 'vancouver-1986-gold-skyline',
  title: 'Vancouver ’86 skyline', place: 'Vancouver', topic: 'expo-pne',
  listings: ['257798391819'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 260], mm: 28, sizeFrom: 'usual', ground: NAVY, when: '1986',
  blurb: 'The sun sinks behind the towers in the bronze and olive of the 1980s.',
  about: [
    'Vancouver’s skyline and mountains are drawn in fine gold lines on this pin from 1986, the year the city turned 100 and held Expo 86.',
    'The colours are the ones found on sofas and vans of the day: olive, rust brown and bottle green, with one bright orange sun.'
  ],
  details: [
    { part: 'Skyline', label: 'Harbour Centre', words: 'The tower with the wide round top is Harbour Centre, whose lookout opened in 1977.' },
    { part: 'Sun', label: 'The sun', words: 'A large orange sun sets behind the downtown towers.' },
    { part: 'Water', label: 'The water', words: 'Gold bars spread further apart as the inlet comes closer.' },
    { part: 'Vancouver 86', label: 'Vancouver ’86', words: 'The name is written in a thin, quick hand.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M26 0H274Q300 0 300 26V234Q300 260 274 260H26Q0 260 0 234V26Q0 0 26 0Z',
  draw(k) {
    const cut = this.cut
    const line = (d, w = 2.600) => k.l(d, k.metal, w)
    const edge = (d, fill) => k.p(d, fill, k.metal, 2.600)
    const bands = [[142.500, 152.500, '#2b2b30'], [152.500, 164.500, NAVY], [164.500, 179.500, '#2b3420'], [179.500, 200, '#30381f']]
    return [
      k.layer('Ground', k.p(cut, NAVY)),
      k.layer('Sky', k.p(k.rect(270, 226, 15, 15, 16), SKY)),
      k.layer('Mountains',
        edge('M15 81Q27 69 34 69Q42 70 53 79L58 78V143H15Z', GREEN), k.p('M57 80H105V143H57Z', GREEN),
        edge('M135 143L171 82L178 76L207 54Q214 52 221 55L230 51Q235 48 241 53L285 91V143Z', GREEN),
        edge('M253 64L263 56Q270 53 277 59L285 65V91Z', NAVY)),
      k.layer('Sun', k.c(87.500, 70.500, 27.500, SUN, k.metal, 2.600),
        edge('M104 128V78L113 69L130 70L141 62Q150 57 160 63L178 76L171 82L154 85V92L135 106L128 128Z', NAVY), k.p('M136 107L154 93V125H136Z', GREEN), line('M135 106L154 92')),
      k.layer('Water', bands.map(([a, b, fill]) => k.p(k.rect(270, b - a, 0, 15, a), fill)).join('')),
      k.layer('Skyline',
        edge('M15 135L20 132L21 116Q21 113 25 113H29Q33 113 33 118L34 131Q37 134 41 131L42 124L47 121V84L54 81L60 79L61 88V133H72V91H83V114H90V69H104V127H110L111 113L118 106L120 99H131L134 106L138 108L139 123H144L145 112H154L162 122L171 123L172 134H180L181 118H192L194 103H206V132H214V94H226V126H238L240 114L243 108H253L256 114L258 130H267L268 110L275 106L276 100H285V143H15Z', BROWN),
        edge('M154 85L171 82V123L162 122L154 111Z', BROWN), line('M83 99H90'),
        edge('M204 84.500L211 75H229L236 84.500L228 94H212Z', BROWN), line('M205 84.500H215M225 84.500H235M219.500 64V75M126 88V99')),
      k.layer('Vancouver 86', k.text('Vancouver’86', { x: 150, y: 236.5, h: 28, w: 222, font: 'patrick-hand-400', fill: k.metal })),
      k.layer('Lines', bands.map(([a]) => line(`M15 ${a}H285`, 3)).join('') + line('M15 200H285', 3)),
      k.layer('Rim', k.p(k.rect(270, 226, 15, 15, 16), 'none', k.metal, 3.400), k.p(cut, 'none', k.metal, 9))
    ]
  }
}
