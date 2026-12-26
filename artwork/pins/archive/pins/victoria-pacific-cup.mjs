const CREAM = '#efe6d2'
const BLUE = '#0f83bb'
const GREEN = '#356b48'
const ID = 'victoria-pacific-cup'

export default {
  id: ID,
  title: 'Pacific Cup, Victoria B.C.',
  place: 'Victoria',
  topic: 'games',
  listings: ['316827915612'], lot: true,
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: CREAM,
  blurb: 'A Victoria lamp post, five globes and two hanging baskets.',
  about: [
    'Downtown Victoria is known for its five-globe street lamps and the flower baskets that hang from them. This button for the Pacific Cup needed nothing more to say where it was held.',
    'The lamp stands in blue on cream, with green letters tumbling down each side.'
  ],
  details: [
    { part: 'Lamp', label: 'The lamp post', words: 'Four round globes ride on curled iron arms, and a fifth sits on top.' },
    { part: 'Baskets', label: 'Hanging baskets', words: 'Two full baskets of flowers hang from a bar across the post.' },
    { part: 'Lettering', label: 'Victoria and Pacific Cup', words: 'Victoria climbs the left side one letter at a time, and Pacific steps down the right.' }
  ],
  links: [
    { label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }
  ],
  backColor: '#c3c8cc', backSeen: false,
  draw(k) {
    const globe = (x, y, r) => k.c(x, y, r, CREAM, BLUE, 1.500) + k.p(`M${x + r * 0.55} ${y - r * 0.75}Q${x + r * 1.5} ${y + r * 0.4} ${x + r * 0.2} ${y + r * 0.95}Q${x + r * 1.05} ${y + r * 0.25} ${x + r * 0.55} ${y - r * 0.75}Z`, BLUE)
    const letters = (list) => list.map(([t, x, y, h = 16]) => k.text(t, { x, y, h, font: 'arimo-700', fill: GREEN })).join('')
    const arm = (d) => k.l(d, BLUE, 9) + k.l(d, '#8cc3dc', 2)
    return [
      k.layer('Ground', k.c(150, 150, 150, CREAM)),
      k.layer('Baskets', k.l('M84 187H222M84 191H222', BLUE, 1.400), k.p(k.traced(ID, 'blue'), BLUE)),
      k.layer('Lamp',
        globe(150, 31, 27), globe(118, 87, 26), globe(177, 86, 26),
        k.p('M142 52H158L156 62L160 104Q160 120 172 122L170 140L160 146L163 300H143L144 146L132 140L130 122Q142 120 143 104L146 62Z', BLUE), k.l('M151 66V110M151 152V300', '#8cc3dc', 2.600),
        arm('M144 130Q116 142 104 122Q96 104 78 108'), arm('M158 130Q186 142 198 118Q206 100 224 100'),
        k.p('M70 98H92L90 116H72ZM214 92H232L230 110H216Z', BLUE), k.c(151, 132, 8, '#8cc3dc', BLUE, 2) + k.c(151, 132, 3, BLUE),
        globe(78, 140, 26), globe(224, 134, 26)),
      k.layer('Lettering',
        letters([['V', 17, 162, 17], ['i', 24, 136], ['c', 35, 119, 13], ['t', 44, 98, 15], ['o', 54, 79, 13], ['r', 68, 61, 13], ['i', 77, 49, 16], ['a', 90, 37, 13]]),
        letters([['P', 222, 49, 16], ['a', 237, 63, 12], ['c', 251, 78, 12], ['i', 261, 94, 15], ['f', 268, 109, 16], ['i', 276, 122, 15], ['c', 287, 134, 12]]),
        k.text('B.C.', { x: 40, y: 190, h: 16.500, w: 46, font: 'arimo-700', fill: GREEN }), k.text('Cup', { x: 266, y: 176, h: 17, w: 46, font: 'arimo-700', fill: GREEN }))
    ]
  }
}
