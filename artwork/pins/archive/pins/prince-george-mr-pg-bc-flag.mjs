const [GREEN, GOLD, INK, BROWN, DARK, RUST, PINE] = ['#3f5e3b', '#e6c258', '#1d1a17', '#5a3021', '#35190f', '#c4622c', '#1f2f22']

export default {
  id: 'prince-george-mr-pg-bc-flag',
  title: 'Mr. PG with the B.C. flag',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['366727609566'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: GREEN,
  blurb: 'Mr. PG waves the flag of British Columbia over a dark spruce forest.',
  about: ['A stepped gold rim frames a little printed scene under a clear dome. Mr. PG strides past the treetops with the flag of British Columbia in his hand.', 'Everything is in forest green, bark brown and old gold, so even the flag has swapped its red, white and blue for rust and yellow.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'You can see the wood grain on his face, and a round log end stands in for his nose.' },
    { part: 'Flag', label: 'The provincial flag', words: 'The Union Flag is on top and the setting sun below, on a bending pole.' },
    { part: 'Forest', label: 'The forest', words: 'A line of dark spruce runs behind his knees.' },
    { part: 'Lettering', label: 'City and province', words: 'Black letters with a gold edge fill the top and bottom of the circle.' }
  ],
  links: [
    { label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } },
    { label: 'Flag of the Province of British Columbia', to: { view: 'flags', flag: 'cha-1406-flag-2' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const outlined = (d, fill, w = 5) => k.p(d, GOLD, GOLD, w) + k.p(d, fill)
    const word = { cx: 150, cy: 150, font: 'arimo-700', fill: INK, stroke: INK, strokeWidth: 0.700 }
    const lettered = (words, how) => k.arcText(words, { ...word, ...how, stroke: GOLD, strokeWidth: 6.500 }) + k.arcText(words, { ...word, ...how })
    const grain = (d) => k.l(d, DARK, 1.500)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Rims', k.c(150, 150, 143, 'none', k.struck, 1.600), k.c(150, 150, 137.500, 'none', k.struck, 1.600)),
      k.layer('Field', k.c(150, 150, 133.500, GREEN)),
      k.layer('Forest', [[90, 208, 60], [106, 196, 76], [122, 208, 64], [165, 194, 80], [178, 194, 82], [192, 200, 74], [208, 206, 64], [226, 196, 62]].map(([x, y, h]) => k.tree(x, y, h, PINE)), k.p('M76 232Q150 222 236 230L230 246Q196 282 150 283.500Q104 282 66 252Z', PINE)),
      k.layer('Flag',
        outlined('M191 70Q180 86 168 91Q154 97 153 112Q153 128 166 139Q170 121 181 114Q190 109 198 106Z', GOLD), k.p('M191 70Q180 86 168 91Q158 95 154 106Q166 108 178 102Q188 95 197 95Z', RUST), k.l('M173 88Q178 96 182 100M155 102Q172 100 194 84M164 93L190 97M187 76L172 104', GOLD, 2), k.l('M158 124Q170 106 197 100M159 113L165 118M166 108L170 114M174 105L177 111M183 101L185 108M160 128L165 132', RUST, 2),
        k.l('M191 68L209 154', GOLD, 5.500), k.l('M191 68L209 154', INK, 1.800)),
      k.layer('Mr. PG',
        outlined('M127 214H142L132 262L121 260Z', BROWN), outlined('M143 214H157L166 260L156 262Z', BROWN),
        outlined('M118 136L132 131L150 134L155 146L181 153L196 127L206 131L189 162L186 164L156 159V214H125L122 208L121 172L104 166L118 192L112 196L96 168L95 163Z', BROWN), k.p('M106 164L119 153V174Z', GREEN, GOLD, 2.400),
        grain('M126 138L128 212M134 136L135 150M134 172L137 212M150 138L152 170M147 190L149 212M100 162L118 146M104 168L117 188M160 152L182 158L198 132M130 216L126 258M150 216L160 256M156 156L176 161'),
        outlined('M111 192L126 192L121 198L123 206L117 208L108 202Z', GOLD, 3), k.l('M114 196L120 195M113 201L119 201', INK, 1.200), outlined('M197 118L203 119L208 126L207 132L200 134L195 129Z', GOLD, 3), k.l('M198 123L205 126M198 128L204 130', INK, 1.200),
        outlined('M118 104Q121 95 133 95Q147 95 151 103Q155 118 150 126Q144 133 133 133Q121 132 117 122Q115 112 118 104Z', GOLD, 4), k.l('M118 104Q133 97 151 104', INK, 2.200), k.l('M121 110V122M126 108V128M130 112L129 130M135 125V131M141 126L140 131M146 122V129M133 98V102M141 98V101', '#a8752f', 1.500),
        k.c(144, 107, 4.600, GOLD, INK, 1.600), k.p('M134 112L143 111L141 118L136 117Z', INK), k.c(130, 108.500, 2.200, INK), k.l('M127 119Q135 126 146 119', INK, 2.200),
        k.text('P', { x: 142, y: 163, h: 20, w: 11, font: 'arimo-700', fill: GOLD }), k.text('G', { x: 144.500, y: 190, h: 20, w: 12, font: 'arimo-700', fill: GOLD })),
      k.layer('Lettering', lettered('PRINCE GEORGE', { r: 96, h: 21, at: -1, span: 128 }), lettered('BRITISH COLUMBIA', { r: 122, h: 21, at: 180, inside: true, span: 128 }))
    ]
  }
}
