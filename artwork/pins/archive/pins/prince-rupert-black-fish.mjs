const BLACK = '#141417'

export default {
  id: 'prince-rupert-black-fish',
  title: 'Prince Rupert fish', place: 'Prince Rupert',
  topic: 'north',
  listings: ['900093498053'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 169.700], mm: 29.600, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'A black fish with a round eye, a row of teeth and Prince Rupert written in its side.',
  about: [
    'The whole pin is one fish, cut to a sharp diamond with a square tail at one end and a blunt nose at the other.',
    'Fine metal lines draw everything inside it, from the dashes that edge the fins to four round spots along the middle. The city’s name is tucked into the upper body, and B.C. sits just below.'
  ],
  details: [
    { part: 'Head', label: 'The head', words: 'A big round eye, a curved cheek and small slanting teeth.' },
    { part: 'Body', label: 'The body', words: 'Two long pointed shapes lie one above the other with four spots between them.' },
    { part: 'Tail', label: 'The tail', words: 'A bold oval marks the place where the tail begins.' },
    { part: 'Name', label: 'Prince Rupert, B.C.', words: 'Black letters follow the slope of the back.' }
  ],
  links: [
    { label: 'Prince Rupert identity', to: { view: 'gallery', logos: 'collected-municipality-prince-rupert' } },
    { label: 'Prince Rupert, rainbow design', to: { view: 'flags', flag: 'commons-flag-of-prince-rupert-british-columbia' } },
    { label: 'Prince Rupert’s rainbow eagle', to: { view: 'pins', pin: 'prince-rupert-rainbow-eagle' } }
  ],
  backing: { pattern: 'dotted', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0.500 54L52 65.500L145 1Q147 -0.500 149 0.500L262 45.500C280 53 291 63 296 73Q299 81 294 86.500Q301 92 299 97.500Q295 103 283 104.200L255 105.500Q240 107 234 111L162 168.500Q160 170.500 157 169L60 126.500L5.500 149.500Q4.500 150 4.600 148.500L9.500 112Q10 78 0 55Z',
  draw(k) {
    const m = k.metal
    const metal = (...d) => k.p(d.join(''), m, m, 0.8)
    const line = (d, w = 2) => k.l(d, m, w)
    const name = { font: 'arimo-700', fill: BLACK, stroke: BLACK, strokeWidth: 0.5 }
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Fins',
        line('M138 11L140 24M174.500 12L175.200 25M211.500 26L212.200 31M105 32L107 37.500M75 50L78 52.500M117.500 149V141.500M155.500 149L157.500 166M83.500 135V133.500', 1.800),
        line('M65.500 63.200L71 60.500M86 53.500Q93 47.500 101 45.500M116 40Q124 34 133.500 32.500M145 31.200Q156 29 168 30M183 32Q194 33 202 36.500M216 39Q226 40 233 43M70 124L80 127.500M91 129Q102 134 114 135M125 137Q136 141.500 148 141.500M160 140.500Q174 136 181 129M169 119L177.500 114M182 104.500L184.500 105M184 99.500L186 101M183.500 116.500L186 113.500L188 115M196 120.500L209 112M221.500 105L229 105.700')),
      k.layer('Body',
        line('M61 69Q88 63 103 54Q130 38 163 36Q188 38 224 47L226 51L215 60Q180 72 140 75.500Q100 79 76 78Q66 75 61 69Z'),
        metal('M66 71L82 65L100 62.500L112 54.500L128 48.300L130 50L126 57L124.500 60.500L132 60L134 56Q133 46 140 43.500L160 42.500L162 47L161 55L165 49Q168 44.500 173 44.500L190 46L196 50.500L204 49L223 51L214 59.500Q180 71 140 75Q100 78 76 77Z'),
        metal(k.ellipse(93, 87.500, 5.300), k.ellipse(126, 85, 5.200), k.ellipse(159, 82.200, 5.200), k.ellipse(191, 76.700, 5.600)),
        line('M66.500 82.500Q68 91 73 96L195 87.800L161 109M73 96Q66 104 64.500 116.500L130 131Q150 136 158 135.500Q169.500 131 169.500 124Q169 119 160 108.500'),
        metal('M71 109Q73 101.500 82 101.500H99L100 106L83 108.500L96 114L96.500 117H88Q74 115 71 109Z',
          'M104 113Q102 104 109 101.500L130 101L160 97L176 95.500L177 97L159 105L160 112.500L147 114.500V118.700L157 118.500L160.500 123L158 128H142Q133 127 132 122Q132.500 116 134 113L133 108Q126 110 118 110.500L115.500 112.500L127 116Q131 120 128 122.500L110 121Q103 120 104 113Z',
          'M190 107Q190 99 200 95Q213 90 219 91Q223 94 222 99.500Q212 103 204 108Q196 113 192 111.500Q190 110 190 107Z')),
      k.layer('Tail',
        k.p('M48 73Q35 74 33.500 84L35.500 110Q37 120.500 47 121Q57 121 59.500 105Q61 90 55 79Q52 73.500 48 73Z', m), k.p('M48 77.500Q40 78.500 39.500 88L40 107Q41 115 48 115.500Q55 115 57.200 103Q58.500 91 53.500 82Q51 77.500 48 77.500Z', BLACK),
        line('M49 88Q51.500 96 50 105', 2.200), line('M9 84L22 83M11 101H23M12 118H23', 2.600), line('M30 75L33.500 71.500M30 126Q31 122.500 36 123.500'), metal('M23 91Q28 90 29.500 86L30 94Q27.500 97 30 104L31 110L27 107Q28 100 24 96Z')),
      k.layer('Head',
        metal('M218.500 61.500H220.500L221 78L222.500 88L228 96L234.500 103.500L226 98L220 88L214.500 82.500L218.500 77Z', 'M228 86.500L239 88.500L240 95L234 94Q230 91 228 86.500Z'),
        k.c(242, 69, 14.300, m), k.p('M236 61.500Q237 56 242 55.500Q247.500 56 248 61Q246 66 242 66Q237 65.500 236 61.500Z', BLACK), k.e(242, 77, 5.600, 5.300, BLACK),
        metal('M264 58Q273.500 62 273.500 71Q272.500 79.500 262 81.500Q266 70 264 58Z'), k.p('M266.300 66Q269.500 70.500 267.500 75.500L265 76.500Q266.800 71 266.300 66Z', BLACK), k.c(287, 75.500, 1.200, m),
        line('M248.500 94L252 90.300M255.500 93.200L259 90M262 93L265.500 90M268.500 92L272 89.500M275 91.500L278.500 88.700M281.500 90.500L285 87.700M287.500 89L292 86.300', 2)),
      k.layer('Name',
        k.pathText('PRINCE', { along: 'M85 75.800Q110 75.500 134 73.600', h: 10, w: 48, ...name }), k.pathText('RUPERT', { along: 'M142 72.800Q172 70 200 62', h: 10, w: 55, ...name }),
        k.text('B.C.', { x: 146, y: 111, h: 9, w: 20, ...name })),
      k.layer('Rim', k.p(this.cut, 'none', m, 3))
    ]
  }
}
