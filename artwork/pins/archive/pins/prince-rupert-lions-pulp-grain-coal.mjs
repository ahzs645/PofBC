import { lionsEmblem } from './fort-st-james-lions-moose.mjs'

const ID = 'prince-rupert-lions-pulp-grain-coal'
const [SKY, LAND, WALL, GREEN, FIR, SEA, YELLOW, RED, BROWN, GREY, BLACK, NAVY] =
  ['#b7cdc9', '#ecdcaa', '#f6ecd0', '#1a7a31', '#0f3f2c', '#1c7d93', '#e8a21b', '#c63a1c', '#7a3b19', '#c4cac3', '#1b1a1c', '#2b1f6b']
const TOTEM = 'M41.800 130L44 125L47.900 123.800L51.700 125.500L53.100 127.700L57.200 127.700L59.700 130L58.800 134.200L57.200 136.200L59.400 138L62 139.700L66.500 137.900L67.800 139.200L64.800 142.500L67.400 144L66.500 146.800L63.500 148.500L62 151.800L58.800 156.100L52.300 156.700L51.700 166L53.300 171L54.700 173.700L51.700 176.400L51.400 184.600Q45 189 37.400 183.500L38 166L35.800 164.400L26.500 165L25.400 162.200L19.600 161L20.500 157.800L38.500 148.700L37.500 144.600L40.700 138.600Z'
const BANNER = 'M73.500 54Q110 40 149 40Q188 40 226.500 54L227 56.500L218.500 71L240 81.500Q249 87 246.500 94Q241 105 233 112Q222 101 200 97V91Q150 81.500 100 91L101 96.500Q80 98 68 112Q58 103 52.500 94Q50.500 87 58 83L82 71L73 56.500Z'

export default {
  id: ID,
  title: 'Prince Rupert Lions, pulp, grain and coal',
  place: 'Prince Rupert',
  topic: 'north',
  listings: ['187839407901'],
  kind: 'enamel', enamel: 'hard', metal: 'brass',
  size: [300, 283], mm: 46, sizeFrom: 'ruler', ground: LAND, maker: 'Emblematic, Rodney, Ontario',
  blurb: 'A whole working port on one pin, from the pulp mill to the fishing fleet.',
  about: [
    'The Prince Rupert Lions packed their town’s working life onto a single pin. The pulp mill smokes on the hill, a train runs down to the grain elevator, and a freighter marked Coal-Ore lies at the wharf.',
    'A totem pole stands on the green point at the left, and out in the harbour a fishing boat is laying its net, with a line of red floats curling behind it.',
    'The ribbon on top names the club, with 19 and A8 for its place in the Lions’ own numbering. The Lions emblem stands above it as a separate little medallion.'
  ],
  details: [
    { part: 'Mill and elevator', label: 'Pulp and grain', words: 'The mill is a green box with two chimneys, and the grain elevator is yellow with a red roof.' },
    { part: 'Totem pole', label: 'The totem pole', words: 'Brown figures with open wings, outlined in metal.' },
    { part: 'Fishing boat', label: 'The fishing boat', words: 'Red floats and a small flag mark where the net lies.' },
    { part: 'Banner', label: 'Prince Rupert Lions', words: 'The club’s name on a folded cream ribbon, with the Lions emblem over it.' }
  ],
  links: [
    { label: 'Prince Rupert identity', to: { view: 'gallery', logos: 'collected-municipality-prince-rupert' } },
    { label: 'Tourism Prince Rupert identity', to: { view: 'gallery', logos: 'collected-tourism-prince-rupert' } }
  ],
  backing: { pattern: 'stippled', fitting: 'bar-pin', bar: { span: 0.8, offset: 0, angle: 0 }, text: [{ lines: ['R'], x: -0.28, y: -0.26, cap: 3.5, style: 'raised' }, { lines: ['EMBLEMATIC', 'RODNEY ONTARIO', 'CANADA'], x: 0, y: -0.36, cap: 1, style: 'raised' }] }, backSeen: true,
  cut: 'M127 39Q98 43 75 51.500Q71 54 73 58L80.500 70.500L57 82Q49 87 51.500 95Q0 126 0 173A150 110 0 0 0 300 173Q300 126 248.500 95Q250 87 242 81.500L220 70.500L227.500 58Q229 53 225 51.500Q201 43 171.500 39L168 31L173 22L167 12Q160 0 149.500 0Q139 0 132 12L126.500 22L131 31Z',
  draw(k) {
    const m = k.metal
    const at = (d, fill, width = 1.500) => k.p(d, fill, m, width)
    const line = (d, width = 1.400) => k.l(d, m, width)
    const type = { font: 'jost-400', track: 0.16, fill: m, stroke: m, strokeWidth: 0.700 }
    const dark = { ...type, fill: k.struck, stroke: k.struck, strokeWidth: 0.300 }
    const car = (x) => at(`M${x} 158H${x + 31}V169H${x}Z`, YELLOW) + at(`M${x} 158L${x + 5} 154H${x + 36}L${x + 31} 158Z`, YELLOW) + at(`M${x + 31} 158L${x + 36} 154V165L${x + 31} 169Z`, YELLOW)
    const ties = Array.from({ length: 14 }, (_, i) => `M${119.500 + 6 * i} 180.500L${123 + 6 * i} 167.500`).join('') + 'M79 141L86 136M80 147L88 141.500M82 154L90 147.500M85 161L94 154M90 168L99 159.500M96 174L104 165M103 178.500L110 168M111 181L116 168M277 180.500L280 166.500M283 180.500L286 166.500M289 180.500L292 166.500'
    return [
      k.layer('Ground', k.p(this.cut, LAND)),
      k.layer('Sky', at('M0 60H300V143.500L286 143.500Q276 137 268 132Q256 125 250 118Q238 112 222 110Q206 107 192 111.500L174 112.500L110 127Q98 128 92 131Q84 134 80 134Q66 130 45 131L38 131L28 135L10 144.500H0Z', SKY)),
      k.layer('Harbour', at('M300 183H280L279 193L270 201H196L153 224L110 225L15 224L0 216V290H300Z', SEA),
        at('M0 216H33V224.500H10ZM108 215H153V224.500H108Z', WALL), at('M153 215L196 193V201.500L153 224.500Z', WALL), at('M196 193L268 192V201.500H196Z', WALL), at('M268 192L280 183V193L268 201.500Z', WALL)),
      k.layer('Point', at('M0 144L20 148L38 150L62 158Q70 162 75 162L84 168.500L80 172L72 177L84 182.500Q86 186 78 187L62 190.500Q52 195 44 194.500L30 191L0 194.500Z', GREEN)),
      k.layer('Totem pole', at(TOTEM, BROWN), line('M39.500 146L38 184M45.500 134.500Q45 130 47.500 129Q50.500 129.500 50.800 134.500M47.500 135.500L47.200 132.500Q48.500 131.500 49.500 134.300L52 134.500M39 145L42.500 143.500L43.700 141.300L45.100 143.500L46.800 139.700L49.800 142.400L52 140.500M57 136.200L53.900 139.200L52.200 143.500L52.800 149L54.600 154L54.400 156M54 142.500L59 141.500L62 139.700M61 144.500L65.500 143.800M59 151L62.500 150', 1.100),
        line('M46.200 148.700L51.100 151.800L46.800 152.800ZM44 155.600Q47 159 51.500 158.500M50.600 164.300L45.100 165L41.800 170.400L41.300 173.700L44.300 176.400M47.500 167.200A2.200 2.600 0 1 0 47.600 167.200ZM51.700 169.800L52.800 173.700L49.800 177M25.400 162L29 160M31 164.500V161.500M34.500 164L34 161', 1.100)),
      k.layer('Railway', line('M82 133L86 148Q90 158 96 163Q103 170 112 170H201M79.500 136Q84 152 90 162Q98 178 112 178H201M273 169H300M273 178H300', 1.300), line(ties, 1.100),
        car(116), car(153), [120, 142, 158.500, 179.500].map((x) => k.c(x, 173, 3, BLACK, m, 0.900)).join('')),
      k.layer('Trees', line('M195 137V143M215 150V156M240 143V150M286.500 160V166', 1.300), k.p(k.traced(ID, 'trees'), FIR, m, 3), k.p(k.traced(ID, 'trees'), FIR), k.p(k.traced(ID, 'tree'), FIR, m, 3), k.p(k.traced(ID, 'tree'), FIR)),
      k.layer('Mill and elevator', at('M134 95Q137 88 145 88Q150 84.500 156 87Q163 84.500 178 88.500Q172 90 170 93Q164 92 161 96Q155 94 151 97.500Q146 92 141 96Z', GREY, 1.200),
        at('M134 96H141L141.500 113Q138 115.500 135 113ZM149.500 96H157.500V114Q153 115.500 150 113.500Z', GREEN), at('M109 119.500L119 111H174.500L166 119.500Z', GREEN), at('M134.500 100H141.200V113.500H135ZM149.700 100H157.300V113.500H150Z', GREEN, 0.001), line('M134.300 98L135 113.500H141.500V98M149.500 98L150 114H157.500V98'), at('M166 119.500L174.500 111V137L166 146Z', GREEN), at('M109 119.500H166V146H109Z', GREEN), k.text('PULP', { ...type, x: 137.500, y: 138.500, h: 13, w: 43 }),
        at('M201 161L207 155.500H252V161Z', RED), at('M251 142L256 137H273L268 142Z', RED), at('M268 142L273 137L274 179L268 185Z', YELLOW), at('M201 161H251V142H268V185H201Z', YELLOW), k.text('GRAIN', { ...dark, x: 234, y: 180, h: 13, w: 50 })),
      k.layer('Coal ship', at('M39 219L41 204H50V219Z', WALL), at('M56 206L62 201H78L77 218H56Z', WALL), line('M56 206H71V218M71 206L78 201M56 211.500H71L77.500 207M50 213H56M77 213H90M84 217L87 213M97 195V214M93.500 203L101 199'),
        at('M32 219H51L78 217L90 213L117 212L103 234L33.500 236L35 228Z', GREY), k.pathText('COAL-ORE', { along: 'M37 234L104 230.500', h: 11.500, fit: true, ...dark })),
      k.layer('Fishing boat', line('M177 233Q168 234 163 236Q152 240 151.500 246Q148 252 150 256Q155 262 162 263Q172 264 177 260L189 250L202 236'), line('M177 215V230'), at('M177 216L186.500 220L177 223.500Z', RED, 1.200),
        [[150, 256], [162, 263], [177, 260], [189, 250], [177, 233], [163, 236], [153, 243]].map(([x, y]) => k.c(x, y, 3.600, RED, m, 1.200)).join(''), k.e(204.500, 234.500, 4.700, 5.700, RED, m, 1.200),
        at('M217 240L221.500 232L223 220.500H235.500L238 231.500L222 236.500Z', GREEN), at('M222.500 220.500Q222.500 214.500 229 214.500Q235.500 214.500 236 220.500Z', RED), line('M222.500 226H237M229.500 221V226'), at('M240 231Q240 225 248 225.500L249 227Z', RED), at('M197 241.500L217 240L222 236.500L240 231L249 227Q246 240 240 248L197.500 250Z', WALL), line('M215.500 206L217 240M203 217L217 239M211 218L221 213')),
      k.layer('Rim', k.p(this.cut, 'none', m, 5)),
      k.layer('Banner', at(BANNER, WALL, 2.200),
        k.pathText('PRINCE', { along: 'M85 65Q110 57 138 55', h: 12, fit: true, ...dark }), k.pathText('RUPERT', { along: 'M158 55Q190 57 214.500 64.500', h: 12, fit: true, ...dark }),
        k.text('LIONS', { ...dark, x: 150, y: 70, h: 11.500, w: 56 }), k.text('CANADA', { ...dark, x: 150, y: 83.500, h: 10.500, w: 66 }),
        k.pathText('19', { along: 'M66 101.500L89 92.500', h: 15.500, ...dark }), k.pathText('A8', { along: 'M209 96L236 104', h: 15.500, ...dark })),
      k.layer('Emblem', k.p('M126 39L133 20H166L173 39V41H126Z', m), lionsEmblem(k, 149.500, 21, 21.500, { blue: NAVY }))
    ]
  }
}
