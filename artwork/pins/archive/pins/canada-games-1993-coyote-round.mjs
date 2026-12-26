const BLUE = '#1f379a'
const GREY = '#8d8a8a'
const PALE = '#d9dce3'
const RED = '#b32c2f'
const INK = '#17181c'

export default {
  id: 'canada-games-1993-coyote-round',
  title: 'The Kamloops 1993 coyote',
  place: 'Kamloops',
  topic: 'games',
  listings: ['276737594116'], lot: true,
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 22, sizeFrom: 'usual', ground: BLUE, when: '1993',
  blurb: 'A laughing coyote, the mascot of the 1993 Canada Games.',
  about: [
    'The coyote mascot of the 1993 Canada Games laughs out of a gold disc, ears up and nose in the air.',
    'The Games are named round it in both official languages, with Kamloops 1993 in red under its chin.'
  ],
  details: [
    { part: 'Coyote', label: 'The coyote', words: 'It has shaggy grey cheeks, a pale muzzle, a round black nose and a blue collar.' },
    { part: 'Kamloops 1993', label: 'Kamloops 1993', words: 'The host city and the year curve under the collar in red.' },
    { part: 'Ring', label: 'Jeux du Canada, Canada Games', words: 'French runs over the top of the blue ring and English along the bottom.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth' }, backSeen: false,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const at = (d, fill, width = 2.600) => k.p(d, fill, g, width)
    const word = { cx: 150, cy: 150, h: 22, font: 'arimo-700', fill: g }
    const eye = (x, y) => k.p(k.ellipse(x, y, 7.500, 9), PALE, g, 2) + k.c(x, y + 1, 5, INK) + k.c(x + 1, y - 1, 1.600, '#ffffff')
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Disc', k.c(150, 150, 92, g)),
      k.layer('Coyote',
        k.l('M103 172L122 169M190 173L206 180', INK, 2.600),
        at('M124 169C124 218 184 224 186 172L178 172C176 206 134 204 135 169Z', BLUE),
        at('M135 164V174C136 206 176 206 178 170L180 160Z', GREY),
        at('M88 102Q112 106 128 102Q136 100 138 94Q134 78 142 68Q150 76 151 88L160 82L163 90L172 90Q184 82 198 74Q198 90 186 100Q196 112 216 112L232 118Q222 124 232 134Q220 138 228 146Q212 146 214 156Q206 156 208 164Q194 166 184 166L150 168Q124 170 112 156L116 150Q98 152 92 146L102 142Q88 134 84 118L96 118Q88 112 88 102Z', GREY),
        at('M116 134C128 134 134 128 140 120C146 112 158 112 166 114C178 118 184 126 192 122C198 126 194 136 188 142C186 156 176 166 162 166C152 166 146 162 146 156C134 156 120 148 116 134Z', PALE),
        at('M150 158Q164 152 172 144Q174 160 158 164Q152 164 150 158Z', RED, 2),
        k.l('M147 154Q168 150 182 134', g, 2.200),
        eye(155, 107), eye(175, 109),
        k.p(k.ellipse(108, 134, 9, 7.500), INK, g, 1.800), k.c(107, 132, 1.800, '#ffffff'),
        k.l('M141 76L142 92M190 82L180 96', g, 2.200)),
      k.layer('Kamloops 1993', k.arcText('KAMLOOPS 1993', { cx: 150, cy: 150, r: 85, h: 14, inside: true, span: 118, at: 177, font: 'arimo-700', fill: RED })),
      k.layer('Ring', k.c(150, 150, 92, 'none', g, 5), k.arcText('JEUX DU CANADA', { ...word, r: 105, span: 146, at: 4 }), k.arcText('CANADA GAMES', { ...word, r: 127, inside: true, span: 122 })),
      k.layer('Rim', k.p(this.cut, 'none', g, 22))
    ]
  }
}
