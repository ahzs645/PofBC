const BLACK = '#2a2520'
const RED = '#821f23'
const both = (d) => [d, d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${+(260 - x).toFixed(2)} ${y}`)]

export default {
  id: 'maple-ridge-fire-department',
  title: 'Maple Ridge Fire Department', place: 'Maple Ridge', topic: 'towns',
  listings: ['840218439809'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [260, 300], mm: 21, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'A mountain and a winding river on a firefighter’s badge.',
  about: [
    'The middle of this fire department pin is a landscape. A peak with trees on its slope stands over two bands of river, bare brass on dark red.',
    'Round it goes the flared cross that firefighters wear, with a hydrant on one side and a ladder on the other. The department’s name hangs below on a double scroll.'
  ],
  details: [
    { part: 'View', label: 'Mountain and river', words: 'A jagged ridge, a stand of trees and two winding streams fill the red disc.' },
    { part: 'Hydrant', label: 'The hydrant', words: 'A little fire hydrant fills the left arm.' },
    { part: 'Ladder', label: 'The ladder', words: 'A ladder and a pike pole stand in the right arm.' },
    { part: 'Scroll', label: 'Maple Ridge Fire Department', words: 'Two curved bands carry the name, one tucked behind the other.' }
  ],
  links: [{ label: 'Maple Ridge identity', to: { view: 'gallery', logos: 'collected-municipality-maple-ridge' } }],
  backing: { pattern: 'hammered', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M130 0Q150 1 165 8Q182 14 198 11Q208 11 209 21L208 30L216 28Q229 26 230 38Q230 52 235 66Q243 84 246 104Q243 128 237 142Q233 158 234 174Q232 187 222 190L213 194L214 203L230 208Q236 210 240 215L258 233Q262 237 258 242Q206 300 130 300Q54 300 2 242Q-2 237 2 233L20 215Q24 210 30 208L46 203L47 194L38 190Q28 187 26 174Q27 158 23 142Q17 128 14 104Q17 84 25 66Q30 52 30 38Q31 26 44 28L52 30L51 21Q52 11 62 11Q78 14 95 8Q110 1 130 0Z',
  draw(k) {
    const M = k.metal
    const words = { fill: M, stroke: M, strokeWidth: 0.900, font: 'arimo-700' }
    const top = 'M130 0Q150 1 165 8Q182 14 198 11Q208 11 209 21L208 30L216 28Q229 26 230 38Q230 52 235 66Q243 84 246 104Q243 128 237 142Q233 158 234 174Q232 187 222 190L208 197Q184 196 162 207Q146 215 130 215Q114 215 98 207Q76 196 52 197L38 190Q28 187 26 174Q27 158 23 142Q17 128 14 104Q17 84 25 66Q30 52 30 38Q31 26 44 28L52 30L51 21Q52 11 62 11Q78 14 95 8Q110 1 130 0Z'
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Scroll', k.p('M20 214L6 237Q58 288 130 289Q202 288 254 237L240 214L222 222Q184 260 130 261Q76 260 38 222Z', BLACK, M, 2.600),
        k.p('M44 206Q74 203 96 214Q114 223 130 223Q146 223 164 214Q186 203 216 206L224 221Q182 257 130 258Q78 257 36 221Z', BLACK, RED, 4.500), k.p('M46 208Q74 205 95 216Q114 225 130 225Q146 225 165 216Q186 205 214 208L221 221Q180 254.500 130 255Q80 254.500 39 221Z', BLACK, M, 2.200),
        k.pathText('MAPLE RIDGE', { along: 'M51 226Q86 247.500 130 248Q174 247.500 209 226', h: 15.500, w: 150, ...words }), k.pathText('FIRE DEPARTMENT', { along: 'M22 237Q70 282 130 282.500Q190 282 238 237', h: 13.500, w: 206, ...words })),
      k.layer('Cross', k.p(top, BLACK, M, 9), k.l([...both('M56 17L91 56'), ...both('M39 36L78 72'), ...both('M37 176L78 140'), ...both('M52 194L88 156')].join(''), M, 6.500),
        k.pathText('FIRE', { along: 'M96 37Q130 33 164 37', h: 17, w: 54, ...words }), k.pathText('RESCUE', { along: 'M74 180Q102 196 130 196Q158 196 186 180', h: 18.500, w: 98, ...words })),
      k.layer('View', k.c(130, 104, 63, RED, M, 6), k.p('M69 114Q98 95 118 95Q138 100 154 110Q172 116 191 107L190 119Q170 125 152 119Q132 107 116 106.500Q98 108 71 126ZM74 134Q98 119 118 119Q146 129 164 130Q176 130 187 126L182 139Q160 142 140 137Q120 130 108 131Q92 134 80 144Z', M),
        k.l('M96 97L128 80L141 67L147 70L151 81L155 73L163 70L169 76L177 76', M, 3.200), k.p('M127 86Q132 84 137 87L149 89Q152 95 149 101Q143 101 141 96Q135 98 133 93Q128 92 127 86ZM157 86Q161 82 165 85Q168 92 164 97L161 103L158 97Q155 92 157 86ZM171 88Q175 84 179 88Q181 95 178 102L175 109L172 101Q168 95 171 88Z', M)),
      k.layer('Hydrant', k.p('M46 70L50 74L56 82V87H37V82L43 74ZM38 90H55V124H38ZM33 127H60V132H33ZM30 95H36V103H30ZM57 94H60V101H57Z', M), k.l('M42.500 92V123M46.500 92V123M50.500 92V123', k.struck, 1.500)),
      k.layer('Ladder', k.l('M204 72V133M213 72V133M204 79H213M204 87H213M204 95H213M204 103H213M204 111H213M204 119H213M204 127H213', M, 2.600), k.l('M196 128L219 80M215 76Q222 74 223 81', M, 2.400)),
      k.layer('Rim', k.p(this.cut, 'none', M, 8))
    ]
  }
}
