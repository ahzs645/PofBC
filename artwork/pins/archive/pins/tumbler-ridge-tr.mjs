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
      k.layer('Monogram', k.p(k.traced(ID, 'mark'), BROWN), k.l('M64 41H190M81 134.500H153', BROWN, 2.600)),
      k.layer('Name', k.text('TUMBLER RIDGE. B.C.', { x: 39, y: 161, h: 16.500, w: 213, align: 'left', font: 'jost-500', fill: BROWN, stroke: BROWN, strokeWidth: 0.6 }))
    ]
  }
}
