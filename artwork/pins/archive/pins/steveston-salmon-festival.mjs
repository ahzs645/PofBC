const WHITE = '#f4f1e9'
const ORANGE = '#ff5a32'
const BLUE = '#4a62b4'
const ID = 'steveston-salmon-festival'

export default {
  id: ID,
  title: 'Steveston Salmon Festival',
  place: 'Richmond', topic: 'festivals',
  listings: ['326687846280'],
  kind: 'plaque', size: [240, 300], mm: 38, sizeFrom: 'usual', ground: WHITE, maker: 'Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'Two bright orange salmon meet nose to tail and spell an S.',
  about: [
    'Steveston, the old fishing village at the edge of Richmond, holds its Salmon Festival every summer. Its emblem is one of the neatest anywhere.',
    'Look at the big orange S again: it is a pair of salmon. Each has its head at one end of the letter, and their tails fold together in the middle.'
  ],
  details: [
    { part: 'Salmon', label: 'Two salmon, one S', words: 'The top fish faces right and the bottom one left. The white between their tails is what draws them apart.' },
    { part: 'Lettering', label: 'Steveston Salmon Festival', words: 'The festival’s name bends over the top and Richmond British Columbia turns under, in chunky letters that mix capitals and small forms.' },
    { part: 'Frame', label: 'The frame', words: 'A thin blue line follows the rounded corners and breaks where the words push through.' }
  ],
  links: [], backing: { text: [{ lines: ['GOLD LEAF IMPRINTERS', '7709 - GILES DR.', 'VERNON, B.C.'], x: 0, y: -0.26, style: 'printed' }] }, backSeen: true,
  cut: 'M24 0H216Q240 0 240 24V276Q240 300 216 300H24Q0 300 0 276V24Q0 0 24 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Frame', k.l('M48 12H25Q9 12 9 29V180M196 14H214Q231.500 14 231.500 32V59M8 245V273Q8 290 26 290H43M231.500 125V271Q231.500 288.500 214 288.500H192', BLUE, 3.300)),
      k.layer('Salmon', k.p(k.traced(ID, 's'), ORANGE), k.l('M137 88Q140 95 150 95.500Q164 95.500 172 100.500L181 108M103 208Q98 203 86 202Q76 201 69 194', WHITE, 1.700)),
      k.layer('Lettering', k.p(k.traced(ID, 'letters'), BLUE))
    ]
  }
}
