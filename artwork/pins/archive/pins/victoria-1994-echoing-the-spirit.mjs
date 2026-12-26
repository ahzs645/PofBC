const [BLUE, BLACK, RED] = ['#14588f', '#17181b', '#d23a2c']
const ID = 'victoria-1994-echoing-the-spirit'

export default {
  id: ID,
  title: 'Echoing the Spirit, Victoria 94', place: 'Victoria',
  topic: 'games',
  listings: ['257723366860'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 172], mm: 34, sizeFrom: 'usual', ground: BLUE, when: '1994',
  blurb: 'A killer whale curves over a blue oval for the XV Commonwealth Games.',
  about: [
    'Victoria welcomed the XV Commonwealth Games in 1994, and this pin carries the words “Echoing the Spirit” in loose brush lettering.',
    'The whale is far too lively to stay inside the oval. Its tail, tall fin and head all break out over the top, and the silver edge follows every curve. Red and black forms fill the body from end to end.'
  ],
  details: [
    { part: 'Whale', label: 'The whale', words: 'A second face looks out from the tail, and a band of small red scales runs along the belly.' },
    { part: 'Slogan', label: 'Echoing the Spirit', words: 'Quick, thin strokes in raised silver, with a long bar on the last T.' },
    { part: 'Name', label: 'XV Commonwealth Games', words: 'The name of the Games and the host city follow the lower edge of the oval.' }
  ],
  links: [
    { label: 'Victoria 94, the Games ribbon', to: { view: 'pins', pin: 'victoria-1994-games-mark' } },
    { label: 'Saanich at the Commonwealth Games', to: { view: 'pins', pin: 'saanich-commonwealth-games-1994' } },
    { label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }
  ],
  cut: 'M0 33.500Q1 31 5 32.500Q13 36 20 34.500Q26 33 30 38C35 46 38 52 45 54C51 56 54 56 58 54Q63 54 66 58Q69 63 72 64Q78 64 85 57C93 49 97 42 98 36C98 28 88 27 84 20C80 12 84 4 92 1Q99 -1 106 1C116 5 124 13 129 24C133 35 134 47 140 55Q144 61 151 61Q160 60 162 50C164 38 171 27 181 20C192 14 207 15 216 23Q223 30 226 39Q231 44 228 47L223 55Q224 58 228 58.500C262 65 290 80 298 98C304 116 294 134 268 149C240 164 200 172 162 172C122 171 85 162 64 147C50 136 45 124 48 110C49 105 46 103 42 101C27 92 14 80 8 63Q3 50 1 40Z',
  draw(k) {
    const m = k.metal
    const T = (name) => k.traced(ID, name)
    const pen = (d, w = 1.900) => k.l(d, m, w)
    const name = { font: 'arimo-700', fill: m, stroke: m, strokeWidth: 0.3, h: 5.700 }
    const line = 'M61 132.500C78 149.500 108 163.500 152 164.500'
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Oval', k.p('M56 105C49 124 55 138 73 148C96 161 128 167.500 162 167C204 166 246 154 270 139C290 125 294 112 286 99C278 85 252 71 217 64L200 92L110 108L60 97Z', BLUE)),
      k.layer('Whale',
        k.p('M4 37H24L40 57L72 67L100 48V26L86 18V6L100 3L122 16L138 62L156 68L166 50L180 28L200 21L223 40L217 63Q214 74 206 80Q202 92 190 99C166 111 138 114 124 122L110 135Q104 124 108.500 113.200Q80 111.500 57 104Q34 93 16 74Z', m),
        k.p(T('black'), BLACK), k.p(T('red'), RED),
        // The scales: red, with a net of raised dots.
        k.p('M74.5 95.0L76.8 91.6L81.2 89.9L87.0 88.8L94.7 88.3L105.0 88.7L115.3 89.4L124.3 89.7L133.3 90.0L129.8 93.1L125.0 97.3L117.2 100.2L108.2 100.9L99.9 99.9L92.2 97.4L84.4 96.6L79.3 95.7Z', RED),
        k.p([...[[79.3, 91.5], [84.1, 91.7], [89.1, 91.6], [94.0, 91.6], [98.7, 92.0], [103.1, 92.1], [107.3, 92.3], [111.8, 92.4], [116.3, 92.3], [120.6, 92.3], [124.6, 92.3], [128.4, 92.4]], ...[[76.8, 94.8], [81.9, 94.8], [86.4, 94.8], [91.0, 95.2], [95.5, 95.4], [100.3, 95.5], [104.5, 95.7], [108.9, 95.9], [113.2, 96.3], [117.7, 95.6], [122.0, 95.6], [126.2, 95.2]]].map(([x, y]) => k.shift(k.ellipse(x, y, 1.05, 1.5), { turn: 22, about: [x, y] })).join(''), m),
        k.p([...[[86.6, 88.3], [91.5, 88.0], [96.3, 88.0], [100.9, 88.3], [105.2, 88.4], [109.5, 88.7], [114.1, 89.1], [118.5, 89.3], [122.6, 89.4], [126.5, 89.6], [130.1, 89.7]], ...[[83.8, 97.2], [88.7, 97.4], [93.2, 98.1], [97.9, 99.1], [102.4, 100.2], [106.7, 100.9], [111.1, 101.0], [115.4, 100.8], [119.8, 99.9], [123.7, 98.5]]].map(([x, y]) => k.ellipse(x, y, 1.2)).join(''), m),
        // The loop in the fin and the small face in the tail.
        k.p('M99 11Q101 8.500 104 9.500Q106.500 11 105 14L102 19.500Q99.500 22 96.500 20.500Q94.500 18.500 96 15.500Z', m), k.p('M100.500 12.500Q102 10.800 104 11.500L101 18Q99 20 97.500 19Q97.500 16.500 100.500 12.500Z', '#8d9296'),
        k.l('M48.200 67.800L49.700 75.500L47 81.200L41.700 83.800L39.900 79.500L40.500 73.800L43.600 69.300Z', RED, 1.250),
        k.p(k.shift(k.ellipse(45, 75.200, 2.700, 4.200), { turn: 15, about: [45, 75.200] }), BLACK), k.p(k.shift(k.ellipse(45.400, 75.300, 1.100, 1.800), { turn: 15, about: [45.400, 75.300] }), BLACK, m, 0.700),
        k.p(k.shift(k.ellipse(40.700, 87, 1, 2), { turn: -25, about: [40.700, 87] }), RED), k.p(k.shift(k.ellipse(45, 88, 0.900, 2), { turn: 12, about: [45, 88] }), RED)),
      k.layer('Slogan',
        pen('M161.500 119Q161 116 157 117C150 118.500 146.500 125 147 129.500C148 135.500 155 137 160 133.500C164 130.500 165 126.500 166.500 124.500M142 129L148 128.500L163.500 122.500', 2.200),
        pen('M171 121.500Q165.500 123 166 125.500Q168 127.500 173 124M173 123Q176 119.500 178 121Q178.500 126 176 133.500'), pen('M174.500 109L172.500 126', 2.400),
        pen('M184.500 121Q181 120.500 181 123.500Q183 125.500 185 123L184.500 121M187.500 120V124.500M191.500 119V125M191.500 121Q195 117.500 196.500 119.500Q197.500 123 195 128M202.500 118Q199.500 119 200 122Q202 123 203.500 120C204.500 128 203.500 134 199 141'),
        pen('M211.500 114V123M207.500 117.500L214 116M217 111.500L216 122Q219 118 220 120Q219.500 125 217 130M228 119L225.500 117.500Q222 119 222.500 122Q224 123.500 226 122'),
        pen('M242 109Q240 106 235 109C230 112 230 115.500 236 116C243 116 244 118 242 121C239 127 235 129.500 231 128.500Q229 127 229.500 124.500', 2.400),
        pen('M247.500 115L245.500 134M247 116.500Q252 112.500 253 116Q253 119.500 249 119.500M255.500 115V119.500M259.500 114.500V119M259.500 116.500Q261 114.500 263 114.800M266.500 114V119'), pen('M271.500 102.500L270.500 117L271 131.500M263.500 107L272 105.500L286.500 104', 2.200),
        ...[[187, 114.300], [256, 110.300], [266.500, 109.200]].map(([x, y]) => k.c(x, y, 1.100, m))),
      k.layer('Name',
        k.text('X', { x: 60.500, y: 111, turn: 102, ...name }), k.text('V', { x: 58.300, y: 120.500, turn: 90, ...name }),
        k.pathText('COMMONWEALTH', { along: line, w: 97, ...name }),
        k.pathText('GAMES', { along: 'M158 164Q180 164 199 161.800', w: 38.500, ...name }), k.pathText('VICTORIA 94', { along: 'M203 160.500Q245 150.500 271 134.500', w: 69, ...name })),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
