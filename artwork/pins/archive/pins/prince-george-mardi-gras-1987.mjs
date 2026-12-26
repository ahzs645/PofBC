const [CREAM, GREY, INK] = ['#efebe2', '#7d8c95', '#1b1c1f']

export default {
  id: 'prince-george-mardi-gras-1987',
  title: 'Prince George Mardi Gras, 1987',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['257839188440'],
  kind: 'plaque',
  size: [195, 300], mm: 33, sizeFrom: 'usual', ground: CREAM, when: '1987',
  blurb: 'A big grey dog with a freckled nose holds up the dates of the winter party.',
  about: ['Prince George holds its Mardi Gras in February, in the snow, so the mascot is a Saint Bernard.', 'In 1987 the festival ran from February 6 to 16. The dog has a scarf round his neck, bare toes and the look of someone who has been told to stand still and hold the sign.'],
  details: [
    { part: 'Dog', label: 'The dog', words: 'Droopy ears, a freckled muzzle and a knotted scarf.' },
    { part: 'Sign', label: 'The sign', words: 'Hand drawn black letters on cream plastic, with a small star after the city’s name.' },
    { part: 'Dates', label: 'February 6 to 16', words: 'The dates run along under his feet, and the edge of the badge bumps round each letter.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backSeen: true, backStory: 'The back is plain cream plastic with a brass clutch glued on.',
  cut: 'M60 5Q95 -5 134 5Q149 15 147 38Q151 49 140 55L145 64Q155 68 156 84Q180 95 194 118Q198 128 171 147Q180 170 174 198Q167 219 147 227L145 239Q170 241 177 256Q180 268 168 274Q176 283 170 292Q165 298 152 296L132 297Q125 299 118 296Q110 292 105 295L98 298Q88 301 80 298H66Q55 298 54 287L55 277Q39 274 42 260Q48 246 65 240Q64 232 54 226Q30 212 28 185Q28 168 34 158Q20 138 1 125Q-2 119 4 113Q18 94 41 81Q42 66 54 59Q48 40 52 23Q53 8 60 5Z',
  draw(k) {
    const line = (d, w = 2.200) => k.l(d, INK, w)
    const shape = (d, fill, w = 2.200) => k.p(d, fill, INK, w)
    const hand = (words, x, y, h, w, more = 1) => k.text(words, { x, y, h, w, font: 'patrick-hand-400', fill: INK, stroke: INK, strokeWidth: more })
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Dog',
        shape('M58 80L42 85Q22 105 6 122Q26 140 37 152Q38 166 33 180Q30 205 48 219Q66 228 71 246H133Q131 230 142 222Q165 212 170 195Q173 165 162 148Q185 138 192 122Q178 102 148 84Z', GREY),
        shape('M101 246Q101 229 107 229Q113 229 113 246L108 270Z', CREAM), shape('M72 245Q50 250 47 263Q47 271 60 271H95Q104 270 103 262L101 246Q90 243 84 248Q78 242 72 245Z', CREAM), shape('M112 247L110 262Q112 270 125 270H160Q173 268 171 258Q165 247 134 244Q124 250 112 247Z', CREAM), line('M52 262Q55 257 60 257M57 266Q60 260 65 259M158 254Q165 257 166 262M152 256Q159 260 160 266', 1.800),
        shape('M61 13Q95 2 131 13Q143 25 139 41Q133 43 128 38L136 68L128 82H64L59 45Q52 36 57 22Z', GREY), line('M70 33Q66 44 59 46M122 30Q126 40 139 41', 2.600),
        shape('M52 66Q46 72 47 80Q60 80 70 84Q95 90 144 85Q151 79 148 72L130 68Q122 82 98 80Q78 84 66 70Q59 65 52 66Z', CREAM), shape('M57 82L52 99H77Q75 89 66 83Z', CREAM), line('M60 72L70 86M64 86V98M68 90L70 98', 1.800),
        shape('M66 62Q68 42 90 39Q118 38 126 55Q130 75 118 80Q107 82 97 78Q82 84 70 77Q64 70 66 62Z', CREAM), k.e(96, 49.500, 12, 9.500, INK), k.e(101, 46.500, 4.600, 3.600, CREAM), line('M97 60V78Q98 85 105 84'), k.p([[74, 72], [80, 64], [84, 70], [78, 76], [86, 76], [90, 66], [92, 74], [82, 78], [104, 74], [106, 66], [112, 70], [118, 62], [118, 74], [112, 76], [123, 68]].map(([x, y]) => k.ellipse(x, y, 1.500)).join(''), INK),
        k.e(89.500, 25, 4.600, 6.200, CREAM, INK, 1.800), k.e(101.500, 24.500, 4.600, 6.200, CREAM, INK, 1.800), k.e(90.500, 28, 2, 3, INK), k.e(100.500, 27.500, 2, 3, INK), line('M84 16L91 14M97 14L104 13')),
      k.layer('Sign', shape('M62 197Q65 207 80 207H130Q143 206 146 196Z', CREAM), shape('M53 99H147L148 196L53 197Z', CREAM, 2.800),
        shape('M53 108Q41 109 43 117Q34 122 40 128Q35 136 44 140Q41 149 53 151Z', CREAM), shape('M147 110Q160 109 160 117Q168 122 162 129Q165 138 155 141L147 141Z', CREAM), line('M43 117L52 119M40 128L52 129M44 140L52 139M43 152L46 162M160 117L150 119M162 129L150 130', 1.800),
        hand('PRINCE', 96, 124, 13, 62), hand('GEORGE', 96, 138, 12, 62), line('M95 140V147M92 141.500L98 145.500M98 141.500L92 145.500', 1.500), hand('MARDI', 97, 157.500, 12.500, 48), hand('GRAS', 100, 170.500, 12, 40), hand('1987', 98, 187.500, 15.500, 47)),
      k.layer('Dates', hand('FEB 6-16', 111, 291, 17, 106, 1.400))
    ]
  }
}
