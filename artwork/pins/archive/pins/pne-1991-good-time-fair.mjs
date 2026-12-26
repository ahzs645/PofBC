import { band, ringWords } from './pne-1990-all-time-good-time.mjs'

const BLUE = '#2f58a0'
const INK = '#27221f'
const WHITE = '#f8f3ea'
const YELLOW = '#e6b53a'
const RED = '#b03c26'
const BROWN = '#7c4433'
const TAN = '#ad6b3a'
const ORANGE = '#dc9a4c'
const ID = 'pne-1991-good-time-fair'

export default {
  id: ID,
  title: 'PNE 1991, Your All-Time, Good-Time Fair', place: 'Vancouver', topic: 'expo-pne',
  listings: ['156359052770'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: WHITE, when: '1991',
  blurb: 'The barnyard is back, and the horse’s ears have outgrown the ring.',
  about: [
    'The Pacific National Exhibition kept its 1990 slogan and tweaked one word: “The All-Time, Good-Time Fair” became “Your All-Time, Good-Time Fair”. In 1991 it ran from August 16 to September 2.',
    'This time the animals have the window to themselves. A lamb, a calf with a bell, a tall brown horse and a duck pose on a soft green ground.'
  ],
  details: [
    { part: 'Horse', label: 'The horse', words: 'The horse stands so tall that its ears cover a letter in the word “National”.' },
    { part: 'Lamb, calf and duck', label: 'The rest of the barnyard', words: 'The calf wears a red collar and a bell. The duck keeps a little to one side.' },
    { part: 'Ribbon', label: 'The ribbon', words: 'A golden ribbon swings up from lower left to upper right with the slogan in red.' }
  ],
  links: [], backSeen: false,
  draw(k) {
    const t = (name, fill, ...more) => k.p(k.traced(ID, name), fill, ...more)
    const o = (d, fill, w = 0.9) => k.p(d, fill, INK, w)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), WHITE)),
      k.layer('Window', k.c(144.500, 140, 82, '#9db89e')),
      k.layer('Lamb, calf and duck',
        k.p('M103 190H152V228H103Z', ORANGE), k.l('M127 190V222', INK, 0.9), k.p('M152 190H200V228H152Z', BROWN), k.p('M163 200L176 196L172 222H160Z', RED), k.p('M176 194H188L180 224H170Z', TAN), k.p('M55 190H103V228H55Z', WHITE), k.p('M200 190H240V228H200Z', WHITE),
        // Lamb
        o('M72 138Q77 146 75 156Q72 165 76 174L110 170Q104 158 99 150Q93 142 84 146Q82 141 79 136Z', WHITE),
        o('M50 128Q55 118 62 115Q63 107 72 107Q83 105 84 114Q85 118 79 119Q84 121 84 126Q90 122 90 128Q89 133 84 131L81 133Q84 136 82 138L77 136Q75 142 69 141Q66 139 68 134Q60 138 50 134Z', WHITE), k.l('M72 131Q70 124 74 119L79 119.500M60 127Q64 125 66 122', INK, 0.8),
        k.e(77, 123, 1.500, 2.500, INK), k.e(86.500, 127.500, 1.700, 2, '#e8b8a4'), o('M61 171Q57 158 66 158Q72 158 74 163Q75 157 82 157Q92 157 91 164Q90 172 82 174H62Z', WHITE), k.e(65, 167, 3.900, 3.300, '#34497a'), k.e(78, 167.500, 3.500, 3.500, '#34497a'),
        // Calf
        o('M103 147L129 149L131 172H102Z', ORANGE), o('M101 131Q92 131 84 140Q90 144 97 140Q101 138 101 131Z', '#ecca7c'), o('M130 137Q138 134 141 130Q142 137 132 141Z', '#e3a86c'),
        o('M128 122Q128 113 137 111Q143 113 141 119Q146 123 141 130Q136 132 131 134Q127 130 128 122Z', '#e19c92'), o('M101 118Q102 111 105 111Q109 113 107 117Z', WHITE, 0.8),
        o('M98 122Q106 113 118 113Q130 115 130 128Q133 140 126 147Q118 152 109 150Q100 146 99 136L100 127Z', ORANGE), o('M93 124Q92 117 97 119L101 119.500Q104 124 101 128Q95 128 93 124Z', WHITE),
        k.c(119, 135, 7, '#cf6a3c'), k.e(115.500, 122.500, 7.200, 6.600, '#efcf78'), k.p(k.ellipse(116, 123, 4.300, 5.500), WHITE, INK, 0.7), k.e(116.800, 123.500, 2.600, 3.300, INK), k.c(117.500, 122, 0.8, WHITE),
        k.l('M104 149.500Q116 157 129 151', INK, 4.600), k.l('M104 149.500Q116 157 129 151', '#c23c30', 3.300),
        // Duck
        o('M196 126Q198 116 207 115Q216 117 217 126Q215 136 212 138Q206 142 209 152L222 154Q225 162 222 172H190Q200 155 200 140Z', WHITE), o('M184 128Q194 128 199 130L207 135Q212 139 206 142Q198 140 193 136Q186 134 184 128Z', ORANGE), k.l('M186 129.500Q197 133 205 140', INK, 0.8), k.e(211, 123, 1.800, 3.100, INK), k.c(211.500, 121.800, 0.6, WHITE)),
      k.layer('Ring', k.p(band(144.500, 140, 81, 88), WHITE), k.p(band(146.500, 141.700, 86.500, 128), BLUE), k.p(band(146.500, 141.700, 127, 129.700), INK), ringWords(k, { cx: 146.500, cy: 141.700, r: 96.500, h: 24, outer: 121, arcs: [[-59.500, 69], [35.500, 97], [177, 113]] })),
      k.layer('Horse',
        o('M144 114Q152 118 160 114L174 114Q185 114 185 123Q184 134 178 139Q178 150 181 172H143Q142 140 144 114Z', BROWN),
        o('M141 62Q137 52 140 45Q143 37 147 45Q149 55 147 64Z', TAN), o('M163 64Q163 50 160 37Q168 42 170 52Q170 60 167 68Z', TAN), k.p('M142 58Q141 49 143.500 45Q146 52 145 60ZM165 60Q166 50 164 44Q168 50 168 58Z', BROWN),
        o('M141 60Q146 56 150 62L158 70L166 62Q171 66 172 74Q174 84 173 95Q172 106 174 114Q176 126 160 122Q144 122 141 108Q140 98 143 92Q140 76 141 60Z', TAN),
        k.p('M148 70Q157 80 159 96Q161 108 161 120L156 120Q150 104 150 90Z', BROWN), o('M144 114Q152 119 160 114Q168 110 174 114Q185 114 185 123Q184 133 178 138Q168 143 160 137Q146 130 144 114Z', BROWN), k.l('M160 138Q170 143 179 138', INK, 1.200),
        o('M148 58Q152 48 158 52Q162 60 162 72Q158 69 156 78Q151 68 147 64Z', '#33302f', 0.6), k.e(162, 123, 3.400, 3.800, '#3a211b'), k.e(180, 120, 1.700, 2.800, '#3a211b'),
        k.p(k.ellipse(147, 83, 2.900, 6), WHITE, INK, 0.8), k.e(147.300, 84, 1.700, 3.600, INK), k.p(k.ellipse(170.500, 77, 1.900, 5), WHITE, INK, 0.8), k.e(170.300, 78, 1.100, 3, INK),
        o('M127 150Q138 142 149 143Q152 152 147 159Q141 163 135 160Q128 156 127 150Z', '#c97a3e'), k.p('M135 149L148 145Q150 152 146 158L140 160Q135 156 135 149Z', INK, WHITE, 1.100), k.e(143.500, 151.500, 2.300, 2, '#d8884a')),
      k.layer('Ribbon', t('ribbon', YELLOW, INK, 4), t('ribbon-edge', INK), t('ribbon', YELLOW),
        k.pathText('YOUR ALL-TIME, GOOD-TIME FAIR', { along: 'M29 204Q64 192 108 188Q160 186.500 200 182.500Q244 176 283 163', h: 11.500, w: 255, fit: true, font: 'tinos-700', fill: RED })),
      k.layer('Dates', k.arcText('AUG. 16 – SEPT. 2, ’91, VANCOUVER, B.C., CANADA', { cx: 146.500, cy: 141.700, r: 147, h: 9.200, at: 169, inside: true, span: 117, font: 'arimo-700', fill: INK }))
    ]
  }
}
