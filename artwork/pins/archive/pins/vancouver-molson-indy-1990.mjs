const GOLD = '#dcb83f'
const BLUE = '#1d5a80'
const BLACK = '#17161a'
const RED = '#a3161b'
const ID = 'vancouver-molson-indy-1990'

export default {
  id: ID,
  title: 'Molson Indy Vancouver, Into the 90’s',
  place: 'Vancouver',
  topic: 'games',
  listings: ['298624059899'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 253], mm: 24, sizeFrom: 'ruler', ground: GOLD, when: '1990',
  blurb: 'A race car crosses a stack of bold signs, headed into the 90s.',
  about: [
    'The Molson Indy brought Champ Cars to the streets of Vancouver in 1990, and this pin looks ahead with the words “into the 90’s”.',
    'It is built like a row of trackside boards: blue for the slogan, gold for the race, black for the city and its car, and red for CART, the series the cars raced in.'
  ],
  details: [
    { part: 'Slogan', label: 'Into the 90’s', words: 'Loose brush lettering for a new decade.' },
    { part: 'Race', label: 'Molson Indy', words: 'The race’s name is in fat rounded capitals, black and then red.' },
    { part: 'Car', label: 'The car', words: 'A single-seater with its wing and wheels picked out in gold.' },
    { part: 'CART', label: 'CART', words: 'The four letters of the racing series are cut from one square ribbon.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M36 0H262Q274 0 274 12V60Q274 70 284 70H292Q300 70 300 78V172Q300 180 292 180H288Q274 180 274 194V241Q274 253 262 253H38Q26 253 26 241V194Q26 180 12 180H8Q0 180 0 172V78Q0 70 8 70H16Q26 70 26 60V12Q26 0 38 0Z',
  draw(k) {
    const m = k.metal
    const brush = { font: 'patrick-hand-400', slant: 8, fill: GOLD, stroke: GOLD }
    const bar = (y, h) => k.rect(280, h, 0, 10, y)
    return [
      k.layer('Ground', k.p(this.cut, GOLD)),
      k.layer('Slogan', k.p('M33 73V20Q33 13 40 13H258Q265 13 265 20V73Z', BLUE),
        k.text('into', { x: 88, y: 41, h: 18, w: 54, ...brush, strokeWidth: 1 }), k.text('the', { x: 97, y: 66, h: 18, w: 38, ...brush, strokeWidth: 1 }), k.text('90’s', { x: 189, y: 55, h: 35, w: 106, ...brush, strokeWidth: 2.4 })),
      k.layer('Race', k.text('MOLSON', { x: 97, y: 114, h: 31, w: 168, font: 'league-spartan-800', fill: BLACK, stroke: BLACK, strokeWidth: 1 }), k.text('INDY', { x: 238, y: 114, h: 31, w: 92, font: 'league-spartan-800', fill: RED, stroke: RED, strokeWidth: 1 })),
      k.layer('Vancouver', k.p(bar(122, 7) + bar(131, 5.500) + 'M10 139H160V168H10Z', BLACK), k.text('VANCOUVER', { x: 84, y: 162, h: 16, w: 128, track: 0.28, font: 'archivo-narrow-400', fill: GOLD, stroke: GOLD, strokeWidth: 0.6 })),
      k.layer('Car', k.p('M160 129H290V168H164V139H160Z', BLACK), k.p(k.traced(ID, 'car'), GOLD)),
      k.layer('CART', k.p('M33 175H265V230Q265 238 257 238H41Q33 238 33 230Z', RED),
        k.p('M52 183H105L93 195H60Q55 195 55 200V207Q55 212 60 212H82L71 224H50Q42 224 42 215V193Q42 183 52 183Z M76 224L114 183H145V224H131V212H105L94 224ZM115 201H131V195H121Z M151 224V183H195Q205 183 205 193V198Q205 208 195 208H189L205 224H187L170 207V197H189Q191 197 191 195.500Q191 194 189 194H164V224Z M209 183H251V195H237V224H223V195H209Z', GOLD),
        k.c(247, 213, 7, 'none', GOLD, 1.300) + k.text('R', { x: 247.300, y: 217, h: 8, font: 'arimo-700', fill: GOLD })),
      k.layer('Rim', k.p(this.cut, 'none', m, 15))
    ]
  }
}
