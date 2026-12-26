const BLUE = '#1160c4'
const WHITE = '#f4f7fb'
const PALE = '#b9d4f4'
const INK = '#141a26'
const SKIN = '#eec5b1'
const RED = '#cd3533'

export default {
  id: 'vernon-winter-carnival-1991',
  title: 'Carnival of the Silver Screen',
  place: 'Vernon',
  topic: 'festivals',
  listings: ['225775895320'],
  kind: 'brooch',
  size: [300, 172], mm: 50, sizeFrom: 'usual', ground: WHITE, when: 'February 1 to 10, 1991', maker: 'Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'Jopo the clown takes the director’s chair for the 31st carnival.',
  about: [
    'Vernon’s 31st annual Winter Carnival went to the movies. Jopo the clown sits in a director’s chair in a beret and bow tie, inside a border of white bulbs like the front of a picture house.',
    'The theme is spelled out in tall Art Deco letters, the kind that belong over a cinema door.'
  ],
  details: [
    { part: 'Jopo', label: 'Jopo', words: 'An orange beret, a red nose and a big laugh. The card in his hand has his name on it.' },
    { part: 'Bulbs', label: 'The bulbs', words: 'White dots run all the way round, like a lit marquee.' },
    { part: 'Silver Screen', label: 'Silver Screen', words: 'Each letter pairs one fat stroke with a thin one beside it.' },
    { part: 'Lettering', label: 'The 31st carnival', words: 'The carnival’s name and its ten days in February are across the top.' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }],
  backSeen: true,
  cut: 'M16 0H284Q300 0 300 16V156Q300 172 284 172H16Q0 172 0 156V16Q0 0 16 0Z',
  draw(k) {
    const line = (d, width = 1.300) => k.l(d, INK, width)
    const part = (d, fill, width = 1.300) => k.p(d, fill, INK, width)
    const row = (n, x0, x1, y) => Array.from({ length: n }, (_, i) => k.ellipse(+(x0 + (x1 - x0) * i / (n - 1)).toFixed(1), y, 3.900)).join('')
    const column = (x) => Array.from({ length: 10 }, (_, i) => k.ellipse(x, +(30.500 + 12.250 * i).toFixed(1), 3.900)).join('')
    const flake = Array.from({ length: 6 }, (_, i) => k.shift('M0 0V-15M-4.500 -13.500L0 -9.500L4.500 -13.500', { x: 42.500, y: 81.500, turn: 60 * i })).join('')
    const thin = 'M74 95.500Q69 90.500 64 94.500Q60 99 62 101.500Q66 98.500 70 98.500Q74 98.500 74 103V116H69Q62 115 61 106 M91.300 92V116 M103.700 92V115.300H110.500 M126.500 91.500L121 108 M117.500 91.500L122.500 104 M133.500 98.300H146 M140.300 115.300V91.800H147 M140.300 115.300H147 M156.300 115.500V91.300H160Q167.300 92 167.300 101Q167 109 160 112H156.300 M160 112L165 116 '
      + 'M73.500 122Q68 117.500 63 121.500Q60 125.500 61.500 128Q65 125 69 125Q73 125 73 130V143H68Q61 141.500 60 133 M99 121.500Q90 116.500 85.800 121V141Q91 146 99 140.500 M108.200 142.500V118.300H111Q119 119.500 119 129Q118.500 137 112 139.500H108.200 M112 139.500L117 143 M122 123.800H133.500 M128.200 142.200V118.300H135 M128.200 142.200H135 M139 123.800H150 M145 142.200V118.300H151.500 M145 142.200H151.500 M163.200 142V118.300Q168 119 168 126V142'
    const fat = 'M75.700 101Q79.300 104 79.300 108Q79 113 75.700 115.500Z M85.500 91.500H89V116.500H85.500Z M98 91.500H102V116.500H98Z M111.800 91.500H116L122 109L120 115Z M134 91.500H138.500V116H134Z M150.300 91H154.500V116H150.300Z '
      + 'M74.700 128Q78.300 131 78.300 135Q78 140 74.700 142.500Z M84 124Q80 127 80 131.500Q80 136 84 139.500Z M102.200 118H106.400V143H102.200Z M122.400 118H126.600V143H122.400Z M139 118H143.200V143H139Z M157.300 118H161.500V142.500H157.300Z'
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Screen', k.p(k.rect(290, 161, 13, 5, 4.500), BLUE, INK, 1.600)),
      k.layer('Bulbs', k.p(row(21, 27, 274, 12.600) + row(21, 22, 273, 157) + column(12) + column(286.500) + row(2, 15.500, 285, 18.500) + row(2, 11.500, 283.500, 153), WHITE)),
      k.layer('Lettering',
        k.text('VERNON’S 31st ANNUAL WINTER CARNIVAL', { x: 120, y: 33.300, h: 9.800, w: 194, font: 'anton-400', fill: WHITE }),
        k.text('FEBRUARY 1st - 10th, 1991', { x: 118, y: 48, h: 7, w: 120, font: 'arimo-700', fill: PALE }),
        k.text('CARNIVAL', { x: 114.500, y: 71.500, h: 11.800, w: 91, font: 'arimo-700', fill: WHITE }),
        k.text('OF THE', { x: 116, y: 85.500, h: 7, w: 41, font: 'jost-500', fill: PALE })),
      k.layer('Silver Screen', k.p(fat, WHITE), k.l(thin, WHITE, 1.700)),
      k.layer('Snowflake', k.l(flake, PALE, 2.200)),
      k.layer('Chair',
        line('M263 127L252 137', 5.500), line('M232 129L224 142', 5), k.l('M231 131L225 140.500', WHITE, 1.600),
        line('M228 118L242 145M260 117L275 144M231 126.500L263 124.500', 5.400), k.l('M232 126.500L262 124.500M229 119.500L241 143.500M261 119L274 142.500', '#dfe5ee', 2.700),
        part('M253 76L274.500 77.500L271.500 96.500L250 99Z', INK), part('M265.500 97L269.500 96.500L267.700 111H264Z', '#dfe5ee'), part('M227 112Q247 109.500 271 110L269.500 117H228Z', INK)),
      k.layer('Jopo',
        part('M205 106Q206 101 214 101L222 99Q236 103 253 99.500V111L232 113Q226 113 225 120L222 134Q217 133 211 129L208 128Z', '#7d9a30'), line('M213 129Q209.500 112 214 107Q217 102 222 101'),
        part('M202 127Q210 127 215 131L223 135L224 142Q220 145 214 142L203 139Q198 138 198 132Q199 127 202 127Z', INK), line('M221 99Q236 104 252 98.500', 3),
        part('M215 68Q221 64 228 67V73L220 74Q216 72 215 68Z', RED), part('M226 74Q230 69 236 70L246 66Q253 70 253.500 80Q254 92 250 97L234 98L232 92L227 84Z', RED), line('M244 73Q242 80 243 88Q240 91.500 233 90'),
        line('M200 65L223 76', 8), k.l('M201.500 63.500L204.500 68.500M208 66L211 72M214.500 69L217.500 75M221 72.500L223 77.500', WHITE, 2.800),
        part('M189 62Q188 57 194 57Q201 56.500 201 62Q201 66.500 196 66.500Q191 67 189 62Z', SKIN), line('M193 60V63.500M196.500 60V64', 1),
        part('M187 82L223 79.500L227 96L188 100.500Z', '#eef2f8'), k.text('“jopo”', { x: 206.500, y: 93.200, h: 7, w: 27, font: 'poppins-700', fill: RED, turn: -4 }),
        part('M221 93Q226 88 231 90L232 98Q226 100 221 97.500Z', SKIN), line('M222 94.500H226M222 97H226', 0.900),
        part('M226 32L219 37L220 40L217 43L219 46L218.500 49L222 51L226 44L230 34Z', '#f2e23b'), part('M247 42L262 50L261 57L258 55L256 57L253 55L249 52Z', '#f2e23b'),
        part('M227 33Q234 30 240 40Q249 46 250 53Q254 54 253.500 59Q251 62 247.500 60.500Q243 69 236 68Q228 66 224 56Q221.500 48 223 42Z', SKIN),
        k.p(k.ellipse(230.500, 39, 2.900, 4.500) + k.ellipse(236.500, 41, 2.900, 4.300), '#ffffff', INK, 0.900), k.p(k.ellipse(231, 40.500, 1.200, 2.200) + k.ellipse(236, 42.500, 1.200, 2.200), INK),
        part('M224.500 30Q230 26 242 28Q258 36 263 49.500Q252 42 246 43Q240 35 233 32Q228 33 224.500 30Z', '#e58a37'), line('M249 30L252 27', 1.600),
        k.c(226.300, 45.500, 3.800, RED, INK, 1), part('M228 55.500Q236 59 243 54.500Q242 63 237 63.500Q231 62 228 55.500Z', INK), k.p('M233.500 60.500Q238 58 240 60.500Q237 63.500 233.500 60.500Z', RED), line('M241 52.500Q244.500 50.500 245.500 54M227 54Q225 51.500 226.500 49.500', 1),
        part('M228 67.500L231.500 68L234 69.500L238 67L238.500 73L234.500 71L229 72.500Z', '#c97a34', 1))
    ]
  }
}
