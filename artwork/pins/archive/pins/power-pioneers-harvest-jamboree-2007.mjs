const GREEN = '#0e3c37'
const ORANGE = '#ee5a24'
const ID = 'power-pioneers-harvest-jamboree-2007'

export default {
  id: ID,
  title: 'Fall Harvest Jamboree 2007', place: 'British Columbia', topic: 'public',
  listings: ['138013364364'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [218, 300], mm: 22, sizeFrom: 'usual', ground: '#c3c8cc', when: '2007',
  blurb: 'A horn of plenty spills over the top of a harvest party pin.',
  about: [
    'The Power Pioneers, BC Hydro’s retired workers, held a harvest jamboree in the fall of 2007. Their pin heaps up apples, gourds, corn and leaves under a curly horn of plenty.',
    'The metal is left almost bare, darkened in the hollows like old pewter. That makes the one bright pumpkin, with the year on it, very hard to miss.'
  ],
  details: [
    { part: 'Horn', label: 'The horn of plenty', words: 'The woven horn curls up to a tight spiral, with two dark green leaves behind it.' },
    { part: 'Harvest', label: 'The harvest', words: 'Fruit and vegetables tumble out in fine engraved line.' },
    { part: 'Pumpkin', label: 'The pumpkin', words: 'Orange enamel, with ’07 raised on its side.' },
    { part: 'Pioneers', label: 'B.C. Hydro Power Pioneers', words: 'The hosts are named on a dark green panel at the foot.' }
  ],
  links: [{ label: 'BC Hydro identity', to: { view: 'gallery', logos: 'bc-hydro' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 162Q0 154 8 152L14 149Q8 142 14 134Q18 128 24 126Q24 118 34 115Q46 112 54 114Q54 100 58 92Q58 82 68 80Q80 79 88 74Q100 69 118 66Q116 56 120 46Q122 32 136 26Q142 22 150 20Q146 10 156 6Q166 0 174 4Q184 -1 194 2Q205 5 206 18V40Q204 52 199 60V116Q202 124 201 134Q206 142 203 150L211 153Q218 155 218 163V288Q218 300 206 300H12Q0 300 0 288Z',
  draw(k) {
    const M = k.metal
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const words = (line, y, x, h, w, font, strokeWidth) => k.text(line, { x, y, h, w, font, fill: M, stroke: M, strokeWidth })
    const D = k.struck
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Words', k.p(k.rect(191, 72, 1, 14, 158), D), words('FALL HARVEST', 192.500, 110, 16.500, 174, 'arimo-700', 0.500), words('Jamboree', 223, 109, 25, 180, 'caprasimo-400', 0.600)),
      k.layer('Harvest', k.p('M14 150Q16 158 20 164Q36 169 52 164Q62 172 76 169Q86 174 97 168Q112 174 130 171Q146 170 152 165Q166 164 176 160Q186 166 196 161Q206 156 205 146L190 120H30Z', M),
        k.l('M21 143Q23 135 28 134Q40 133 44 130L52 133Q56 137 53 142Q55 148 49 149Q43 144 38 146Q32 152 27 149Q22 147 21 143ZM33 124Q38 122 44 125Q46 129 40 131Q35 131 33 124ZM21 161Q22 154 28 152L36 154Q44 149 50 153L57 158Q52 163 44 162Q36 166 22 163ZM25 159L36 156L48 155M63 134Q72 129 82 133Q89 139 87 146Q82 151 74 149Q66 151 63 145Q60 139 63 134ZM74 151Q66 149 60 153Q56 160 61 166Q68 168 76 166M73 160Q74 152 84 151Q94 152 96 160Q95 170 84 171Q78 170 74 166M62 121Q68 117 72 122L73 131M60 131L57 122L62 126M84 136Q91 138 94 130M54 137L62 141M54 142L61 146', D, 1.500),
        k.l('M80 80Q90 86 96 97Q102 107 106 112Q104 117 94 116Q90 120 87 117Q80 102 80 92Q78 86 80 80ZM67 89Q77 92 82 101Q87 110 88 117M67 89L75 99L80 110M98 88Q105 86 110 88Q112 92 108 97L104 108M116 92Q119 90 124 93Q123 97 118 97Q115 95 116 92ZM107 100Q111 97 117 100Q120 105 116 110Q109 112 106 107ZM120 95Q132 92 134 101Q130 110 122 111M100 116Q104 110 112 111Q120 115 126 112M96 118L104 124M128 95L130 89M131 108Q136 104 144 107Q147 111 143 115Q136 117 130 113ZM134 110H142M136 113L141 108M141 120Q146 112 152 104Q160 104 166 100L163 112Q170 112 176 104Q176 112 172 119M147 120L152 104M155 118L163 112M189 118L186 130L193 127L190 136Q185 142 186 150M178 161Q182 152 190 153Q197 156 195 161M178 134Q176 146 181 153', D, 1.500), k.c(112, 92, 3, 'none', D, 1.300),
        k.p('M64 110Q65 102 70 101Q73 106 70 111ZM69 100Q69 93 74 92Q77 97 74 102ZM61 120Q62 112 68 111Q71 115 67 118ZM174 118L178 114L177 124L172 132Z', D)),
      k.layer('Horn', t('lines', D), k.l('M133 53Q126 44 131 35Q138 30 145 36Q149 43 143 48Q136 50 135 43Q136 38 141 40', D, 2.600), k.l('M120 60Q126 66 134 66', D, 2), t('leaves', GREEN), t('holly', GREEN)),
      k.layer('Pumpkin', k.p('M95 146Q93 127 106 123Q112 121 118 126Q122 128 127 122Q138 118 145 126Q150 134 148 147Q146 160 138 167Q126 171 112 170Q97 168 95 146Z', ORANGE, M, 3), k.l('M100 162Q118 170 136 164', M, 1.800), k.p('M116 126L117 116L121 115L123 125Z', D), k.text('’07', { x: 121, y: 155, h: 22, w: 36, font: 'arimo-700', fill: ORANGE, stroke: M, strokeWidth: 5 }), t('rust', '#a8432a')),
      k.layer('Pioneers', k.p(k.rect(191, 54, 1, 14, 235), GREEN), words('B.C. HYDRO', 255.500, 109, 14, 112, 'arimo-400', 1), words('POWER PIONEERS', 280, 109.500, 14.500, 178, 'arimo-400', 1)),
      k.layer('Rim', k.p(this.cut, 'none', M, 6))
    ]
  }
}
