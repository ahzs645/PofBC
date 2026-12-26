const BADGE = 'artwork/icbc/02-serif-road-reconstructed.svg'
const NAVY = '#14205c'

export default {
  id: 'icbc-road-sense',
  title: 'Road Sense, ICBC', place: 'British Columbia', topic: 'public',
  listings: ['296872242783'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 93], mm: 25, sizeFrom: 'ruler', ground: '#c3c8cc',
  blurb: 'ICBC’s road safety slogan, in navy letters sunk into a slim silver bar.',
  about: [
    'Road Sense was the name ICBC gave to its campaign for safer driving. The two words are stacked on the bar as one solid block, with hardly a gap between the lines.',
    'The corporation’s road badge closes the right end, with the bend picked out in bare metal.'
  ],
  details: [
    { part: 'Slogan', label: 'Road Sense', words: 'Heavy navy letters lie a little below the silver, so the metal draws their edges.' },
    { part: 'Badge', label: 'The ICBC badge', words: 'A road curves out of the distance under the corporation’s four letters.' }
  ],
  uses: [BADGE],
  links: [{ label: 'ICBC identity', to: { view: 'gallery', logos: 'icbc' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M4 0H296Q300 0 300 4V89Q300 93 296 93H4Q0 93 0 89V4Q0 0 4 0Z',
  draw(k) {
    const set = (words, y, x, w) => k.text(words, { x, y, h: 37.500, w, font: 'arimo-700', fill: NAVY, stroke: NAVY, strokeWidth: 2.800 })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Slogan', set('Road', 45, 123.500, 146), set('Sense', 87, 100, 192)),
      k.layer('Badge', k.reuse(BADGE, { x: 214, y: 4, w: 82.500, h: 85, all: NAVY })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
