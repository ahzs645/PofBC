import { lionsEmblem } from './prince-george-lions-1974.mjs'

const [BLUE, YELLOW, BLACK] = ['#2b4da0', '#e6ab24', '#17140f']

export default {
  id: 'prince-george-lions-hard-hat-25-years',
  title: 'Prince George Lions, 25 years',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['145728969600'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 246], mm: 47, sizeFrom: 'ruler', ground: '#d6aa51',
  blurb: 'A solid gold coloured hard hat marks 25 years of the Prince George Lions Club.',
  about: ['For its 25th anniversary the Prince George Lions Club chose the hat of the men and women who built the town.', 'The hat is almost bare metal, as big as a real badge, with the Lions emblem on the side. A yellow band hangs from the brim and turns into a blue ribbon, and you can see straight through the gap between them.'],
  details: [
    { part: 'Emblem', label: 'The Lions emblem', words: 'It sits on the hat like the company sticker on a real one.' },
    { part: 'Years', label: '25 years', words: 'Black letters sunk into the gold.' },
    { part: 'Ribbon', label: 'The ribbon', words: 'Blue, with the club’s name in front and its district, 19 D-4, split between the two tails.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M65 98Q68 62 95 35Q130 0 181 0Q235 2 265 55Q284 90 281 128L278 141L282 157L297 152Q300 152 298 156L274 183L299 198Q301 201 297 203L259 213V229Q259 232 256 232Q180 246 110 246Q78 244 46 239Q43 238 43 235V216L2 206Q-1 204 1 201L25 186L6 162Q5 159 8 158L22 154L20 141Q18 135 22 128Q32 108 65 98Z',
  openings: ['M82 169Q115 174 150 172Q190 168 222 158L231 178L232 194Q155 206 75 195L76 181Z'],
  draw(k) {
    const m = k.metal
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Hat', k.l('M66 102Q130 134 200 141Q240 144 277 142M22 142Q50 166 100 171Q150 176 224 155', k.struck, 2.200), k.l('M65 107Q130 139 200 146Q236 149 262 147', k.struck, 1.200)),
      k.layer('Emblem', k.move(120, 77, lionsEmblem(k), 0.800, 0.860)),
      k.layer('Years', k.text('25 YEARS', { x: 212, y: 127, h: 25, w: 102, turn: 3, font: 'oswald-400', track: 0.06, fill: BLACK, stroke: BLACK, strokeWidth: 0.600 })),
      k.layer('Ribbon',
        k.p('M23 146Q48 167 78 170L74 181L28 168L12 161L25 157Z', YELLOW), k.p('M227 158Q256 152 275 145L279 157L234 176Z', YELLOW),
        k.p('M20 170L72 184L70 196H57L51 213L13 204L35 189Z', BLUE), k.p('M235 179L287 160L267 184L287 196L255 207L250 192L236 194Z', BLUE), k.p('M60 201Q155 217 247 196L253 224Q160 243 52 232Z', BLUE, m, 5),
        k.text('19', { x: 44, y: 201, h: 14, w: 13, turn: 8, font: 'oswald-400', fill: m }), k.text('D-4', { x: 260, y: 195, h: 13, w: 18, turn: -12, font: 'oswald-400', fill: m }),
        k.pathText('PRINCE GEORGE LIONS CLUB', { along: 'M60 224Q155 239 247 217', h: 17.500, w: 184, font: 'oswald-400', fill: m, stroke: m, strokeWidth: 0.700 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 7), k.p(this.openings[0], 'none', m, 5))
    ]
  }
}
