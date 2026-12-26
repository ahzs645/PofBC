const WHITE = '#eceaf0'
const YELLOW = '#e8c220'
const RED = '#d22d2c'
const ID = 'lotto-super-7-tiger'

export default {
  id: ID,
  title: 'Lotto Super 7',
  place: 'British Columbia',
  topic: 'public',
  listings: ['296872243779'],
  kind: 'enamel', enamel: 'soft', metal: 'black',
  size: [300, 185], mm: 27, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A tiger in a top hat lounges along the top of a lucky 7.',
  about: ['This tiger looks as if the winning ticket is already in its pocket. It stretches out along the top of the pin in a white dinner jacket, a red bow tie and a tall white hat.', 'Below it, Lotto Super 7 is lettered in white on black metal, and the 7 rides on a red ball that seems to be rolling by at speed.'],
  details: [
    { part: 'Tiger', label: 'The tiger', words: 'It leans on one elbow with its feet crossed and its tail curling over its back. The black metal makes its stripes.' },
    { part: 'Ball', label: 'The 7', words: 'A big white 7 leans across a red ball, with a red and a yellow streak behind it.' },
    { part: 'Words', label: 'Lotto Super', words: 'Lotto is spaced out above a yellow rule, with Super in tall leaning capitals underneath.' }
  ],
  links: [{ label: 'BCLC identity', to: { view: 'gallery', logos: 'bclc' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['MADE IN CHINA'], style: 'raised' }] }, backSeen: true,
  cut: 'M0 98Q0 90 8 88L23 85Q25 78 31 72L33 64Q30 53 37 47L48 39Q57 30 60 21V10Q60 6 64 4.500Q76 0 89 0Q94 1 93 7Q95 21 107 27L138 24Q160 27 180 33Q200 39 210 50Q217 58 213 71L220 73Q230 77 240 73Q246 67 264 67Q272 71 270 84L275 94H285Q300 95 300 110V173Q300 185 288 185H12Q0 185 0 173Z',
  draw(k) {
    const cut = this.cut
    const small = { y: 112.5, h: 12, font: 'besley-700', fill: WHITE }
    return [
      k.layer('Ground', k.p(cut, k.metal)),
      k.layer('Tiger',
        k.l('M116 34Q138 29 160 34L172 37Q165 40 165 47Q166 55 172 54Q176 52 175 45Q182 41 192 46Q205 54 206 62Q204 67 196 67Q176 66 156 62', k.struck, 1.800),
        k.l('M174 36Q190 34 203 46Q213 55 212 62Q210 72 201 72.500', YELLOW, 3.200), k.l('M156 63Q170 64 190 69', WHITE, 1.500),
        k.p(k.traced(ID, 'white'), WHITE), k.p(k.traced(ID, 'yellow'), YELLOW), k.p(k.traced(ID, 'red'), RED)),
      k.layer('Ball',
        k.e(227, 134.500, 39, 43, RED),
        k.p('M207 104.500H250Q236 121 231 138Q227 154 227.500 160L216 167Q213 165 214 159Q216 137 233 113H218Q210 113 205 120Q203 114 207 104.500Z', WHITE, k.metal, 9),
        k.p('M207 104.500H250Q236 121 231 138Q227 154 227.500 160L216 167Q213 165 214 159Q216 137 233 113H218Q210 113 205 120Q203 114 207 104.500Z', WHITE),
        k.p('M268 107Q283 119 283 140Q282 150 276 156Q280 143 278 130Q275 116 268 107Z', RED), k.p('M281 108Q293 122 293 138Q292 151 285 156Q289 143 288 130Q286 118 281 108Z', YELLOW)),
      k.layer('Words',
        [['L', 24], ['O', 62], ['T', 98], ['T', 135], ['O', 168]].map(([letter, x]) => k.text(letter, { ...small, x })),
        k.l('M13 118.500H181', YELLOW, 3.400),
        k.text('SUPER', { x: 98, y: 168, h: 39, w: 166, slant: 11, font: 'eb-garamond-700', fill: WHITE }))
    ]
  }
}
