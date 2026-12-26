const GREEN = '#57ab78'
const LIME = '#b9bf3c'
const RED = '#d9564c'
const SHIRT = '#bf2c27'
const FOREST = '#1c7535'
const BROWN = '#6b4227'
const BLACK = '#1d2030'
const NUGGET = '#f0c52a'
const ID = 'quesnel-billy-barker-days-1998'

export default {
  id: ID,
  title: 'Billy Barker Days, 25th anniversary',
  place: 'Quesnel', topic: 'festivals',
  listings: ['366734414382'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [271, 300], mm: 27, sizeFrom: 'usual', ground: GREEN, when: '1998',
  blurb: 'Billy Barker has struck it rich, and holds up a nugget the size of his hat.',
  about: [
    'Quesnel’s Billy Barker Days turned twenty-five in 1998. The pin packs in the whole story: the prospector at the creek, his bucket and pan, and gold shining like the sun.',
    'Billy wears a red shirt and a brown hat. He pours his pan with one hand and shows off a glowing nugget with the other.'
  ],
  details: [
    { part: 'Billy Barker', label: 'The lucky prospector', words: 'He kneels among green boulders, grinning over a black beard.' },
    { part: 'Nugget', label: 'The nugget', words: 'It is so bright that it wears its own rays.' },
    { part: 'Gold pan', label: 'Pan and bucket', words: 'Water runs out of the pan into the creek, and a bucket stands ready for the gold.' },
    { part: 'Billy Barker Days', label: 'Billy Barker Days', words: 'Big bare metal letters stand on a rough black sign, and the E in Barker is back to front.' }
  ],
  links: [
    { label: 'Quesnel identity', to: { view: 'gallery', logos: 'collected-municipality-quesnel' } },
    { label: 'Quesnel flag', to: { view: 'flags', flag: 'commons-quesnel-flag' } }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0.0 43.7C0.0 43.7 8.4 33.5 15.2 29.7C22.0 25.9 31.3 22.8 40.6 20.7C49.9 18.6 61.9 17.4 71.0 17.2C80.2 17.0 95.4 19.7 95.4 19.7C95.4 19.7 98.1 16.7 99.5 14.7C100.8 12.7 103.5 7.7 103.5 7.7C103.5 7.7 117.0 3.5 126.9 2.2C136.7 0.9 149.7 -0.5 162.4 0.2C175.1 0.8 190.3 2.9 203.0 5.7C215.7 8.5 228.4 12.7 238.5 16.7C248.7 20.7 258.5 26.2 263.9 29.7C269.3 33.2 271.0 37.7 271.0 37.7C271.0 37.7 268.0 53.9 265.9 61.7C263.9 69.5 258.8 84.7 258.8 84.7C258.8 84.7 262.6 93.5 262.9 98.8C263.2 104.1 262.4 110.8 260.9 116.8C259.3 122.8 255.1 128.5 253.7 134.8C252.4 141.1 252.2 148.0 252.7 154.8C253.2 161.6 255.6 168.3 256.8 175.9C258.0 183.4 259.8 191.7 259.8 199.9C259.8 208.1 257.6 216.6 256.8 224.9C256.0 233.2 255.1 240.4 254.8 249.9C254.5 259.5 255.5 274.7 254.8 282.0C254.0 289.3 253.2 291.0 250.7 294.0C248.2 297.0 239.5 300.0 239.5 300.0C239.5 300.0 56.8 300.0 56.8 300.0C56.8 300.0 47.4 298.3 44.7 296.0C41.9 293.7 41.6 293.7 40.6 286.0C39.6 278.3 39.3 260.7 38.6 249.9C37.9 239.2 36.2 230.2 36.5 221.9C36.8 213.6 39.9 218.9 40.6 199.9C41.3 180.9 40.6 107.8 40.6 107.8C40.6 107.8 24.4 102.8 24.4 102.8C24.4 102.8 20.3 95.8 18.3 89.8C16.2 83.7 15.2 74.4 12.2 66.7C9.1 59.0 0.0 43.7 0.0 43.7Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const word = (words, along, h, w, fill, sw) => k.pathText(words, { along, h, w, font: 'caprasimo-400', fill, stroke: fill, strokeWidth: sw })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Fields', t('red', RED), t('green', GREEN), t('dark', FOREST), t('lime', LIME),
        k.p('M216 38Q219 32 222 38L223 50Q219 56 216 50ZM224 40Q227 35 229 41L229 52Q225 56 223 51Z', BROWN)),
      k.layer('Quesnel', word('QUESNEL', 'M16 49Q48 33 96 30.500', 14, 84, RED, 0.8), word('BRITISH', 'M20 64Q44 56 76 57.500', 7.6, 56, BLACK, 0.7), word('COLUMBIA’S', 'M21 76.500Q46 68 78 69', 7.6, 57, BLACK, 0.7),
        k.l('M27 90L33 85.500M38 82.500Q36 91 44 94Q50 95 50 90L58 90.500', BLACK, 3)),
      k.layer('Billy Barker Days', t('black-sign', BLACK), k.p('M180 71.500L213 71.500L230 97L180 98Z', BLACK), k.l('M185 77H197V95H184.500M187.500 86H197M208 96V78.500Q223 76 223 82Q222.500 87.500 211 87.500M215 88L225.500 95.500', k.metal, 4.600), t('days', '#e3e25a')),
      k.layer('Billy Barker', t('shirt', SHIRT), t('brown', BROWN), k.e(172, 104.800, 8, 2.800, BROWN), k.p('M180 110L189 112Q202 116 202.500 124Q200 131 196 128Q193 116 180 110Z', BROWN),
        k.p('M160 111Q171 107 182 111L183 125Q180 134 170 134.500Q160 134 157.500 128Z', NUGGET), t('beard', BLACK),
        k.l('M163 117Q166 114.500 169 117M174 116Q177 113.500 180 116M170 118L168 125L172 126.500M160 130Q169 126 179 128', k.metal, 1.600),
        k.p('M161 200Q159.500 192 167 189Q171.500 183.500 178 186Q182 189 180 196L176 203.500L170 199.500L165 203.500Z', NUGGET, k.metal, 1.400)),
      k.layer('Nugget', k.p('M99.500 161Q101 146.500 117 146Q131.500 146.500 132 158L126 165L104 166Z', '#c8982a', k.metal, 1.400), k.p('M99.500 160Q106 158.500 110 164.500Q118 169 126 165.500L127.500 156.500Q131.500 156 131.500 162Q134 169 131.500 176Q117 177 104 170.500Q98.500 166 99.500 160Z', NUGGET, k.metal, 1.400)),
      k.layer('Gold pan', t('black-pan', BLACK)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
