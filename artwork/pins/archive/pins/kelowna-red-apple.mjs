const RED = '#c4201f'
const GREEN = '#1f6f5c'

export default {
  id: 'kelowna-red-apple',
  title: 'Kelowna’s red apple', place: 'Kelowna', topic: 'towns',
  listings: ['275788512651'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [250, 300], mm: 21, sizeFrom: 'ruler', ground: RED,
  blurb: 'An Okanagan apple with the town’s name across its cheek.',
  about: [
    'Kelowna grew up among orchards, so its souvenir pin is simply the fruit.',
    'Smooth red enamel fills the apple from edge to edge. The leaf hangs out past the side on a stem of its own, veins and all.'
  ],
  details: [
    { part: 'Leaf', label: 'The leaf', words: 'Fine raised veins branch from the middle rib, and the edge is notched like a real leaf.' },
    { part: 'Name', label: 'Kelowna, British Columbia', words: 'Thin plain capitals sit flush with the polished red.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backing: { pattern: 'ribbed', text: [{ lines: ['TAIWAN'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M28 88C18 86 10 82 1 76C6 66 10 60 13 51C22 42 28 32 34 20C44 20 52 14 60 8C70 8 80 6 89 0C98 6 108 6 114 12C120 26 126 36 131 43C134 30 138 14 140 4Q150 -2 160 1C152 14 146 30 145 48C160 43 186 44 202 53C224 64 240 88 249 112C252 136 242 160 234 184C224 220 210 254 200 278C194 290 180 286 166 290C150 300 128 302 108 298C92 298 72 290 64 278C48 240 38 212 30 184C20 156 14 134 16 116C16 106 20 96 28 88Z',
  draw(k) {
    const name = (words, y, x, h, w) => k.text(words, { x, y, h, w, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.4 })
    return [
      k.layer('Ground', k.p(this.cut, RED)),
      k.layer('Leaf',
        k.p('M1 76C6 66 10 60 13 51C22 42 28 32 34 20C44 20 52 14 60 8C70 8 80 6 89 0C98 6 108 6 114 12C120 26 126 38 131 48C122 60 114 68 102 80C88 84 74 92 60 91C46 86 30 90 18 82Z', GREEN, k.metal, 4),
        k.l('M127 46C100 41 70 44 38 43M97 42L78 15M75 43L54 23M56 46L38 62L26 66M75 46L62 64L50 75M97 45L88 62L78 73', k.metal, 2.8)),
      k.layer('Stem', k.p('M130 50C134 34 138 14 140 3Q150 -2 160 1C150 18 146 34 146 52Z', GREEN, k.metal, 4), k.p('M124 44L134 40L146 48L140 56H132Z', k.metal)),
      k.layer('Name', k.rot(4, 138, 130, name('KELOWNA', 146, 138, 38, 191)), k.rot(3, 135, 195, name('BRITISH', 206, 135, 20, 124)), k.rot(3, 132, 234, name('COLUMBIA', 246, 130, 20.500, 146))),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
