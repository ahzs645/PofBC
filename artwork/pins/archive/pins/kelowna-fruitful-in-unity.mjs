const BLUE = '#23308f'
const YELLOW = '#e59a1f'
const WHITE = '#ecdfdf'

export default {
  id: 'kelowna-fruitful-in-unity',
  title: 'Kelowna, Fruitful in Unity', place: 'Kelowna', topic: 'towns',
  listings: ['267211427401'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [260, 300], mm: 22, sizeFrom: 'usual', ground: '#c3c8cc',
  blurb: 'The city’s arms, pierced right through, with a bear and a lake serpent.',
  about: [
    'Kelowna’s coat of arms has two unusual supporters. A bear stands on the left, for the city’s name, and a sea horse rears on the right as a nod to Ogopogo.',
    'The badge is cut away between the animals and the shield, so daylight comes through. An apple tree grows out of the helmet on top.',
    'Fruitful in Unity is the city’s motto, and the two apples on the shield bear it out.'
  ],
  details: [
    { part: 'Shield', label: 'The shield', words: 'Two golden apples, three white peaks and the waves of Okanagan Lake, all in enamel.' },
    { part: 'Bear', label: 'The bear', words: 'It stands with one arm on the shield, its back making the left edge of the badge.' },
    { part: 'Sea horse', label: 'The sea horse', words: 'Half horse, half fish, with a scaled tail curled beneath it.' },
    { part: 'Words', label: 'Motto and name', words: 'Two blue bands carry Fruitful in Unity and Kelowna, B.C. in plain raised capitals.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backing: { pattern: 'smooth', fitting: 'screw-nut' },
  post: { x: 0.02, y: 0 },
  cut: 'M103 18C104 10 114 4 126 4Q140 -3 156 4C168 6 180 14 181 24C182 34 176 42 170 46V53L178 58L186 50L194 57L212 50L232 48C234 58 226 70 216 78L232 82C244 88 250 100 249 112C254 122 252 130 260 132V192L255 196L254 216H258L259 224L254 233L260 244L255 253L260 264V292L254 300H4L0 292V266L6 254L0 245L6 235L1 225L4 216H22L24 200C14 196 10 186 13 174C18 158 26 144 32 128C38 122 38 112 38 102C40 88 46 78 54 70L45 48L66 50L84 55L90 46L104 55L113 48L112 42C106 36 102 28 103 18Z',
  // Clear of metal between each animal and the shield.
  openings: [
    'M83 146L93 156C96 172 104 188 114 202V213H69C72 200 70 184 73 168Z',
    'M172 189L184 186L189 164L200 156L209 171C202 180 200 192 204 206L207 213H160V205Q168 200 172 189Z'
  ],
  draw(k) {
    const line = (d, w = 3) => k.l(d, k.struck, w)
    const apple = (x) => k.p(`M${x} 117Q${x + 7} 113 ${x + 11} 118C${x + 14} 127 ${x + 6} 135 ${x} 135C${x - 6} 135 ${x - 14} 127 ${x - 11} 118Q${x - 7} 113 ${x} 117Z`, YELLOW, k.metal, 4)
    const peak = (x) => k.p(`M${x} 139L${x + 10} 164Q${x} 167 ${x - 10} 164Z`, WHITE, k.metal, 4)
    const wave = (y, x, w, deep, fill) => k.p(`M${x} ${y + 3}Q${x + w * 0.25} ${y - 4} ${x + w / 2} ${y + 2}T${x + w} ${y + 1}L${x + w - deep * 0.6} ${y + deep}Q${x + w * 0.75} ${y + deep - 5} ${x + w / 2} ${y + deep + 1}T${x + deep * 0.6} ${y + deep}Z`, fill)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Crest',
        k.p('M107 24C118 32 128 32 135 32V47H118C112 40 108 34 107 24ZM178 22C172 32 158 32 147 32L149 48H166C174 42 178 32 178 22Z', k.struck),
        [[122, 14], [132, 9], [143, 8], [154, 10], [166, 14], [127, 23], [140, 18], [152, 22], [166, 24]].map(([x, y]) => k.c(x, y, 3, 'none', k.struck, 1.800)), line('M136 32V48M147 32V48M113 58Q140 62 170 58')),
      k.layer('Mantling',
        k.p('M118 66Q140 60 166 66L160 70Q140 66 122 70Z', k.struck),
        line('M52 52Q74 58 86 72T112 84M62 62Q76 70 84 80M92 52Q96 66 110 76M104 58Q106 68 114 72M88 92Q104 92 118 98M94 84Q108 86 120 92M228 54Q206 58 196 72T170 84M218 66Q206 72 198 80M186 56Q182 66 174 76M192 90Q178 92 164 98M190 82Q176 86 162 92'),
        line('M126 74C122 84 126 92 134 97M156 74C160 84 156 92 148 97M134 76Q142 72 150 76M136 84H148')),
      k.layer('Bear', k.c(62, 80, 2.500, k.struck), k.e(75, 87, 3.500, 2.500, k.struck),
        line('M58 72Q70 70 76 80Q80 90 72 94Q62 94 54 90M48 92Q56 104 76 108L96 104M40 124Q56 126 78 140M78 110L84 118L96 118M30 166Q48 158 54 164T48 184M60 162Q56 188 66 212M36 196Q40 206 38 214M44 194V214M24 192Q30 194 36 190')),
      k.layer('Sea horse', k.c(218, 97, 2.500, k.struck),
        line('M202 104Q214 92 232 90M206 100Q216 104 228 96M204 124Q220 110 238 108M186 142Q204 134 218 138M190 152Q206 142 220 144M240 98Q246 104 244 112M242 118H250M240 126H250M238 136H250M240 146H252M242 156H254M244 166H254M246 176H256M246 186H256M210 172Q222 168 226 180T214 204M208 184Q216 182 218 190M208 196Q216 194 218 202M226 194Q236 198 234 210M238 190V212')),
      k.layer('Shield', k.p('M95 102H128L135 107L142 102H182C188 110 184 130 180 150C176 180 160 200 137 212C114 200 98 180 95 150Z', k.metal),
        k.p('M100 108H178V132C178 150 174 162 170 170H104C100 160 100 146 100 132Z', BLUE),
        k.p('M100 164Q137 158 173 164L170 180H104Z', k.metal), k.l('M137 108V140M118 136L108 164M126 136L137 156M156 136L146 160M164 136L172 158', k.metal, 4),
        apple(122), apple(155), peak(109), peak(137), peak(164),
        wave(166, 102, 70, 8, BLUE), wave(177, 107, 60, 9, YELLOW), wave(189, 114, 46, 7, BLUE), k.p('M121 198Q137 202 153 198Q146 206 137 210Q128 206 121 198Z', YELLOW)),
      k.layer('Words',
        k.p('M120 226L124 216H150L154 226H238Q242 236 236 253H26Q22 240 28 226Z', BLUE, k.metal, 4), k.p('M20 259H242Q254 266 256 290H4Q6 266 20 259Z', BLUE, k.metal, 4),
        k.text('FRUITFUL IN UNITY', { x: 131, y: 247.500, h: 17, w: 196, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 1.6 }),
        k.text('KELOWNA . B.C.', { x: 130, y: 285, h: 18, w: 214, font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 1.6 }),
        line('M8 226Q18 224 16 232T8 240M252 226Q242 224 244 232T252 240M8 248Q16 244 16 252M252 248Q244 244 244 252')),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 4), (this.openings).map((d) => k.p(d, 'none', k.metal, 4)))
    ]
  }
}
