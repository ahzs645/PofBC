const ID = 'tumbler-ridge-tr'
const [CREAM, BROWN] = ['#dcdbaa', '#3a1c22']

export default {
  id: ID,
  title: 'Tumbler Ridge TR monogram', place: 'Tumbler Ridge', topic: 'north',
  listings: ['840218394135'],
  kind: 'plaque', size: [300, 208], mm: 24, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'Two joined capitals, and an R whose leg swings out into a long hook.',
  about: ['The T and the R of Tumbler Ridge share one top stroke. The leg of the R runs on past the letter and curls up again like a cane.', 'The colours are quiet ones, dark brown on moulded cream plastic, with a fine ring just inside the edge.'],
  details: [
    { part: 'Monogram', label: 'TR', words: 'Bookish capitals with hooked serifs, held between two thin rules.' },
    { part: 'Name', label: 'Tumbler Ridge, B.C.', words: 'The town’s full name runs underneath in plain capitals.' }
  ],
  links: [{ label: 'Tumbler Ridge identity', to: { view: 'gallery', logos: 'collected-municipality-tumbler-ridge' } }, { label: 'Flag of the District of Tumbler Ridge', to: { view: 'flags', flag: 'cha-1558-flag-2' } }],
  clutch: false, backSeen: true, backStory: 'The back is the same cream plastic, with the post set straight into it.',
  cut: 'M0 104A150 104 0 1 1 300 104A150 104 0 1 1 0 104Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Ring', k.e(150, 104, 143, 97.500, 'none', BROWN, 2.600)),
      k.layer('Monogram', k.p(k.traced(ID, 'mark'), BROWN), k.p('M143.800 91H153Q156 92 158 94.500L170 106.500L181 117L160 118H146Q144 114 143.800 108Z', CREAM), k.p('M93 60L104 58L103 66V118H93ZM133 88H143.900V116H133ZM140 87H158L154 91H140Z', BROWN), k.l('M64 41H190M81 134.500H153', BROWN, 2.600)),
      k.layer('Name', k.text('TUMBLER RIDGE. B.C.', { x: 39, y: 161, h: 16.500, w: 213, align: 'left', font: 'jost-500', fill: BROWN, stroke: BROWN, strokeWidth: 0.6 }))
    ]
  }
}
