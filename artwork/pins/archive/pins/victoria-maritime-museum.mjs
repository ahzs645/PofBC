const ORANGE = '#dd742a'
const BLUE = '#1d1a8f'
const RED = '#6e1f16'
const WHITE = '#f1f0ec'

export default {
  id: 'victoria-maritime-museum',
  title: 'Maritime Museum of British Columbia', place: 'Victoria',
  topic: 'public',
  listings: ['900080330949'],
  kind: 'enamel', enamel: 'hard', metal: 'silver',
  size: [208, 300], mm: 19, sizeFrom: 'ruler', ground: ORANGE,
  cut: 'M104 299Q82 299 66 288L64 283Q24 270 1 240L1 235L20 219A101 101 0 0 1 41 84L17 30Q18 22 27 25L48 38L51 23L57 14Q62 9 67 16L80 17L89 23Q91 14 97 10Q98 1 104 1Q110 1 111 10Q117 14 119 23L128 17L141 16Q146 9 151 14L157 23L160 38L181 25Q190 22 191 30L167 84A101 101 0 0 1 188 219L207 235L207 240Q184 270 144 283L142 288Q126 299 104 299Z',
  blurb: 'A naval crown of sails sits over an anchor and a white cross.',
  about: ['The Maritime Museum of British Columbia gave its pin the look of a ship’s badge. The museum’s name runs round an orange ring, and its city fills the ribbon below.', 'Sails and ships’ sterns make up the crown on top, the kind that navies use.'],
  details: [
    { part: 'Crown', label: 'The naval crown', words: 'White sails and dark red panels rise from a curved silver band.' },
    { part: 'Anchor', label: 'The anchor', words: 'It stands on deep blue with a white cross laid over its shank.' },
    { part: 'Name', label: 'The ring', words: 'The Maritime Museum of British Columbia, all the way round.' },
    { part: 'Ribbon', label: 'Victoria, Canada', words: 'The ribbon tucks in behind the ring and comes to a point at each end.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  draw(k) {
    const M = k.metal
    const D = k.struck
    const both = (d, ...rest) => k.p(d, ...rest) + `<g transform="matrix(-1 0 0 1 208 0)">${k.p(d, ...rest)}</g>`
    const word = (s, o) => k.arcText(s, { cx: 104, cy: 163, font: 'arimo-700', fill: D, ...o })
    return [
      k.layer('Ground', k.p(this.cut, ORANGE)),
      k.layer('Crown', k.p('M41 84L17 30Q18 22 27 25L48 38L51 23L57 14Q62 9 67 16L80 17L89 23Q91 14 97 10Q98 1 104 1Q110 1 111 10Q117 14 119 23L128 17L141 16Q146 9 151 14L157 23L160 38L181 25Q190 22 191 30L167 84V96H41Z', M),
        both('M28 37Q46 42 48 62L46 71Q40 72 41 66Z', RED, D, 1.6), k.p('M104 14Q116 26 115 53H93Q92 26 104 14Z', RED, D, 1.6), both('M57 27Q62 21 76 22Q70 38 77 53Q66 54 60 59Q52 44 57 27Z', WHITE, D, 1.6),
        k.l('M82 20Q76 36 83 52M87 27Q83 40 87 52M126 20Q132 36 125 52M121 27Q125 40 121 52M46 77Q104 41 162 77', D, 2)),
      k.layer('Ribbon', k.p('M4 238L24 219Q55 262 104 262Q153 262 184 219L204 238Q170 284 104 284Q38 284 4 238Z', ORANGE, M, 5), k.p('M62 280Q104 288 146 280L142 288Q126 299 104 299Q82 299 66 288Z', M), k.l('M74 291Q104 296 134 291', D, 1.8),
        k.arcText('VICTORIA CANADA', { cx: 104, cy: 131, r: 146, h: 13.5, at: 180, span: 73, inside: true, font: 'arimo-700', fill: D })),
      k.layer('Ring', k.c(104, 163, 97.5, ORANGE, M, 6), k.c(104, 163, 69, BLUE, M, 5.5)),
      k.layer('Rim', k.p(this.cut, 'none', M, 7)),
      k.layer('Name', word('THE', { r: 76, h: 13, at: 270, span: 20 }), word('MARITIME', { r: 76, h: 13, at: 325, span: 66 }), word('MUSEUM', { r: 76, h: 13, at: 49, span: 58 }), word('OF', { r: 76, h: 13, at: 93, span: 11 }),
        word('BRITISH', { r: 89, h: 13, at: 215, span: 53, inside: true }), word('COLUMBIA', { r: 89, h: 13, at: 146, span: 63, inside: true }),
        [285.5, 9, 85, 101.5, 250, 183].map((a) => k.c(104 + 82.5 * Math.sin(a * Math.PI / 180), 163 - 82.5 * Math.cos(a * Math.PI / 180), 1.8, D))),
      k.layer('Anchor', k.c(104, 116, 12.5, 'none', M, 6), k.p('M66 129H82Q104 124 126 129H142Q147 134 142 139H126Q104 143 82 139H66Q61 134 66 129Z', M),
        k.p('M97 136H111V206Q134 202 142 194L134 190L152 178V209L147 203Q130 220 111 222L104 228L97 222Q78 220 61 203L56 209V178L74 190L66 194Q74 202 97 206Z', M),
        k.l('M68 134H140M104 128V138M61 184V200M147 184V200M78 212Q90 216 104 216Q118 216 130 212', D, 1.6),
        k.p('M80 146H88L95 150H113L120 146H128L132 160V186L126 200H82L76 186V160Z', M),
        [0, 90, 180, 270].map((turn) => k.p(k.shift('M99 167L87 152Q104 148 121 152L109 167Q104 170 99 167Z', { turn, about: [104, 174] }), WHITE)), k.c(104, 174, 3.4, D))
    ]
  }
}
