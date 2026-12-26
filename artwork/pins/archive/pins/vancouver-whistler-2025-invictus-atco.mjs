const BLACK = '#16171b'
const SLATE = '#27333d'
const WHITE = '#f1f2f6'
const GLITTER = '#a9b0b8'
const SEA = '#1c3a85'

export default {
  id: 'vancouver-whistler-2025-invictus-atco',
  title: 'Invictus Games 2025, Canada Place',
  place: 'Vancouver',
  topic: 'games',
  listings: ['205280909708'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 32, sizeFrom: 'usual', ground: BLACK, when: '2025',
  blurb: 'The white sails of Canada Place under a night sky with a slice of silver glitter.',
  about: [
    'The Invictus Games are a sporting competition for wounded, injured and sick service members and veterans. Vancouver and Whistler hosted them together in 2025.',
    'The scene joins the two hosts: snowy mountains above, and the harbour with Canada Place below. ATCO, whose name is at the foot, put its own colours under it.'
  ],
  details: [
    { part: 'Sky', label: 'The sky', words: 'Most of it is black. One wedge is full of silver sparkle.' },
    { part: 'Canada Place', label: 'Canada Place', words: 'The sails run back in a row from the bow, over decks and a long line of windows.' },
    { part: 'Name', label: 'The name', words: 'Raised gold letters go most of the way round, from “Invictus” to “2025”.' }
  ],
  links: [
    { label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } },
    { label: 'Whistler identity', to: { view: 'gallery', logos: 'collected-municipality-whistler' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M150 0A150 150 0 0 1 150 300A150 150 0 0 1 150 0Z',
  draw(k) {
    const g = k.metal
    const line = (d, width = 2) => k.l(d, g, width)
    const snow = (d) => k.p(d, WHITE, g, 1.700)
    const sail = (x, y, w, low) => snow(`M${x} ${y}Q${x - w * 0.420} ${(y + low) / 2 + 3} ${x - w - 1} ${low}Q${x - w * 0.400} ${low - 2} ${x} ${low + 1}Z`)
    const flecks = Array.from({ length: 110 }, (_, i) => [163 + (i * 0.7549 % 1) * 76, 44 + (i * 0.5698 % 1) * 78]).filter(([x, y]) => y < 126 - (x - 160) * 0.480 && Math.hypot(x - 150, y - 151) < 106).map(([x, y], i) => k.ellipse(x, y, 0.8 + (i % 3) * 0.350)).join('')
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Sky', k.p('M162 41C200 43 226 62 240 88L220 98L166 126L158 120Z', GLITTER, g, 1.800), k.p(flecks, WHITE)),
      k.layer('Mountains',
        k.p('M53 90L74 100L88 113H118L134 114Q148 124 166 130L190 118L220 99L244 93Q264 130 260 168H40Q36 140 41 125Z', SLATE), line('M53 90L74 100L88 113L104 116L120 112L134 114Q148 124 166 130L190 118L220 99L244 92', 2.400), line('M44 167Q80 164 112 149L166 131', 1.800),
        snow('M52 90L74 100L88 113L104 116L119 113V126L113 122L110 130L104 118L98 121L96 138L88 127L82 114L71 104L68 118L62 103Z'),
        snow('M42 126L68 132L82 140L98 143L114 150L104 153L96 148L92 150L80 141L74 143L64 135Z'),
        snow('M166 131L192 120L220 101L245 94L232 106L227 114L222 110L213 124L210 134L202 131L205 122Q194 126 184 129Z')),
      k.layer('Sea', k.p('M42 167H260Q258 195 243 216L60 212Q47 195 42 167Z', SEA, g, 1.800)),
      k.layer('Canada Place',
        k.p('M43 188L190 194L224 202L242 212L244 215L72 235Q55 218 47 205Z', '#8a6a35'),
        snow('M39 160Q62 180 90 179Q112 178 124 167V194L46 193Q40 178 39 160Z'), snow('M66 167Q70 175 82 176L74 178Q66 176 66 167ZM90 168Q94 174 100 175L92 178Z'),
        sail(125, 167, 23, 193), sail(144, 170, 18, 194), sail(160, 173, 17, 195), sail(173, 176, 14, 195), sail(185, 178, 12, 196),
        snow('M44 196L190 198L194 203L226 203L225 207L54 206Z'), line('M62 198V205M82 198V205M134 198V206M152 199V206M170 199V206', 1.300),
        k.l('M58 211L178 209M60 218L178 216M180 209L242 208M180 214L242 212', WHITE, 2.600), k.l(Array.from({ length: 9 }, (_, i) => `M${69 + i * 13.500} 209V${223 - i * 0.500}`).join('') + Array.from({ length: 8 }, (_, i) => `M${184 + i * 7.500} 207V${217 - i * 0.500}`).join(''), WHITE, 2.600),
        snow('M64 226L244 213L243 216L74 234Z')),
      k.layer('Ring', k.p(this.cut + k.ellipse(150, 151, 111), BLACK).replace('<path', '<path fill-rule="evenodd"'), k.c(150, 151, 111, 'none', g, 3)),
      k.layer('ATCO', k.p('M45 206L72 236L243 217L256 194L262 215L225 265L150 285L75 265Z', BLACK),
        k.l('M52 201L72 235L244 215', g, 2.400),
        k.text('ATCO', { x: 150, y: 266, h: 17, w: 72, font: 'arimo-700i', fill: g, stroke: g, strokeWidth: 4 }), k.text('ATCO', { x: 150, y: 266, h: 17, w: 72, font: 'arimo-700i', fill: WHITE, stroke: WHITE, strokeWidth: 0.500 }), k.p('M107 268H188L186.500 273H105Z', '#eb9d1c', g, 1.500)),
      k.layer('Name', k.arcText('INVICTUS GAMES VANCOUVER WHISTLER 2025', { cx: 150, cy: 150, r: 118.500, h: 16, span: 230, at: 0, font: 'archivo-narrow-700', fill: g })),
      k.layer('Rim', k.p(this.cut, 'none', g, 9))
    ]
  }
}
