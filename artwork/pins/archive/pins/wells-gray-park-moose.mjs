const BLACK = '#15120f'
const TEAL = '#0f9a80'
const BROWN = '#64261b'
const ORANGE = '#c4691a'

// The lettering is one round-ended stroke throughout, so each letter is a line. Width, then path, 20 high.
const LETTERS = {
  A: [14, 'M0 20V8Q0 0 7 0Q14 0 14 8V20M4 12H14'], B: [13, 'M0 0V20H6Q13 20 13 15Q13 9 6 9H3M0 0H6Q12 0 12 5Q12 9 6 9'], C: [14, 'M14 3Q12 0 8 0Q0 0 0 10Q0 20 8 20Q11 20 13 18'],
  E: [14, 'M14 3Q12 0 8 0Q0 0 0 10Q0 20 8 20Q11 20 14 17M0 10H11'], G: [17, 'M15 3Q13 0 9 0Q0 0 0 10Q0 20 9 20Q17 20 17 11H9'], K: [13, 'M0 0V20M12 0L1 12M5 8L13 20'],
  L: [11, 'M0 0V15Q0 20 5 20H11'], P: [13, 'M0 20V6Q0 0 7 0Q13 0 13 6Q13 12 5 12'], R: [13, 'M0 20V6Q0 0 7 0Q13 0 13 6Q13 11 5 11M7 11L13 20'], S: [12, 'M12 1Q10 0 6 0Q0 0 0 5Q0 9 6 9Q12 10 12 15Q12 20 6 20H1'],
  T: [14, 'M0 0H14M7 0V20'], W: [20, 'M0 0V14Q0 20 5 20Q10 20 10 14V4M10 14Q10 20 15 20Q20 20 20 14V0'], Y: [13, 'M0 0V4Q0 10 6 10H9M13 0L6 20'], '.': [1, 'M0 19V20'], ',': [3, 'M2 18L0 23']
}

export default {
  id: 'wells-gray-park-moose',
  title: 'Wells Gray Park moose',
  place: 'Clearwater',
  topic: 'parks',
  listings: ['387352768654'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: BLACK,
  blurb: 'A long-legged moose on turquoise, with antlers that break into the black border.',
  about: ['Clearwater is the way in to Wells Gray Park, and the pin puts both names in a black ring round a bull moose.', 'The moose is too big for its circle. Its orange antlers push up into the lettering, and its hooves stand on the rim.'],
  details: [
    { part: 'Moose', label: 'The moose', words: 'Dark red-brown, with a few gold strokes for the neck, ribs and legs.' },
    { part: 'Antlers', label: 'The antlers', words: 'Bright orange palms with every point outlined in gold.' },
    { part: 'Lettering', label: 'The lettering', words: 'Capitals drawn in one even stroke with rounded ends, down to the W with its two curved feet.' }
  ],
  links: [{ label: 'Clearwater identity', to: { view: 'gallery', logos: 'collected-municipality-clearwater' } }, { label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const gold = k.metal
    const at = (...parts) => k.move(-1, 4.5, parts.join(''))
    const top = [['W', -59], ['E', -48], ['L', -39.5], ['L', -34], ['S', -27], ['G', -13], ['R', -2], ['A', 8], ['Y', 18.5], ['P', 30.5], ['A', 41], ['R', 51], ['K', 61]]
    const foot = [['C', 47], ['L', 40], ['E', 32.5], ['A', 24], ['R', 14.5], ['W', 3.5], ['A', -8], ['T', -15.5], ['E', -23.5], ['R', -31.5], [',', -37], ['B', -45], ['.', -50.5], ['C', -57], ['.', -63]]
    const set = (list, y, wide = 1) => list.map(([letter, turn]) => k.g(`translate(150 150) rotate(${turn}) translate(${-LETTERS[letter][0] * wide / 2} ${y}) scale(${wide} 1)`, k.l(LETTERS[letter][1], gold, 3.9)))
    return [
      k.layer('Ground', k.p(k.rect(300, 300), BLACK)),
      k.layer('Water', k.c(150, 150, 104, TEAL, gold, 3.4)),
      k.layer('Lettering', ...set(top, -139), ...set(foot, 111, 0.88)),
      k.layer('Moose', at(
        k.p('M50 113Q48 104 58 99Q75 95 88 90Q98 82 108 83L118 92L130 93L147 109Q165 107 171 111Q177 120 183 123L206 124Q226 130 228 150Q229 170 228 188Q233 200 231 210L232 217L228 221L225 205L223 190L213 181L212 200Q215 215 213 233L210 235L207 210L203 186Q190 189 184 188L182 215L183 246L176 247L172 215L168 188L157 186Q155 200 152 215L148 246H140L141 215L139 186Q131 180 132 170Q130 155 116 136L111 130Q113 150 104 153Q92 154 89 142Q87 128 84 120L74 121Q68 126 60 121Q50 120 50 113Z', BROWN, gold, 3),
        k.l('M116 104Q110 118 100 119L82 120M118 105Q132 118 139 133M142 138L149 148M114 125Q130 140 143 165M116 119Q110 124 111 136M154 146Q157 160 162 168L169 187M162 164L169 166M189 158L182 172M179 168L185 168M183 178V190M214 167Q212 178 208 182Q195 189 184 188M119 101L133 106M94 93L103 92M62 106L67 105L68 109M57 114L66 113M67 118Q78 110 89 110M139 186L157 187', gold, 2.6))),
      k.layer('Antlers', at(k.p('M65 52Q69 50 71 60Q72 70 76 66Q80 63 81 70Q82 58 87 60L88 67L92 64L97 66Q95 54 99 52Q103 55 103 66Q106 48 107 45Q112 48 110 66L119 61L120 72L125 69L131 47Q135 48 134 58L132 68Q141 64 146 51L149 56L158 53L160 57L168 54L172 58Q166 70 155 76Q145 80 138 84L132 93Q120 96 113 92Q105 92 106 85L98 82Q92 88 84 90Q72 84 68 72Z', ORANGE, gold, 2.8), k.l('M72 68Q78 82 84 88M98 66Q102 78 118 81Q124 80 127 70M110 88Q124 90 137 82', gold, 2.4))),
      k.layer('Rim', k.c(150, 150, 147, 'none', gold, 6))
    ]
  }
}
