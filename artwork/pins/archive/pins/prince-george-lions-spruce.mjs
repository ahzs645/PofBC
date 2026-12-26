import { lionsEmblem } from './prince-george-lions-1974.mjs'

const [GREEN, EARTH, LOG, NAVY, WHITE, GREY, BLACK] = ['#2c8038', '#661a14', '#6c3019', '#161c52', '#f1efe9', '#7f878e', '#15150f']

export default {
  id: 'prince-george-lions-spruce',
  title: 'Mr. PG and the big spruce',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['187860195074'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [230, 297], mm: 24, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'A Lions pin cut to the shape of a spruce, with Mr. PG hauling a log in front.',
  about: ['The whole pin is a spruce tree standing on red earth, over a blue sign with the city’s name.', 'Mr. PG has a fresh white log up on his shoulder and one foot on the stump it came from. The Lions emblem leans against the tree at his other side.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'He turns to the side here, so you can see his nose, and his arms and legs are drawn as square brown timbers.' },
    { part: 'Log', label: 'The log', words: 'White, with the cut end facing us.' },
    { part: 'Emblem', label: 'The Lions emblem', words: 'A gold L on black, with a lion on each side.' },
    { part: 'Name', label: 'Prince George, B.C.', words: 'The city runs the full width of the pin and CANADA hangs on a shorter step below.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { fitting: 'locking-clutch' }, backSeen: true, backStory: 'The clutch is a tall locking barrel, a step up from the usual butterfly, and it grips so the pin is not lost.',
  cut: 'M116 0Q120 0 123 12Q136 48 153 72Q155 77 149 77L142 75Q148 88 158 94L168 96Q174 108 172 126Q184 144 199 157Q202 162 196 162L179 159Q200 190 227 208Q230 211 230 216V270Q230 273 227 273H186V294Q186 297 183 297H48Q45 297 45 294V273H4Q0 273 0 269V217Q0 213 4 210Q42 180 60 146L39 149Q34 149 36 145Q80 112 96 76L81 79Q75 79 77 74Q104 40 113 5Q114 0 116 0Z',
  draw(k) {
    const m = k.metal
    const timber = (d) => k.l(d, m, 11.500) + k.l(d, LOG, 6)
    const letter = (word, y) => k.text(word, { x: 108, y, h: 17, w: 12, font: 'jost-500', fill: m, stroke: m, strokeWidth: 1 })
    return [
      k.layer('Ground', k.p(this.cut, GREEN), k.p('M0 218Q30 206 60 200H160Q185 214 230 213V250H0Z', EARTH), k.l('M160 193Q188 211 230 212M0 218L26 203', m, 3)),
      k.layer('Branches', k.l('M78 76L105 61L96 76M37 147L88 125L74 128L60 146M151 75L134 63L142 75M197 160L160 148L178 159', m, 3)),
      k.layer('Log', k.p('M134 100L161 94Q172 99 172 112Q172 122 168 126L145 133Z', WHITE, m, 3), k.e(138, 116.500, 15.500, 17, WHITE, m, 3), k.l('M131 108L138 114L146 107M129 121L137 118L133 127M143 116L149 121M140 121L144 128M137 104V109', m, 2.600)),
      k.layer('Mr. PG',
        k.p('M112 196H124Q126 226 134 246H106Q114 224 112 196Z', GREY, m, 2.600),
        k.p('M142 230Q158 220 175 230V247H142Z', WHITE, m, 3), k.e(158.500, 230.500, 16.500, 6, WHITE, m, 2.600), k.l('M149 239V244M156 240V245M163 239V245M169 238V243', m, 2.400),
        timber('M103 196L90 241H78'), timber('M126 183H156V228H166'), timber('M92 142L66 157L84 193'), timber('M125 139H161V103L150 98'),
        k.p('M103 124H116V132H103Z', LOG, m, 2.600), k.p('M97 103Q97 90 110 90Q121 91 121 104L119 119Q112 127 105 126Q99 122 98 116L93 113L98 109Z', LOG, m, 3), k.l('M97 102Q109 96 121 103M97 98Q108 92 120 98', m, 2), k.c(106, 106.500, 2, m), k.l('M100 115L109 113Q109 119 101 119', m, 2.200),
        k.p('M91 132H125V190H91Z', NAVY, m, 3), letter('P', 158), letter('G', 183)),
      k.layer('Emblem', k.move(52, 213, lionsEmblem(k, { ground: BLACK }), 0.900, 0.860)),
      k.layer('Name', k.p('M0 249H230V276H183V300H48V276H0Z', NAVY, m, 3), k.text('PRINCE GEORGE B.C.', { x: 115, y: 268, h: 13.500, w: 206, font: 'jost-500', fill: m, stroke: m, strokeWidth: 0.900 }), k.text('CANADA', { x: 116, y: 291, h: 14.500, w: 96, font: 'jost-500', fill: m, stroke: m, strokeWidth: 0.900 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
