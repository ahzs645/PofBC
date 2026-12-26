const ID = 'prince-rupert-naturally'
const [NAVY, RED, ORANGE, GREEN, TEAL] = ['#12304f', '#d8421f', '#ea8638', '#22671f', '#14707f']

export default {
  id: ID,
  title: 'Naturally Prince Rupert', place: 'Prince Rupert', topic: 'north',
  listings: ['137411437832'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [182, 300], mm: 18, sizeFrom: 'usual', ground: NAVY,
  blurb: 'A brushed rainbow, one raindrop and an island floating on its reflection.',
  about: ['Prince Rupert makes its rain look good. A rainbow sweeps in like four strokes of a wet brush, and a single drop hangs under it.', 'Below, a green island sits on the water with the rainbow’s colours rippling underneath.'],
  details: [
    { part: 'Rainbow', label: 'The rainbow', words: 'Red, orange, green and blue-green, each stroke feathered at its upper end.' },
    { part: 'Raindrop', label: 'The raindrop', words: 'One plump drop with a gold glint.' },
    { part: 'Lettering', label: 'Naturally Prince Rupert', words: 'The long stem of the P runs down to stand beside Rupert as well.' }
  ],
  links: [{ label: 'Prince Rupert identity', to: { view: 'gallery', logos: 'collected-municipality-prince-rupert' } }, { label: 'Tourism Prince Rupert identity', to: { view: 'gallery', logos: 'collected-tourism-prince-rupert' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M12 0H170Q182 0 182 12V288Q182 300 170 300H12Q0 300 0 288V12Q0 0 12 0Z',
  draw(k) {
    const part = (name, fill, ...line) => k.p(k.traced(ID, name), fill, ...line)
    const colours = [['red', RED], ['orange', ORANGE], ['green', GREEN]]
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Rainbow', k.p('M57 143L60 150L66 152L76 141L88 127L104 111L108 105L118 101L122 96L133 91L136 84L143 79L152 74L156 68L164 63Q165 59 160 60L150 65L146 71L138 72L128 81L118 84L108 92L98 100L88 112L70 130Z', TEAL, k.metal, 2.200), k.p('M9 172.500Q12 168.500 22 168H158Q167 169 167 172.500Q160 177 146 176.500H24Q11 177 9 172.500Z', TEAL, k.metal, 2.200), colours.map(([name]) => part(name, k.metal, k.metal, 4)), colours.map(([name, fill]) => part(name, fill))),
      k.layer('Raindrop', k.p('M126 114Q136 124 137 134A10.500 11 0 1 1 116 133Q117 122 126 114Z', TEAL, k.metal, 2.600), k.e(124, 122.500, 2.400, 3, k.metal)),
      k.layer('Lettering', part('name', k.metal), part('town', k.metal)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
