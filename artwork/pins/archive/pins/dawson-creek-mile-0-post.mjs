const BLUE = '#163f94'
const SKY = '#b7dbea'
const RED = '#c4161c'
const WHITE = '#f4f2f0'

export default {
  id: 'dawson-creek-mile-0-post',
  title: 'Dawson Creek, Mile 0', place: 'Dawson Creek',
  topic: 'north',
  listings: ['153892655719'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 300], mm: 22, sizeFrom: 'usual', ground: BLUE,
  blurb: 'The Mile 0 post, with a red sign tilted across it, at the start of the Alaska Highway.',
  about: ['The Alaska Highway counts its miles from Dawson Creek, and the white Mile 0 post is where the counting starts.', 'The pin sets the post on its stepped base against a pale sky. The red sign leans right across the disc and breaks through the blue ring at both ends.'],
  details: [
    { part: 'Post', label: 'The Mile 0 post', words: 'A white post with a square head stands on an eight-sided base of low steps.' },
    { part: 'Sign', label: 'Mile 0, Alaska Highway', words: 'The words are raised silver on red, on a sign that climbs to the right.' },
    { part: 'Leaves', label: 'Maple leaves', words: 'A small silver maple leaf sits at each side, between the town’s name and the country’s.' }
  ],
  links: [
    { label: 'Dawson Creek identity', to: { view: 'gallery', logos: 'collected-municipality-dawson-creek' } },
    { label: 'Alaska Highway tourism identity', to: { view: 'gallery', logos: 'collected-alaska-highway' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M0 150A150 150 0 1 1 300 150A150 150 0 1 1 0 150Z',
  draw(k) {
    const M = k.metal
    return [
      k.layer('Ground', k.c(150, 150, 150, M), k.c(149, 150, 137, BLUE)),
      k.layer('Sky', k.c(149, 150, 91, SKY, M, 5)),
      k.layer('Post',
        k.p('M97 215V203L104 193L120 187L148 184L180 187L200 193L204 201V213L217 219V227L178 246H118L88 230V219Z', M, M, 2),
        k.p('M95.500 219.500L116 227H176L205 219.500L175 234.500H117Z', WHITE),
        k.p('M101 199L117 191L132 189L152 188L171 190.500L188 196L191 204L186 209L172 215H122L104 209Z', WHITE),
        k.p('M107 201L121 196.500L150 194L176 196.500L184 202Q150 219 107 201Z', M),
        k.p('M120 200Q146 210.500 176 200Q148 195 120 200Z', WHITE),
        k.p('M94.500 202V210M196 200V208', 'none', WHITE, 2.6),
        k.p(k.rect(14.500, 112, 0, 135, 86), WHITE, M, 5),
        k.p('M111 68L126 54H163L174 67V87H111Z', WHITE, M, 5.500)),
      k.layer('Sign', k.p('M40.500 135L251.500 94.500L254 153L43 195Z', RED, M, 6)),
      k.layer('Lettering',
        k.text('MILE 0', { x: 138.500, y: 141.500, h: 20, w: 87, turn: -10.800, font: 'oswald-700', fill: M, stroke: M, strokeWidth: 0.8 }),
        k.text('ALASKA HIGHWAY', { x: 149.500, y: 166.500, h: 20, w: 198, turn: -10.800, font: 'oswald-700', fill: M, stroke: M, strokeWidth: 0.8 })),
      k.layer('Names',
        k.arcText('DAWSON CREEK,B.C', { cx: 149, cy: 150, r: 108, h: 20, at: -3, span: 116, font: 'oswald-700', fill: M, stroke: M, strokeWidth: 0.8 }),
        k.arcText('CANADA', { cx: 149, cy: 150, r: 129, h: 22, at: 178, span: 64, inside: true, font: 'oswald-700', fill: M, stroke: M, strokeWidth: 0.8 })),
      k.layer('Leaves', k.p(k.shift(k.leaf, { x: 46, y: 205, scale: 0.28, turn: 0 }), M, M, 1), k.p(k.shift(k.leaf, { x: 227, y: 204, scale: 0.28 }), M, M, 1))
    ]
  }
}
