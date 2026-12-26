import goalie, { canfor, canforLinks, lockup } from './canada-games-2015-canfor-goalie.mjs'

const [WHITE, RED, SKY] = ['#f4efe2', '#d9222b', '#78b4d3']
const [LOG, BARK, FACE, SHADE, NOSE] = ['#7d5633', '#33281f', '#ecd9b0', '#d2ab7b', '#bd8558']

export default {
  id: 'canada-games-2015-canfor-mr-pg',
  title: 'Mr. PG in a Canfor cap, 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['407299776939'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [216, 300], mm: 23, sizeFrom: 'usual', ground: WHITE, when: '2015',
  blurb: 'Prince George’s log man trades his hard hat for a ball cap and waves.',
  about: ['Mr. PG is Prince George’s man made of logs. Here he is redrawn as a cartoon for Canfor’s set of pins for the 2015 Canada Winter Games.', 'He still has his round wooden head, his log for a nose and his PG down the front, but the bark is drawn in and he has a company cap on.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'One eye open and one screwed shut, with a log-end nose that pokes past his own face.' },
    { part: 'Cap', label: 'The cap', words: 'The red crown and brim stand up over the top of the card.' },
    { part: 'Forest', label: 'The forest', words: 'A row of simple green spruces, which is what Prince George is built on.' }
  ],
  uses: goalie.uses,
  links: canforLinks,
  backing: { pattern: 'smooth', fitting: 'rubber-clutch', text: [{ lines: ['CANFOR'], x: 0, y: -0.26, style: 'printed' }] }, backSeen: true,
  cut: 'M4 32H48Q52 14 70 5Q88 -1 106 1Q132 6 145 23Q176 22 193 32H212Q216 32 216 36V296Q216 300 212 300H4Q0 300 0 296V36Q0 32 4 32Z',
  draw(k) {
    const tree = (x, y) => k.p(`M${x - 3} 172H${x + 3}V182H${x - 3}Z`, '#a3602f') + k.p(`M${x} ${y}Q${x + 5} ${y + 16} ${x + 12} ${y + 24}Q${x + 8} ${y + 27} ${x + 8} ${y + 29}L${x + 16} ${y + 46}Q${x + 12} ${y + 49} ${x + 10} ${y + 50}L${x + 20} 170Q${x + 16} 175 ${x} 175Q${x - 16} 175 ${x - 20} 170L${x - 10} ${y + 50}Q${x - 12} ${y + 49} ${x - 16} ${y + 46}L${x - 8} ${y + 29}Q${x - 8} ${y + 27} ${x - 12} ${y + 24}Q${x - 5} ${y + 16} ${x} ${y}Z`, '#8fc13a')
      + k.l(`M${x - 8} ${y + 27.500}Q${x} ${y + 31} ${x + 8} ${y + 27.500}M${x - 11} ${y + 50}Q${x} ${y + 54} ${x + 11} ${y + 50}`, '#6b9d2c', 1.600)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Sky', k.p('M0 32H216V182H0Z', SKY), k.p('M12 60Q9 53 16 53Q18 49 23 52Q28 49 29 54V60Z', WHITE)),
      k.layer('Forest', [[214, 112], [166, 110], [140, 118], [34, 112], [9, 103], [192, 103]].map(([x, y]) => tree(x, y))),
      k.layer('Mr. PG',
        k.p('M61 115L30 148L56 174L86 182H126V129L169 114L158 82L146 80L130 104Z', LOG),
        k.l('M52 128Q58 136 66 138L60 150Q66 156 70 164M78 122Q74 128 82 138L74 150L84 160Q78 170 82 182M95 122L100 136L91 150Q94 160 98 168L94 182M124 124Q138 122 144 114Q152 110 168 108M150 84Q148 92 158 94', BARK, 3.200),
        k.p('M55 182Q51 176 56 171L68 160Q72 158 76 163L87 177Q88 182 84 182Z', FACE),
        k.text('P', { x: 115, y: 154, h: 17.500, w: 16, font: 'poppins-700', fill: '#fbf6ea', stroke: '#fbf6ea', strokeWidth: 1.200 }), k.text('G', { x: 114, y: 179, h: 17.500, w: 18, font: 'poppins-700', fill: '#fbf6ea', stroke: '#fbf6ea', strokeWidth: 1.200 })),
      k.layer('Head',
        k.p('M34 68Q34 52 43 51.500H52V82H43Q34 81 34 68Z', FACE), k.p('M43 62Q43 53 49 53H54V82H49Q43 81 43 74Z', SHADE),
        k.p('M44 60Q46 44 50 34H146Q153 48 152 70Q150 96 134 110Q118 122 98 122Q66 119 52 94Q44 78 44 60Z', SHADE), k.p('M48 60Q48 46 54 34H146Q153 48 152 70Q150 96 134 110Q118 122 100 122Q70 118 56 94Q48 78 48 60Z', FACE),
        k.c(101, 51.5, 9, '#fbf6ea'), k.c(101, 51.5, 5.800, '#5c5049'), k.c(98.500, 48.500, 2.800, '#fbf6ea'), k.l('M144 51L148 46L152 51', '#5c5049', 2),
        k.p('M90 86Q104 91 147 90Q146 100 136 102Q104 104 98 94Z', '#d13f4c'), k.p('M104 98Q120 94 143 98Q136 104 122 104Q110 104 104 98Z', '#eb9294'),
        k.p(k.rect(48, 26, 7, 117, 54), NOSE), k.e(165, 67, 11, 13.500, '#f3e3c0')),
      k.layer('Cap', k.p('M46 37.500Q50 14 70 5Q88 -1 106 1Q132 6 145 23Q176 22 193 32Q182 37.500 160 37.500Z', RED), canfor(k, 112, 22, 37)),
      k.layer('Games', lockup(k, 20, 209, 178))
    ]
  }
}
