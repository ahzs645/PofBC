const NAVY = '#14233f'
const GOLD = '#b9a263'
const GROOVE = '#95803f'
// The union's letters: b, c, g, e, u, drawn as strokes.
const WORD = 'M104.500 48V101.500M104.500 74Q110 67.500 118 67.500Q128.500 67.500 128.500 82Q128.500 99 116 99Q109 99 104.500 95.500'
  + 'M164 67.500Q159 65.800 154.500 65.800Q141.500 65.800 141.500 82.500Q141.500 98.500 155 98.500Q160 98.500 164.500 96.800'
  + 'M202 65.800H187Q173.800 65.800 173.800 82Q173.800 98 184 98Q192 98 197.500 89M197.500 65.800V101Q197.500 111.800 186 111.800Q180 111.800 175 109.800'
  + 'M213 82H237.500Q237.500 65.800 225.500 65.800Q212.500 65.800 212.500 82.500Q212.500 98.500 227 98.500Q233 98.500 238 96'
  + 'M251.500 62.200V88Q251.500 98.500 260 98.500Q268 98.500 274 90.500M274 62.200V101.500'

export default {
  id: 'bcgeu-dogwood',
  title: 'BCGEU',
  place: 'British Columbia',
  topic: 'public',
  listings: ['298531776987'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 152], mm: 25, sizeFrom: 'ruler', ground: NAVY, maker: 'Flagg',
  blurb: 'The union’s five initials, with five people in a ring behind the dot.',
  about: ['The B.C. General Employees’ Union signs itself in small letters: bcgeu, dark blue on a golden plate.', 'Look closely around the dot. Five little figures stand in a circle, and together they make the petals of a dogwood, the province’s flower.'],
  details: [
    { part: 'Dogwood', label: 'The dogwood of people', words: 'Each petal is a person with a round head and open arms. They are only lightly pressed into the gold, so they come and go with the light.' },
    { part: 'Name', label: 'bcgeu', words: 'The initials start right beside the dot and run almost to the edge of the plate.' }
  ],
  links: [],
  backing: { pattern: 'pebbled', fitting: 'butterfly-clutch', text: [{ lines: ['FLAGG', 'MADE IN CANADA'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M12 0H288Q300 0 300 12V140Q300 152 288 152H12Q0 152 0 140V12Q0 0 12 0Z',
  draw(k) {
    const cut = this.cut
    const person = 'M68.500 69Q61 58 63.500 51Q66 46.500 71.500 43Q73.500 41 72 38Q67.500 25.500 77.500 25.500Q87.500 25.500 83 38Q81.500 41 83.500 43Q89 46.500 91.500 51Q94 58 86.500 69'
    return [
      k.layer('Ground', k.p(cut, NAVY)),
      k.layer('Plate', k.p(k.rect(262, 108, 0, 18.500, 22), GOLD)),
      k.layer('Dogwood', k.p([0, 72, 144, 216, 288].map((turn) => k.shift(person, { turn, about: [77.500, 82] })).join(''), 'none', GROOVE, 3)),
      k.layer('Name', k.c(76, 81.500, 14.600, NAVY), k.p(WORD, 'none', NAVY, 7.200).replaceAll('<path', '<path stroke-linecap="butt"')),
      k.layer('Rim', k.p(cut, 'none', k.metal, 7))
    ]
  }
}
