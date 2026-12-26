const CREAM = '#f1e6d3'

export default {
  id: 'prince-george-moose-framed',
  title: 'Prince George moose, framed',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['114671017211'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 261], mm: 22, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'A moose wades through blue water inside a gold rope frame.',
  about: ['This souvenir is a landscape picture small enough for a lapel, set in its own gold frame.', 'A bull moose wades along the edge of a lake with the forest hazy behind him, and the city’s name runs underneath like a caption.'],
  details: [
    { part: 'Moose', label: 'The moose', words: 'He carries broad pale antlers and stands knee deep, with his reflection dark on the water.' },
    { part: 'Caption', label: 'Prince George, B.C', words: 'The caption is in bold book type, and the maker left off the last full stop.' },
    { part: 'Frame', label: 'Rope frame', words: 'Twisted gold rope runs round all four sides, with a smooth round knob at each corner.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'waffle' }, backSeen: true,
  cut: 'M22 0Q40 0 47 8Q59 -2 71 6Q83 -2 95 6Q107 -2 119 6Q131 -2 143 6Q155 -2 167 6Q179 -2 191 6Q203 -2 215 6Q227 -2 239 6Q246 8 253 8Q260 0 278 0Q300 0 300 22Q300 40 293 47Q302 58 294 69Q302 80 294 91Q302 102 294 113Q302 124 294 135Q302 146 294 157Q302 168 294 179Q302 190 294 201Q294 207 293 214Q300 221 300 239Q300 261 278 261Q260 261 253 253Q241 263 229 255Q217 263 205 255Q193 263 181 255Q169 263 157 255Q145 263 133 255Q121 263 109 255Q97 263 85 255Q73 263 61 255Q54 253 47 253Q40 261 22 261Q0 261 0 239Q0 221 7 214Q-2 203 6 192Q-2 181 6 170Q-2 159 6 148Q-2 137 6 126Q-2 115 6 104Q-2 93 6 82Q-2 71 6 60Q6 54 7 47Q0 40 0 22Q0 0 22 0Z',
  draw(k) {
    const rope = [
      ...Array.from({ length: 9 }, (_, i) => `M${45 + 24 * i} 6Q${50 + 24 * i} 18 ${62 + 24 * i} 25`), ...Array.from({ length: 9 }, (_, i) => `M${43 + 24 * i} 236Q${54 + 24 * i} 243 ${59 + 24 * i} 255`),
      ...Array.from({ length: 8 }, (_, i) => `M5 ${61 + 22 * i}Q12 ${50 + 22 * i} 24 ${45 + 22 * i}M276 ${61 + 22 * i}Q288 ${56 + 22 * i} 295 ${45 + 22 * i}`)
    ].join('')
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Frame', k.l(rope, k.struck, 2.600), k.p(k.rect(248, 202, 0, 26, 28), 'none', k.struck, 2)),
      k.layer('Lake',
        k.p('M30 31H270V110H30Z', '#8b9a9a'), k.p('M30 31H270V46Q200 54 150 48T30 50Z', '#c5cac3'),
        k.p('M36 60L41 46L47 62L52 50L58 66V98H36ZM120 62L127 48L134 66L141 52L148 70V100H120ZM196 60L203 47L209 64L217 50L224 68L232 54L240 70V104H196Z', '#76888b'),
        k.p('M30 100Q90 94 150 100T270 98V183H30Z', '#8fb2cf'), k.p('M30 118Q70 114 105 119T170 117H270V122Q200 121 160 125T30 124ZM30 146Q80 141 128 147T270 144V150Q190 149 140 153T30 152ZM30 170Q90 166 140 171T270 168V175Q170 173 120 178T30 176Z', '#6f97ba')),
      k.layer('Reflection', k.p('M108 166L142 162L240 163L247 168L240 183H116Z', '#35383d'), k.p('M142 170H200V173H142ZM206 176H238V178H206Z', '#6f97ba')),
      k.layer('Moose', 
        k.p('M87 84L95 53Q97 50 98.500 53L95 83Z', '#4a3628'),
        k.p('M71 98Q60 104 57 114L49 122Q48 133 56 133L66 132.500L75 130Q77 141 84 149Q89 143 89 127Q98 127 106 130L113 143Q106 146 107 151L108 181H138L139 146Q168 138 196 141L201 156Q205 161 212 160L221 141Q230 139 238 145L246 157.500H258L251 149Q247 125 235 110Q222 95 200 91Q176 90 163 85Q148 76 134 76.500Q124 77 114 82Q105 80 98.500 82Q90 84 84 92Z', '#2b1f18'),
        k.p('M120 88Q140 82 152 90Q160 98 150 108Q134 112 124 104Q116 96 120 88ZM196 98Q212 98 222 110Q226 120 218 122Q202 116 196 98Z', '#4a382a'), k.p('M112 151Q119 148 122 154L121 163H112ZM203 146L215 141Q220 144 217 153L213 161Q206 163 202 157Z', '#b7a28a'),
        k.p('M84 92Q70 95 57 92Q50 91 46 87L56 87L51 77L61 80L54 69.500L68 74Q75 66 78 52Q82 48 84 53Q86 66 81 78Z', '#dcc7b0')),
      k.layer('Caption', k.p(k.rect(240, 41, 0, 30, 183), CREAM), k.text('Prince George, B.C', { x: 145, y: 212.500, h: 20.500, w: 228, font: 'tinos-700', fill: '#201b1c' }))
    ]
  }
}
