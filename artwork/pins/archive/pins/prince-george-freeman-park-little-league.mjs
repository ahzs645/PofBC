const LEATHER = '#b27c2e'
const RED = '#ae2229'
const BAT = '#6f2a25'
const WHITE = '#f1f0ee'
const SKIN = '#efdcb4'

export default {
  id: 'prince-george-freeman-park-little-league',
  title: 'Freeman Park Little League',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['257802370441'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [300, 285], mm: 25, sizeFrom: 'usual', ground: LEATHER,
  blurb: 'A small slugger swings away inside a big baseball glove.',
  about: ['The whole pin is a baseball glove, stitched in silver round the edge, for the Freeman Park Little League in Prince George.', 'In the palm stands a cartoon batter in pinstripes and a red cap, grinning as the ball flies in with three speed lines behind it.'],
  details: [
    { part: 'Glove', label: 'The glove', words: 'The leather is a glittering gold-brown enamel, laced with little silver stitches.' },
    { part: 'Batter', label: 'The batter', words: 'Red cap, red sleeves, red socks and a bat nearly as big as he is.' },
    { part: 'Ball', label: 'The ball', words: 'Three long lines show how fast the pitch is coming.' },
    { part: 'League', label: 'The league', words: 'The league’s name is in red capitals on bright silver plates.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'hammered', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M69 284L43 250L19 194L5 138Q-2 112 1 94Q6 75 20 70H46L80 62Q82 26 96 12Q112 -2 128 3Q142 6 150 14Q168 -2 188 1Q208 4 214 22L217 40Q250 36 260 52Q266 64 263 78Q290 72 299 94Q303 130 292 160L252 245L227 283Q226 285 222 285H73Q70 285 69 284Z',
  draw(k) {
    const m = k.metal
    const part = (d, fill, w = 2.800) => k.p(d, fill, m, w)
    const stitch = (d, w, dash) => k.p(d, 'none', m, w).replace('/>', ` stroke-linecap="butt" stroke-dasharray="${dash}"/>`)
    const word = (words, y, h, fill) => k.text(words, { x: 144, y, h, w: 154, font: 'jost-700', fill, stroke: fill, strokeWidth: 0.800 })
    return [
      k.layer('Ground', k.p(this.cut, LEATHER)),
      k.layer('Glove', stitch(this.cut, 19, '6 12'), k.p(this.cut, 'none', m, 7), k.l('M150 14L143 26M217 40L213 62M263 78L244 93M46 70L64 86M80 62L85 72', m, 3), stitch('M150 14L143 26M217 40L213 62M263 78L244 93M46 70L64 86', 10, '5 6')),
      k.layer('Ball', k.l('M180 93L238 94.500M182 99L245 101M180 105L253 107', m, 3), k.c(171, 98, 13.500, WHITE, m, 3), k.l('M161 92Q167 97 163 105M180 90Q174 97 180 106', m, 1.800)),
      k.layer('Batter',
        part('M128 50L152 28Q162 21 171 30Q176 38 168 47L147 63Z', BAT),
        part('M102 170L116 169L113 190H102Z', RED), part('M146 170L159 163L167 184L156 190Z', RED), part('M104 188H115V201H89Q87 193 104 188Z', RED), part('M156 188L166 183Q180 188 183 196L165 201Z', RED),
        part('M88 107L100 114L98 121L89 118Z', RED), part('M105 99L118 97L144 97L147 116L143 122L152 142L153 154L161 161L155 169L140 173Q131 157 125 160L116 171L97 167L99 155L106 150L108 134L104 116Z', WHITE),
        k.l('M116 104Q130 108 145 103M115 110Q130 114 146 109M106 119Q128 126 145 119M114 122V166M122 123V160M130 123L133 160M138 122L145 166M108 139Q130 134 149 138', m, 2.200),
        part('M92 105Q104 96 115 104Q118 114 111 116H98Z', RED), part('M73 96L93 78L103 86L97 98L85 104Q76 103 73 96Z', SKIN), k.l('M80 92L88 97M85 87L93 92', m, 1.800), part('M68 95L77 101L75 109Q66 107 68 95Z', RED),
        part('M114 74Q117 60 132 60Q142 61 146 70L151 75Q150 84 143 87Q140 98 127 97Q116 94 114 84Q109 83 109 78Q110 74 114 74Z', SKIN),
        k.l('M126 78Q134 86 145 80M132 70Q135 65 139 70M141 69Q144 66 146 70', m, 2), k.c(137, 72, 1.600, BAT), k.c(144, 72, 1.300, BAT),
        part('M107 70Q102 53 118 49Q128 48 128 56L132 60Q120 60 113 74Z', RED), part('M130 57Q138 46 150 47Q150 56 143 61Z', RED)),
      k.layer('Turf', k.l('M68 204H84M116 203L136 200L150 204M184 202L200 200', m, 3)),
      k.layer('League',
        k.p('M65 210H138V231H65ZM146 210H224V231H146ZM65 230.500H134V250H65ZM141 230.500H224V250H141Z', m), word('FREEMAN PARK', 228, 14.500, RED), word('LITTLE LEAGUE', 247, 13.500, RED), word('PRINCE GEORGE, B.C.', 267, 13, m))
    ]
  }
}
