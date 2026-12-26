const [PAPER, GREEN, BROWN, TINT] = ['#f3f0ec', '#176c44', '#96361f', '#e0a48f']

export default {
  id: 'prince-george-spruce-capital-gold-leaf',
  title: 'Prince George, Spruce Capital of the World',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['365250969932'],
  kind: 'brooch',
  size: [300, 300], mm: 47, sizeFrom: 'ruler', ground: PAPER, maker: 'The Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'Mr. PG waves from the top of the map, printed in bark brown on a white badge.',
  about: ['Prince George called itself the Spruce Capital of the World, and Mr. PG was the living proof: a man made of logs, with one boot on a stump.', 'He is at his most cheerful here. The map of British Columbia is drawn in green behind him, and the badge needed only two colours of ink.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'His classic pose, with the axe at his side and one arm up.' },
    { part: 'Map', label: 'The province', words: 'A brushed green line, thick along the coast and thin along the Rockies.' },
    { part: 'Lettering', label: 'The title', words: 'Slim letters with little feet, like an old handbill.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backSeen: true, backStory: 'A safety pin holds it on. The printed tab gives the maker’s name and address: The Gold Leaf Imprinters, 2603 41st Street, Vernon, B.C.',
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const word = { cx: 150, cy: 150, h: 19, font: 'rokkitt-500', fill: GREEN, stroke: GREEN, strokeWidth: 0.500 }
    const part = (d, fill) => k.p(d, fill, BROWN, 1.800)
    return [
      k.layer('Ground', k.p(this.cut, PAPER)),
      k.layer('Ring', k.c(150, 150, 138, 'none', GREEN, 5), k.c(36, 122, 10, GREEN), k.c(264, 120, 10, GREEN)),
      k.layer('Map', k.l('M85 134L104 137L125 144M165 146L180 145L185 197L190 204L194 212L202 217L212 232Q206 237 190 236L140 234L133 230', GREEN, 1.800), k.l('M85 134L87 147L94 151L98 162L105 172L107 184L110 196L112 204L122 215L128 224L133 230', GREEN, 3.600), k.p('M89 163L95 168L96 176L91 175Z', PAPER, GREEN, 1.800), k.p('M104 209L110 211L118 220L126 226L123 232L112 224L105 216Z', PAPER, GREEN, 2.200)),
      k.layer('Mr. PG',
        part('M119 154L129 156L122 200L127 209L122 213L116 204L111 198V190L113 184L119 194Z', PAPER), part('M120 156L126 157L121 197L118.500 194Z', TINT),
        part('M128 156L144 159L136 205L128 209L126 204L129 180Z', TINT), k.p('M139 158L144 159L136 205L132 206Z', BROWN), k.p('M128 156L141 158L131 167Z', BROWN),
        part('M156 146L172 145.500L176 150L174 155L152 158Z', TINT), k.p('M157 150.500L176 150L174 154L156 157Z', BROWN), part('M166 154L175 153L168 172L165 184L159 182Z', TINT), k.p('M166 154L170 154L163 183L158 182Z', BROWN),
        k.p('M144 188L145 180L150 166L152.500 178L156 166L159 180L168 184L172 170L175 182L181 187L182 212L164 213L151 209L141 201L146 192Z', BROWN), k.p('M150 186L155 185L158 190L152 189ZM162 187L178 185V189L163 190ZM167 191H181V194.500L168 194.500ZM154 202L160 194L167 196L168 209L156 208Z', TINT),
        part('M154 101L166 95L179 71L180 57L184.500 55.500L186 62L190 57.500L195.500 62L191 69L184 72L171 101L156 110Z', TINT), k.p('M184 72L171 101L156 110V105L168 98L180 72Z', BROWN),
        part('M120 104L130 101L156 102L157 146L154 156L140 159L127 153L122 140L123 112Z', TINT), k.p('M134 107L156 104L157 146L154 156L152 110L136 112L138 157L134 156Z', BROWN), k.l('M120 104L134 107L156 103', BROWN, 1.400),
        part('M121 104L133 108L112 125L124 141L129 147L126 156L117 157L115 150L121 145L103 129Q102 125 105 122Z', TINT), k.p('M124 113L133 108L112 125L128 143L122 144L103 129L112 124Z', BROWN), k.p('M114 126L122.500 119L124 137Z', PAPER),
        k.text('P', { x: 145.500, y: 128, h: 17, w: 9, font: 'archivo-black-400', fill: BROWN }), k.text('G', { x: 146, y: 150, h: 17, w: 10, font: 'archivo-black-400', fill: BROWN }),
        part('M116 74Q117 55 132 54.500Q145 55 148 62L153 65L152 72Q155 86 148 96Q142 101 133 101Q122 96 119 87L115 86L114 77Z', TINT), k.p('M116 74Q124 68 138 66Q146 65.500 153 68L152 72Q145 68 138 69Q126 71 116 78Z', BROWN), k.l('M117 86L119 88Q122 97 134 100.500Q146 100 150 90', BROWN, 2),
        k.c(134.500, 77, 4.600, PAPER, BROWN, 1.200), k.c(134.500, 78, 2.800, BROWN), k.c(133.500, 77, 0.900, PAPER), k.l('M127 74Q133 69 139 73M144 74Q148 72 150 74', BROWN, 1.600), k.p('M129 90Q138 90 147 86Q147 95 138 96Q131 95 129 90Z', PAPER, BROWN, 1.600),
        part('M145 79Q147 75 153 74.500L158 73Q162 75 161 79Q160 82 156 81L149 84Q144 84 145 79Z', TINT), k.c(158, 77, 3, TINT, BROWN, 1.200)),
      k.layer('Lettering', k.arcText('PRINCE GEORGE, B.C.', { ...word, r: 107.500, at: 0, span: 116 }), k.arcText('SPRUCE CAPITAL OF THE WORLD', { ...word, r: 126, inside: true, at: 180, span: 171 }))
    ]
  }
}
