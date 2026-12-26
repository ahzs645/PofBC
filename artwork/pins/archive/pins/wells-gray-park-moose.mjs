const BLACK = '#15120f'
const TEAL = '#0f9a80'
const BROWN = '#64261b'
const ORANGE = '#c4691a'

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
    { part: 'Lettering', label: 'The lettering', words: 'Round-ended capitals of one even stroke, very much of the 1970s and 1980s.' }
  ],
  links: [{ label: 'Clearwater identity', to: { view: 'gallery', logos: 'collected-municipality-clearwater' } }, { label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const gold = k.metal
    const at = (...parts) => k.move(-1, 4.5, parts.join(''))
    const word = { cx: 150, cy: 150, font: 'comfortaa-700', fill: gold, stroke: gold, strokeWidth: 1.3 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), BLACK)),
      k.layer('Water', k.c(150, 150, 104, TEAL, gold, 3.4)),
      k.layer('Lettering', k.arcText('WELLS GRAY PARK', { ...word, r: 114, h: 20, at: 0, span: 126 }), k.arcText('CLEARWATER, B.C.', { ...word, r: 134, h: 20, inside: true, span: 106 })),
      k.layer('Moose', at(
        k.p('M50 113Q48 104 58 99Q75 95 88 90Q98 82 108 83L118 92L130 93L147 109Q165 107 171 111Q177 120 183 123L206 124Q226 130 228 150Q229 170 228 188Q233 200 231 210L232 217L228 221L225 205L223 190L213 181L212 200Q215 215 213 233L210 235L207 210L203 186Q190 189 184 188L182 215L183 246L176 247L172 215L168 188L157 186Q155 200 152 215L148 246H140L141 215L139 186Q131 180 132 170Q130 155 116 136L111 130Q113 150 104 153Q92 154 89 142Q87 128 84 120L74 121Q68 126 60 121Q50 120 50 113Z', BROWN, gold, 3),
        k.l('M116 104Q110 118 100 119L82 120M118 105Q132 118 139 133M142 138L149 148M114 125Q130 140 143 165M116 119Q110 124 111 136M154 146Q157 160 162 168L169 187M162 164L169 166M189 158L182 172M179 168L185 168M183 178V190M214 167Q212 178 208 182Q195 189 184 188M119 101L133 106M94 93L103 92M62 106L67 105L68 109M57 114L66 113M67 118Q78 110 89 110M139 186L157 187', gold, 2.6))),
      k.layer('Antlers', at(k.p('M65 52Q69 50 71 60Q72 70 76 66Q80 63 81 70Q82 58 87 60L88 67L92 64L97 66Q95 54 99 52Q103 55 103 66Q106 48 107 45Q112 48 110 66L119 61L120 72L125 69L131 47Q135 48 134 58L132 68Q141 64 146 51L149 56L158 53L160 57L168 54L172 58Q166 70 155 76Q145 80 138 84L132 93Q120 96 113 92Q105 92 106 85L98 82Q92 88 84 90Q72 84 68 72Z', ORANGE, gold, 2.8), k.l('M72 68Q78 82 84 88M98 66Q102 78 118 81Q124 80 127 70M110 88Q124 90 137 82', gold, 2.4))),
      k.layer('Rim', k.c(150, 150, 147, 'none', gold, 6))
    ]
  }
}
