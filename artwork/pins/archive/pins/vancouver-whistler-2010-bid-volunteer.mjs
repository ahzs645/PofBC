const SATIN = '#e9ba98'

export default {
  id: 'vancouver-whistler-2010-bid-volunteer',
  title: '2010 bid volunteer, Vancouver Whistler',
  place: 'Vancouver',
  topic: 'games',
  listings: ['265815391651'],
  kind: 'enamel', enamel: 'soft', metal: 'copper',
  size: [300, 300], mm: 22, sizeFrom: 'usual', ground: SATIN, when: '2010',
  blurb: 'A plain copper square for the people who worked on the 2010 bid.',
  about: [
    'There is not a drop of colour on this one. It is a square of copper with the mountains standing up from a frosted ground, given to volunteers on the way to the 2010 Winter Games.',
    'The first zero of 2010 is a double ring that rises like a sun from behind a peak. Vancouver and Whistler are cut into the metal below, and “Volunteer” is raised out of it.'
  ],
  details: [
    { part: 'Mountains', label: 'The mountains', words: 'A few brush-like strokes make snowy peaks above and dark ridges running down to the water.' },
    { part: '2010', label: '2010', words: 'The first zero is two thin rings, and the last one is a single thick one.' },
    { part: 'Volunteer', label: 'Volunteer', words: 'The proudest word on the pin gets a recess of its own and the heaviest letters.' }
  ],
  links: [
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } },
    { label: 'Whistler identity', to: { view: 'gallery', logos: 'collected-municipality-whistler' } }
  ],
  cut: 'M16 0H284Q300 0 300 16V284Q300 300 284 300H16Q0 300 0 284V16Q0 0 16 0Z',
  draw(k) {
    const m = k.metal
    const word = { font: 'jost-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.900, h: 20, track: 0.5 }
    return [
      k.layer('Ground', k.p(this.cut, SATIN)),
      k.layer('2010',
        k.p('M21 37.500Q24 10.500 50 10.500Q80 12 80.500 37Q80 47 73 55L49 76H80.500V88.500H20.500L58 49Q69 41 67.500 34Q66 23 49 23Q35 24 33.500 37.500Z', m),
        k.c(122.500, 47, 38, 'none', m, 4.600), k.c(122.500, 45, 27, 'none', m, 4.200),
        k.p('M162 19Q163 12 172 11H186Q190.500 11 190.500 16V84Q190.500 88.500 186 88.500H181Q177 88.500 177 84V29Q176 25 171 26L164 28Q160.500 26 162 19Z', m),
        k.e(243, 47, 34.500, 33, 'none', m, 13)),
      k.layer('Mountains',
        k.p('M60 119Q58 121 60 114Q82 84 100 76Q108 70 118 71Q128 72 137 80Q155 94 168 113Q166 118 160 114Q136 90 120 83Q112 80 104 84Q92 92 78 105Q68 114 64 119Z', m, SATIN, 2),
        k.p('M190 108Q194 96 212 95Q220 94 230 102Q246 118 258 134Q256 138 250 134Q236 118 216 107Q212 105 206 108Q198 113 192 112Z', m),
        k.p('M4 193L40 140Q48 130 58 131Q72 128 96 105Q99 104 98 110L96 124Q104 124 112 117Q124 109 140 110Q152 112 169 125L169 116Q168 110 176 111Q188 114 200 127Q208 118 218 119Q226 120 232 128Q244 136 256 138Q268 142 296 188Q296 191 290 191H262Q254 192 252 186Q254 168 247 158Q238 162 236 176Q238 188 242 198Q240 202 236 198Q222 180 219 154Q209 162 207 176L210 197Q208 202 203 198Q192 178 191 145Q178 152 174 166Q172 182 180 203Q176 208 170 202Q158 184 155 141Q142 146 138 158Q136 186 143 203Q140 208 135 202Q122 178 121 131Q110 134 100 144Q86 160 66 161Q60 162 58 162Q54 168 54 176Q56 186 48 187Q26 186 8 195Q4 196 4 193Z', m)),
      k.layer('Vancouver Whistler', k.p('M0 207H300V268.500H0Z', m),
        k.text('VANCOUVER', { x: 150, y: 234.500, w: 264, ...word }), k.text('WHISTLER', { x: 151, y: 261, w: 262, ...word })),
      k.layer('Volunteer', k.text('VOLUNTEER', { x: 149, y: 292.500, h: 18, w: 262, font: 'league-spartan-800', fill: m, stroke: m, strokeWidth: 1 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 14))
    ]
  }
}
