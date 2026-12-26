const BLUE = '#12337a'
const YELLOW = '#efc14a'
const GREEN = '#1f8a70'
const RED = '#c4405a'

export default {
  id: 'bc-grown',
  title: 'BC Grown',
  place: 'British Columbia',
  topic: 'public',
  listings: ['375651150223'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [195, 300], mm: 12, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'Sunshine over hills and water, and a pun about living in BC.',
  about: ['The BC Grown mark is a sun with golden rays over a green hill and a blue wave.', 'The slogan below turns an old song round to say that the best things in life are BC.'],
  details: [
    { part: 'Sun', label: 'Sun, hill and water', words: 'Eight yellow rays fan out over a sweep of green land and a sweep of blue water.' },
    { part: 'Name', label: 'BC grown', words: 'Plain capitals run straight into a flowing script, both in berry red.' },
    { part: 'Slogan', label: 'The best things in life are BC', words: 'The line is in leaning, pen drawn letters of bare metal on blue.' }
  ],
  backing: { pattern: 'lettered', repeat: 'PROMOTIONAL (604) 534-0556' },
  backSeen: true,
  cut: 'M4 0H191Q195 0 195 4V296Q195 300 191 300H4Q0 300 0 296V4Q0 0 4 0Z',
  draw(k) {
    const pen = { font: 'eb-garamond-500i', fill: k.metal, stroke: k.metal, strokeWidth: 1.600 }
    return [
      k.layer('Ground', k.p(this.cut, k.metal), k.p(k.rect(171, 281, 0, 12, 10), BLUE), k.p(k.rect(148, 151, 0, 23.500, 24), k.metal)),
      k.layer('Sun', k.p('M37 105L72 103L38 117.500ZM39 81L37 94L70 93ZM49 61L42 72L71 84L73 83ZM67 47L56 52L78 76L80 75ZM75 42L88 39.500L90 70L87 71ZM98 40.500L110 42L101 70L98 70ZM120 47L129 52L112 73L110 72ZM138 60.500L143.500 69L119 81L118 80Z', YELLOW),
        k.p('M76 108L90 95Q94 91 98 94Q106 99 114 96Q140 82 157 71Q158 85 149 91Q130 97 111 104L98 100Q86 104 76 108Z', GREEN),
        k.p('M73 116L80 110Q90 106 101 108.500Q125 110 140 102Q158 101 166 90Q166 100 156 106Q140 108 127 116Q100 113 73 116Z', BLUE)),
      k.layer('Name', k.text('BC', { x: 51, y: 146, h: 16.500, w: 33, align: 'left', font: 'arimo-700', fill: RED }), k.p(k.traced(this.id, 'grown'), RED), k.text('TM', { x: 156, y: 171, h: 10.500, w: 22, font: 'arimo-700', fill: RED })),
      k.layer('Slogan', k.text('The best', { x: 101, y: 214, h: 25, w: 97, ...pen }), k.text('things in life', { x: 97, y: 244.500, h: 25, w: 150, ...pen }), k.text('are', { x: 47, y: 278.500, h: 25, w: 40, align: 'left', ...pen }), k.text('BC', { x: 91, y: 278.500, h: 27, w: 47, align: 'left', ...pen }), k.text('TM', { x: 154, y: 282.500, h: 10.500, w: 25, font: 'arimo-700', fill: k.metal }))
    ]
  }
}
