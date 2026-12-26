const STONE = '#2b2726'
const WHITE = '#f6f3f1'
const GREEN = '#2f7043'

export default {
  id: 'bc-curling-stone-dogwoods',
  title: 'B.C. curling stone and dogwoods', place: 'British Columbia', topic: 'games',
  listings: ['197805628133'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 194], mm: 32, sizeFrom: 'usual', ground: '#d6aa51', maker: 'Kelbert Trophies, Vancouver',
  blurb: 'A curling stone with the provincial flower growing up its side.',
  about: [
    'Curling clubs trade pins the way hockey players trade cards, and this one tells everyone at the rink where you came from. The stone is black, with a wide gold band round its middle and a gold handle on top.',
    'Two dogwoods, the flower of British Columbia, climb round the lower left corner and break right out of the stone’s outline.'
  ],
  details: [
    { part: 'Stone', label: 'The curling stone', words: 'A round-ended black stone, seen from the side, with its band and handle in bare gold.' },
    { part: 'Initials', label: 'B.C.', words: 'Big square letters, each followed by a round gold stop.' },
    { part: 'Flowers', label: 'The dogwoods', words: 'Two white blossoms with short gold veins, and six green leaves tucked round them.' }
  ],
  links: [],
  backing: { pattern: 'smooth', fitting: 'bar-pin', text: [{ lines: ['KELBERT TROPHIES.', 'VANCOUVER B.C.'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M58 54Q64 44 72 40.500Q78 37 86 36.500L115 35L113 29Q114 14 119 7Q124 0 134 0H212Q224 0 224 12Q224 22 219 29H238Q262 30 280 51Q300 76 300 106Q297 142 274 160Q262 169 250 168.500L181 171Q178 180 170 184Q158 189 144 186L139 182Q129 187 118 184Q112 189 104 188L97 186L89 187Q87 192 80 194H68Q62 186 58 168L54 164Q40 170 26 168Q14 163 7 152Q5 147 10 146L31 144L30 137Q14 136 2 130Q-0.500 126 4 120L7 108Q3 100 2 90Q4 85 13 85Q11 68 16 52Q18 49 22 51Q34 56 40 62Q46 52 54 49Q58 50 58 54Z',
  draw(k) {
    const M = k.metal
    const at = (name, ...parts) => k.layer(name, k.move(0, 8, parts.join('')))
    const edged = (list, fill) => list.map((d) => k.p(d, fill, M, 2.800)).join('')
    return [
      k.layer('Ground', k.p(this.cut, M)),
      at('Stone', k.p('M60 54Q70 37 84 33.500L237 26Q259 27 274 46Q288 63 292.500 87L60 96ZM60 113L293.500 105Q291 132 270 148Q261 155 250 155.500L170 159L90 170Z', STONE),
        k.p('M151 -4H188V11.500L151 14Z', STONE), k.l('M138 19L150 15.500L214 11.500L221 7M141 23.500L219 18', k.struck, 2)),
      at('Initials', k.p('M80 41.500L138 40Q150 40 150 51Q150 58 147 61.500Q150 65 150 70V76Q150 85 139 86L80 88Z', M), k.p('M99 54L128 52.500Q133 52.500 133 56Q133 59 128 59L99 60ZM99 69L128 67.500Q133 67.500 133 71Q133 74 128 74L99 75Z', STONE),
        k.p('M184 37L236 35.500Q246 35.500 246 45V56H231Q227 56 226.500 51L192 52V69L246 67V76Q246 82 238 82L184 84.500Q174 84 174 74V47Q174 38 184 37Z', M), k.c(162, 60, 7.200, M), k.c(259.500, 55.500, 7.500, M)),
      at('Leaves', edged(['M20 45Q36 50 38 60L36 79Q24 82 16 78Q13 60 20 45Z', 'M55 43Q60 58 57 72L54 78Q46 81 38 80Q36 66 42 56Q48 46 55 43Z', 'M9 142L57 136L56 150Q48 156 26 157Q14 152 9 142Z', 'M60 130Q74 138 80 150Q88 162 86 176Q80 183 70 182Q62 168 58 152Z', 'M141 150Q156 140 160 128Q160 120 165 117Q172 128 172 138Q166 148 141 150Z', 'M136 156Q156 150 176 160Q168 172 148 174L136 170Z'], GREEN),
        k.l('M31 79Q29 64 23 52M27 65L18 61M29 71L35 64M46 79Q46 64 53 50M46 66L40 62M47 68L56 64M16 146Q34 150 53 140M28 148L36 141M42 146L47 139M76 180Q72 160 62 140M70 160L64 166M74 167L83 161M144 149Q158 144 166 126M158 138L168 137M140 164Q156 164 172 160M152 163L160 155M152 164L160 170', M, 2)),
      at('Flowers', edged(['M33 84Q44 76 54 79Q60 88 60 97Q71 100 75 113Q66 120 56 122Q54 130 59 134Q48 138 38 139Q32 132 30 124Q16 126 5 121Q10 110 10 102Q6 92 7 84Q20 79 33 84Z', 'M101 125Q108 116 117 112Q126 117 132 125Q140 127 148 137Q144 146 142 151L135 153Q140 160 138 170Q128 174 120 172L116 168Q110 176 102 176Q92 170 94 158Q84 156 81 146Q80 138 75 135Q82 134 86 129Q92 124 101 125Z'], WHITE),
        k.l('M33 84Q34 90 33 94M60 97Q54 98 51 100M56 122Q50 120 46 114M30 124Q33 122 34 120M10 102H24M19 94L26 99M24 89L29 94M40 94L44 86M46 96L51 90M52 104L60 105M50 109L58 112M16 110H27M20 117L27 116M36 118V126M41 117L42 124M101 125Q100 132 106 138M132 125Q127 129 125 134M142 151H126M94 158L99 154M116 168V160M112 133L114 126M117 133L121 126M127 138H136M127 144H135M91 146L100 147M94 138L102 142M99 163L103 156M106 164L108 157M121 156L126 162M126 155L131 161', M, 2),
        k.c(36.500, 107, 7.500, M), k.c(114, 146, 7.300, M)),
      k.layer('Rim', k.p(this.cut, 'none', M, 7))
    ]
  }
}
