const BLUE = '#123a8c'
const WHITE = '#eceef2'
const RED = '#a9211f'
const GREEN = '#1d5a34'
const AMBER = '#c78e12'

export default {
  id: 'victoria-city-arms',
  title: 'City of Victoria coat of arms', place: 'Victoria',
  topic: 'towns',
  listings: ['185997359083'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 18, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'Two winged figures, a dove and a crown, on a pin as small as a dime.',
  about: ['The City of Victoria’s arms fit onto this pin with room to spare. Two winged women in long white robes hold the shield, with laurel at their feet.', 'A dove flies through a triangle at the top. The ribbon underneath carries the city’s motto, Semper Liber, always free.'],
  details: [
    { part: 'Crest', label: 'The dove', words: 'It crosses a gold triangle above the crown and scrollwork.' },
    { part: 'Arms', label: 'The arms', words: 'The red wedge on the shield is a great V for Victoria, with a crown inside it. The whole group stands on rolling water.' },
    { part: 'Victoria', label: 'Victoria, BC', words: 'The name bends along a gold frame under the ribbon.' }
  ],
  links: [{ label: 'Victoria, arms flag', to: { view: 'flags', flag: 'commons-flag-of-victoria-canada' } }, { label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true, backStory: 'Satin gold, with a bar pin and rolling catch set above the middle.',
  draw(k) {
    const M = k.metal
    const pair = (draw) => draw() + `<g transform="matrix(-1 0 0 1 298 1.500)">${draw()}</g>`
    const line = (d, w = 1.7) => k.l(d, M, w)
    const figure = () => [
      k.p('M89 78C91 64 84 60 77 65C71 74 72 88 77 98L88 90ZM109 78C108 66 115 62 119 68C124 78 122 90 118 100L111 92Z', AMBER, M, 2.6), line('M80 70Q77 80 81 90M85 68Q82 78 86 86M116 72Q118 82 116 92'),
      line('M76 107H64Q61 104 64 102.500H76', 2.4),
      k.p('M91 76Q82 86 77 96Q72 106 75 118C74 138 77 154 71 173H101L100 124Q102 114 108 106L118 100L117 90Q114 80 108 76Z', WHITE, M, 2.8),
      k.p(k.ellipse(99.5, 66, 6.6, 8.6), WHITE, M, 2.6), k.p('M91 68C89 56 97 53 103 55C110 55 111 62 109 68L105 60Q98 58 94 62Z', M),
      line('M90 90Q100 94 108 88M80 98Q92 100 104 96M108 80Q104 92 110 100M84 104Q80 130 83 152L82 170M91 106Q87 124 90 140M96 116Q92 130 95 148L90 170M88 140L95 134M86 158L94 150')
    ].join('')
    const laurel = () => k.p('M103 116Q109 106 114 112C115 140 118 156 131 171H102Z', GREEN, M, 2.4) + line('M109 112Q109 146 120 170M103 126L109 131L114 123M103 137L110 143L115 134M103 148L112 154L117 145M104 160L115 164L121 154')
    const mantle = () => k.l('M120 43Q120 50 127 50Q134 53 129 60Q124 66 131 70L143 74M122 52Q126 58 133 60M128 80Q134 72 146 74M129 90Q136 82 147 84', M, 3)
    return [
      k.layer('Ground', k.c(150, 150, 151, BLUE)),
      k.layer('Crest', k.p('M135 47L156 16L175 40Z', 'none', M, 2.6), pair(mantle), k.p('M136 62H142V67H146V57H152V67H156V62H162V72L168 80L163 90H135L130 80L136 72Z', M), k.l('M138 72H160M136 78L160 76M137 84H162', BLUE, 1.6),
        k.p('M133 48L139 45.500Q146 48 149 46L147.500 36L157 44.500Q166 44 175 39Q172 49 161 52L163 56.500L151 56Q140 54.500 133 48Z', WHITE, M, 2)),
      k.layer('Arms', pair(laurel),
        k.p('M119 96H179C181 132 178 156 149 181C120 156 117 132 119 96Z', BLUE, M, 3.4), k.p('M119 96H179L149 165Z', RED, M, 3), line('M127 100.500L149 151L171 100.500'),
        k.p('M137.500 111L142 117L149 108L156 117L160.500 111L158 122Q149 125 140 122Z', M), line('M140 126Q149 130 158 126M141.500 130.500Q149 134.500 156.500 130.500'),
        pair(figure),
        k.p('M68 172H230Q236 181 227 189Q149 208 71 189Q62 181 68 172Z', WHITE, M, 2.8),
        line('M70 178Q80 173 90 178T110 178T130 178T149 178T168 178T188 178T208 178T228 178M92 185Q101 180 110 185T130 185T149 185T168 185T188 185T206 185', 2.2),
        pair(() => k.p('M75 178Q89 173 98 184L92 196H80Q74 188 75 178Z', AMBER, M, 2.6)),
        k.p('M88 191Q149 207 210 192.500L208 206Q149 220 90 205Z', AMBER, M, 2.6),
        k.pathText('SEMPER LIBER', { along: 'M93 203.500Q149 217 205 204.500', h: 7.6, w: 102, font: 'arimo-700', fill: k.struck })),
      k.layer('Victoria', k.l('M67 180Q62 179 59 184L40 213Q37 220 44 223Q146 274 245 226Q253 220 249 213L232 187Q229 183 224 184', M, 3),
        k.pathText('VICTORIA', { along: 'M58 217Q149 269 240 220', h: 17.500, w: 168, font: 'jost-500', fill: M, stroke: M, strokeWidth: 0.6 }),
        k.text('B C', { x: 148, y: 278.5, h: 18, w: 37, font: 'jost-500', fill: M, stroke: M, strokeWidth: 0.6 })),
      k.layer('Rim', k.c(150, 150, 146.5, 'none', M, 8))
    ]
  }
}
