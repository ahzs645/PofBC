const SATIN = '#e3c078'
const SUNK = '#b08a40'

export default {
  id: 'bc-games-40-years',
  title: 'BC Games, 40 years',
  place: 'British Columbia',
  topic: 'games',
  listings: ['257638227646'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 254], mm: 25, sizeFrom: 'usual', ground: SATIN,
  blurb: 'A torch flares across a big golden 40.',
  about: [
    'Forty years of the BC Games, cut out as a number. A sharp 4 leans into a round 0, and the Games torch stands where they meet.',
    'The whole pin is gold. The faces are satin, the hollows are grained and the torch is polished bright.'
  ],
  details: [
    { part: 'Torch', label: 'The torch', words: 'The flame sweeps right across the 0 and flicks up over its edge.' },
    { part: 'Hollows', label: 'The number', words: 'The hollows of the 4 and the 0 are sunk and sparkle like sand.' },
    { part: 'BC Games', label: 'BC Games', words: 'The name follows the inside curve of the 0.' }
  ],
  links: [{ label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } }],
  backing: { pattern: 'stippled' }, backSeen: true,
  cut: 'M128 1Q135 -2 136 6L135 86C150 66 178 52 208 52C236 52 258 62 274 78L280 72C287 77 290 86 289 94C296 108 300 126 300 146C300 200 262 243 212 243C202 243 194 242 186 239L183 251Q176 257 170 251L163 236C150 229 140 218 133 204V229H104V160H3Q-2 158 1 152Z',
  draw(k) {
    const g = k.metal
    const s = k.struck
    return [
      k.layer('Ground', k.p(this.cut, SATIN)),
      k.layer('Hollows', k.p('M99 78V131H56Z', SUNK, g, 3), k.p('M194 200C188 178 190 150 206 137C226 130 246 142 258 140C260 176 240 206 212 205C204 205 198 203 194 200Z', SUNK, g, 3)),
      k.layer('Edges', k.l('M133 96L135 86M133 204V210', g, 5)),
      k.layer('BC Games', k.arcText('BC GAMES', { cx: 215, cy: 148, r: 77, ry: 87, h: 17, at: 140, span: 102, inside: true, font: 'arimo-700', fill: g, stroke: s, strokeWidth: 2.200 })),
      k.layer('Torch',
        k.p('M146 152C148 118 174 92 206 92C232 92 244 106 260 101C274 96 279 86 280 74C292 90 288 110 274 119C284 119 291 112 294 104C294 126 276 139 256 137C238 134 226 122 210 126C196 131 189 142 189 153Z', g, s, 2.200),
        k.l('M166 151C168 128 186 110 208 108C230 108 244 122 266 119', s, 2.400),
        k.p('M156 184H190L182 251Q176 255 170 251Z', g, s, 2.200), k.l('M167 187L173 246M179 187L178 246', s, 1.800),
        k.p('M145 152H197L192 184H152Z', g, s, 2.200), k.l('M147 159H196M151 178H193M163 160L166 178M181 160L180 178', s, 1.800)),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
