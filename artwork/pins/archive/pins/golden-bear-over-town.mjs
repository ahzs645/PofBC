const BLACK = '#121415'
const GREEN = '#1f7029'
const NAVY = '#1c1f63'
const ID = 'golden-bear-over-town'

export default {
  id: ID,
  title: 'Golden’s black bear', place: 'Golden',
  topic: 'towns',
  listings: ['407418647584'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 236], mm: 28, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'A great black bear walks along the top of the town’s name.',
  about: ['A black bear takes up almost the whole of this Golden pin, with its back making the long curve of the top edge.', 'Short gold strokes pick out the shaggy fur under the belly and chin. Bright gold shows between the legs, over green brush.'],
  details: [
    { part: 'Bear', label: 'The bear', words: 'Glossy black enamel, with the head lowered and pushed out past the end of the name plate.' },
    { part: 'Brush', label: 'Green brush', words: 'Wavy gold lines run through the bushes at the bear’s feet.' },
    { part: 'Name', label: 'Golden', words: 'Fine gold capitals on a deep blue plate.' }
  ],
  links: [{ label: 'Golden identity', to: { view: 'gallery', logos: 'collected-municipality-golden' } }],
  backing: { pattern: 'smooth', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['CHINA'], style: 'raised' }] }, backSeen: true,
  cut: 'M0 233.9V190.2L3.1 185.1 0 169.8V116.9Q1 80.3 13.2 60 29.5 29.5 68.1 9.2 96.6 0 136.3 1 167.8 4.1 198.3 27.5L236.9 42.7 260.3 55.9Q272.5 47.8 284.7 58 286.8 68.1 288.8 74.2 299 88.5 300 108.8 300 131.2 287.8 132.2L261.4 131.2 231.9 130.2 226.8 143.4 222.7 160.7Q236.9 173.9 232.9 184.1 226.8 192.2 215.6 194.2L206.4 235.9H0Z',
  draw(k) {
    const M = k.metal
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Bear', k.p(k.traced(ID, 'black'), BLACK)),
      k.layer('Rocks', k.l('M88 146H122M80 151H126M84 156H124M162 148H182M158 154H180', k.struck, 2.4).replace('<path', '<path stroke-dasharray="0 5"')),
      k.layer('Brush', k.p(k.traced(ID, 'green'), GREEN)),
      k.layer('Name', k.p('M5 195L213 197L204 233H5Z', NAVY, M, 3.2), k.text('GOLDEN', { x: 108.500, y: 225, h: 20.500, w: 151, font: 'varela-round-400', fill: M, stroke: M, strokeWidth: 0.9 })),
      k.layer('Rim', k.p(this.cut, 'none', M, 7))
    ]
  }
}
