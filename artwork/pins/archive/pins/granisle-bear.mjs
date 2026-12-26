const ID = 'granisle-bear'
const [YELLOW, BROWN] = ['#d2a234', '#38201b']

export default {
  id: ID,
  title: 'Granisle’s bear',
  place: 'Granisle',
  topic: 'north',
  listings: ['276101670566'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [300, 300], mm: 21, sizeFrom: 'ruler', ground: YELLOW,
  blurb: 'A great dark bear pads straight toward you out of a honey yellow field.',
  about: ['Granisle sits on Babine Lake, and its pin sends a bear walking out to meet you.', 'It takes only two enamels. The bear is one mass of dark brown, and fine metal lines pick out the ears, the muzzle and the big front paws.'],
  details: [
    { part: 'Bear', label: 'The bear', words: 'Hump, shoulders and paws make one heavy shape with the head low in the middle.' },
    { part: 'Face', label: 'The face', words: 'Drawn in thin metal lines, from the round ears down to the open mouth.' },
    { part: 'Name', label: 'Granisle, B.C.', words: 'Wide brown letters follow the rim most of the way round.' }
  ],
  links: [{ label: 'Granisle identity', to: { view: 'gallery', logos: 'collected-municipality-granisle' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const bear = k.traced(ID, 'bear')
    return [
      k.layer('Ground', k.c(150, 150, 151, YELLOW)),
      k.layer('Bear', k.p(bear, k.metal, k.metal, 5), k.p(bear, BROWN),
        k.l('M133 87Q142 85 153 90M126 128L130 119Q150 107 176 116M105 106Q104 122 92 134Q84 148 82 166Q80 186 88 200L95 204H104L108 230L99 233M193 102Q200 126 212 146L219 156', k.metal, 2.200),
        k.l('M124 208Q138 222 144 234Q152 246 152 256M130 258L134 253L137 259M142 259L144 253L147 258M156 268L160 262L163 270M166 270L169 264L173 271M175 268L178 263', k.metal, 2)),
      k.layer('Face', k.l('M109 161Q98 152 98 144Q100 134 112 135Q121 139 128 140Q146 137 164 140Q178 133 192 133Q200 138 198 150Q190 168 194 180Q186 194 177 196Q172 212 160 213M109 161Q102 174 108 186Q112 200 124 208', k.metal, 2.200),
        k.l('M108 142L115 155L136 147L122 140M178 143Q178 150 186 147', k.metal, 1.800), k.e(133, 175, 6, 3.200, BROWN, k.metal, 2), k.e(167, 176, 6, 3.200, BROWN, k.metal, 2), k.c(133, 175, 1.500, k.metal), k.c(167, 176, 1.500, k.metal),
        k.l('M134 165Q139 163 143 167M162 167Q166 164 170 165M132 187Q131 197 122 195M140 198L143 203L149 201L156 197Q154 189 158 187Q164 192 167 202Q166 211 158 212Q154 206 155 200M149 206L151 212L148 217L154 218L155 211', k.metal, 1.900)),
      k.layer('Name', k.arcText('GRANISLE, B.C.', { cx: 150, cy: 150, r: 97, h: 28, at: 4, span: 255, font: 'arimo-700', fill: BROWN, stroke: BROWN, strokeWidth: 0.4 })),
      k.layer('Rim', k.c(150, 150, 147, 'none', k.metal, 6))
    ]
  }
}
