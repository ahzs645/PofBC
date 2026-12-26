const WHITE = '#eef0ec'
const RED = '#951320'
const GREY = '#8d979f'
const BLACK = '#1c1a17'
const LETTERS = '#a8261c'

// The script, stroke by stroke: the long ones, then the small letters.
const LONG = 'M13 97V89C18 78 32 68 44 67C52 67 51 78 49 88C46 100 38 113 32 122C42 112 52 95 62 84C60 96 54 108 55 117C56 124 64 122 70 116C80 104 87 90 87 77M44 121L45 127C46 133 50 134.500 58 133C90 127 120 120.500 152 121C166 122 173 117 171 109C168 103 170 97 176 94Q181 91.500 186 93M220 80C216 95 212 108 208 117C203 126 194 125 190 118C188 113 188 110 190 108.500C204 108 215 118 230 124C245 131 262 134.500 272 132.500C280 131 284 126 283.500 119M238 114L250 89C258 80 270 72 280 73C292 75 292 86 282 92C274 97 266 98 258 100M241 107C247 113 253 124 264 125.500'
const SMALL = 'M93 98C88 104 84 109 83 113C84 117 90 115 94 110C102 100 112 88 113 78M106 78C100 92 96 104 97 111C98 115 103 114 106 109C114 99 124 88 125 78M118 78C112 92 108 104 109 111C110 115 115 113 118 108L123 99C119 104 118 109 119 112Q121 115 126 110M137 101C132 98 127 103 125 109C125 115 131 113 135 107L138 100L134 111Q135 115 139 111L144 100L140 113M142 107Q147 99 149 102L146 113M148 107Q153 99 156 102L153 111Q155 115 160 110L169 101M152 117Q158 121 165 117M171 102Q178 103 189 108.500M231 102C225 99 219 105 217 111C217 117 223 115 227 109L232 101L229 112Q230 116 236 112M250 108C258 107 264 103 261 99.500C256 96 248 102 248 109C249 115 256 116 262 112M238 76Q244 80 249 88'

export default {
  id: 'williams-lake-hat',
  title: 'Williams Lake cowboy hat', place: 'Williams Lake',
  topic: 'north',
  listings: ['325231721599'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 168], mm: 32, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A red cowboy hat whose brim ties itself into an endless loop.',
  about: ['Williams Lake is Cariboo cowboy country, home of a famous stampede, so the city’s name wears a hat.', 'Follow the brim round and it never ends: it is drawn as one ribbon, looped like the sign for infinity.'],
  details: [
    { part: 'Hat', label: 'The hat', words: 'One red ribbon makes the whole brim, with a gold maple leaf on the crown.' },
    { part: 'Name', label: 'Williams Lake', words: 'Black script written in a hurry, with a flourish at both ends and a long line under it.' },
    { part: 'British Columbia', label: 'British Columbia', words: 'The province stands underneath in red and gold capitals.' }
  ],
  links: [{ label: 'Williams Lake identity', to: { view: 'gallery', logos: 'collected-municipality-williams-lake' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M60 64C52 50 35 54 22 62C8 72 0 84 0 92C3 104 14 107 24 105H28Q28 108 24 112C18 120 24 128 32 130L36 131C38 145 40 155 48 162Q54 168 64 168C110 164 160 163 200 164L245 168C275 165 294 140 294 118C292 110 286 108 281 105C292 98 300 90 300 82C298 66 285 60 274 62C264 64 256 70 251 73Q249 72 249 68C251 50 245 30 225 27C216 26 210 27 208 29C203 12 192 2 178 0C165 -0.500 155 4 145 3.500C130 3 124 14 121 33C112 24 100 23 92 25C75 30 66 40 66 58Q66 64 60 64Z',
  draw(k) {
    const M = k.metal
    const crown = 'M127 48L131 22Q132 13 142 12.500C155 14 165 10 178 10C192 10 199 20 203 38C199 34 195 22 186 20C172 18 168 30 158 44C150 56 140 66 122 66Q120 64 124 58Z'
    const brim = 'M125 48C112 36 100 33 96 34C80 36 73 48 73 60C74 74 92 79 112 78.500C140 78 165 67 190 55C205 47 225 43 230 52C236 64 225 75 210 77C198 77 188 73 180 69C190 79 205 83 216 82C235 81 245 68 244 56C242 42 230 35 215 36C195 38 180 48 163 57C150 64 135 71 115 73C98 73 87 66 86 54C86 44 95 39 105 40C113 42 119 45 125 48Z'
    const down = (d, y) => k.shift(d, { y })
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p(this.cut, 'none', M, 6)),
      k.layer('Name', k.l(LONG, M, 8.8), k.l(SMALL, M, 6), k.l(LONG, BLACK, 4.8), k.l(SMALL, BLACK, 2.6), k.c(91, 95.5, 2, BLACK, M, 1.5), k.c(122, 94.5, 2, BLACK, M, 1.5)),
      k.layer('Hat',
        k.p(down(brim, 4), GREY, M, 2.4), k.p(brim, RED, M, 2.4), k.p(down(crown, 4), GREY, M, 2.4), k.p(crown, RED, M, 2.4),
        k.p(k.shift(k.leaf, { x: 135, y: 25, scale: 0.16 }), M)),
      k.layer('British Columbia', k.text('BRITISH COLUMBIA', { x: 157.500, y: 157, h: 15.5, w: 190, font: 'arimo-700', fill: M, stroke: M, strokeWidth: 3.4 }), k.text('BRITISH COLUMBIA', { x: 157.500, y: 157, h: 15.5, w: 190, font: 'arimo-700', fill: LETTERS }))
    ]
  }
}
