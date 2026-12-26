const BLACK = '#1b1917'
const FRAME = 'M53.5 3L62.5 3L64.2 17L52.7 17ZM54.3 21L62.3 21L58.3 28ZM52.3 25L56.4 31.5L49.5 43.5ZM64.8 25L67.5 43.5L60.6 31.5ZM58.4 36L66.1 49.5L50.1 49.5ZM51.2 53L66.2 53L58.8 62ZM47.7 55.5L55.8 65L44.5 78ZM69.2 57L72.3 78.5L61.1 65.5ZM58.8 68.5L70.5 82.5L46 82.5ZM46.6 86L70.1 86L59 96ZM43.1 88L55.2 98.5L40.4 111.5ZM74.1 88.5L77.2 112L61.2 98.5ZM59 100.5L74.9 113L42.4 113Z'

export default {
  id: 'fort-st-john-new-totems',
  title: 'Fort St. John, Land of the New Totems', place: 'Fort St. John',
  topic: 'north',
  listings: ['257734506129'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [116, 300], mm: 10.6, sizeFrom: 'usual', ground: BLACK,
  blurb: 'An oil derrick with a totem pole standing inside its legs.',
  about: [
    'Fort St. John called itself the Land of the New Totems. The pin explains the slogan in one tall drawing: from the crossbar up it is a drilling rig, and below that a totem pole stands inside the frame.',
    'It is a slim gold and black pin. The name of the city runs across the middle like a sign bolted to the tower.'
  ],
  details: [
    { part: 'Derrick', label: 'The derrick', words: 'Crossed braces climb to a narrow top, all in polished gold.' },
    { part: 'Totem', label: 'The totem', words: 'A round eyed face looks out near the top, with small figures stacked beneath it.' },
    { part: 'Wings', label: 'The arms', words: 'Two short arms reach across the legs, over a curve that sweeps past both sides of the tower.' },
    { part: 'Slogan', label: 'Land of the New Totems', words: 'Two bowed lines of lettering close the foot.' }
  ],
  links: [
    { label: 'Fort St. John identity', to: { view: 'gallery', logos: 'collected-municipality-fort-st-john' } },
    { label: 'Fort St. John, The Energetic City', to: { view: 'pins', pin: 'fort-st-john-energetic-city' } }
  ],
  backing: { fitting: 'butterfly-clutch' }, backSeen: false,
  cut: 'M51 0L68 0L79.9 113L113.4 113.5Q116.9 113.5 116.9 117L117.2 136Q117.2 139 113.7 139L84.2 139L88 164.5L101 164.5Q104.8 164.5 103.9 167Q99.2 176 90.8 183L99.7 250L100.2 293Q58.8 307 17.2 293L16.1 250L25.3 183Q16.2 176 11 166Q9.8 162 14 162L29.5 161.5L32.7 138.5L2.7 138Q0.3 138 0.3 135L0 115Q-0 112 3.4 112L37.4 112Z',
  draw(k) {
    const m = k.metal
    const dark = (d) => k.p(d, BLACK)
    const words = { font: 'nunito-900', fill: m, stroke: m, strokeWidth: 0.3 }
    const dots = (list, rx, ry) => k.p(list.map(([x, y]) => k.ellipse(x, y, rx, ry)).join(''), m)
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Derrick', k.p('M51 0H68L80 112H36Z', m), dark(FRAME), dark('M42.2 139L75.7 139L65.3 145.8L50.8 144.8ZM35.7 139.5L44.1 144.5L43.4 156.5L33 161.5ZM80.2 140L71.8 144.5L72.4 156.3L73.9 156.5L84 163.5ZM43.5 160.5L44.1 167L35 165.5ZM72 160.5L83 165.5L72.4 168ZM28.8 185L42.8 187L42.9 196L26 205.5ZM43 200L43.1 209L28.6 208.7ZM31.6 212.5L43.1 212.5L43.2 220ZM25.1 212.5L42.8 223.5L42.9 236L20.6 247.5ZM72.3 188L86.8 185.5L89.5 206.5L72.4 195ZM72.4 198L86.6 209.5L72.6 209.5ZM72.6 212.5L85.6 212.5L72.7 220ZM72.8 224L90.7 215L95.6 249.5L72.9 236ZM21.1 251.2L43 240L44.1 253.5L71.1 253.5L72 239.5L94.1 251.2Q58.3 264 21.1 251.2Z')),
      k.layer('Wings', dark('M15 166L22.1 171L24.1 172L24.6 173.5L30.1 173.5L30.2 176L36.7 176L37.2 179L39.2 180L43.2 177.5L43.3 184Q24.2 181 15 166ZM100.1 168L94.6 169Q92.1 174 88.7 176L84.2 176L82.7 177.8L78.7 177L76.7 178L76.7 181L74.2 181L72.2 177.5L72.3 184.5Q91.2 182 100.1 168Z')),
      k.layer('Totem', dark('M46.3 146.5L68.6 146.5L69.1 209.3L46.6 209.3ZM46.6 212.5L68.6 212.5L68.9 235.3L46.7 235.3Z'), dark('M46.4 239L49.9 239Q48.5 244 51.1 248L51.1 251L49.6 251Q47.1 248 46 245ZM66.9 239L69.1 239L68.8 247L67.1 251L63.1 251Q62.6 248 66 245Q67.5 242 66.9 239Z'),
        k.p('M49.3 147.5Q50.8 144 57.3 143Q63.8 143.5 66.3 148Q68.9 156 64 160.5L62.3 161L62.4 167Q62.1 171 58.1 171Q54.1 171 53.9 167L53.8 161Q46.9 157 49.3 147.5Z', m), dark('M51.9 151Q50.5 158.3 54.2 158.3Q57.4 158 56.7 151L55.5 151Q55.9 156 54.2 156Q52.7 156 53.2 151ZM59.9 151Q59.2 158 62.5 158.3Q65.9 158 64.7 151L63.5 151Q63.9 156 62.2 156Q60.7 156 61.1 151Z'), k.e(58.3, 164.3, 1.8, 4.2, BLACK), k.p('M45 159L48 160Q51 166 48.6 171L45.1 173ZM70 159Q65.5 162 66.9 169L70.1 173Z', m),
        k.p(k.rect(8, 5.8, 2, 48.7, 174.3) + k.rect(8, 6, 2, 60, 174), m),
        k.c(53, 187.7, 3.7, 'none', m, 2.2), k.c(61.3, 187.7, 3.7, 'none', m, 2.2), k.l('M51.5 192L50.8 195M57 189V195.500M62 192L62.8 195', m, 2.4),
        k.l('M47.5 200V205.500H51.500V200.500H55.500V205.500H59.500V200.500H63V205.500H66.500V200.5', m, 2.3),
        dots([[52, 214.9], [62, 215.2]], 1.9, 1.9), k.p('M54.8 216.800H60V219.500H63.500V222.700H51V219.500H54.800Z', m, m, 0.6),
        dots([[51, 226.5], [55, 226.4], [58.8, 226.4], [63, 226.5]], 1.7, 2.4), k.c(58, 235, 2, m),
        k.p(k.shift(k.ellipse(54.5, 242, 1.4, 2.2), { turn: 25, about: [54.5, 242] }) + k.ellipse(60.4, 242.5, 1.6, 3), BLACK), k.l('M55.5 247.500L58 246.6', BLACK, 0.9)),
      k.layer('Name', dark('M2.5 116.500H113.500V135.500H2.500Z'),
        ...[['FORT', 5, 40], ['ST', 48, 18.5], ['JOHN', 68, 43]].map(([word, x, w]) => k.text(word, { x, y: 132.3, h: 12.6, w, align: 'left', ...words }))),
      k.layer('Slogan', dark('M18.7 257Q58.3 267 96.2 256.5L97.1 291Q58.7 302.5 19.9 291Z'),
        k.pathText('LAND', { along: 'M21 274Q36 276.5 51 277', h: 11, w: 31, ...words }), k.pathText('OF', { along: 'M54 277.200H67', h: 11, w: 13, ...words }), k.pathText('THE', { along: 'M70.5 277Q84 276 95 272.5', h: 11, w: 23.5, ...words }),
        k.pathText('NEW', { along: 'M21 291.200Q33 293.5 46 294', h: 10.8, w: 25, ...words }), k.pathText('TOTEMS', { along: 'M49 294.800Q74 296 95.5 290.5', h: 10.8, w: 45.5, ...words })),
      k.layer('Rim', k.p(this.cut, 'none', m, 4))
    ]
  }
}
