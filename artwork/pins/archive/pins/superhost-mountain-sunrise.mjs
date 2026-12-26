const WHITE = '#f1f5f4'
const INK = '#2b3337'

export default {
  id: 'superhost-mountain-sunrise',
  title: 'SuperHost, mountains and sun', place: 'British Columbia', topic: 'public',
  listings: ['296872238995'],
  kind: 'enamel', enamel: 'printed', metal: 'black',
  size: [300, 240], mm: 21, sizeFrom: 'ruler', ground: WHITE, maker: 'L.A. Mint, Alberta',
  blurb: 'Sun, two mountains and running water above the province’s hospitality course.',
  about: [
    'Tourism British Columbia ran SuperHost, the course that taught the province how to welcome its guests. The agency’s landscape sits at the top of this pin and the course’s name at the foot.',
    'The scene is made of five simple shapes, each in one flat colour with a dark outline.'
  ],
  details: [
    { part: 'Landscape', label: 'The landscape', words: 'A yellow sun comes up behind a grey hill and a green peak, with two blue ribbons of water below.' },
    { part: 'Tourism', label: 'Tourism British Columbia', words: 'The agency’s name in spaced capitals, over a thin rule.' },
    { part: 'SuperHost', label: 'SuperHost', words: 'The course’s own wordmark, with a tall S and H.' }
  ],
  links: [{ label: 'SuperHost identity', to: { view: 'gallery', logos: 'superhost' } }, { label: 'Tourism BC & Destination BC identity', to: { view: 'gallery', logos: 'tourism-bc-destination-bc' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['L.A.MINT', 'ALBERTA'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M2 0H298Q300 0 300 2V238Q300 240 298 240H2Q0 240 0 238V2Q0 0 2 0Z',
  draw(k) {
    const set = (words, y, w) => k.text(words, { x: 154.500, y, h: 13, w, track: 0.22, font: 'jost-500', fill: INK, stroke: INK, strokeWidth: 0.500 })
    const name = (words, y, h, x, w) => k.text(words, { x, y, h, w, align: 'left', font: 'eb-garamond-700', fill: INK, stroke: INK, strokeWidth: 0.700 })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Landscape',
        k.p('M48 73Q39 56 44 45Q50 36 62 37Q78 37 86 47Q74 49 62 60Q54 67 48 73Z', '#ecc75c', INK, 2.400),
        k.p('M60 70Q76 60 95 42L118 29Q124 25 133 27Q150 32 166 40L148 48Q120 54 95 70Q78 68 60 70Z', '#5f7177', INK, 2.400),
        k.p('M111 73Q130 57 160 43L195 27Q210 14 220 14Q229 18 240 30Q260 49 270 57Q285 64 291 74Q250 71 220 70Q190 75 165 77Q135 72 111 73Z', '#559c7b', INK, 2.400),
        k.p('M20 97Q50 82 85 84Q110 86 150 95Q165 93 182 88Q170 100 148 101Q125 97 100 92Q60 86 20 97Z', '#5f8ccb', INK, 2.400),
        k.p('M66 115Q80 102 105 104Q130 109 155 113Q175 108 195 97Q220 89 252 96Q225 96 200 104Q180 112 170 117L189 118Q175 125 160 126Q145 125 135 118Q115 110 90 111Q76 112 66 115Z', '#5f8ccb', INK, 2.400)),
      k.layer('Tourism', set('TOURISM', 148, 109), set('BRITISH COLUMBIA', 169, 238), k.p(k.rect(246, 2.400, 0, 29, 179), INK)),
      k.layer('SuperHost', name('S', 224.500, 36, 14, 24), name('UPER', 224.500, 29.500, 46, 104), name('H', 224.500, 33, 153, 43), name('OST', 224.500, 29.500, 200, 91)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 10))
    ]
  }
}
