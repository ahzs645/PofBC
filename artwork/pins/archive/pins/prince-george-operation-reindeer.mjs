const [NAVY, WHITE, ORANGE, RED] = ['#15133f', '#f1f1ea', '#cf6420', '#9b2420']

export default {
  id: 'prince-george-operation-reindeer',
  title: 'Home of Operation Reindeer',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['187861772333'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'ruler', ground: NAVY,
  blurb: 'Santa stands on the back of a jet airliner with his sack over his shoulder.',
  about: ['Most people know that Santa uses reindeer. The Prince George Lions Club gave him a jet.', 'The pin calls the city the home of Operation Reindeer. An orange and white airliner crosses the night sky with Santa himself standing on top, one hand up in a wave.'],
  details: [
    { part: 'Santa', label: 'Santa Claus', words: 'Hat, beard, boots and a full sack, all drawn in gold line smaller than a grain of rice.' },
    { part: 'Jet', label: 'The jet', words: 'Orange along the top, white below, with a bold white curve on the tail.' },
    { part: 'Emblem', label: 'The Lions L', words: 'The club’s letter sits in a plain gold ring under the wing.' },
    { part: 'Lettering', label: 'The names', words: 'Operation Reindeer arches over the top and the club’s name runs round the bottom.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const m = k.metal
    const part = (d, fill, w = 2.400) => k.p(d, fill, m, w)
    const word = { font: 'jost-500', fill: m, stroke: m, strokeWidth: 0.700 }
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Lettering', k.arcText('HOME OF', { ...word, cx: 150, cy: 152, r: 118, h: 18, at: -9, span: 53 }), k.pathText('OPERATION REINDEER', { ...word, along: 'M34 117Q84 62 148 64Q211 62 260 92', h: 16.500, fit: true }), k.arcText('PRINCE GEORGE LIONS CLUB', { ...word, cx: 150, cy: 150, r: 140, h: 18.500, inside: true, at: 174, span: 158 })),
      k.layer('Santa',
        part('M179 116H199L197 133L205 137V142H177L182 134Z', RED), k.l('M188 116L190 141M179 126H198', m, 2.200),
        part('M200 86L213 96Q220 103 217 110Q210 116 202 111L198 98Z', RED), part('M172 84Q176 84 178 90H198Q203 98 200 110Q186 118 171 110Q174 100 172 104Q164 104 162 94Q160 84 172 84Z', RED), k.c(168, 86, 5.500, WHITE, m, 2.200),
        k.l('M172 110Q186 116 200 107M186 92V110', m, 2.800), part('M176 82Q174 66 185 65Q196 66 195 80L200 78Q204 82 200 86L194 86Q192 96 185 97Q178 95 176 82Z', WHITE, 2.200), k.p('M177 75Q178 66 185 66Q193 67 194 77Z', RED, m, 2), k.l('M181 82H183M188 82H190M182 88Q185 90 189 88', k.struck, 1.500)),
      k.layer('Jet',
        part('M205 142Q224 126 230 110L241 93H252L241 143L252 152L218 167L130 162Q80 155 60 154L34 155Q42 145 62 144L140 143Z', ORANGE, 2.800), part('M34 155Q40 149 62 149Q110 151 150 157L216 158L226 163L212 168L150 166Q90 156 66 155Z', RED, 1.800),
        k.p('M246 103Q229 113 228 124Q227 134 236 141L238 134Q234 125 236 117Q240 110 246 103Z', WHITE, m, 1.600), k.p('M246 113L236 124L240 136Z', RED, m, 1.600), part('M226 151L275 147.500Q277 150 270 152L234 158Z', ORANGE, 2.200),
        part('M13 169Q14 163 26 158Q34 154 50 154.500L66 155Q110 159 150 167L212 169L206 176L122 182Q80 186 52 184Q30 182 18 175Z', WHITE, 2.800), k.p('M13 169Q14 165 19 162Q22 168 19 175Q13 173 13 169Z', m), k.l('M28 157Q31 167 28 179M61 155V169H70.500V155', m, 2.400), k.l('M34 162Q40 156 44 162Q48 158 50 164L58 166M34 168Q40 164 44 169L52 168', m, 2.600),
        k.l(k.repeat(6, (i) => `M${77 + i * 7} ${159.500 + i * 0.8}V${162 + i * 0.8}`) + k.repeat(8, (i) => `M${124 + i * 9} ${163.500 + i * 0.2}V${165 + i * 0.2}`), m, 2.800),
        part('M138 183H180Q187 183 187 187Q187 191 180 192.500L140 193Q135 188 138 183Z', WHITE), k.l('M147 183V193M175 183V192', m, 2.400), part('M74 183Q84 175 104 175Q112 169 124 169L214 171L261 173Q262 176 252 178L168 181L128 183Q116 182 116 174', WHITE, 2.600)),
      k.layer('Emblem', k.c(127, 219, 23.500, NAVY, m, 3), k.p('M115 206H130V210H125.500V229H133V222H138V233H115V229H119.500V210H115Z', m)),
      k.layer('Rim', k.p(this.cut, 'none', m, 9))
    ]
  }
}
