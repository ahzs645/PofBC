const BROWN = '#3f1710'

export default {
  id: 'bc-parks-75-balloon-moose',
  title: 'BC Parks 75th, moose with balloons',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['297880590749'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [137, 300], mm: 13, sizeFrom: 'ruler', ground: BROWN,
  blurb: 'The parks’ moose comes to its own party with two balloons, all in gold and brown.',
  about: ['BC Parks turned 75, and its moose mascot arrived with balloons. The number is on the front one.', 'The pin is tall and thin, a little gold figure with every line sunk in brown enamel.'],
  details: [
    { part: 'Balloons', label: 'The balloons', words: 'One is solid brown with 75 left in gold. The other peeks out behind it.' },
    { part: 'Moose', label: 'The moose', words: 'Wide antlers, a round nose and very large feet, with a park badge on its shirt.' },
    { part: 'Name', label: 'BC Parks', words: 'Bold letters climb with the slope of the base.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', text: [{ lines: ['IBEC', 'TAIWAN'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M50 36C52 13 68 0 90 0C115 0 133 19 133 43C133 56 127 67 118 75L120 85L131 87Q139 91 134 103L128 125L119 138L121 148Q138 157 137 174Q136 186 126 188L110 193L96 199Q90 204 84 213L83 222Q86 229 96 229Q111 230 118 236L123 247L134 262Q138 276 134 284L12 300Q4 299 4 286Q2 270 10 255Q20 240 40 232L43 225L36 216Q30 213 30 200L20 188Q17 182 22 175L27 165L41 154L39 149Q22 147 16 138L10 112Q0 100 0 93Q8 85 18 89L21 84C17 56 30 43 46 38Z',
  draw(k) {
    const line = (d, w = 4.4) => k.l(d, BROWN, w)
    const gold = k.metal
    return [
      k.layer('Ground', k.p(this.cut, gold)),
      k.layer('Balloons', k.c(57, 74, 31, 'none', BROWN, 5), k.c(89, 43.5, 38, BROWN),
        k.p('M61 37L83 28V39L82 67L72 69L75 41L61 46Z', gold), k.p('M90 26L108 18V27L98 31L97 37Q109 34 112 46Q112 62 91 62V53Q101 54 103 47Q99 42 88 47Z', gold)),
      k.layer('Moose',
        line('M27 90L20 99L8 95Q5 99 12 110Q13 135 21 141Q37 146 50 135Q56 131 62 132'),
        line('M27 90Q31 101 42 103L43 113L52 115L48 129Q58 131 63 123Q70 116 78 122Q79 127 88 128'),
        line('M78 102Q90 107 92 122L90 128Q104 126 112 133Q122 128 123 108L129 91Q116 91 113 79M91 83Q98 86 97 92L107 93L109 82M97 93L93 104L84 100'),
        k.c(67, 135, 5.5, gold, BROWN, 3.6), k.c(79, 134, 5.5, gold, BROWN, 3.6), k.c(67.5, 136, 1.8, BROWN), k.c(78.5, 135, 1.8, BROWN),
        k.e(87, 156, 19.5, 16.5, gold, BROWN, 4.4), k.c(91, 158, 2.4, 'none', BROWN, 2.2), k.c(100, 157, 2.4, 'none', BROWN, 2.2),
        line('M57 138L53 158Q53 170 61 171Q68 169 67 146L64 143M47 138L57 137M50 146L55 142', 3.8),
        line('M53 161L31 172L22 184L40 194M35 180L45 185M45 174L39 206L85 203L88 178M103 176L92 185L88 191L108 190L128 183Q134 158 122 156Q115 160 118 176M112 142L118 155M98 174Q108 172 116 159'),
        k.p('M54 183L58 176Q63 173 69 177L78 184V190L52 200Z', BROWN), k.c(63, 184, 3.2, gold),
        line('M46 208L54 234M80 206L71 218Q82 226 82 238M56 236Q52 216 61 217Q70 224 72 238L63 242'),
        k.g('rotate(-20 42 251)', k.e(42, 251, 23, 9, gold, BROWN, 4.4)), line('M24 256L38 248', 3), k.g('rotate(3 92 245)', k.e(92, 245, 24, 8, gold, BROWN, 4.4)), line('M60 247L74 240')),
      k.layer('Name', k.rot(-6.5, 9, 293, k.text('BC Parks', { x: 9, y: 293, h: 21, w: 125, align: 'left', font: 'arimo-700', fill: BROWN, stroke: BROWN, strokeWidth: 0.8 }))),
      k.layer('Rim', k.p(this.cut, 'none', gold, 6))
    ]
  }
}
