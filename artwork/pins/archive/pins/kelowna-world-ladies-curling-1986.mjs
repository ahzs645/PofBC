const RED = '#7d1a22'
const BLACK = '#1a1112'
const GREEN = '#17523a'
const WHITE = '#e6e6ea'

export default {
  id: 'kelowna-world-ladies-curling-1986',
  title: 'Pioneer World Ladies Curling Championship, Kelowna 1986',
  place: 'Kelowna',
  topic: 'games',
  listings: ['820425151330'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [235, 296.5], mm: 25, sizeFrom: 'usual', ground: RED, when: '1986',
  blurb: 'The world championship comes to apple country.',
  about: [
    'The best women curlers in the world met in Kelowna in 1986 for the Pioneer World Ladies Curling Championship. The pin is a dark red Okanagan apple, with the city’s name on the stem and Canada on the leaf.',
    'Under a black arch is a crowded little scene in white, red and a bold black check, all outlined in gold.'
  ],
  details: [
    { part: 'Stem', label: 'Kelowna', words: 'The stem bends flat to make a sign for the city’s name.' },
    { part: 'Leaf', label: 'Canada', words: 'The country climbs up one green leaf.' },
    { part: 'Arch', label: 'Pioneer World Ladies', words: 'Gold capitals ride round a black arch.' },
    { part: 'Championship', label: 'Curling Championship 1986', words: 'Three lines of gold letters finish the title on the red skin of the apple.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backing: { pattern: 'hammered', fitting: 'bare-post' }, backSeen: true,
  cut: 'M174 1Q177 -1 179 3C187 14 188 26 185 42C180 62 166 74 148 82C180 74 208 86 222 108C238 134 237 166 230 192C220 230 202 262 180 284C166 297 146 297 124 290C108 299 88 299 70 288C42 268 16 232 6 192C-2 160 -2 128 14 106C22 95 32 88 44 84L40 75L20 67Q14 64 14 44Q14 39 20 38C52 33 84 34 112 36Q117 37 117 42L120 56L127 52C132 30 158 20 174 1Z',
  draw(k) {
    const g = k.metal
    const l = (d, width = 2) => k.l(d, g, width)
    const word = { font: 'jost-700', fill: g }
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Apple', k.p('M100 97C76 80 36 84 18 108C0 134 4 172 14 200C26 238 50 270 74 284C92 294 108 292 124 284C144 292 162 292 176 280C202 256 218 224 226 190C234 158 230 128 214 108C196 86 160 80 134 94Q122 101 100 97Z', RED, g, 3)),
      k.layer('Stem', k.p('M18 43Q62 37 112 41L116 60L120 96H101L99 63C80 74 50 76 21 63Z', BLACK, g, 3), k.text('KELOWNA', { x: 67, y: 57, h: 11, w: 86, ...word })),
      k.layer('Leaf', k.p('M176 6C184 20 184 40 176 54C166 72 142 76 123 94C122 70 128 50 142 36C154 26 168 20 176 6Z', GREEN, g, 3), k.pathText('CANADA', { along: 'M137 82Q160 58 178 24', h: 10, w: 58, ...word })),
      k.layer('Scene', k.p('M60 217V190A62 64 0 0 1 184 190L198 200V214L194 226H176L172 218L160 228H150L146 214L130 216L84 218L82 230H72L76 217Z', WHITE, g, 3),
        k.p('M88 162C94 170 97 180 96 192C95 204 98 210 99 217H92Q84 206 88 190L82 178Z', '#a3232a', g, 2),
        k.p('M136 156L170 153L163 186L148 184Q138 184 130 192L128 182Z', BLACK, g, 2.400), l('M146 156L140 186M155 155L150 184M163 154L158 185M133 166H168M130 178L166 180', 2.400),
        l('M88 162C74 158 66 166 68 176Q68 184 74 186M90 161L130 181M78 186Q74 196 78 204M82 192L78 216M76 204H86M104 180C100 192 98 206 104 216M110 178H122M108 184L112 212M118 184L116 214M126 178L122 216M114 190Q120 194 124 190M106 198H120M132 192Q126 204 130 216', 1.800),
        k.p('M101 151Q110 143 122 145L116 153Q108 156 101 151Z', '#6b3a1c', g, 1.600), l('M128 144Q146 139 164 147M140 142Q146 134 164 135Q172 136 172 146L170 154M126 170Q134 162 140 162M166 180Q176 178 184 186M158 187Q160 194 152 196', 1.800),
        l('M156 198Q162 194 168 197T180 196T194 197M157 203Q163 199 169 202T181 201T196 203M158 208Q164 204 170 207T182 206M136 214Q134 204 144 206L150 216M154 210V226M172 212Q168 220 172 228M182 210Q178 218 186 224', 1.800)),
      k.layer('Arch', k.p('M34 190A88 90 0 0 1 210 190V207L198 204C190 196 186 180 178 160C166 136 146 126 122 126A62 66 0 0 0 60 192Q59 206 64 217L42 219Q34 206 34 190Z', BLACK, g, 3),
        k.arcText('PIONEER', { cx: 122, cy: 190, r: 70, h: 13, span: 62, at: -65, ...word }), k.arcText('WORLD', { cx: 122, cy: 190, r: 72, h: 13, span: 54, at: 0, ...word }), k.arcText('LADIES', { cx: 122, cy: 190, r: 73, h: 12, span: 56, at: 62, ...word })),
      k.layer('Championship', k.text('CURLING', { x: 106, y: 246, h: 12, w: 78, turn: -2, ...word }), k.text('CHAMPIONSHIP', { x: 127, y: 262, h: 12, w: 132, turn: -3, ...word }), k.text('1986', { x: 135, y: 279, h: 13, w: 48, turn: -2, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
