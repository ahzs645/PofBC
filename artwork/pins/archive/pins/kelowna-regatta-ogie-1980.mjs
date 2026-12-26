const WHITE = '#f6f7f3'
const RED = '#ee3338'
const INK = '#28211f'
const NAVY = '#27518f'
const ID = 'kelowna-regatta-ogie-1980'

export default {
  id: ID,
  title: 'Ogie at the 1980 Kelowna Regatta',
  place: 'Kelowna',
  topic: 'festivals',
  listings: ['116983683367'], lot: true,
  kind: 'brooch',
  size: [300, 300], mm: 46, sizeFrom: 'ruler', ground: WHITE, when: '1980', maker: 'The Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'Ogie the lake monster rises from the waves with a drum and a birthday cake.',
  about: [
    'Ogie, Kelowna’s friendly lake monster, comes up out of Okanagan Lake with a cake in one hand and a drumstick in the other.',
    'The cake has a big 75 on its side and eight candles on top. Dogwoods climb both sides of the ring.'
  ],
  details: [
    { part: 'Ogie', label: 'Ogie', words: 'Ogie has a green back, a pale scaly belly, two front teeth and a tail that surfaces behind.' },
    { part: 'Cake', label: 'The cake', words: 'A pink birthday cake marked 75, with a row of lit candles.' },
    { part: 'Drum', label: 'City of Kelowna drum', words: 'The city’s name is painted round the drumhead, and the shell has red and yellow points.' },
    { part: 'Dogwoods', label: 'Dogwoods', words: 'Four blossoms of the provincial flower frame the scene.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const leafAt = (x, y, turn, s = 1) => k.p(k.shift('M0 0Q3 -8 0 -15Q-7 -9 -5 -3Q-3 0 0 0Z', { x, y, scale: s, turn }), '#4f8d57', INK, 1)
    const flower = (x, y, r, turn) => k.move(x, y,
      k.p(Array.from({ length: 5 }, (_, i) => k.shift('M0 0C-5 -4 -11 -10 -8 -16C-5 -20 5 -20 8 -16C11 -10 5 -4 0 0Z', { scale: r / 18, turn: turn + 72 * i })).join(''), '#ffffff', INK, 1.2)
      + k.l(Array.from({ length: 10 }, (_, i) => { const a = (turn + 36 * i) * Math.PI / 180; return `M0 0L${(8 * Math.sin(a)).toFixed(1)} ${(-8 * Math.cos(a)).toFixed(1)}` }).join(''), '#e3bf3c', 1)
      + k.c(0, 0, 3, '#c5502f'))
    const teeth = Array.from({ length: 8 }, (_, i) => { const v = 149 + i * 8.6; const lean = 3 * Math.sin(Math.PI * i / 7); return `M${119 - lean} ${v - 4}L${103 - lean} ${v}L${118 - lean} ${v + 3.600}Z` }).join('')
    const stick = (d) => k.l(d, INK, 3.4) + k.l(d, '#e9d9b8', 1.4)
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Scene', k.c(148.500, 146, 95, '#a9d3ec'),
        `<clipPath id="lake"><path d="${k.ellipse(148.500, 146, 95)}"/></clipPath><g clip-path="url(#lake)">` +
        k.p('M50 144Q62 136 80 138Q92 142 104 137Q118 134 130 141L150 150H200L212 122Q226 124 246 119V160H200L150 176H50Z', '#d79b72', '#8b5236', 1.2) +
        k.p('M50 152Q75 150 100 146V163H50ZM206 134Q226 130 246 126V146H206Z', '#eab26f') +
        k.p('M48 163H250V250H48Z', '#5fa5d8') +
        k.l('M56 172H92M54 178H94M58 184H88M218 172H244M224 180H240', '#d4ebf8', 1.4) +
        k.p('M50 200Q66 196 76 199Q80 188 92 195Q86 197 90 204Q100 206 104 216Q124 212 142 224Q156 228 151 216Q168 210 178 222Q194 214 216 216Q230 200 250 196V250H50Z', NAVY, '#e4f1f8', 2) + '</g>',
        k.c(148.500, 146, 95, 'none', INK, 2.200)),
      k.layer('Ogie', t('white', '#ffffff'), t('pale', '#b2d983'), t('green', '#218c50'), t('dark', INK), k.e(170, 134, 3.600, 4.800, '#e4574c')),
      k.layer('Cake',
        k.l(Array.from({ length: 8 }, (_, i) => `M${80 + i * 6.100} 98V${87 - i * 0.500}`).join(''), '#ffffff', 2.200),
        k.p(Array.from({ length: 8 }, (_, i) => k.ellipse(80 + i * 6.100, 84 - i * 0.500, 1.300, 2.400)).join(''), '#f39a2b'),
        k.p('M76 100Q74 98 77 97L127 93.500Q131 94 129.500 97.500L129 121Q131 124 127 125L80 129Q76 128 79 125.500Z', '#f08c9b', INK, 1.6),
        k.l('M77 101.500Q82 105 86 101Q91 105 95 100.500Q100 104 104 100Q109 103.500 113 99.500Q118 103 122 98.500Q126 101 129 98', '#cf4c62', 1.8),
        k.text('75', { x: 104, y: 120.500, h: 14, w: 28, font: 'archivo-black-400', fill: '#ee4a2f', stroke: '#f7c25a', strokeWidth: 1.2, turn: -3 })),
      k.layer('Drum',
        k.p('M108 145Q95 182 108 216L134 222L134 143Z', RED, INK, 3),
        k.p(teeth, '#f7d864', INK, 1),
        k.p(k.shift(k.ellipse(0, 0, 17, 39.500), { x: 139, y: 182, turn: -3 }), '#b9aeb0', INK, 1.6),
        k.p(k.shift(k.ellipse(0, 0, 15.500, 38.500), { x: 134, y: 182, turn: -3 }), '#eef4f2', INK, 3.200),
        k.text('CITY', { x: 135.500, y: 179, h: 6.200, w: 18.500, font: 'poppins-700', fill: INK, turn: -7 }),
        k.text('OF', { x: 134.500, y: 188.500, h: 6.200, w: 9.500, font: 'poppins-700', fill: INK, turn: -3 }),
        k.pathText('KELOWNA', { along: 'M124.500 191Q129 214 137 214.500Q145 212 148.500 187', h: 6.200, fit: true, font: 'poppins-700', fill: INK }),
        stick('M143 164L178 171'), stick('M150 168L172 184'), k.c(140, 161.500, 5.600, '#9a6a3c', INK, 1.4)),
      k.layer('Name', t('name', INK)),
      k.layer('Dogwoods',
        k.l('M27 153L31 143M262 118L267 131M66 71L59 77M210 52L220 60', '#a2512f', 3.400),
        leafAt(61, 72, 10), leafAt(62, 74, 50), leafAt(58, 72, -35, 0.9), leafAt(40, 107, -62), leafAt(41, 108, -20), leafAt(42, 107, 62), leafAt(30, 144, -48), leafAt(31, 145, 66), leafAt(31, 141, 20, 0.7),
        leafAt(218, 60, -72), leafAt(217, 58, -30), leafAt(219, 58, 12), leafAt(245, 88, -72), leafAt(247, 87, 5), leafAt(249, 88, 38), leafAt(264, 118, 28), leafAt(263, 120, -118),
        flower(49.500, 85, 18, 36), flower(34, 123, 16.500, 20), flower(232.500, 66, 18, 10), flower(256.500, 102, 17, 30)),
      k.layer('Lettering', k.c(150.500, 148.500, 138, 'none', INK, 1.8), t('letters', RED))
    ]
  }
}
