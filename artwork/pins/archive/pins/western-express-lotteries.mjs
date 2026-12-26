const BLACK = '#15161b'
const GREEN = '#1c8b36'
const RED = '#b5202e'

export default {
  id: 'western-express-lotteries',
  title: 'Western Express, The Provincial and Super Loto',
  place: 'British Columbia',
  topic: 'public',
  listings: ['206639380012'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 184], mm: 19, sizeFrom: 'ruler', ground: BLACK, maker: 'Artiss, Regina',
  blurb: 'Three lottery tickets stacked on one small pin.',
  about: ['Three games shared the counter wherever lottery tickets were sold in the west: Western Express, The Provincial and Super Loto. This pin gives each one its own stripe.', 'Every stripe keeps its game’s look, from brush lettering to a rising golden sun.'],
  details: [
    { part: 'Western Express', label: 'Western Express', words: 'Quick brush letters on black. The long leg of the R shoots right down to the edge of its stripe.' },
    { part: 'The Provincial', label: 'The Provincial', words: 'A solid gold sun comes up at the left and throws its rays into the green.' },
    { part: 'Super Loto', label: 'Super Loto', words: 'Thin, round gold letters on red, the largest words on the pin.' }
  ],
  links: [{ label: 'BCLC identity', to: { view: 'gallery', logos: 'bclc' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['ARTISS-REGINA', 'TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M0 0H300V184H0Z',
  draw(k) {
    const cut = this.cut
    const line = (d, width = 3.600) => k.l(d, k.metal, width)
    const word = { fill: k.metal, stroke: k.metal, font: 'arimo-400' }
    return [
      k.layer('Ground', k.p(cut, BLACK)),
      k.layer('Stripes', k.p(k.rect(300, 60, 0, 0, 61), GREEN), k.p(k.rect(300, 65, 0, 0, 119), RED), line('M0 61H300M0 119H300', 4)),
      k.layer('Western Express',
        line('M111 16.500Q104 13.500 97 17Q87 23 86.500 33Q87 45 103 47.500M88 31.500H107', 4),
        line('M118 25L128 47.500M133 27L113 47.500M139 26L135 47.500M139 27Q151 25 151 32Q150 39 138.500 38M159 27L155 47M159 27Q170 25 169.500 31Q168 36 163.500 36.500L172.500 59', 4),
        line('M190 28.500Q180 26.500 177 31Q174.500 34 178 37.500H187M178 37.500Q174 44 180 46.500Q185 47.500 189 43Q194 49 200 46.500Q206 42 199 35.500Q193 30 197 28Q201 26.500 205 28.500M221 28Q214 25 211.500 29Q210.500 32 216 36.500Q223 42 218 46Q213 48 208.500 45', 3.800),
        line('M120 10L122.500 19L128 12L128.500 19L134.500 11M142 10.500Q135 10 134.500 13.500Q135 15 139 15Q133 15 133.500 18Q136 20 141 18Q145 20 149 18Q152 15 147 13.500Q144 11.500 148 10.500H172M163.500 14.700H171M157 11L155.500 19M169 11H165L162.500 18.500H172L176 11Q184 9 182.500 13Q181 15.500 177 15.500L183 22M185 19.500L188 11L190 19L193.500 11', 2.700)),
      k.layer('The Provincial',
        k.p('M0 66H15Q38 68 38 90Q38 112 15 114H0Z', k.metal),
        line('M31 66L36 62M36 70.500L58 63M40 76L63 71M42 82.500L62 81M43 90L71 91M42 97.500L66 103M39 104L63 113M35 109.500L50 118M28 113L33 118', 2.600),
        k.text('The Provincial', { ...word, x: 175, y: 98.500, h: 18, w: 182, strokeWidth: 1.300 })),
      k.layer('Super Loto', k.text('Super Loto', { ...word, x: 155, y: 161, h: 31, w: 228, strokeWidth: 0.800 })),
      k.layer('Rim', k.p(cut, 'none', k.metal, 10))
    ]
  }
}
