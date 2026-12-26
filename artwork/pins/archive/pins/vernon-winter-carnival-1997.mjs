const [WHITE, INK, PURPLE, BOX] = ['#f6f4ef', '#191720', '#3a2673', '#45406a']
const [GREY, PALE, SHADE] = ['#a9a7a5', '#d2d0cd', '#4c4a48']
const [YELLOW, RED, BLUE, BROWN, LILAC] = ['#f7e52c', '#e2492f', '#1592e4', '#b8784f', '#dccbf0']
const ID = 'vernon-winter-carnival-1997'

export default {
  id: ID,
  title: 'Vernon Winter Carnival 1997',
  place: 'Vernon',
  topic: 'festivals',
  listings: ['115579800753'],
  kind: 'brooch',
  size: [191, 300], mm: 35, sizeFrom: 'ruler', ground: WHITE, when: 'February 7 to 16, 1997', maker: 'Gold Leaf Imprinters Ltd.',
  blurb: 'Jopo the clown springs out of a jack-in-the-box with a crank you want to turn.',
  about: [
    'In 1997 Jopo, the clown of the Vernon Winter Carnival, came as a jack-in-the-box. The lid is thrown back, his mitts are out, and the carnival’s name takes up the front of the box.',
    'The box is drawn from the corner, so there is room on the side for a snowflake and for the blue crank with its red handle.'
  ],
  details: [
    { part: 'Jopo', label: 'Jopo', words: 'Yellow hair, round red cheeks and a grin that takes up half his face.' },
    { part: 'Suit', label: 'The suit', words: 'Purple and white diamonds, striped cuffs and a floppy grey ruff.' },
    { part: 'Crank', label: 'The crank', words: 'The blue arm sticks out past the box, and the pin is cut to follow it.' },
    { part: 'Box', label: 'The box', words: 'The carnival’s name and dates are on the front, and a snowflake is on the side.' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }],
  backSeen: true,
  cut: 'M84 0Q104 1 118 16Q133 24 138 40Q141 48 140 57Q146 52 158 50.500Q168 53 178 51.500Q187 54 191 66V78Q188 86 176 98Q164 106 153 118.500Q160 122 184 129Q187 132 185 136L158 177Q165 181 165.500 192L161 230Q172 231 179 240Q183 250 178 260Q172 270 156 270L103 299.500Q99 300 95 298L2 262Q-1.500 259 1 254Q8 248 20 242L23.500 178Q23 165 33 164Q44 166 47.500 162V148Q47 132 40 127Q34 123 20 121Q10 117 1 110Q-1 100 0 74Q6 66 13 67Q22 68 30 74Q38 76 40 72Q39 54 45 38Q50 20 60 9Q70 0 84 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const part = (d, fill, width = 0.800) => k.p(d, fill, INK, width)
    const flake = Array.from({ length: 6 }, (_, i) => k.shift('M0 0V-13.500M-4.500 -12.500L0 -8L4.500 -12.500', { x: 117.500, y: 244, turn: 60 * i, sx: 0.950 })).join('')
    // The front of the box is seen at an angle: words lean with it.
    const front = (words, x, y, w, h, font) => `<g transform="matrix(1 .3 -.1 1 ${x} ${y})">${k.text(words, { x: 0, y: 0, h, w, font, fill: WHITE })}</g>`
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Lid', part('M137.500 137L166 144.500L163 151L134 191Z', BOX)),
      k.layer('Suit',
        k.p('M61 128Q64 140 61 152L52 175L104 193H134Q142 172 141.500 152Q140 130 133.500 117L150 108L157 100L154 78L137 80L128 104H52Q46 94 36 90L36 104L48 117L57 122Z', WHITE), k.l('M61 126Q63 140 61 152M38 87Q46 85 53 86.500M136 79Q142 76.500 147 77M133.500 118Q142 136 141.500 158L134 191', INK, 0.700),
        t('purple', PURPLE), k.l('M27.500 80.500Q30 85 30 91Q34 95 32.500 99Q33 105 27 105.500Q24 108.500 20 107.500M154 73Q149 78 150.500 84Q155 91 160 92Q164 97 169 97', LILAC, 1.200)),
      k.layer('Mitts',
        part('M2 85Q6 83 20 85L18 78Q20 75 23.500 78.500Q27 86 31 92Q32 100 28 103Q20 105 12 102Q0 97 0.800 90Q0.800 87 2 85Z', '#cfc9c4'), part('M160 73L168 70Q178 66 180.500 68Q184 75 182 80Q180 85 170 88.500L164 92Q156 88 151.500 78.500Q154 74 156.500 67Q159 62.500 161.500 66Q162 70 160 73Z', '#cfc9c4')),
      k.layer('Ruff',
        part('M116 100Q122 96 128 100L130 107L116 105Z', SHADE), part('M73 118Q75 114 79 117L82 130L76 124ZM92 116Q98 110 104 117L107 122L92 118Z', SHADE), part('M134 92Q136 89 140 91L137 98Z', SHADE),
        part('M131 72Q135 80 141 84Q143 88 140 90.500Q134 90 134 93Q138 101 136 105Q132 109 127 105Q124 98 118 100Q114 102 116 106Q121 119 117.500 123Q111 127 105.500 122Q104 113 97 112.500Q92 113 92.500 118Q95 130 92.500 133.500Q86 138 80 134Q77 122 76 116Q74 116 73 121Q68 125 64 121Q62 110 57.500 108.500Q50 111 51.500 105Q54 97 49 93Q48 89 53 86Q55 80 58 76Z', GREY),
        k.p('M71 96L57 107Q62 108 63 113L76 99ZM93 103L98 112L104 116L101 102ZM56 82L55 88L64 90Z', PALE)),
      k.layer('Jopo', k.p('M69 40Q62 52 62 74Q66 90 76 97L84 108L98 98L103 80L104 60L100 46L84 36Z', WHITE), t('yellow', YELLOW), t('red', RED), t('ink', INK), k.l('M105 75L110 74L106 79L112 77M121 67L120 72L126 67L125 74M107 89L106 93L112 90L111 96M100 35L109 34L101 41L108 43L103 40M75 24L79 23L76 28', INK, 1), k.l('M64.500 37Q55 55 55.500 72Q56 84 63 92', INK, 1)),
      k.layer('Box',
        k.p('M34.500 174.500H53L104 192H134L149 196.500L140 257L97 271L26 246Z', BOX, INK, 0.900), k.l('M106 192V198L149 197.500M105.500 194L97 271M35 175.500L104 196', INK, 0.700),
        part('M26 246L97 271L139.500 254L141.500 260L142.500 264L97 286L15 257L22 253L21 250Z', BROWN), k.p('M15 257L97 286L142.500 264.500L142 267L97 290L14 260Z', PURPLE), k.l('M22 253L97 277L141.500 258.500M21 255L97 280L142 261.500M97 271V286', INK, 0.700),
        k.l(flake, INK, 4.200), k.l(flake, WHITE, 2.300)),
      k.layer('Lettering',
        front('VERNON', 69.500, 206, 53, 14.500, 'arimo-700'), front('WINTER', 68, 221, 50, 14, 'arimo-700'), front('CARNIVAL', 64, 236, 63, 14.500, 'arimo-700'), front('Feb. 7-16 1997', 61.500, 251.500, 68, 9, 'arimo-700')),
      k.layer('Crank',
        k.p(k.ellipse(121.500, 220, 3, 8.500), INK), part('M142 224L148 226L144 240L142 253L138.500 252Q138 244 140 238Z', BLUE), part('M121 217L139 221V227L120.500 221.500Z', BLUE), part('M138 220L144 218.500Q149.500 219 149.500 226Q149 232 143.500 232L138.500 229Q136.500 225 138 220Z', BLUE), k.p(k.ellipse(146, 225.500, 2.200, 3.600), INK),
        part('M141 246Q148 244 160 247.500Q168 252 166 259Q163 264 156 260.500L142 251Z', RED))
    ]
  }
}
