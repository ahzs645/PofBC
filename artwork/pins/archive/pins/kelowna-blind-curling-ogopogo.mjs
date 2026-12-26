const BLACK = '#17120f'
const CREAM = '#f3e3bd'
const GREEN = '#0c5f33'
const ID = 'kelowna-blind-curling-ogopogo'

export default {
  id: ID,
  title: 'Kelowna Blind Curling',
  place: 'Kelowna',
  topic: 'games',
  listings: ['116059589596'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 19, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'Ogopogo puts on dark glasses and slides out with a curling stone.',
  about: [
    'Kelowna’s blind curlers made the city’s lake monster one of their own. Ogopogo wears dark glasses, lunges low over the ice and lets go of a black stone, with a broom tucked under one arm.',
    'The spiny back makes a second hump behind, and the tail flicks right out over the edge of the picture.'
  ],
  details: [
    { part: 'Ogopogo', label: 'Ogopogo', words: 'The monster of Okanagan Lake has a row of spines, a toothy grin and very cool shades.' },
    { part: 'Stone', label: 'The stone', words: 'A black granite stone with its handle, just leaving the claw.' },
    { part: 'Broom', label: 'The broom', words: 'The old straw kind, held out for balance on the slide.' },
    { part: 'Lettering', label: 'The club’s name', words: 'Raised letters run round a wide black ring.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const word = { cx: 150, cy: 150, h: 24, font: 'jost-400', fill: g, stroke: g, strokeWidth: 0.6 }
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Ice', k.c(150, 150, 106, CREAM, g, 4)),
      k.layer('Ogopogo', k.p('M214 176C228 166 240 146 262 132C250 156 240 176 222 192Z', g, g, 3), k.p(k.traced(ID, 'body'), g, g, 0.6), k.p(k.traced(ID, 'green'), GREEN), k.p('M214 178C230 168 241 148 260 134C249 156 239 174 220 190Z', GREEN),
        k.l('M128 168C132 182 142 190 150 186C158 180 156 170 152 166M136 148Q142 156 144 166M184 178L196 176M186 184L198 182M190 190L201 188M195 196L204 194', g, 1.800),
        k.p('M106 89Q124 92 146 91L149 94Q138 99 134 105Q129 109 123 105L118 101Q113 104 109 106L105 104Q104 96 106 89Z', BLACK, g, 1.800),
        k.c(110, 114, 4.600, 'none', g, 1.800), k.p('M118 122L124 116L133 119L128 126Z', CREAM), k.p('M118 122L120 129L123 124L126 130L128 124L131 129L133 120', 'none', g, 1.400)),
      k.layer('Stone',
        k.p('M80 164L86 157L93 171L90 176H78Z', BLACK, g, 1.800),
        k.p('M44 189Q46 176 76 175Q106 177 111 188Q112 198 100 204Q76 210 56 203Q44 198 44 189Z', BLACK, g, 2.400), k.l('M46 188Q76 200 110 189M66 188H94', g, 2.800)),
      k.layer('Broom',
        k.p('M172 97L176 99Q152 146 126 202L121 199Q146 144 170 97Z', CREAM, g, 2), k.p('M126 180L131 182L114 216Q114 226 104 227Q95 226 97 221Q101 219 105 219Z', CREAM, g, 2.200),
        k.p('M170 95L182 72Q184 66 190 67L189 73L178 99Z', BLACK, g, 1.800), k.p('M190 67L200 58Q214 58 219 66L189 73Z', CREAM, g, 2.200)),
      k.layer('Lettering',
        k.arcText('KELOWNA', { ...word, r: 118, span: 92, at: 0 }),
        k.arcText('BLIND CURLING', { ...word, r: 141, span: 126, at: 180, inside: true })),
      k.layer('Rim', k.p(this.cut, 'none', g, 9))
    ]
  }
}
