const ID = 'fort-nelson-husky'
const [WHITE, GREY, BLUE, BLACK] = ['#efeaf0', '#7f8c9c', '#3f8fbe', '#1a1718']

export default {
  id: ID,
  title: 'Fort Nelson husky',
  place: 'Fort Nelson',
  topic: 'north',
  listings: ['267152146620'],
  kind: 'enamel', enamel: 'hard', metal: 'copper',
  size: [288, 300], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A grey husky stands guard over the town’s name on a snowbank.',
  about: ['Fort Nelson’s husky is wide awake, ears up and looking off to the left.', 'The dog is grey and white enamel over copper, and the copper shows through as its outline and in bare patches of ground behind its legs. The name runs along the snow in three small copper plates.'],
  details: [
    { part: 'Husky', label: 'The husky', words: 'Small copper ticks make the fur on its chest and side, and its tail curls over its back.' },
    { part: 'Name', label: 'Fort Nelson, B.C.', words: 'Black letters stand on copper plates let into the snow.' }
  ],
  links: [{ label: 'Tourism Northern Rockies identity', to: { view: 'gallery', logos: 'collected-tourism-northern-rockies' } }],
  backing: { fitting: 'butterfly-clutch' },
  cut: 'M31.1 50.9L56.0 34.3Q62.3 26.0 66.4 11.4Q69.5 1.0 78.9 0.0L87.2 7.3L93.4 11.4Q101.7 3.1 112.1 5.2Q120.4 11.4 124.5 32.2L134.9 50.9Q149.4 71.7 164.0 74.8Q174.4 71.7 184.7 63.4Q210.7 53.0 241.8 62.4Q262.6 69.6 265.7 90.4L267.8 109.1Q280.2 123.7 281.3 147.6Q282.3 168.4 275.0 186.1L279.2 210.0Q281.3 230.8 282.3 246.4Q290.6 256.8 287.5 275.5Q282.3 298.3 252.2 300.4Q205.5 292.1 122.5 289.0Q60.2 298.3 18.7 289.0Q0.0 282.7 0.0 263.0Q10.4 256.8 13.5 249.5Q3.1 242.2 1.0 231.8L15.6 222.5L17.6 212.1Q12.5 204.8 1.0 194.4Q0.0 184.0 8.3 176.7Q34.2 169.4 58.1 170.5L58.1 80.0Q43.6 78.0 34.2 67.6Q29.1 59.3 31.1 50.9Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const plate = (words, x, y, w, turn, pad = 7) => k.move(x, y, k.rot(turn, 0, 0, k.p(k.rect(w + pad, 25, 2, -(w + pad) / 2, -21.5), k.metal) + k.text(words, { x: 0, y: 0, h: 18, w, font: 'archivo-narrow-700', slant: 8, fill: BLACK, stroke: BLACK, strokeWidth: 1.400 })))
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Snow', t('snow', WHITE), t('blue', BLUE)),
      k.layer('Husky', t('grey', GREY), t('white', WHITE), k.l('M154 121L163 118M178 122L181 119M187 122L196 119M200 122L206 120M80 100L83 96M88 98L92 96M82 108L87 109M96 104L99 109M88 116L92 117M100 113L104 112M86 124L90 122M93 130L95 126M96 122L100 121', k.metal, 2.200), k.p('M127 176L167 172L186 206L128 190Z', k.metal), k.l('M130 184L176 200M134 180L170 188M150 176L178 194', k.struck, 1.600)),
      k.layer('Name', plate('FORT', 72, 263, 54, 2), plate('NELSON', 160, 260, 84, 4), plate('B.C.', 233, 273, 35, 9)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
