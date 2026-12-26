const GOLD = '#b98d38'
const DARK = '#14281f'

export default {
  id: 'kamloops-centennial-crest-1993',
  title: 'City of Kamloops, 1893 to 1993', place: 'Kamloops', topic: 'towns',
  listings: ['325231720687'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 300], mm: 17, sizeFrom: 'ruler', ground: GOLD, when: '1993', maker: 'Dapper Sports',
  blurb: 'The city’s arms in one dark ink on gold, for a hundredth birthday.',
  about: [
    'For its centennial Kamloops put its coat of arms on a gold button hardly wider than a thumbnail.',
    'The motto under the shield is Salus et Opes, Latin for health and wealth. In 1893 that was a fair promise for a town with clean dry air and grass all round it.'
  ],
  details: [
    { part: 'Arms', label: 'The coat of arms', words: 'A shield with a cross, beavers and leaping fish hangs below a helmet, a mural crown and a pair of wings.' },
    { part: 'Motto', label: 'Salus et Opes', words: 'Health and wealth, in tiny letters that follow the ring.' },
    { part: 'Ring', label: 'City of Kamloops', words: 'The city’s name arches over the top, and its first hundred years fill the bottom.' }
  ],
  links: [
    { label: 'Kamloops, arms flag', to: { view: 'flags', flag: 'commons-flag-of-kamloops-canada' } },
    { label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }
  ],
  backing: { pattern: 'brushed', text: [{ lines: ['DAPPER', 'SPORTS', '(604) 828-6669', 'TAIWAN'], x: 0, y: -0.26, style: 'printed' }] }, backSeen: true,
  draw(k) {
    const line = (d, w = 1.6, ink = DARK) => k.l(d, ink, w)
    const beaver = (x, y) => k.move(x, y, k.p('M0 6C2 1 8 0 11 2C13 0 16 1 17 4C16 6 14 6 13 7H3L-4 8L-5 5Z', DARK))
    const fish = (x, y, turn) => k.move(x, y, k.rot(turn, 0, 0, k.p('M0 -11C4 -6 4 4 1 9L4 13H-4L-1 9C-4 4 -4 -6 0 -11Z', GOLD)))
    // One side of the mantling; the other is its mirror image.
    const mantling = [
      k.p('M128 121C112 122 100 118 96 106C92 96 96 90 102 90C106 86 118 86 123 95L118 98L124 108L114 102L108 95C102 98 102 106 108 112C114 118 124 118 134 119Z', DARK),
      k.p('M93 118L100 124L108 126V134L102 141L96 144L95 137L88 135L87 142L82 138L86 130L95 128Z', DARK),
      k.p('M126 127C104 136 92 150 92 168C92 178 96 184 98 194L103 186C108 190 112 194 118 196L112 180C104 170 104 156 118 142Z', DARK),
      k.p('M105 196L118 198L113 210L106 213L109 203Z', DARK),
      line('M100 176C98 162 102 152 114 142M106 184C104 176 106 170 108 164', 1.5, GOLD)
    ].join('')
    return [
      k.layer('Ground', k.p('M0 0H300V300H0Z', GOLD)),
      k.layer('Ring', k.c(150, 150, 123, 'none', DARK, 30),
        k.arcText('CITY OF KAMLOOPS', { cx: 150, cy: 150, r: 115, h: 17, at: 0, span: 150, font: 'arimo-700', fill: GOLD }),
        k.arcText('1893-1993', { cx: 150, cy: 150, r: 132, h: 18, at: 180, inside: true, span: 92, font: 'arimo-700', fill: GOLD })),
      k.layer('Arms',
        mantling, k.move(300, 0, mantling, -1, 1),
        k.p('M143 48C146 54 150 60 151 76C156 66 164 58 174 53C176 64 172 74 168 84L160 94H143C138 86 141 80 143 74C140 66 141 56 143 48Z', DARK),
        line('M146 60C148 68 149 76 149 86M169 62C163 70 158 76 156 88M171 72L160 88', 1.500, GOLD), k.c(151, 86, 5.500, 'none', GOLD, 1.500),
        k.p('M132 100V95H138V98H144V95H156V98H162V95H168V100L166 117H134Z', DARK), line('M135 105H165M136 111H164M142 100V105M150 100V105M158 100V105M146 105V111M154 105V111', 1.200, GOLD),
        k.p('M132 119H166C174 126 178 136 178 146H122C122 134 126 124 132 119Z', DARK), line('M128 142C130 132 136 126 146 124M150 124L160 144M156 124L168 142M164 126L173 140', 1.500, GOLD),
        k.p('M112 146H188V184C188 206 168 220 150 230C132 220 112 206 112 184Z', DARK),
        k.p('M115 149H145V161H115ZM155 149H185V161H155ZM115 167H145V175H115ZM155 167H185V175H155Z', GOLD),
        beaver(124, 151), beaver(163, 151), beaver(124, 166.500), beaver(163, 166.500),
        k.p('M115 178.500C119 186 121 192 126 198L139 204C132 194 126 186 122 178.500ZM185 178.500C181 186 179 192 174 198L161 204C168 194 174 186 178 178.500ZM134 178.500H166L150 193ZM127 202C132 210 138 214 144 219V210ZM173 202C168 210 162 214 156 219V210Z', GOLD),
        fish(131, 189, -42), fish(169, 189, 42), fish(150, 211, 0),
        [[143, 183], [150, 187], [157, 183], [119, 185], [181, 185], [135, 209], [165, 209]].map(([x, y]) => line(`M${x} ${y - 2}V${y + 2}`, 1.600))),
      k.layer('Motto', k.arcText('SALUS ET OPES', { cx: 150, cy: 150, r: 102, h: 8, at: 180, inside: true, span: 54, font: 'arimo-400', fill: DARK })),
      k.layer('Rim', k.c(150, 150, 146, 'none', k.metal, 8))
    ]
  }
}
