const RED = '#b3191d'
const GREEN = '#1c6a2b'
const APPLE = 'M50 124C24 122 10 132 5 148C-4 180 2 215 20 250C34 276 50 297 78 299.500Q95 299 102 290Q113 282 124 291Q134 298 150 297.500C172 294 186 270 200 240C214 212 225 190 225 165C225 135 208 109 175 108Z'
const LEAF = 'M50 124C45 108 44 92 45 80Q46 56 56 53Q72 47 87 53Q88 63 94 65Q101 64 108 52C125 25 150 8 185 2Q237 -6 274.500 18C245 28 230 40 215 60C200 84 180 104 160 116C135 133 85 145 50 124Z'

export default {
  id: 'vernon-red-apple',
  title: 'Vernon apple', place: 'Vernon',
  topic: 'towns',
  listings: ['325231721208'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [275, 300], mm: 18, sizeFrom: 'ruler', ground: RED,
  cut: 'M50 124C45 108 44 92 45 80Q46 56 56 53Q72 47 87 53Q88 63 94 65Q101 64 108 52C125 25 150 8 185 2Q237 -6 274.500 18C245 28 230 40 215 60C203 80 190 95 175 108C208 109 225 135 225 165C225 190 214 212 200 240C186 270 172 294 150 297.500Q134 298 124 291Q113 282 102 290Q95 298 78 299.500C50 297 34 276 20 250C2 215 -4 180 5 148C10 132 24 122 50 124Z',
  blurb: 'One red apple, one big green leaf, and Vernon’s name across the fruit.',
  about: ['The Okanagan is orchard country, so Vernon needed only an apple to introduce itself.', 'The leaf is nearly as big as the fruit and flies off to one side, which gives this small pin its lively shape.'],
  details: [
    { part: 'Leaf', label: 'The leaf', words: 'It sweeps up past the apple, with veins picked out in gold.' },
    { part: 'Lettering', label: 'Vernon, B.C.', words: 'The name tilts gently upward, with Canada beneath.' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }, { label: 'Vernon flag', to: { view: 'flags', flag: 'commons-flag-of-vernon-british-columbia' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const M = k.metal
    return [
      k.layer('Ground', k.p(this.cut, RED)),
      k.layer('Apple', k.p(APPLE, RED, M, 4)),
      k.layer('Leaf', k.p(LEAF, GREEN, M, 4), k.l('M88 56Q84 90 87 131', M, 2.6),
        k.l('M87 107C120 98 132 68 172 45C200 26 222 16 255 14.500M115 97Q140 98 162 95.500M150 68Q168 63 187 65M178 46Q196 43 211 46M212 24Q222 24 229 29', M, 3.4)),
      k.layer('Rim', k.p(this.cut, 'none', M, 7)),
      k.layer('Lettering', k.pathText('VERNON, B.C.', { along: 'M15 217.500L205 206', h: 26, w: 190, font: 'jost-500', fill: M }),
        k.pathText('CANADA', { along: 'M60 242.500L168 235.500', h: 15.5, w: 108, font: 'jost-500', fill: M }))
    ]
  }
}
