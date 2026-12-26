const TEAL = '#2b8a8c'
const PINK = '#f0a3a8'
const FACE = '#f4b7b9'
const LILAC = '#d99fa8'
const PURPLE = '#5b2d8c'
const MAGENTA = '#d92d5c'
const RUST = '#a9301c'
const BLACK = '#241719'
const PEACH = '#eb9354'

export default {
  id: 'kamloops-art-gallery-jester',
  title: 'Kamloops Art Gallery', place: 'Kamloops', topic: 'towns',
  listings: ['287436582029'],
  kind: 'enamel', enamel: 'hard', metal: 'copper',
  size: [300, 217], mm: 25, sizeFrom: 'usual', ground: TEAL,
  blurb: 'A jester grins out of a jumble of brushes and tools.',
  about: [
    'A gallery pin could have been a picture frame. This one is a prop box, with a jester on a stick popping up among the brushes, knives and pencils.',
    'Copper lines hold more than a dozen small pools of colour, and the handles poke past the curve so the edge is as lively as the drawing.'
  ],
  details: [
    { part: 'Jester', label: 'The jester', words: 'A pink face with beads at the ears, a pointed purple cap and a red hood with a tail on each side.' },
    { part: 'Collar', label: 'The collar', words: 'A purple ruff ends in long points, with the stick showing underneath.' },
    { part: 'Tools', label: 'The tools', words: 'A flat brush, a palette knife and long square rods lean out to the right.' },
    { part: 'Name', label: 'Kamloops Art Gallery', words: 'Wide dark copper capitals on a pink plaque.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  cut: 'M12 151H22C22 132 26 114 30 100L27 87L35 88C38 80 42 74 47 68L44 56Q46 50 53 52L58 55C64 48 70 43 78 37Q78 31 84 31L90 31C104 22 120 17 137 14L143 5Q152 -3 162 4Q170 8 166 14C196 18 224 32 243 52L250 53L252 62L258 70L264 81C274 84 281 94 281 103C281 112 277 116 274 118L276 151H288Q300 151 300 163V205Q300 217 288 217H12Q0 217 0 205V163Q0 151 12 151Z',
  draw(k) {
    const on = (d, fill, w = 3) => k.p(d, fill, k.metal, w)
    return [
      k.layer('Ground', k.p(this.cut, TEAL)),
      k.layer('Pots',
        on('M46 54L54 53L60 70L57 80Z', RUST), on('M80 34H88L87 45L90 57H82L84 44Z', RUST),
        on('M30 88L38 91C44 98 44 104 46 109L38 110C32 104 32 98 30 88Z', PEACH), on('M41 116L50 109L56 116L58 126L80 152H61L50 128Z', BLACK),
        on('M56 80C58 66 70 57 86 57C100 58 109 68 111 77C104 90 90 98 76 107C66 102 60 94 55 87Z', LILAC), k.l('M57 81Q80 68 104 68M56 90Q80 76 110 75', k.metal, 3),
        on('M61 98L74 107L88 152H80Z', RUST),
        on('M74 107L86 100L104 108L113 152H86Z', LILAC), k.l('M84 108L90 136Q98 140 100 134L96 114Q92 112 90 118L94 132', k.metal, 2.500)),
      k.layer('Tools',
        on('M190 72L194 74L188 92L180 88Z', RUST), k.l('M193 73C189 62 189 55 198 54C207 53 208 58 202 64Z', k.metal, 3.500), k.l('M184 88V97', k.metal, 4),
        on('M188 104H196L200 110L176 152H165Z', BLACK),
        on('M220 42L236 50L227 66L211 60Z', PEACH), on('M211 57L229 62L225 68L204 105L190 98Z', LILAC), k.l('M212 62L224 67M193 93L205 99', k.metal, 3),
        on('M246 57L256 72L196 152H184L247 73L236 66L178 152H172L237 60Z', RUST),
        on('M250 86C262 78 278 90 279 102C279 110 274 112 271 105L222 152H200L253 92Z', LILAC), k.l('M211 152L264 101M257 97L262 104', k.metal, 3), k.c(268, 92, 2.200, k.metal)),
      k.layer('Stick',
        on('M126 108L135 90L143 108L141 116L131 116Z', RUST), on('M133 116H149V130H133Z', RUST), on('M130 130H152V137H130Z', RUST), on('M133 142H149L147 152H135Z', RUST), k.l('M129 138H152M134 141L132 152M149 141L147 152', k.metal, 4),
        on('M171 108L180 110L163 152H152Z', RUST)),
      k.layer('Collar',
        on('M88 104C92 86 112 76 138 75C162 75 182 88 185 106L186 118L180 110L157 96L143 111L136 90L122 109L109 97L94 104L92 114L107 107L112 121L123 109L109 97L88 104Z', PURPLE),
        on('M158 107L163 118L171 107L157 97Z', PURPLE), k.c(112, 124, 3.500, k.metal), k.c(158, 124, 3.500, k.metal), k.c(185, 118, 3.500, k.metal), k.c(143, 116, 3.500, k.metal), k.c(121, 112, 3, k.metal)),
      k.layer('Jester',
        on('M130 68L128 63C116 60 112 54 112 48L113 40C106 42 102 48 98 56C98 44 102 34 107 30L118 26C122 23 128 22 134 22L166 24L180 24C186 25 188 32 194 34C184 36 182 40 180 48C176 58 166 62 162 72Z', MAGENTA), k.c(193, 34, 3.500, k.metal), k.l('M107 31Q114 34 113 41', k.metal, 3),
        on('M130 68L160 69V76Q145 73 130 74Z', PEACH),
        on('M133 23Q149 17 167 24C174 40 170 60 150 68H146C128 60 122 42 133 23Z', FACE),
        on('M136 20L148 4Q156 1 160 12L165 22Q150 17 136 20Z', PURPLE), k.l('M151 4Q164 2 167 8Q166 14 160 13', k.metal, 3),
        k.l('M132 35Q137 31 143 36M155 37Q160 32 166 38M134 28L140 29M160 28L165 32M146 41Q143 47 150 47Q157 46 154 40M136 46Q142 50 145 50M158 50Q163 48 165 46', k.metal, 2.200),
        on('M142 50Q150 53 158 50Q154 58 150 57Q145 57 142 50Z', RUST, 2), k.c(131, 43, 3, RUST, k.metal, 2), k.c(166, 43, 3, RUST, k.metal, 2)),
      k.layer('Name', k.p('M12 153H288Q298 153 298 163V205Q298 215 288 215H12Q2 215 2 205V163Q2 153 12 153Z', PINK, k.metal, 4),
        k.text('KAMLOOPS', { x: 151, y: 175.500, h: 15.500, w: 208, font: 'arimo-400', fill: k.struck, stroke: k.struck, strokeWidth: 1.2 }),
        k.text('ART GALLERY', { x: 148, y: 202, h: 16.500, w: 254, font: 'arimo-400', fill: k.struck, stroke: k.struck, strokeWidth: 1.2 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
