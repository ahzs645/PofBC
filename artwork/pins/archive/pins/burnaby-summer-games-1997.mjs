const SATIN = '#ecd495'

export default {
  id: 'burnaby-summer-games-1997',
  title: 'Burnaby B.C. Summer Games 1997',
  place: 'Burnaby',
  topic: 'games',
  listings: ['325998073278'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [205, 300], mm: 16, sizeFrom: 'ruler', ground: '#d6aa51', when: '1997', maker: 'Artiss, Regina',
  blurb: 'One big word, stacked and squeezed until it fills the pin.',
  about: [
    'For the 1997 B.C. Summer Games in Burnaby the pin became a poster. The word “Games” is piled into a tower where each letter changes size to fit its neighbours.',
    'There is no colour on it at all, only polished gold letters on frosted gold.'
  ],
  details: [
    { part: 'Games', label: 'The stack', words: 'A wide G sits on a wedge of an A. The M and a tiny E share one line, and a broad S holds everything up.' },
    { part: 'Burnaby', label: 'Burnaby', words: 'The host city climbs the left side in heavy capitals.' },
    { part: 'Year', label: '1997', words: 'The four numerals are frosted into a polished bar, spread from edge to edge.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Burnaby identity', to: { view: 'gallery', logos: 'collected-municipality-burnaby' } }
  ],
  backing: { pattern: 'stippled', text: [{ lines: ['ARTISS', 'REGINA', 'CANADA'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M3 0H202Q205 0 205 3V297Q205 300 202 300H3Q0 300 0 297V3Q0 0 3 0Z',
  draw(k) {
    const g = '#9a7228'
    const heavy = { fill: g, stroke: g }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Panel', k.p(k.rect(190, 286, 0, 7.500, 7), SATIN, g, 3)),
      k.layer('Summer Games', k.text('B.C. SUMMER', { x: 123, y: 34.500, h: 17, w: 129, font: 'arimo-700', ...heavy, strokeWidth: 0.8 })),
      k.layer('Burnaby', k.text('BURNABY', { x: 47, y: 137, h: 32, w: 238, font: 'libre-franklin-800', turn: -90, ...heavy, strokeWidth: 1.2 })),
      k.layer('Games',
        k.p('M187 58C176 44 153 39 127 39C86 39 60 49 60 69C60 88 88 97 128 97H187V62H132V80H153V82C146 84 139 84 133 84C109 84 96 78 96 68C96 57 109 52 128 52C142 52 151 55 153 58Z', g),
        k.p('M60 95H106L64 146H60ZM145 95H187.500V146ZM123 105L139 126H107Z', g),
        k.p('M98 138H146L151.500 148H134V204H118V165L105 203H91L77.500 165V204H60V147H88L99.500 180L111 148H93Z', g),
        k.p('M155 158H188V190H155V179H183.500V167.500H155Z', g),
        k.p('M187 219H152C149 215 139 213.500 128 213.500C117 213.500 110 215 110 217.500C110 221 120 222 140 225C172 229 189 233 189 244C189 256 164 260 128 260C92 260 67 255 67 241H103C106 246 116 248 129 248C142 248 148 246.500 148 243.500C148 240 138 239 117 236C87 232 68 228 68 218C68 207 94 202 128 202C162 202 185 206 187 219Z', g)),
      k.layer('Year', k.p(k.rect(183, 25, 0, 11, 264.500), g), [['1', 26], ['9', 78], ['9', 128], ['7', 178]].map(([d, x]) => k.text(d, { x, y: 285, h: 14.500, font: 'arimo-700', fill: SATIN, stroke: SATIN, strokeWidth: 0.8 })).join(''))
    ]
  }
}
