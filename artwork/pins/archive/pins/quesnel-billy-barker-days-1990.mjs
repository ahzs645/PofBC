const RED = '#d93a31'
const YELLOW = '#f2c91c'
const BLUE = '#3f9fe8'
const BROWN = '#54392a'
const BLACK = '#1f1c1b'
const SKIN = '#edc9b4'
const ID = 'quesnel-billy-barker-days-1990'

export default {
  id: ID,
  title: 'Billy Barker Days 1990, with Mr. PG',
  place: 'Quesnel', topic: 'festivals',
  listings: ['257451300813'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [265, 300], mm: 25, sizeFrom: 'usual', ground: BLUE, when: '1990',
  blurb: 'Billy Barker shares his gold pan, and his pin, with Mr. PG.',
  about: [
    'Two northern celebrities meet on this pin. Billy Barker, whose claim started Barkerville, tips his gold pan on the right. Beside him stands Mr. PG, the log man who greets visitors to Prince George.',
    'Mr. PG waves a little yellow flag marked 75th: 1990 was Prince George’s seventy-fifth birthday. The pan carries the dates of Quesnel’s festival, July 19 to 22.'
  ],
  details: [
    { part: 'Billy Barker', label: 'Billy Barker', words: 'He has a floppy brown hat, a full black beard, a yellow shirt and red braces.' },
    { part: 'Mr PG', label: 'Mr. PG', words: 'He is all logs and planks, with his initials down his chest and one jointed arm in the air.' },
    { part: 'Gold pan', label: 'The gold pan', words: 'The dates sit in the pan, just where the gold would settle.' },
    { part: 'Name', label: 'Billy Barker Days', words: 'The festival’s name is in curly fairground script, with long loops under the letters.' }
  ],
  links: [
    { label: 'Quesnel identity', to: { view: 'gallery', logos: 'collected-municipality-quesnel' } },
    { label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }
  ],
  backing: { pattern: 'lettered', fitting: 'butterfly-clutch', repeat: 'TAIWAN' }, backSeen: true,
  cut: 'M0.0 36.0C0.0 36.0 22.8 23.1 37.4 17.9C52.1 12.6 72.9 7.7 88.0 4.8C103.2 1.8 113.3 0.7 128.5 0.2C143.7 -0.3 163.9 -0.1 179.1 1.7C194.3 3.6 208.2 6.8 219.6 10.8C231.0 14.8 247.9 25.9 247.9 25.9C247.9 25.9 244.9 45.8 242.9 54.1C240.8 62.5 235.8 76.3 235.8 76.3C235.8 76.3 240.5 84.0 243.9 90.4C247.2 96.7 252.6 104.7 256.0 114.5C259.5 124.4 263.6 138.0 264.6 149.8C265.6 161.6 264.5 174.3 262.1 185.0C259.7 195.8 250.0 214.2 250.0 214.2C250.0 214.2 242.2 225.6 237.8 232.4C233.5 239.1 228.0 247.2 223.6 254.5C219.3 261.9 217.3 270.9 211.5 276.7C205.7 282.4 197.1 286.2 189.2 288.8C181.3 291.3 172.3 290.8 163.9 291.8C155.5 292.8 146.5 293.6 138.6 294.8C130.7 296.0 123.2 298.0 116.4 298.8C109.6 299.6 103.2 300.3 98.2 299.8C93.1 299.3 89.4 298.6 86.0 295.8C82.7 293.0 80.2 286.9 77.9 282.7C75.6 278.5 75.6 273.6 71.8 270.6C68.1 267.6 60.4 267.3 55.7 264.6C50.9 261.9 46.8 258.5 43.5 254.5C40.3 250.5 36.2 245.5 35.9 240.4C35.6 235.4 39.3 228.6 41.5 224.3C43.7 220.0 49.6 214.2 49.6 214.2C49.6 214.2 39.0 195.1 35.4 186.0C31.9 177.0 29.5 168.4 28.3 159.9C27.1 151.3 27.5 142.7 28.3 134.7C29.1 126.6 31.6 117.8 33.4 111.5C35.2 105.3 39.5 97.4 39.5 97.4C39.5 97.4 24.3 91.4 24.3 91.4C24.3 91.4 16.2 72.4 12.1 63.2C8.1 53.9 0.0 36.0 0.0 36.0Z',
  draw(k) {
    const m = k.metal
    const word = (words, along, h, w) => k.pathText(words, { along, h, w, font: 'caprasimo-400', fill: m, stroke: m, strokeWidth: 3 }) + k.pathText(words, { along, h, w, font: 'caprasimo-400', fill: YELLOW })
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const line = (d, w = 2.2) => k.l(d, k.metal, w)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Sky', t('blue', BLUE)),
      k.layer('Name', t('red', RED), 
        k.l('M36 86.500Q48 92 60 86Q52 82 44 87M143 80Q152 84.500 163 80.500Q156 74.500 147 78.500M170 85Q186 91.500 204 84Q190 78.500 176 84', m, 5), k.l('M36 86.500Q48 92 60 86Q52 82 44 87M143 80Q152 84.500 163 80.500Q156 74.500 147 78.500M170 85Q186 91.500 204 84Q190 78.500 176 84', YELLOW, 2.600),
        word('Billy', 'M30 85.500Q54 77 80 75', 21, 47), word('Barker', 'M83 74.500Q120 69.500 161 74', 21, 74), word('Days', 'M165 78Q195 78.500 229 74.500', 21, 62)),
      k.layer('Mr PG', t('brown', BROWN), k.p('M83 88Q86 91 91 89L103 86L101 80L108 77L121 97L106 102L88 106Z', YELLOW), line('M121 99L135 128', 2.5),
        k.text('75th', { x: 101, y: 102, h: 8.6, w: 22, turn: -9, font: 'patrick-hand-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.9 })),
      k.layer('Billy Barker', t('yellow', YELLOW), t('red-braces', RED), t('flesh', SKIN), t('black-beard', BLACK),
        line('M178 143Q182 139.500 187 142.500M193 142.500Q199 140 204 144M189.500 144L187 154L192 155.500', 1.800)),
      k.layer('Gold pan', k.e(103.500, 242, 55, 24.500, k.metal), k.e(103.500, 242, 52.500, 22, BLACK), k.e(103.500, 243, 34, 11, 'none', k.metal, 2.200),
        line('M57 233Q53 241 59 249M62.500 231Q58 240 64 248M150 233Q155 241 149 250M144.500 231Q149.500 240 144 249', 2),
        k.pathText('July 19-22', { along: 'M70 233.500Q104 227 138 234', h: 7, w: 58, font: 'arimo-700', fill: k.metal }), k.text('1990', { x: 104, y: 247, h: 8.4, w: 31, font: 'arimo-700', fill: k.metal })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
