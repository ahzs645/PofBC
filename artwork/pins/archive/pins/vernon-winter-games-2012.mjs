const MAROON = '#7f1f3b'
const GREY = '#98a6aa'
const BLUE = '#0d5a94'
const STAR = '#d39a34'
const ID = 'vernon-winter-games-2012'

export default {
  id: ID,
  title: 'Your time to shine! Greater Vernon 2012',
  place: 'Vernon',
  topic: 'games',
  listings: ['296872239653'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 278], mm: 25, sizeFrom: 'ruler', ground: MAROON, when: '2012',
  blurb: 'A blue athlete leaps out of the ring, reaching for a gold star.',
  about: [
    'Greater Vernon hosted the BC Winter Games in 2012 and told every athlete the same thing: “Your time to shine!”',
    'A simple blue figure springs from a pair of silver hands and stretches past the ring, toward a gold star that sits on the edge of the pin.'
  ],
  details: [
    { part: 'Athlete', label: 'The athlete', words: 'A round head and one sweeping shape make the whole body. One arm crosses the ring.' },
    { part: 'Hands', label: 'The hands', words: 'Two silver hands, drawn like wings or falling snow, give the leap its start.' },
    { part: 'Star', label: 'The star', words: 'The gold star breaks the outline at the upper right, exactly where the athlete is headed.' },
    { part: 'Name', label: 'Greater Vernon', words: 'The host’s name is in chunky rounded letters over “2012 BC Winter Games”.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }
  ],
  backing: { pattern: 'stippled' }, backSeen: true,
  cut: 'M37 199A132.6 132.6 0 0 1 238 32L253 29L267 14L273 32L286 41L272 51L268 67A133 133 0 0 1 267 199H289Q300 199 300 210V267Q300 278 289 278H11Q0 278 0 267V210Q0 199 11 199Z',
  draw(k) {
    const m = k.metal
    return [
      k.layer('Ground', k.p(this.cut, MAROON)),
      k.layer('Disc', k.c(153, 135, 93, GREY, m, 4.500)),
      k.layer('Slogan', k.p(k.traced(ID, 'slogan'), m)),
      k.layer('Hands', k.p('M96 107C100 125 108 138 117 146C119 160 118 168 122 176C128 186 140 192 156 193C136 198 118 190 110 178C106 170 104 162 103 156C103 172 112 188 131 196C108 194 92 176 89 150C87 134 90 120 96 107Z M124 166C136 182 160 188 182 178C198 170 209 160 219 144C216 164 200 184 176 189C152 191 134 182 124 166Z M134 167C150 176 170 172 184 160C188 152 186 148 190 147C200 146 208 142 217 137C212 150 205 160 192 168C180 176 164 180 150 178C160 177 172 174 180 168C166 176 146 176 134 167Z', m)),
      k.layer('Athlete', k.p('M118 88C133 79 148 79 158 84C166 88 178 88 188 82L230 64C224 82 212 92 198 97C178 105 162 122 157 140C153 149 156 156 154 159C146 152 143 140 141 130C138 120 128 119 110 123C122 112 138 106 144 95C136 88 128 89 118 88Z', BLUE, m, 5), k.p('M118 88C133 79 148 79 158 84C166 88 178 88 188 82L230 64C224 82 212 92 198 97C178 105 162 122 157 140C153 149 156 156 154 159C146 152 143 140 141 130C138 120 128 119 110 123C122 112 138 106 144 95C136 88 128 89 118 88Z', BLUE), k.c(171.500, 71, 12.800, BLUE, m, 4.500)),
      k.layer('Star', k.p('M240 30L255 31L267 17L271 33L284 41L270 50L266 65L254 55L238 58L246 44Z', STAR, m, 4.500)),
      k.layer('Name', k.p('M0 199H300V278H0Z', m), k.p(k.rect(290, 69, 8, 5, 204), MAROON), k.p(k.traced(ID, 'words'), m, m, 0.6), k.text('2012 BC WINTER GAMES', { x: 149, y: 266.500, h: 18, w: 272, font: 'arimo-700', fill: m, stroke: m, strokeWidth: 0.8 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 9))
    ]
  }
}
