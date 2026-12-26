const NAVY = '#14233f'
const GOLD = '#b9a263'
const GROOVE = '#95803f'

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
    const person = 'M67.500 69Q61 58 64 51.500Q66 47 72 43.500Q74 41 72.500 38Q69 27 77.500 27Q86 27 82.500 38Q81 41 83 43.500Q89 47 91 51.500Q94 58 87.500 69'
    return [
      k.layer('Ground', k.p(cut, NAVY)),
      k.layer('Plate', k.p(k.rect(262, 108, 0, 18.500, 22), GOLD)),
      k.layer('Dogwood', k.p([0, 72, 144, 216, 288].map((turn) => k.shift(person, { turn, about: [77.500, 82] })).join(''), 'none', GROOVE, 3)),
      k.layer('Name', k.p(k.traced(this.id, 'words'), NAVY)),
      k.layer('Rim', k.p(cut, 'none', k.metal, 7))
    ]
  }
}
