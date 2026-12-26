const WOOD = '#bb7a42'
const INK = '#1d1717'
const ID = 'billy-barker-days-1976'

export default {
  id: ID,
  title: 'Billy Barker Days on a slice of wood',
  place: 'Quesnel',
  topic: 'festivals',
  listings: ['277417086773'], lot: true,
  kind: 'brooch',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: WOOD, when: '1976', maker: 'PerryCraft, Quesnel, B.C.',
  blurb: 'A bearded prospector grins from a round of real wood, bark and all.',
  about: [
    'This badge is a slice cut from a branch, with the bark left on as a frame and the growth rings showing behind the picture.',
    'The face under the wide hat is Billy Barker, the prospector whose claim gave Barkerville its name. Quesnel’s summer festival is named for him.'
  ],
  details: [
    { part: 'Billy Barker', label: 'Billy Barker', words: 'He has small round glasses, a great black beard and a hat with a badge on the crown.' },
    { part: 'Lettering', label: 'Billy Barker Days', words: 'The festival’s name, the town and the year are in a loose brush script, stamped straight on the wood.' },
    { part: 'Wood', label: 'Bark and rings', words: 'The dark edge is the tree’s own bark, so no two of these could be quite alike.' }
  ],
  links: [
    { label: 'Quesnel identity', to: { view: 'gallery', logos: 'collected-municipality-quesnel' } },
    { label: 'Quesnel flag', to: { view: 'flags', flag: 'commons-quesnel-flag' } }
  ],
  backColor: '#b5753f', backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const rings = [128, 116, 103, 90, 76, 63, 50, 37, 25, 13].map((r, i) => k.e(158 - i, 160 - i, r, r * 0.970, 'none', i % 2 ? '#a9693a' : '#c98d55', i % 3 ? 1.200 : 2)).join('')
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WOOD)),
      k.layer('Wood', rings, k.c(150, 150, 144.500, 'none', '#4d251d', 12)),
      k.layer('Billy Barker', k.p(k.traced(ID, 'ink'), INK)),
      k.layer('Lettering', k.p(k.traced(ID, 'letters'), INK))
    ]
  }
}
