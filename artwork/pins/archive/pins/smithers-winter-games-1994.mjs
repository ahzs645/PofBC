import { flagTorch } from './surrey-summer-games-1989.mjs'

const YELLOW = '#e2b532'
const OCHRE = '#a9801e'
const NAVY = '#0c1b33'
const GREEN = '#17481c'
const RED = '#8c1216'
const BLACK = '#15120f'
const ID = 'smithers-winter-games-1994'

export default {
  id: ID,
  title: 'BC Winter Games Participant, Smithers 1994',
  place: 'Smithers',
  topic: 'games',
  listings: ['318159312338'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [295, 300], mm: 25, sizeFrom: 'usual', ground: YELLOW, when: '1994',
  blurb: 'The Games torch rises behind the mountain that watches over Smithers.',
  about: [
    'Athletes at the 1994 BC Winter Games in Smithers took this one home. The torch and flag of the Games come up like a second sunrise behind a sharp yellow peak.',
    'The town’s name bends across the front in tall red capitals, with a long zigzag S at each end.'
  ],
  details: [
    { part: 'Torch', label: 'The Games torch', words: 'Flame, cup and striped flag, without the handle, so it seems to stand on the summit.' },
    { part: 'Mountain', label: 'The mountain', words: 'Smithers lies at the foot of Hudson Bay Mountain in the Bulkley Valley.' },
    { part: 'Smithers', label: 'Smithers', words: 'The two outer letters stretch down to become the feet of the banner.' },
    { part: 'Year', label: '1994', words: 'The year sits in a small green lens under the name.' }
  ],
  links: [
    { label: 'Smithers identity', to: { view: 'gallery', logos: 'collected-municipality-smithers' } },
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M147.500 0C218 0 276 42 295 105Q296 113 288 115L278 116Q274 117 274.500 122C276 142 274 158 270 172L272 178L288 186Q292 188 292 193V233Q292 237 288 238L292 292Q292 300 284 300Q276 298 268 290C250 276 226 266 202 260Q174 272 147.500 272Q120 272 92 260C68 266 44 276 26 290Q18 298 10 300Q2 300 2 292L6 238L2 233V193Q2 188 6 186L22 178L25 172C21 158 19 142 20.500 122Q21 117 17 116L7 115Q-1 113 0 105C19 42 77 0 147.500 0Z',
  draw(k) {
    const g = k.metal
    const mark = flagTorch(k, { handle: false, square: true, navy: '#101d33', red: RED, flame: '#c9771a', width: 3.200 })
    return [
      k.layer('Ground', k.p(this.cut, YELLOW)),
      k.layer('Sky', k.c(147.500, 153, 117, OCHRE, g, 3), k.c(147.500, 153, 109, NAVY, g, 3)),
      k.layer('Torch', `<g transform="matrix(0.97 0 0 0.86 13 -8)">${mark.flag}${mark.torch}${mark.flame}</g>`),
      k.layer('Mountain',
        k.p('M44 145C62 137 76 132 90 124L102 117L124 126L142 133L156 125L182 131L196 149L214 143L222 150L250 164L246 200H50Z', GREEN, g, 3),
        k.p('M44 145C62 137 76 132 90 124L102 117L124 126L142 133L156 125L182 131L196 149L214 143L222 150L237 168L218 160L198 152L190 160L180 154L172 160L150 150L128 147L138 160L112 156Q98 150 98 141Q70 146 45 153Z', '#c9a227', g, 3),
        k.p('M103 126L120 125L136 134L128 138L112 132Z M100 141L112 136L124 148L118 154Z M140 146Q152 134 164 134L180 140L186 152L166 154Z M204 151L214 148L224 158L214 158Z', OCHRE)),
      k.layer('Banner', k.p('M12 192C52 176 98 170 147.500 170C197 170 243 176 283 192V228L276 233L283 288C258 266 230 256 204 250L200 238H95L91 250C65 256 37 266 12 288L19 233L12 228Z', OCHRE, g, 4)),
      k.layer('Year', k.p('M78 240Q147.500 212 217 240Q147.500 280 78 240Z', NAVY, g, 3), k.p('M94 238Q147.500 216 201 238Q147.500 262 94 238Z', GREEN, g, 2.600), k.text('1994', { x: 147.500, y: 242, h: 11, w: 40, font: 'varela-round-400', fill: g, stroke: g, strokeWidth: 1 })),
      k.layer('Smithers', k.p(k.traced(ID, 'letters'), RED, g, 6), k.p(k.traced(ID, 'letters'), RED)),
      k.layer('Participant', k.arcText('BC Winter Games Participant', { cx: 147.500, cy: 153, r: 128.500, h: 14, span: 144, font: 'arimo-700', fill: BLACK })),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
