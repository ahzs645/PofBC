const BLACK = '#171624'
const GREEN = '#4c9a5c'
const LIME = '#98d052'
const BROWN = '#7a3835'

export default {
  id: 'peachland-sailboat',
  title: 'Peachland and its sailboat', place: 'Peachland', topic: 'towns',
  listings: ['137903603418'],
  kind: 'enamel', enamel: 'soft', metal: 'gold', size: [300, 300], mm: 25, sizeFrom: 'usual', ground: BLACK,
  cut: 'M101 19Q102 12 112 8L134 0Q138 3 140 10Q146 16 156 14Q180 4 206 5Q246 6 272 29Q298 54 300 92Q300 128 283 152Q286 176 276 205Q264 236 240 254Q212 274 185 289L168 300L161 297L154 293Q128 292 102 284Q66 268 42 241Q22 212 17 170L16 141Q0 122 0 98Q0 62 24 38Q46 20 78 18Q90 17 96 21Z',
  blurb: 'A sailboat crosses Okanagan Lake inside a big ripe peach.',
  about: ['A peach is the obvious shape for Peachland, and this one has a view inside it. A sailboat heels past dark hills on Okanagan Lake, with a thin line of ripple under the hull.', 'Shoreline, name and fruit are stacked in stripes, all the way down to the pointed tip.'],
  details: [
    { part: 'Sailboat', label: 'The sailboat', words: 'Two bright sails lean on one tall mast.' },
    { part: 'Hills', label: 'The hills', words: 'Fine gold lines pick out gullies in the dark slopes across the lake.' },
    { part: 'Peachland', label: 'Peachland', words: 'The name is written in thin round letters on a bright green stripe.' }
  ],
  links: [{ label: 'Peachland identity', to: { view: 'gallery', logos: 'collected-municipality-peachland' } }],
  draw(k) {
    const m = k.metal
    const word = (fill, width) => k.text('Peachland', { x: 146, y: 233, h: 25, w: 187, font: 'questrial-400', fill, stroke: fill, strokeWidth: width })
    const view = 'M17 172V140Q22 112 42 84Q74 48 130 41Q190 36 234 70Q270 102 282 152Q284 180 274 208Q262 236 240 254L168 300L154 293Q128 292 102 284Q66 268 42 241Q22 212 17 172Z'
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Stem', k.p('M101 19Q102 12 112 8L134 0Q138 3 140 10Q146 16 158 15Q150 24 141 31Q124 33 112 30Q106 28 101 19Z', BLACK, m, 3)),
      k.layer('View', `<clipPath id="view"><path d="${view}"/></clipPath><g clip-path="url(#view)">`, k.p(k.rect(290, 270, 0, 5, 35), GREEN), k.p(k.rect(290, 12, 0, 5, 188), BLACK, m, 2.800), k.p(k.rect(290, 38, 0, 5, 200), LIME, m, 2.800), k.p(k.rect(290, 11, 0, 5, 238), BLACK, m, 2.800), k.p(k.rect(290, 60, 0, 5, 249), BROWN, m, 2.800), '</g>', k.p(view, 'none', m, 3.500)),
      k.layer('Hills', k.p('M19 125L32 122L42 118H54L64 122L70 127L82 126L90 132L106 133L124 132L132 138L150 144L168 154L186 162L198 167L190 174H19Z', BLACK, m, 2.800),
        k.l('M40 134L36 152L26 164M56 132Q50 142 55 152L48 162M62 138L74 134L66 158M80 130L70 160M94 136L84 158M106 142L98 152L84 164M112 158L100 164L92 170M124 137L134 146L136 158L146 172M108 156L126 162L138 172M144 154L152 164L158 172M164 158L176 162L184 172', m, 2)),
      k.layer('Sailboat',
        k.p('M192 113L198 110Q204 138 213 166L204 165Q196 152 191 134Q189 122 192 113Z', LIME, m, 2.600), k.l('M196 114Q199 142 206 165', m, 1.800),
        k.p('M193 66Q202 90 222 120Q240 146 260 162Q240 170 215 168Q206 136 200 104Z', LIME, m, 2.800), k.l('M191 62L199 108', m, 4),
        k.p('M194 166L204 163Q214 170 236 170L258 166L261 171Q252 178 232 178Q208 177 194 166Z', LIME, m, 2.600), k.l('M218 182Q240 184 264 182', m, 2.200)),
      k.layer('Peachland', word(k.struck, 3), word(m, 0.500)),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
