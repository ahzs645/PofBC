const BLUE = '#1b4fb5'
const WHITE = '#efe9e0'
const RED = '#e2321f'
const BARK = '#9a5a26'

export default {
  id: 'kamloops-mayor-dogwood',
  title: 'The Mayor of Kamloops', place: 'Kamloops', topic: 'towns',
  listings: ['195150649447'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [213, 300], mm: 19, sizeFrom: 'ruler', ground: BLUE, maker: 'Spectrum',
  blurb: 'Dogwood branches frame the city’s OK, on a pin from the mayor’s own office.',
  about: [
    'One word sets this pin apart from the rest. It says Mayor, so it is the kind that comes with a handshake.',
    'A dogwood trunk climbs the left side and breaks into two white flowers at the top. They spill past the frame, and the gold edge follows them.'
  ],
  details: [
    { part: 'Dogwood', label: 'The dogwood', words: 'Two blooms of British Columbia’s flower, one facing you and one turned aside.' },
    { part: 'Branch', label: 'The branch', words: 'Bark in raised gold runs up the edge of the pin, with bare twigs reaching in over the blue.' },
    { part: 'OK', label: 'OK', words: 'The O is a heart and the arc above is the crease of a cowboy hat. The city’s Heart of the West pin has the same sign.' },
    { part: 'Mayor', label: 'Mayor, Kamloops, B.C.', words: 'Plain gold capitals under the panel.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'lettered', repeat: 'SPECTRUM (604) 682-6151' }, backSeen: true,
  cut: 'M26 53Q26 50 29 50L76 47L80 18Q81 13 86 14Q104 17 118 11Q128 0 135 0Q144 1 152 13L160 28L190 27Q196 24 202 28Q207 40 208 48Q214 56 212.500 64Q206 80 204 92L198 98V293Q198 299.500 191 299.500H11Q7 299 8 293C14 278 20 268 19 250C18 236 16 222 15 214L2 207Q-1 203 2 199L15 190L20 186C21 160 24 130 30 108L32 90Z',
  draw(k) {
    const petal = (d) => k.p(d, WHITE, k.metal, 3)
    return [
      k.layer('Ground', k.p(this.cut, k.metal), k.p('M37 60H190V288H42L40 262L36 200L37 100Z', BLUE)),
      k.layer('Branch',
        k.p('M36 95L46 100L56 90C54 84 52 80 54 74L59 75L62 82C76 80 88 78 98 78V84C80 85 66 89 60 95C46 112 42 134 40 160L52 153L55 158L39 170C36 196 36 214 38 236C38 250 40 258 45 262L74 265L110 262L125 260V266L84 271L82 280L77 281L74 273L46 272C40 276 36 284 38 291H20C24 276 27 262 26 246L22 214L8 204L20 196L26 190C27 160 30 128 40 106Z', BARK, k.metal, 3.5)),
      k.layer('Panel', k.p(k.rect(114, 95, 0, 60, 106), k.metal), k.p(k.rect(110, 91, 0, 62, 108), '#c98a24')),
      k.layer('OK', k.p('M69 111C92 136 142 138 166 110C152 146 84 148 69 111Z', RED),
        k.l('M93 184C82 174 70 160 70 152C70 144 88 142 93 155C98 142 118 143 118 152C118 161 104 174 93 184ZM126 144V185M158 145L131 163M140 158L162 185', RED, 6)),
      k.layer('Mayor',
        k.text('MAYOR', { x: 112, y: 225, h: 10.500, w: 69, font: 'arimo-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.7 }),
        k.text('KAMLOOPS, B.C.', { x: 113, y: 248, h: 11, w: 141, font: 'arimo-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.7 })),
      k.layer('Dogwood',
        petal('M160 60C170 52 184 38 194 38C200 44 196 52 190 58C182 62 170 64 160 60Z'),
        petal('M176 60C186 52 198 48 201 54C203 60 198 68 190 68C182 68 178 66 176 60Z'),
        petal('M168 68C180 64 192 70 196 78C194 88 188 91 180 90C172 86 166 78 168 68Z'),
        petal('M150 60C156 64 162 70 164 76C168 82 172 88 170 90C160 92 148 86 143 82C142 72 144 64 150 60Z'),
        petal('M150 58C152 48 160 42 172 41C174 48 168 58 160 62Z'),
        petal('M112 48C108 40 108 24 118 18C126 16 132 10 138 14C146 20 148 34 142 42C134 48 122 50 112 48Z'),
        petal('M110 48C98 46 88 42 87 26C96 22 104 26 109 24C108 34 108 42 114 48Z'),
        petal('M114 52C106 66 106 74 92 74C84 72 78 66 78 62C84 58 80 50 84 47C94 46 106 46 114 52Z'),
        petal('M124 52C136 50 150 54 152 66C152 76 144 72 140 80C130 74 116 66 118 58Z'),
        petal('M112 58C120 62 122 72 130 78C124 82 112 84 108 90C102 84 100 72 106 64Z'),
        petal('M126 48C134 44 142 38 152 38C158 44 152 50 154 60C144 56 134 54 126 48Z'),
        k.repeat(7, (i) => k.c(118 + 6 * Math.sin(i * 0.9), 50 + 6 * Math.cos(i * 0.9), 2.200, k.struck)), k.c(118, 50, 2.500, k.struck),
        k.repeat(5, (i) => k.c(174 + 5 * Math.sin(i * 1.26), 61 + 4 * Math.cos(i * 1.26), 2, k.struck))),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
