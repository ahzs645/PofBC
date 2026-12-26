const SKY = '#74a7b1'
const HAZE = '#5a727f'
const CREAM = '#e9e0bd'
const NAVY = '#13184a'
const BLACK = '#17171b'
const RED = '#9c271d'
const GREEN = '#1f5d2d'
const WATER = '#79bcd3'
const NAME = 'artwork/bc-ferries/legacy-wordmark-reconstruction.svg'
const FLAG = 'artwork/bc-ferries/legacy-lockup-reconstruction.svg'

export default {
  id: 'bc-ferries-bow-view',
  title: 'BC Ferries, bow on', place: 'British Columbia',
  topic: 'transit',
  listings: ['135564680239'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 236], mm: 25, sizeFrom: 'usual', ground: SKY,
  blurb: 'A big ferry leans out of the picture, red and black stripes sweeping back from the bow.',
  about: [
    'The ship comes straight at you, high at the bow, with a red and black stripe swooping up from the waterline and running away along the hull.',
    'Clouds roll along the top and shape the edge of the pin. Underneath, the fleet’s dogwood flag and lettering sit on dark blue sea.'
  ],
  details: [
    { part: 'Ferry', label: 'The ferry', words: 'A cream hull and stacked decks with rows of black windows, seen from low in the water.' },
    { part: 'Funnel', label: 'The funnel', words: 'A black and red funnel rides at the back of the top deck.' },
    { part: 'Clouds', label: 'The clouds', words: 'Banks of cream cloud give the pin its wavy top edge.' },
    { part: 'Name', label: 'BC FERRIES', words: 'The rounded letters of the old wordmark, in red with gold edges, beside the dogwood flag.' }
  ],
  uses: [NAME, FLAG],
  links: [{ label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['© SWIB', 'TAIWAN'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M0 20Q1 8 14 7L42 5Q58 0 72 0Q85 4 97 4Q106 7 112 12Q125 16 138 14Q150 10 162 17Q180 21 208 21Q240 20 268 11Q282 7 292 12Q300 17 300 28V224Q300 236 288 236H12Q0 236 0 224Z',
  draw(k) {
    const cream = (...paths) => k.p(paths.join(''), CREAM, k.metal, 2.4)
    const windows = (list, y, w, h) => list.map((x) => k.p(k.rect(w, h, 1.4, x, y), BLACK)).join('')
    const outlined = (file, box, options) => k.reuse(file, { ...box, all: k.metal }).replaceAll('stroke="none"', `stroke="${k.metal}" stroke-width="22"`) + k.reuse(file, { ...box, ...options })
    return [
      k.layer('Ground', k.p(this.cut, SKY)),
      k.layer('Sea', k.p('M205 70L262 60L292 50V126H270L255 100Z', HAZE), k.p('M5 133Q15 126 22 127Q29 135 35 150H5Z', GREEN, k.metal, 2.4), k.p('M274 130Q281 122 288 128L296 130V150H274Z', GREEN, k.metal, 2.4),
        k.p('M4 151H40L112 160H274V151H296V232H4Z', NAVY), k.p('M138 183Q180 178 225 182Q265 186 296 182V190L270 195H156Q148 188 138 183Z', WATER, k.metal, 2),
        k.p('M13 166Q28 156 42 158Q75 150 95 153Q112 160 132 171Q160 172 180 166Q195 174 240 171Q270 168 295 168Q296 172 282 174Q235 183 200 178Q125 183 95 178Q58 179 40 173Z', CREAM, k.metal, 2.4), k.l('M10 184L46 185M62 187Q82 189 96 188M100 187Q118 186 128 184', k.metal, 2)),
      k.layer('Clouds', cream('M8 29V17Q12 13 22 12Q45 9 68 9Q74 13 84 11Q95 11 103 17Q112 22 126 21Q138 22 143 19V36Q110 37 60 36Q32 31 8 29Z', 'M156 24Q175 27 190 30Q180 36 156 35Z', 'M214 30Q242 25 264 18Q282 14 291 21V34Q278 36 270 32Q246 37 226 36Z', 'M224 51Q246 49 270 50L262 60Q242 59 225 62Z'),
        k.l('M224 56Q214 60 215 68M262 60L247 79M270 50Q286 52 293 40', k.metal, 2.6)),
      k.layer('Ferry',
        k.p('M111 159Q190 164 271 160L269 167Q250 172 240 171Q200 175 190 170Q183 166 178 166Q150 173 134 171Z', BLACK, k.metal, 2),
        k.p('M8 106Q26 100 46 98V88L57 85V76H108L111 48L107 53H112L115 45L118 53H122L117 53L120 74H138L141 19Q148 13 153 19L159 64H172L182 78Q230 83 264 104L274 118V160H112Q80 152 60 156L42 164Z', k.metal),
        cream('M13 109H166V99L182 97Q228 108 271 117V137Q190 126 110 115Q80 111 60 130Q48 142 42 156Q30 130 13 109Z', 'M58 154Q68 130 95 130Q130 132 200 146Q240 151 271 151V157Q200 160 110 158Q90 150 58 154Z',
          'M59 79H158L178 95L160 97H48V92L59 90Z', 'M112 58H117L119 73H110.500Z', 'M145 32Q148 28 151.500 32L155 66H143Z', 'M145.500 26V21Q148.500 17 151.500 21V26Z', 'M130 71H168V75H130Z'),
        cream('M184 80Q193 77 200 81V85H186Z', 'M208 85L222 90L214 92L208 90Z', 'M163 79L176 86L166 86Z', 'M196 89L203 91V98L195 96Z', 'M180 90H190V95H181Z', 'M207 95L222 98V104L207 100Z', 'M225 100L234 102V107L226 105Z', 'M237 104L247 107V110L237 108Z', 'M248 101L262 106L260 112L249 108Z', 'M228 91L240 95H232Z'),
        k.p('M64 80.500H152V89.500H64Z', k.metal), k.p('M58 97.500H160V107.500H58Z', k.metal),
        windows([70, 80, 91, 104, 117, 130, 144], 83, 6.500, 4.400), windows([63, 70, 77.500, 85, 93, 101, 111, 120, 129.500, 138, 146.500, 154], 99.500, 5.600, 7),
        k.l('M22 82V103M46 88Q38 88 24 103H50', k.metal, 2.6), k.p('M28 101Q36 92 44 90V101Z', HAZE),
        k.repeat(11, (i) => k.c(+(178 + i * 8.6).toFixed(1), +(108 + i * 1.35).toFixed(1), 1.2, k.metal)),
        k.l('M42 156Q54 128 74 119Q88 113 108 117Q185 133 272 141', k.metal, 9), k.l('M53 153Q62 133 78 126Q90 122 110 125Q190 142 272 147', k.metal, 9),
        k.l('M43.500 154Q55 129 74 119.500Q88 114 108 117.500Q185 133.500 270 141', BLACK, 4.6), k.l('M54 151Q63 133 78 126.500Q90 122.500 110 125.500Q190 142 270 147', RED, 5),
        k.l('M99 135H110Q109 142 101 142', k.metal, 2)),
      k.layer('Funnel', k.p('M178 43Q190 40 204 45L206 80L196 76Q180 76 176 68V62L178 60Z', k.metal), k.p('M180 45.500Q190 43 202 48V51L180 50Z', BLACK), k.p('M179 53L200 54.500V60L179 57.500Z', RED), k.p('M177 61Q190 62 202 66V77L196 74Q182 74 178 67Z', BLACK), k.c(190.500, 68, 2.6, CREAM)),
      k.layer('Name', k.p('M150 192H297V232H4V190Z', NAVY), k.p(k.rect(46, 28, 3, 17, 195), k.metal),
        k.reuse(FLAG, { crop: [1.763, 6.172, 200, 135.777], x: 19.500, y: 196.500, w: 41, h: 25, colours: { '#00977a': GREEN, '#ffffff': CREAM, '#f8c400': CREAM } }),
        outlined(NAME, { x: 77, y: 198, w: 200, h: 23 }, { all: RED })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 15))
    ]
  }
}
