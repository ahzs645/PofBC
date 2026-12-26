const [PINK, PLUM] = ['#f4b3a6', '#33212f']

export default {
  id: 'prince-george-snow-daze-mardi-gras',
  title: 'Snow Daze Mardi Gras',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['266768299288'],
  kind: 'enamel', enamel: 'soft', metal: 'copper',
  size: [300, 278], mm: 25, sizeFrom: 'usual', ground: PINK,
  blurb: 'Fat, curly letters in bubble gum pink and copper for the city’s winter carnival.',
  about: ['Winters are long in Prince George, so the city throws a party in the middle of one. This pin is for its Snow Daze Mardi Gras.', 'There is no picture at all. The two words are so round and so tangled together that they make their own, with long tails that loop out from the last letters.'],
  details: [
    { part: 'Mardi Gras', label: 'Mardi Gras', words: 'Pink letters on dark plum, with a copper line round every curl.' },
    { part: 'Snow Daze', label: 'Snow Daze', words: 'The joke is in small copper capitals across the top.' },
    { part: 'Prince George', label: 'Prince George, B.C.', words: 'The city’s name follows the bottom edge up and round to the right.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  cut: 'M52 3Q150 -3 266 5Q276 6 279 14L284 52Q299 75 295 104L285 127Q299 142 300 162Q299 172 284 180L252 197Q262 207 256 224Q235 268 182 277Q130 282 86 240Q64 252 35 250Q4 245 0 214Q-1 204 6 196Q-3 178 5 162L10 151Q-3 130 6 108Q15 96 35 92Q29 62 33 44Q38 20 47 7Q49 3 52 3Z',
  draw(k) {
    const m = k.metal
    const pink = (d) => k.p(d, PINK, m, 2.800)
    const plum = (d) => k.p(d, PLUM, m, 2.600)
    const word = { h: 14, font: 'young-serif-400', fill: m, stroke: m, strokeWidth: 0.800 }
    return [
      k.layer('Ground', k.p(this.cut, PINK)),
      k.layer('Shadow', k.p('M38 71Q42 45 66 39Q80 40 94 45Q106 38 125 43Q140 37 154 45Q170 38 188 45Q206 38 228 48Q244 38 260 49Q285 52 294 86Q296 128 265 147Q247 157 230 158Q233 200 205 218Q165 240 130 221Q112 208 102 189Q88 197 75 194Q56 209 40 209Q10 205 4 175Q3 158 12 151Q1 140 4 120Q8 100 48 94Q36 84 38 71Z', PLUM, m, 3.200)),
      k.layer('Mardi Gras',
        pink('M55 68Q56 54 72 50.500Q92 48 101 60Q108 50 118 50Q126 51 128 58Q134 49 142 50Q150 52 152 60Q158 51 170 51Q188 52 191 62Q196 49 206 49Q226 50 232 60Q236 50 248 50Q260 52 258 62Q250 70 250 80Q252 90 256 95Q262 84 260 76Q262 66 268 66Q279 72 279 92Q276 140 228 140Q190 138 176 102Q172 113 162 113Q154 114 151 104Q146 112 132 112L139 94L128 96Q118 111 102 110L103 84L91 87Q90 110 76 110Q64 110 64 102Q76 96 76 82Q70 86 62 80Q55 76 55 68Z'),
        pink('M22 130Q22 114 38 113Q46 113 51 117Q58 110 68 111Q78 112 81 118Q92 110 104 111Q114 112 118 118Q126 112 136 113H150Q154 116 155 120L166 118Q170 110 178 110Q186 114 190 125Q188 140 181 140Q174 134 174 127Q170 124 169 130Q172 142 184 156Q194 172 186 184Q176 190 160 187Q146 182 140 170Q133 170 134 166L140 156Q136 152 130 155L122 163Q136 190 165 197Q192 196 198 165Q190 148 198 142Q208 140 214 160Q220 200 185 215Q150 222 125 200Q108 180 101 155Q96 182 82 181L75 180Q60 194 48 194Q22 192 20 170Q20 154 34 152Q40 152 39 158Q34 176 48 181Q62 178 66 160Q50 166 43 148Q40 146 34 146Q22 142 22 130Z'),
        plum('M200 111Q225 118 240 110Q254 104 257 92Q248 78 250 70L257 64Q261 68 260 76Q261 92 254 106Q236 124 212 118Q204 115 200 111Z'), plum('M206 66Q218 66 223 80Q224 94 214 96Q206 94 210 84Q212 72 206 66Z'), plum('M152 140Q168 152 174 166Q172 177 164 175Q154 170 154 164L158 158Q152 150 152 140Z'),
        k.l('M101 60V74M128 58V67M152 60L148 76M191 62Q192 76 184 84M192 73Q198 67 207 66M232 60L234 78M236 84Q240 98 231 109V113M79 74Q82 78 77 84M176 102L174 90M51 117V122M81 118V130M118 118Q126 130 117 142Q113 148 108 149M80 139Q86 142 82 156L77 179M151 114L154 126L152 142M124 140Q120 150 113 156', m, 2.600),
        k.p('M71 64Q76 60 82 64Q80 67 76 67Q72 67 71 64ZM117 86Q118 72 124 68V80ZM131 80Q133 70 138 68V80ZM159 68Q170 56 178 70L176 78Q172 65 159 68ZM151 98Q153 87 158 88Q160 95 154 102ZM184 86L191 78V97ZM37 131Q41 124 45 131Q42 137 37 131ZM58 126Q65 119 72 126Q66 130 58 126ZM56 140Q66 137 80 138Q70 145 57 145ZM82 130Q96 125 105 126Q111 130 109 135L103 137Q102 130 96 129ZM133 145Q134 134 138 130L141 145Z', m, m, 1)),
      k.layer('Snow Daze', k.text('SNOW', { ...word, x: 100, y: 31, w: 77 }), k.c(161, 24.500, 4.200, m), k.text('DAZE', { ...word, x: 223, y: 31, w: 78 })),
      k.layer('Prince George', k.pathText('PRINCE', { ...word, along: 'M20 236Q72 206 116 234', fit: true }), k.pathText('GEORGE', { ...word, along: 'M127 247Q190 275 244 220', fit: true }), k.pathText('B.C.', { ...word, along: 'M249 186L294 156', fit: true })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
