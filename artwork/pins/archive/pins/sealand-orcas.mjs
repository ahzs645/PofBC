const NAVY = '#1c1d63'
const BLACK = '#1e1d22'
const WHITE = '#dfe0e4'
const RED = '#7d1216'

export default {
  id: 'sealand-orcas',
  title: 'Sealand orcas', place: 'Victoria',
  topic: 'towns',
  listings: ['407429314151'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [227, 300], mm: 25, sizeFrom: 'usual', ground: NAVY,
  blurb: 'Three orcas rise straight up out of a navy sea.',
  about: ['Sealand of the Pacific kept its killer whales in Oak Bay, beside Victoria, and put three of them on this pin.', 'They are spyhopping, which is what an orca does when it wants to see what is going on above the water. The one on the left keeps an eye on the other two.'],
  details: [
    { part: 'Orcas', label: 'The orcas', words: 'Black backs and white bellies fit together like a puzzle, with gold between the pieces.' },
    { part: 'Sealand', label: 'Sealand', words: 'Dark red script, joined up in one long stroke with a tail that points back to the left.' },
    { part: 'Victoria', label: 'Victoria, Canada', words: 'Plain gold capitals sit on the bottom edge.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'hammered', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M0 60C14 22 62 0 113.500 0C165 0 213 22 227 60V297Q227 300 224 300H3Q0 300 0 297Z',
  draw(k) {
    const M = k.metal
    const t = (name, ...o) => k.p(k.traced('sealand-orcas', name), ...o)
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Orcas', 
        k.p('M144 20C138 40 142 60 146 80C150 100 160 112 164 130L200 131L193 108L184 86L174 60L161 35Q150 22 144 20ZM93 73L88 95L81 120L93 156L118 112L101 74ZM154 118L162 122L168 155L187 211L165 210L152 160Z', WHITE),
        k.p('M60 66C50 72 38 100 36 118C35 135 40 155 43 163L61 167L64 141L76 140L92 172L88 150L79 128C77 105 72 68 60 66ZM120 17C112 18 104 35 101 50L100 75L118 111L126 88L140 88L148 106L150 96L146 82C138 60 134 20 120 17ZM132 102C122 108 110 125 100 148C92 170 88 195 86 207L134 209L136 175L146 167L152 175L154 209L167 210L155 175C150 150 150 115 142 104Z', BLACK),
        k.p('M65 145L73 148L83 167H63ZM126 99L127 89L134 91L139 99ZM141 171C134 180 135 200 137 209H151C151 195 149 180 141 171Z', WHITE),
        t('gold', M)),
      k.layer('Sealand', k.l('M156 224Q168 228 184 229M211 239L223 243', M, 3), 
        k.p('M20 268L31.500 256H56Q63 256 60 250L49.500 237C46 228 50 221 60 216C70 210.500 84 210 90 215C94 220 92 226 88 232L83.500 239.500Q90 238.500 94 242.500Q98 245 104 243L113 240.500H122.500L133 216H144L134.500 241.500Q148 239.500 160 242.500H170Q176 243.500 177 249.500Q182 245 190 243.500L200 217L211.500 219L196 257Q196 260 203 261L200 269.500H193L189 265L186 268C180 270 170 270 162 269Q158 266 160.500 256.500L152 269L130 269C120 270 108 268 98 269L92 266L82 268Q76 267 71 262Q66 268 56 268Z', RED, M, 3.6),
        k.p('M61 232C64 225 72 221 78 223C80 225 77 230 72 238L83 239.500L79 246L74 251L71 248C68 240 60 238 61 232Z', M),
        k.l('M83 256Q84 251 88.500 250.500Q88 254 83 256M87 261C93 257 97 251 99 245M103 260C106 253 113 250 119.500 249.500L115.500 259M123 240L119.500 249.500M134.500 241.500L126 261M136 259.500C139 253 146 250 152.500 249.500L148 259M157 243L152.500 249.500M163 243L160 250.500M177 249.500L171 261.500M180 260.500C181 255 185 252.500 188 253.500C188 258 184 261 180 260.500', M, 2.8)),
      k.layer('Victoria', k.text('VICTORIA CANADA', { x: 118, y: 292.5, h: 17, w: 193, font: 'jost-500', track: 0.08, fill: M, stroke: M, strokeWidth: 0.8 })),
      k.layer('Rim', k.p(this.cut, 'none', M, 9))
    ]
  }
}
