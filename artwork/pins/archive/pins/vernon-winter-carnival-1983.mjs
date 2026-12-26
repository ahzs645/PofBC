const CREAM = '#f3eee2'
const INK = '#1d1a19'
const ID = 'vernon-winter-carnival-1983'

export default {
  id: ID,
  title: 'Jopo at the 1983 Vernon Winter Carnival',
  place: 'Vernon',
  topic: 'festivals',
  listings: ['820241765655'],
  kind: 'brooch',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: CREAM, when: 'February 4 to 13, 1983', maker: 'The Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'Jopo the clown in a T-shirt and shorts, playing racquetball in the snow.',
  about: [
    'Jopo, the carnival’s clown, turned out for the 23rd annual Vernon Winter Carnival in a T-shirt, shorts and goggles, with a racquet in each hand and the snow behind him untouched by any of it.',
    'He is too big for the ring around him. One racquet breaks out at the top and both shoes stick out at the bottom.'
  ],
  details: [
    { part: 'Jopo', label: 'Jopo', words: 'A mop of yellow hair under an orange headband, sports goggles, a red nose and white gloves.' },
    { part: 'Racquets', label: 'Two racquets', words: 'He swings at the blue ball with one and leans on the other.' },
    { part: 'Snowflake', label: 'The snowflake', words: 'A cream flake outlined in black hangs over the firs.' },
    { part: 'Lettering', label: 'The ring', words: 'The carnival’s name goes over the top, and its ten days in February go underneath.' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }],
  backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const word = { font: 'archivo-narrow-700', fill: INK,  }
    const net = (id, frame, strings, colour, ground, edge, wide) =>
      `<clipPath id="${id}"><path d="${frame}"/></clipPath>` + k.p(frame, ground) + `<g clip-path="url(#${id})">${k.l(strings, colour, 1.300)}</g>` + k.p(frame, 'none', INK, wide + 1.800) + k.p(frame, 'none', edge, wide)
    const cross = (x0, x1, y0, y1, step) => { let d = ''; for (let c = x0 - (y1 - y0); c < x1; c += step) d += `M${c.toFixed(1)} ${y0}l${y1 - y0} ${y1 - y0}M${(c + y1 - y0).toFixed(1)} ${y0}l${y0 - y1} ${y1 - y0}`; return d }
    const flake = [0, 1, 2, 3, 4, 5].map((i) => k.shift('M0 0V-20M-6 -20.500L0 -13L6 -20.500', { x: 229.500, y: 127, turn: 30 + 60 * i })).join('')
    return [
      k.layer('Ground', k.p(k.rect(300, 300), CREAM)),
      k.layer('Scene', k.c(149.500, 147, 114, '#fbfaf5'),
        k.p('M45 190Q80 186 118 196V232L92 239Q60 222 45 190ZM196 206Q226 206 257 188Q243 222 216 236L190 214ZM92 247L140 251L200 252Q176 261 148 261Q116 260 92 247Z', '#a9d2e8'),
        k.l('M200 178Q226 184 256 180M212 188Q232 192 250 188', '#d5dde0', 2),
        t('pale', '#bcdcec'), t('sky', '#3f93c8'), k.c(149.500, 147, 115, 'none', INK, 2.800)),
      k.layer('Snowflake', k.l(flake, INK, 5.400), k.l(flake, '#f4efb4', 2.600)),
      k.layer('Jopo',
        k.p('M76 252Q80 240 102 231L118 224L128 222L138 230L141 247L117 247Q100 254 84 254ZM184 214L194 220L212 236Q218 248 215 253L206 254L184 243Z', '#ffffff'),
        t('orange', '#eda33d'), t('yellow', '#f1de31'), t('red', '#dc4335'), t('shoered', '#dc4335'), t('ink', INK)),
      k.layer('Racquets',
        net('net-a', 'M97 42Q112 37.500 126 40.500Q130 42 129 47L124.500 74Q123 79 117 79Q105 80 97 77Q93 75.500 93.500 71L93 47Q93.500 43 97 42Z', cross(92, 131, 38, 80, 6.500), '#a8483c', '#f6d6b0', '#a03234', 2.200),
        net('net-b', 'M149 201.500L179 203Q183.500 203.500 183 208L180 244Q179.500 248.500 175 248.500L145 247Q140.500 246.500 141 242L144.500 206Q145 201.500 149 201.500Z', cross(141, 184, 201, 249, 8), INK, '#eeec9c', '#e4e39a', 1.400)),
      k.layer('Lettering',
        k.arcText('VERNON WINTER CARNIVAL', { cx: 149.500, cy: 148, r: 122, h: 18.500, at: -4, span: 160, ...word }),
        k.arcText('FEB. 4th to 13th', { cx: 149.500, cy: 148, r: 141, h: 18.500, at: 178, inside: true, span: 122, ...word }),
        k.text('23rd', { x: 73.500, y: 151, h: 14.500, w: 34, ...word }), k.text('ANNUAL', { x: 72.500, y: 166, h: 9, w: 43, ...word }), k.text('1983', { x: 72.500, y: 180, h: 9, w: 26, ...word }),
        k.text('‘JOPO’', { x: 229, y: 173, h: 14.500, w: 55, ...word }))
    ]
  }
}
