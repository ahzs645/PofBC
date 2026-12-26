const DEEP = '#35521f'
const MID = '#527530'
const LIGHT = '#86a53c'
const LIME = '#a9bd45'
const CANE = '#d3b843'
const INK = '#1f3014'
const WHITE = '#f1f0e4'
const ID = 'woodwards-jungle'

export default {
  id: ID,
  title: 'Woodward’s: It’s a Jungle Out There!',
  place: 'Vancouver',
  topic: 'towns',
  listings: ['127491024508'], lot: true,
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: DEEP,
  blurb: 'Bamboo and broad leaves crowd round a department store’s slogan.',
  about: [
    'Woodward’s, the Vancouver department store, hands you a warning in big white letters: it’s a jungle out there.',
    'The whole face is undergrowth, in half a dozen greens, with yellow bamboo canes at the sides and vines looping behind the words.'
  ],
  details: [
    { part: 'Slogan', label: 'It’s a jungle out there!', words: 'The slogan is stacked in heavy slab capitals so it can be read across a sales floor.' },
    { part: 'Woodward’s', label: 'Woodward’s', words: 'The store signs off in its own slim handwriting.' },
    { part: 'Jungle', label: 'The jungle', words: 'Palm fronds, broad leaves and bamboo fill the button right over its edge.' }
  ],
  links: [{ label: 'Destination Vancouver identity', to: { view: 'gallery', logos: 'collected-destination-vancouver' } }],
  backSeen: false,
  draw(k) {
    const leaf = (x, y, len, wide, turn, fill = MID) => {
      const at = (d) => k.shift(d, { x, y, turn })
      return k.p(at(`M0 0C${-wide} ${-len * 0.3} ${-wide * 0.8} ${-len * 0.7} 0 ${-len}C${wide * 0.8} ${-len * 0.7} ${wide} ${-len * 0.3} 0 0Z`), fill, INK, 1.4) + k.l(at(`M0 -2L0 ${-len * 0.86}`), INK, 0.9)
    }
    const fan = (x, y, n, from, to, len, wide, fill) => Array.from({ length: n }, (_, i) => leaf(x, y, len * (0.82 + 0.18 * Math.sin(Math.PI * i / (n - 1))), wide, from + (to - from) * i / (n - 1), fill)).join('')
    const cane = (x0, y0, x1, y1, n) => {
      const [dx, dy] = [(x1 - x0) / n, (y1 - y0) / n]
      return k.l(`M${x0} ${y0}L${x1} ${y1}`, INK, 8.400) + Array.from({ length: n }, (_, i) => k.l(`M${(x0 + dx * (i + 0.06)).toFixed(1)} ${(y0 + dy * (i + 0.06)).toFixed(1)}L${(x0 + dx * (i + 0.94)).toFixed(1)} ${(y0 + dy * (i + 0.94)).toFixed(1)}`, CANE, 5.600)).join('')
    }
    const line = (words, x, y, w) => k.text(words, { x, y, h: 35, w, font: 'rokkitt-800', fill: WHITE, turn: -1 })
    return [
      k.layer('Ground', k.p(k.rect(300, 300), DEEP)),
      k.layer('Jungle',
        fan(95, 62, 7, -80, 70, 62, 9, MID), fan(210, 40, 7, -100, 90, 50, 10, LIGHT), fan(150, 10, 7, 100, 260, 46, 9, LIME),
        fan(260, 100, 7, -120, 20, 52, 11, MID), fan(36, 128, 6, -70, 90, 46, 10, MID), fan(128, 150, 6, -80, 80, 48, 14, MID), fan(190, 130, 5, 60, 230, 44, 12, MID),
        k.l('M88 128Q150 156 222 128Q240 122 262 106', INK, 6), k.l('M88 128Q150 156 222 128Q240 122 262 106', CANE, 3.400),
        cane(62, 14, 40, 122, 5), cane(56, 124, 30, 236, 5), cane(75, 20, 62, 98, 3), cane(262, 112, 254, 40, 3),
        fan(10, 170, 7, 20, 150, 46, 6, LIGHT), leaf(66, 172, 48, 20, -160, MID), leaf(70, 158, 46, 22, 38, MID), leaf(74, 172, 44, 18, 110, MID), leaf(66, 160, 38, 18, -62, MID),
        fan(16, 288, 12, 4, 92, 104, 5.500, LIGHT), fan(100, 292, 6, -40, 40, 44, 7, MID),
        fan(196, 180, 6, 72, 130, 104, 11, LIME), fan(290, 150, 6, -110, -20, 46, 10, LIGHT),
        fan(286, 208, 8, -170, 10, 40, 13, LIGHT), fan(214, 282, 7, 0, 100, 74, 13, LIGHT), fan(240, 226, 6, 100, 230, 44, 13, MID)),
      k.layer('Slogan', line('IT’S A', 153, 76, 138), line('JUNGLE', 154, 124, 202), line('OUT', 157, 171, 101), line('THERE!', 158, 219, 180)),
      k.layer('Woodward’s', k.p(k.traced(ID, 'woodwards'), WHITE, WHITE, 0.6))
    ]
  }
}
