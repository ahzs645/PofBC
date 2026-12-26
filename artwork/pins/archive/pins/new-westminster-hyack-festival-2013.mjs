const WHITE = '#eceaf2'
const INK = '#17161a'
const RED = '#c22a30'
const COAT = '#8a1f33'
const BLUE = '#232a7c'
const GREEN = '#6ba32b'
const FLAG = 'public/flags/imported/flag-of-british-columbia.svg'
const ID = 'new-westminster-hyack-festival-2013'

export default {
  id: ID,
  title: 'Hyack Festival 2013, Celebrate Our History',
  place: 'New Westminster', topic: 'festivals',
  listings: ['389457454319'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 217], mm: 35, sizeFrom: 'ruler', ground: WHITE, when: '2013',
  blurb: 'A gunner of the Royal City stands guard before a golden crown.',
  about: [
    'New Westminster is the Royal City, so its 2013 Hyack Festival pin wears a crown. Its cross rises right out of the top edge.',
    'In front stands a member of the Hyack Anvil Battery in dress uniform, staff in hand. Canada’s flag and British Columbia’s fill the crown behind him.'
  ],
  details: [
    { part: 'Gunner', label: 'The gunner', words: 'He wears a peaked cap, a wine red coat with blue facings, a neat red tie and black trousers.' },
    { part: 'Crown', label: 'The crown', words: 'The gold is textured like sand, with a flag tucked into each side.' },
    { part: 'Celebrate Our History', label: 'Celebrate Our History', words: 'The letters shrink from left to right, as if they were marching off into the distance.' },
    { part: 'River', label: 'The river bank', words: 'A blue ribbon of water runs over a strip of bright green.' }
  ],
  uses: [FLAG],
  links: [
    { label: 'New Westminster identity', to: { view: 'gallery', logos: 'collected-municipality-new-westminster' } },
    { label: 'Flag of the City of New Westminster', to: { view: 'flags', flag: 'cha-1606-flag-2' } }
  ],
  backing: { pattern: 'smooth', fitting: 'two-clutches' }, backSeen: true,
  cut: 'M6.7 44.1C7.7 32.8 12.9 28.2 24.1 29.2L123.6 42.6C123.6 36.9 131.8 29.2 145.1 28.7C160.5 28.7 170.8 31.8 181.0 34.4C183.6 30.8 182.0 26.7 179.5 25.6L176.9 21.5L176.9 9.2L183.1 6.2L184.1 0.0L198.5 0.0L200.0 6.2L205.1 9.7L205.1 21.5L200.5 25.6C199.0 27.7 200.5 31.8 203.1 34.9C209.7 30.8 217.9 29.2 226.1 29.8C242.5 31.8 254.9 45.1 255.9 64.1L284.6 69.2C294.8 71.3 300.5 78.0 300.0 88.2L296.4 188.8C295.9 201.1 289.7 207.2 278.4 208.3L17.0 217.0C4.6 217.5 -0.5 211.3 0.0 201.1Z',
  draw(k) {
    const m = k.metal
    const edge = (d, fill, w = 2.4) => k.p(d, fill, m, w)
    // Letters that shorten from left to right between two slanting lines.
    const march = (words, spots, top, foot) => {
      const lay = (ink) => [...words].map((c, i) => {
        const [x, w] = spots[i]
        const u = x + w / 2
        return k.text(c, { x: u, y: foot(u), h: foot(u) - top(u), w, font: 'oswald-600', ...ink })
      }).join('')
      return lay({ fill: INK, stroke: m, strokeWidth: 3.6 }) + lay({ fill: INK })
    }
    const top = (x) => 96 + (x - 11) * 0.112
    const foot = (x) => 171 - (x - 11) * 0.032
    const part = (name, ...drawn) => k.layer(name, k.move(-3.6, -4.1, drawn.flat(Infinity).join(''), 1.0255, 1.0255))
    return [
      k.layer('Ground', k.p(this.cut, INK)),
      part('Plate', edge('M12 48Q14 36.500 27 37L272 75.500Q293 79 292 94L288.500 186Q287 200 273 202L22 210.500Q8 210 8 198Z', WHITE, 2.5)),
      part('River', edge('M8 184Q60 200 130 189Q215 172 288.500 186L287.500 193Q285 201 273 202L22 210.500Q8 210 8 198Z', GREEN), edge('M8 184Q60 194 130 187Q215 172 288.500 186Q230 183 170 192Q90 207 8 184Z', BLUE, 2)),
      part('Crown', k.p('M152 113H238V136H152Z', m), k.p('M178 40L180 36L178.500 30L176 25V13L182 9L183 3H197L199 9L204 13.500V25L200 30L201.500 36L203 40C224 28 252 38 253 68Q253 88 241 111H139Q124 92 125 70C124 40 145 26 178 40Z', m),
        k.p('M181 34V26L179.500 24V15L185 12.500L186.500 7H194L195 12.500L200.500 15V24L198 27V34', 'none', k.struck, 1.600),
        edge('M133 74Q128 56 137 48Q147 43 162 45L176 46V74Q152 60 133 74Z', WHITE, 2), k.p('M134 72.500Q129.500 57 138 49L143 46.800V68.500ZM168.500 46H175.500V72.500L168.500 69Z', RED), k.p(k.shift(k.leaf, { x: 146.500, y: 48, scale: 0.175 }), RED),
        `<clipPath id="crown-flag"><path d="M199 47Q216 43 230 46.500Q243 51 246 66Q246 73 242 78Q225 62 199 69Z"/></clipPath><g clip-path="url(#crown-flag)">${k.reuse(FLAG, { x: 198, y: 44, w: 50, h: 32 })}</g>`, k.p('M199 47Q216 43 230 46.500Q243 51 246 66Q246 73 242 78Q225 62 199 69Z', 'none', m, 2)),
      part('Festival', k.text('HYACK Festival', { x: 20, y: 66.500, h: 13, w: 101, turn: 7.600, align: 'left', font: 'nunito-900', fill: INK }), k.text('New Westminster', { x: 19, y: 80.500, h: 10.500, w: 104, turn: 7.600, align: 'left', font: 'nunito-700', fill: INK }), k.text('2013', { x: 246, y: 105.500, h: 13, w: 42, turn: 6, align: 'left', font: 'nunito-900', fill: INK })),
      part('Celebrate Our History',
        march('CELEBRATE', [[12, 11.5], [25, 8.5], [35.5, 8], [45, 8.5], [55, 10], [66.5, 10.5], [77, 11.5], [87.5, 11], [100, 8.5]], top, foot),
        march('OUR', [[114.500, 11], [128, 10.500], [141, 10.500]], (x) => 108 + (x - 116) * 0.08, foot),
        march('HISTORY', [[211, 11], [224, 3.500], [230, 10], [241.500, 9.500], [252, 10], [264, 10], [275, 11]], (x) => 121 + (x - 211) * 0.16, (x) => 166 - (x - 211) * 0.09)),
      part('Gunner',
        edge('M170 126H203L201.500 204H188L186 156L181.500 204H166.500Z', INK, 2.200),
        edge('M181 77L171 83Q167 87 166.500 98L163.500 119L171 121V131H202.500V120L210 119Q211 100 209 91Q208 84 204 82L196 77Z', COAT, 2.200), k.p('M203.500 121L210 120L209 132L203 133Z', BLUE, m, 1.600),
        k.p('M179 78Q176 92 187 103Q190 105.500 194 102Q203 92 199 78Z', BLUE, m, 1.600), k.p('M183 78L195 78Q198 90 190.500 98Q181.500 91 183 78Z', WHITE, m, 1.200), k.p('M184.500 78.500L188.800 80.500L193 78.500L192.500 83L190.300 83.500L192 93L188.800 95.500L185.800 93L187.300 83.500L185 83Z', RED),
        k.p('M171 114.500H202.500V118.500H171Z', INK, m, 1.200), k.p(k.rect(7, 5, 1, 184, 114), m), k.c(206, 137, 3.500, WHITE, m, 1.200),
        edge('M180.500 60Q180 77 189 78.500Q198 77 197.800 60Z', WHITE, 1.800), k.p('M179 60Q178.500 50 189 49Q199.500 50 199 60Q189 56.500 179 60Z', INK, m, 1.800), k.l('M180 56Q189 52.500 198 56', m, 1.400), k.l('M184 65H187M191 65H194M189 66V70.500M187 73.500H191', INK, 1.100),
        k.l('M166.500 42L160.500 204', m, 5.200), k.l('M166.500 42L160.500 204', INK, 2.800), k.c(163, 121, 4, WHITE, m, 1.400)),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
