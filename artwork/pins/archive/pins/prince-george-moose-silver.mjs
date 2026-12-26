const SITE = 'public/identity-collected/northern-bc-travel-guides/pg-moose-white-2015.svg'

export default {
  id: 'prince-george-moose-silver',
  title: 'Prince George moose, all silver',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['125866313614'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 153], mm: 30, sizeFrom: 'usual', ground: '#5b6167', when: '2015',
  blurb: 'The city’s moose again, this time with no colour at all.',
  about: ['Prince George’s moose stands between downtown and the hills, looking back over his shoulder.', 'Everything here is metal. The moose, the skyline and the name are raised in bright lines on a darker silver ground, and the edge of the pin steps in and out around them.'],
  details: [
    { part: 'Moose', label: 'Moose and skyline', words: 'A few long strokes make the whole animal, and the office blocks beside him are only outlines. The name runs the full width below, with one long line under it.' }
  ],
  uses: [SITE],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }, { label: 'Tourism Prince George identity', to: { view: 'gallery', logos: 'collected-tourism-prince-george' } }],
  cut: 'M0 100Q0 91 8 90L24 88L58 71L62 60Q66 54 76 54H90L85 40Q82 27 97 21Q97 9 108 5Q118 0 130 3Q140 1 152 1Q166 0 176 6Q186 11 185 22Q186 33 178 38Q192 46 196 59L222 57Q230 58 234 68L250 72L276 88H292Q300 90 300 98Q300 108 293 113V132Q291 143 280 143H267Q263 153 253 153H42Q32 151 28 143H17Q6 142 5 131V112Q0 108 0 100Z',
  draw(k) {
    const m = k.metal
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      k.layer('Moose', k.reuse(SITE, { x: 7, y: 11, w: 284, h: 128, all: m })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
