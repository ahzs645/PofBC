const ID = 'prince-george-mardi-gras-snowmobile'
const [BLUE, SNOW, INK, BLACK] = ['#86c5d6', '#f0eadf', '#3a2420', '#191517']

export default {
  id: ID,
  title: 'Mardi on the Ruffmobile',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['156407001996'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: BLUE, maker: 'The Buttoneer, Prince George, B.C.',
  blurb: 'The Prince George Mardi Gras dog takes his own snowmobile out in a blizzard.',
  about: ['This shaggy Saint Bernard is called Mardi, and he was the face of the Prince George Mardi Gras, the city’s winter festival.', 'He leans on the windshield of a machine that is really far too small for him. Its name, the Ruffmobile, is lettered across the front of the hood.'],
  details: [
    { part: 'Mardi', label: 'Mardi', words: 'Fur, whiskers and scarf are all in quick brown pen strokes.' },
    { part: 'Snow', label: 'The snow', words: 'Big loose dots and six-pointed stars, like snow in a cartoon.' },
    { part: 'Lettering', label: 'Two kinds of letters', words: 'Heavy black capitals round the edge, and the dog’s own name printed by hand.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { fitting: 'safety-pin' }, backSeen: true, backStory: 'The printed back gives the maker as The Buttoneer of Prince George, B.C.',
  draw(k) {
    const flake = (x, y, arms) => `M${arms.map(([dx, dy]) => { const n = Math.hypot(dx, dy); const [a, b] = [-dy / n * 2.200, dx / n * 2.200]; return `${(x + a).toFixed(1)} ${(y + b).toFixed(1)}L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}L${(x - a).toFixed(1)} ${(y - b).toFixed(1)}` }).join('L')}Z`
    const flakes = [
      [120, 32, [[-13, -7], [0, -11], [12, -6], [12, 9], [-1, 21], [-11, 7]]], [82, 42, [[-3, -12], [16, -6], [7, 11], [-9, 17], [-12, 4]]], [67, 73, [[4, -9], [7, -1], [2, 6], [-5, 7], [-10, 0], [-3, -4]]],
      [20, 93, [[5, -14], [17, -10], [9, 9], [-3, 9], [-7, -2]]], [72, 103, [[-1, -11], [11, -10], [7, 7], [-2, 13], [-9, 6], [-9, -9]]], [195, 43, [[-3, -15], [11, -8], [16, 7], [4, 21], [-13, 14], [-16, -7]]],
      [221, 89, [[-9, -22], [11, -8], [15, 12], [7, 16], [-10, 10]]], [267, 115, [[9, -12], [9, 4], [2, 16], [-10, 6], [-14, -9]]], [231, 157, [[13, -6], [14, 11], [1, 16], [-10, 4]]], [63, 189, [[1, -20], [14, -10], [12, 22], [-1, 17], [-13, -13]]],
      [252, 198, [[-2, -11], [8, 0], [7, 9], [-1, 9], [-7, 2], [-6, -8]]], [178, 224, [[-3, -11], [3, -11], [8, -4], [-14, -7]]], [221, 226, [[-1, -17], [12, -13], [-3, 5], [-13, -8]]]
    ]
    const dots = [[142, 24, 6, 4], [155, 26, 2.500, 2], [163, 20, 4, 3], [162, 31, 2.400, 1.800], [141, 37, 3.400, 2.500], [107, 52, 6, 4.500], [102, 30, 1.500, 1.200], [88, 66, 3.600, 3], [111, 66, 4.500, 3.600], [56, 84, 3.600, 4], [87, 82, 4, 3.400], [50, 99, 3, 2.600], [33, 101, 2, 2.400], [22, 107, 1.500, 1.800], [22, 114, 3.800, 3.600], [32, 113, 2.400, 4.500], [42, 113, 2.600, 3], [88, 105, 3, 2.800], [63, 121, 5.600, 6], [29, 125, 2.600, 2.600], [18, 138, 3, 3.400], [41, 141, 5.200, 5], [58, 138, 2.500, 3.500], [17, 156, 2.800, 3], [31, 158, 4.500, 3.600], [56, 160, 2.800, 3], [16, 184, 3, 3.600], [39, 197, 4, 4], [230, 63, 4, 3], [246, 93, 3.400, 3], [255, 116, 2.800, 2.400], [249, 124, 3.400, 3], [260, 131, 3, 2.800], [287, 139, 4.500, 3], [291, 124, 1.500, 3], [269, 145, 7, 4], [271, 172, 5.500, 4.200], [257, 183, 3.800, 4], [243, 189, 2.600, 2.400], [221, 171, 5, 6], [196, 180, 4, 3.600], [166, 201, 5.500, 4.600], [208, 199, 4.500, 3.600], [282, 197, 2, 2.200], [138, 197, 4, 3], [140, 210, 4, 4.200], [140, 219, 3.200, 2.600], [130, 216, 2.600, 2.600], [238, 215, 3, 4], [274, 215, 2.400, 2.400], [260, 230, 3, 5]]
    const words = { cx: 155, cy: 142, font: 'archivo-black-400', fill: BLACK, stroke: BLACK, strokeWidth: 1.600 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), BLUE)),
      k.layer('Snow', k.p(dots.map((d) => k.ellipse(...d)).join('') + flakes.map((f) => flake(...f)).join(''), SNOW)),
      k.layer('Mardi', k.p(k.traced(ID, 'snow'), SNOW), k.p(k.traced(ID, 'ink'), INK), k.l('M117 94L120 72L131 42Q153 39.500 176 42Q179 44 179.500 52M132 71L139 63M135 72L141 66M116 116L98 135M119 116L101 137M122 117L105 138M125 118L109 139M127 121L113 140M164 129L167 146M168 125L173 147M171 121L179 147M175 118L185 147M178 115L190 147M182 113L195 146', INK, 1.200), k.pathText('RUFFMOBILE', { along: 'M74 138.500Q98 148 126 151', h: 5.600, w: 53, font: 'patrick-hand-400', fill: INK, stroke: INK, strokeWidth: 0.500 })),
      k.layer('Lettering',
        k.arcText('PRINCE', { ...words, r: 125, h: 14.500, at: -41, span: 45 }), k.arcText('GEORGE', { ...words, r: 125, h: 13.500, at: 10, span: 44 }), k.arcText('B.C.', { ...words, r: 125, h: 14, at: 52, span: 23 }),
        k.arcText('MARDI', { ...words, cx: 158, r: 145, h: 25, inside: true, at: 201.500, span: 47 }), k.arcText('GRAS', { ...words, cx: 158, r: 145, h: 25, inside: true, at: 153, span: 39 }),
        k.text('“MARDI”', { x: 159, y: 249.500, h: 16, w: 88, font: 'patrick-hand-400', fill: INK, stroke: INK, strokeWidth: 1 }))
    ]
  }
}
