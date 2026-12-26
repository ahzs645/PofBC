const BLACK = '#26272a'
const WHITE = '#eef0f2'
const YELLOW = '#e3ca1c'
const ORANGE = '#e08a17'

export default {
  id: 'kamloops-north-shore-community-centre',
  title: 'North Shore Community Centre', place: 'Kamloops', topic: 'towns',
  listings: ['384952312410'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 242], mm: 21, sizeFrom: 'ruler', ground: BLACK, maker: 'Dapper S.A.P.',
  blurb: 'A five-petalled yellow flower for the community centre across the river.',
  about: [
    'Kamloops is split by its rivers, and the North Shore is a town in itself. Its community centre gave out this badge.',
    'A buttery yellow flower opens in the middle, with orange shadows where the petals fold and one green bead at its heart.'
  ],
  details: [
    { part: 'Flower', label: 'The flower', words: 'Five notched petals overlap in a slow turn.' },
    { part: 'Name', label: 'North Shore Community Centre', words: 'Fat white capitals run right round the black oval.' },
    { part: 'Ribbon', label: 'Kamloops, B.C.', words: 'A yellow ribbon with cut ends hangs off the bottom edge.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth', boxes: [{ x: 0, y: -0.3, w: 0.44, h: 0.2 }], text: [{ lines: ['DAPPER S.A.P.', '(250) 828-6669'], style: 'raised' }] }, backSeen: true,
  cut: 'M78 188A150 100 0 1 1 241 179.500L280 176L267 197L281 218L240 221V238L74 242V230L31 231L43 210L30 188Z',
  draw(k) {
    const petal = (d) => k.p(d, YELLOW, k.metal, 3)
    const around = (words, more) => k.arcText(words, { cx: 150, cy: 100, font: 'libre-franklin-800', fill: WHITE, stroke: k.metal, strokeWidth: 2.6, ...more })
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Name',
        around('NORTH SHORE', { r: 113, ry: 61, h: 21, at: -1, span: 150 }),
        around('COMMUNITY CENTRE', { r: 137, ry: 91, h: 18.500, at: 178, inside: true, span: 166 })),
      k.layer('Flower',
        petal('M78 90C78 74 88 62 102 62C114 62 120 72 120 82C124 92 132 98 144 100C134 104 116 104 104 110C98 114 94 120 90 121C82 114 86 104 78 90Z'),
        petal('M160 98C172 92 180 78 186 68C196 60 208 68 206 80C216 84 216 94 210 102C206 112 200 122 192 122C182 116 172 106 160 98Z'),
        petal('M122 62C120 50 130 42 140 46C148 38 164 40 170 50C178 60 174 76 162 86C156 92 148 94 138 90C128 84 122 74 122 62Z'),
        k.p('M168 48C178 60 176 78 158 90C168 76 170 62 168 48Z', ORANGE, k.metal, 2),
        petal('M94 132C98 120 116 114 146 112C152 122 148 140 142 152C142 162 132 164 126 160C116 164 106 158 106 150C96 146 92 140 94 132Z'),
        k.p('M94 122C104 110 122 104 142 106C126 110 108 114 98 124Z', ORANGE, k.metal, 2),
        petal('M150 110C168 106 184 114 190 126C200 134 196 146 188 150C184 160 172 160 164 156C152 152 148 130 150 110Z'),
        k.p('M143 116C136 134 140 158 158 166C166 168 172 166 176 162C158 160 148 140 146 116Z', ORANGE, k.metal, 2),
        k.p('M138 96C146 90 158 96 160 106C158 114 148 114 142 108C138 104 136 100 138 96Z', '#2f7a2c', k.metal, 2.500),
        [[128, 98], [134, 114], [166, 110], [162, 92], [142, 86], [152, 120]].map(([x, y]) => k.c(x, y, 1.700, k.metal))),
      k.layer('Ribbon',
        k.p('M33 190L91 187V205H76V228L33 229L45 210Z', YELLOW, k.metal, 3), k.p('M91 187V205H76Z', YELLOW, k.metal, 3),
        k.p('M219 182L277 178L264 197L278 216L236 218L234 200Z', YELLOW, k.metal, 3), k.p('M219 182V198L234 200Z', YELLOW, k.metal, 3),
        k.p('M76 206L236 200L238 236L78 240Z', YELLOW, k.metal, 4),
        k.rot(-2, 156, 220, k.text('KAMLOOPS, B.C.', { x: 157, y: 228, h: 15, w: 148, font: 'arimo-400', fill: k.struck, stroke: k.struck, strokeWidth: 1.2 }))),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
