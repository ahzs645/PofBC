import { WORDMARK, wordmark } from './expo-86-tall-ship.mjs'

const YELLOW = '#f3c60d'
const RED = '#a3200e'
const BLUE = '#24609c'
const WHITE = '#f2f4ee'
const BLACK = '#17171a'
const ID = 'expo-86-ernie-yellow-banner'

export default {
  id: ID,
  title: 'Expo Ernie with his arms up', place: 'Vancouver', topic: 'expo-pne',
  listings: ['820310640806'],
  kind: 'enamel', enamel: 'hard', metal: 'silver', size: [300, 199], mm: 28, sizeFrom: 'usual', ground: YELLOW, when: '1986',
  cut: 'M0 11L12 7L26 5L45 8L60 3L75 6.500L90 5L105 9L120 6L135 5L150 0L165 4L180 9L195 6L212 3L225 9L240 10L258 7L270 10L285 8L300 9V199H0Z',
  blurb: 'The mascot cheers in front of the fair’s name on a bright yellow banner.',
  about: [
    'Expo Ernie throws both arms up in the middle of the wordmark, standing in for part of the O.',
    'Red ribbons zigzag across the yellow, and the top edge of the pin is cut to follow the uppermost one.'
  ],
  details: [
    { part: 'Expo Ernie', label: 'Expo Ernie', words: 'His suit is white with silver arms, and the lights inside his black visor are raised metal dots.' },
    { part: 'Ribbons', label: 'The ribbons', words: 'Pairs of red bands jump up and down like a pulse, over the name and under it.' },
    { part: 'Expo 86', label: 'Expo 86', words: 'Big rounded letters in blue run almost the full width.' },
    { part: 'Place', label: 'Vancouver British Columbia Canada', words: 'City, province and country share one narrow line along the bottom.' }
  ],
  uses: [WORDMARK],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.2, h: 0.16 }], text: [{ lines: ['TM'], style: 'raised' }] }, backSeen: true,
  draw(k) {
    const line = (d) => k.l(d, k.metal, 2.6)
    const band = (top, low) => [k.p(`M${top}L${low}Z`, RED, k.metal, 2.6)]
    return [
      k.layer('Ground', k.p(this.cut, YELLOW)),
      k.layer('Ribbons',
        k.p('M0 11L12 7L26 5L45 8L60 3L75 6.500L90 5L105 9L120 6L135 5L150 0L165 4L180 9L195 6L212 3L225 9L240 10L258 7L270 10L285 8L300 9V27L285 29L265 31L256 27L240 30L224 31L213 26L200 27L180 30L165 27L148 22L130 26L105 25L80 27L60 24L45 27L20 26L0 29Z', RED, k.metal, 2.6),
        line('M0 17L20 14L45 17.500L60 12.500L80 16.500L95 14L110 17.500L135 13L150 10.500L170 17.500L190 18.500L212 13.500L225 20L240 19.500L255 16L268 19.500L285 18.500L300 17.500'),
        band('0 146L37 133L48 147L85 139L98 147L145 139', '145 163L95 169L85 163L42 170L30 162L0 170'), line('M0 157L35 147L45 158L83 150L97 160L145 151'),
        band('186 143L219 132L230 143L255 135L272 143L300 135', '300 158L262 167L252 158L227 167L216 157L186 165'), line('M186 155L217 146L228 155L253 146L265 156L300 147')),
      k.layer('Expo 86', wordmark(k, { x: 7.500, y: 52.500, w: 286, h: 62, fill: BLUE, line: 2.8, wells: 'EP86' })),
      k.layer('Expo Ernie',
        // Arms, then the body and boots, then the helmet over them.
        k.p('M113 69L123 72L137 86L148 96L143 113L131 106L118 97L111 90L108 80Z', k.metal, k.struck, 1), k.p('M188 98L199 88L205 83H214L216 92L213 101L207 106L195 118Z', k.metal, k.struck, 1),
        k.p('M112 80L118 81L117 90L113 91ZM136 92L140 94L133 109L130 105ZM206 85.500L212 87L211 96L206 94ZM191 103L199 112L195 116L190 111Z', WHITE, k.struck, 0.8),
        k.l('M121 78L116 91M126 82L121 96M131 86L126 100M203 88L207 102M198 92L202 107', k.struck, 1),
        k.p('M148 98H194L200 107Q196 128 186 141H156Q144 128 142 107Z', WHITE, k.struck, 1.2), k.p('M146 103H183L183 122L146 119Z', k.metal, k.struck, 0.8), k.l('M153 109H177M153 113H177', k.struck, 1.4),
        k.p('M145 141H179L183 170H140Z', k.metal), k.p('M145 142L161 141V152H144ZM163 141L179 142L180 152H163Z', WHITE, k.struck, 1.2), k.l('M144 147H180', k.struck, 1.2),
        k.p('M142 153H161.500V168H137ZM164 153H182L188 168H164Z', WHITE, k.struck, 1.2), k.p('M133 171Q134 168 138 168.500L161 169V175H137Q133 175 133 171ZM163 169L186 168.500Q192 168 192 172Q191 175 187 175H163Z', WHITE, k.struck, 1.2),
        k.c(169, 80, 26, k.metal, k.struck, 1), k.c(168.500, 80, 23, WHITE, k.metal, 2), k.p('M191 72Q198 75 197 83Q195 89 189 89Z', k.metal, k.struck, 0.8),
        k.c(168.500, 78, 19, BLACK, k.metal, 2.8), k.l('M150 101L183 104', WHITE, 2.4),
        k.c(154, 67, 2.200, k.metal), k.c(174.500, 69, 2.200, k.metal), k.c(155.500, 82, 1.700, k.metal),
        k.repeat(2, (row) => k.repeat(6, (i) => k.c(157 + i * 4.600 + row, 86.500 + row * 4.500, 1.500, k.metal)))),
      k.layer('Place', k.text('VANCOUVER BRITISH COLUMBIA CANADA', { x: 150, y: 193, h: 11.500, w: 286, font: 'archivo-narrow-700', fill: k.struck })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
