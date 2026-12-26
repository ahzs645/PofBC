const DARK = '#2b2320'

export default {
  id: 'parliament-buildings-100-years-1998',
  title: 'Parliament Buildings, 100 years', place: 'Victoria', topic: 'public',
  listings: ['168751769872'],
  kind: 'enamel', enamel: 'soft', metal: 'copper',
  size: [178, 300], mm: 18, sizeFrom: 'ruler', ground: DARK, when: '1998', maker: 'Great Canadian Mint',
  blurb: 'The great dome in Victoria, a hundred years old and copper all over.',
  about: [
    'The Parliament Buildings on Victoria’s Inner Harbour opened in 1898. This pin was made for their centenary, and its arched shape gives the central dome all the headroom it needs.',
    'Smooth copper stands out from a dark, pebbled ground. The figure on the very top is Captain George Vancouver, who stands there in gold on the real building.'
  ],
  details: [
    { part: 'Dome', label: 'The dome', words: 'The dome, its lantern and the standing figure are cut as one plain silhouette, lifted by a wave at the foot.' },
    { part: 'Years', label: '1898 and 1998', words: 'The opening year and the anniversary sit on either side of the lantern.' },
    { part: 'Hundred', label: '100 Years', words: 'The Y of Years throws a big loop back over the last zero.' },
    { part: 'Names', label: 'Parliament Buildings, British Columbia', words: 'Small rounded letters, with a rule between the two lines.' }
  ],
  links: [{ label: 'Legislative Assembly of British Columbia identity', to: { view: 'gallery', logos: 'collected-legislative-assembly' } }],
  backing: { pattern: 'brushed', fitting: 'butterfly-clutch', text: [{ lines: ['GREAT CANADIAN MINT', '(403)451-6863'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M0 90C0 38 38 0 89 0C140 0 178 38 178 90V295Q178 300 173 300H5Q0 300 0 295Z',
  draw(k) {
    const M = k.metal
    let seed = 11
    const next = () => (seed = seed * 16807 % 2147483647) / 2147483647
    let grain = ''
    for (let y = 8; y < 296; y += 6.500) for (let x = 6; x < 176; x += 7) grain += `M${(x + next() * 5).toFixed(1)} ${(y + next() * 5).toFixed(1)}l${(1 + next() * 2.500).toFixed(1)} ${(1 - next() * 2.500).toFixed(1)}`
    const set = (words, x, y, h, w, font = 'varela-round-400', strokeWidth = 0.900) => k.text(words, { x, y, h, w, font, fill: M, stroke: M, strokeWidth })
    return [
      k.layer('Ground', k.p(this.cut, DARK), k.l(grain, k.struck, 1.300)),
      k.layer('Dome', k.p('M15 191Q13 168 19 150Q26 133 40 120Q54 108 75 103L74 98L78 95L75 91L78 86V70L74 67V60L77 55Q79 45 87 41L87.500 37V27L84 24L86 19L82 15L84 12L87 14L86 9Q89 7 91 10L90.500 14L92.500 20L90.500 26V37L91 41Q99 45 101 55L104 60V67L100 70V86L103 91L100 95L104 98L103 103Q124 108 139 120Q153 133 160 150Q165 168 163 184Q150 190 136 191Q118 190 109 179Q103 172 101 165Q90 174 70 178Q40 183 15 191Z', M), k.p('M80.500 69H84.500V87H80.500ZM87 69H92V87H87ZM94.500 69H98V87H94.500Z', DARK),
        k.l('M16 204Q42 201 62 193Q78 187 92 192Q112 201 130 202Q148 202 162 196', M, 5)),
      k.layer('Years', set('1898', 34.500, 90, 13.500, 43, 'varela-round-400', 1.600), set('1998', 143, 90, 13.500, 43, 'varela-round-400', 1.600)),
      k.layer('Hundred', set('1', 17, 240, 25, undefined, 'varela-round-400', 2.200), k.e(35, 227.500, 6.500, 12, 'none', M, 4.800), k.e(59.500, 227.500, 6.500, 12, 'none', M, 4.800),
        k.l('M62 217Q64 204 76 200Q90 197 91 208Q91 220 80 228Q74 232 67 229M96 210Q90 224 91 232Q93 239 100 233Q108 224 113 210M113 210Q106 236 96 255Q90 264 87 258Q86 250 95 244Q104 239 112 234', M, 4),
        k.text('ears', { x: 136, y: 240, h: 24, w: 56, font: 'damion-400', fill: M, stroke: M, strokeWidth: 1.600 })),
      k.layer('Names', set('Parliament', 47.500, 257.500, 11.500, 72), set('Buildings', 136, 257.500, 11.500, 62), k.l('M16 267H163', M, 4.200), set('BRITISH COLUMBIA', 89, 286, 9.500, 152, 'varela-round-400', 0.900)),
      k.layer('Rim', k.p(this.cut, 'none', M, 9))
    ]
  }
}
