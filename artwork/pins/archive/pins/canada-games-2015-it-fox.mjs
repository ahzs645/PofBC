const [WHITE, SKY, BROWN, NAVY] = ['#f3f4f5', '#a3c8dd', '#6b1c1e', '#22368c']

export default {
  id: 'canada-games-2015-it-fox',
  title: 'Hello/Allô IT?, 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['125866301392'],
  kind: 'enamel', enamel: 'soft', metal: 'black',
  size: [278, 300], mm: 32, sizeFrom: 'usual', ground: WHITE, when: '2015',
  blurb: 'Have you tried turning it off and on again?',
  about: ['Somebody had to keep the computers running at the 2015 Canada Winter Games in Prince George, and they made their own pin.', 'It takes the Games’ fox mascot, gives him heavy black glasses and a sideways grin, and circles him with the oldest advice in the business. The greeting is in both official languages.'],
  details: [
    { part: 'Fox', label: 'The fox', words: 'His white cheeks are so wide that they spill over the ring on both sides.' },
    { part: 'Glasses', label: 'The glasses', words: 'Thick black frames with a white patch over the bridge, where they have been mended.' },
    { part: 'Question', label: 'The question', words: 'It is set in typewriter letters, the way a computer terminal would show it.' },
    { part: 'Bars', label: 'Three bars', words: 'Blue, red and green, picked up from the colours of the Games.' }
  ],
  links: [{ label: 'Prince George 2015 Canada Winter Games identity', to: { view: 'gallery', logos: 'collected-canada-winter-games-2015' } }],
  cut: 'M139 0A137.500 137.500 0 0 1 188 266H239Q244 266 244 271V295Q244 300 239 300H39Q34 300 34 295V271Q34 266 39 266H90A137.500 137.500 0 0 1 139 0Z',
  draw(k) {
    const m = k.metal
    const at = (r, a) => `${(139 + r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(137.5 - r * Math.cos(a * Math.PI / 180)).toFixed(1)}`
    const bar = (a, b, fill) => k.p(`M${at(134, a)}A134 134 0 0 1 ${at(134, b)}L${at(118, b)}A118 118 0 0 0 ${at(118, a)}Z`, fill, m, 3)
    const mirror = (d) => d + k.shift(d, { sx: -1, sy: 1, about: [138.5, 0] })
    const typed = { cx: 139, cy: 137.5, font: 'courier-prime-700', fill: m, stroke: m, strokeWidth: 0.4 }
    const lens = 'M86 105Q106 100 127 103Q132 108 129 122Q126 137 113 138Q100 139 93 128Q87 118 86 105Z'
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Ring', k.c(139, 137.5, 133.5, WHITE), k.c(139, 137, 104, SKY, m, 8), k.c(139, 137, 75, NAVY, m, 2.500)),
      k.layer('Bars', bar(198.500, 225, NAVY), bar(166, 194.500, '#a81f25'), bar(136, 162, '#b7ca2a')),
      k.layer('Question', k.arcText('HAVE YOU TRIED TURNING IT OFF AND ON AGAIN?', { ...typed, r: 114, h: 11, at: -1, span: 188 }), k.arcText('HELLO/ALLÔ IT?', { ...typed, r: 93, h: 11, inside: true, at: 179, span: 104 })),
      k.layer('Fox',
        k.p('M72 46L105 57L130 70L118 90L100 84ZM211 41L190 54L175 58L150 74L164 90L180 84Z', m, m, 3),
        k.p('M72 46L90 62L112 84Q104 92 100 104H80L73 78L68 77L72 62ZM211 41L212 66L207 78L210 82L201 100L196 112L184 104L168 86L190 62Z', WHITE, m, 3), k.l('M79 60L88 68L90 78L98 80L99 87M204 52L190 66L188 80L182 78L180 88', m, 2),
        k.p('M98 104Q104 88 122 82L116 80Q126 77 131 67L138 70Q148 72 149 79Q166 82 174 90Q182 96 186 108L196 124L150 166H124L82 124Z', BROWN, m, 3),
        k.p('M30 150Q46 124 74 123Q92 124 112 148L130 166H146L168 148Q186 126 206 124Q232 128 243 148Q210 160 160 172Q138 180 114 170Q70 156 30 150Z', BROWN, m, 3),
        k.p('M31 149Q42 140 64 141Q92 143 114 160Q138 180 160 161Q184 142 208 141Q232 140 241 150L250 170L256 172L246 172L253 196L238 188Q214 181 192 185Q180 190 174 200Q160 210 140 210Q112 211 100 194Q92 184 62 185Q40 186 20 196L33 174L19 176L28 160Z', WHITE, m, 3.500),
        k.l('M98 181Q112 202 140 203Q166 203 186 175M112 177Q136 194 162 181Q182 170 194 156M187 152L195 160', m, 3), k.p('M121 156Q137 152 153 156Q150 168 137 173.500Q124 168 121 156Z', m, m, 1), k.p('M129 163H134L132 166H130ZM145 163H140L142 166H144Z', WHITE)),
      k.layer('Glasses',
        k.p('M106 101Q116 94 126 102L138 108L150 102Q160 95 170 101L164 112H112Z', WHITE), k.p(mirror(lens), WHITE), k.p(mirror('M88 107L104 106L93 128Q88 120 88 107Z'), BROWN), k.p(mirror(lens), 'none', m, 7), k.l('M80 104L90 105M196 104L186 105M94 131Q106 131 120 129M183 131Q171 131 157 129', m, 3.500),
        k.c(118, 117, 8.500, m), k.c(162, 117, 8.500, m), k.l('M114 114Q119 111 122 115Q121 119 117 118M158 114Q163 111 166 115Q165 119 161 118', WHITE, 1.600), k.p('M127 104L138 108L149 104L144 113H133Z', WHITE)),
      k.layer('Host city', k.text('PRINCE GEORGE 2015', { x: 139, y: 291, h: 15.500, w: 192, font: 'oswald-600', fill: '#4260c4' })),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
