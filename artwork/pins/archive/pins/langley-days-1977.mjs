const WHITE = '#eef5f8'
const BLUE = '#1b7bd6'
const PALE = '#8fc4ec'

export default {
  id: 'langley-days-1977',
  title: 'Langley Days 1977',
  place: 'Langley',
  topic: 'festivals',
  listings: ['206662490288'], lot: true,
  kind: 'brooch',
  size: [300, 300], mm: 50, sizeFrom: 'usual', ground: WHITE, when: '1977', maker: 'The Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'A log fort under tall firs, all in one clear blue.',
  about: [
    'Langley Days was printed in a single blue on white: a stockade, a long log building with a gallery and a few tall firs, with open ground in front.',
    'The ring carries only the name, the year and two dots, so the picture does the talking.'
  ],
  details: [
    { part: 'Fort', label: 'The log fort', words: 'A low gatehouse with a pointed roof meets a long wall with a covered gallery above it.' },
    { part: 'Trees', label: 'Firs', words: 'Dark firs stand up behind the roofs.' },
    { part: 'Lettering', label: 'Langley Days', words: 'Wide slab letters curve over the top, and 1977 sits at the foot.' }
  ],
  links: [
    { label: 'Langley (City) identity', to: { view: 'gallery', logos: 'collected-municipality-langley-city' } },
    { label: 'Langley (Township) identity', to: { view: 'gallery', logos: 'collected-municipality-langley-township' } }
  ],
  backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const posts = (x0, x1, step, top, foot) => { let d = ''; for (let x = x0; x <= x1; x += step) d += `M${x} ${top(x).toFixed(1)}V${foot(x).toFixed(1)}`; return d }
    // A fir as a ragged stack of boughs.
    const fir = (x, y, h, w) => { let l = `M${x} ${y}`; const r = []; for (let i = 1; i <= 6; i++) { const v = y + h * i / 6; const half = w * i / 6; l += `L${x + half} ${v}L${x + half * 0.45} ${v - h * 0.02}`; r.unshift(`L${x - half} ${v}L${x - half * 0.45} ${v - h * 0.02}`) } return l + r.join('') + 'Z' }
    const inside = (...art) => `<g clip-path="url(#view)">${art.join('')}</g>`
    const eave = (x) => 106 - (x - 118) * 0.215
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Field', `<clipPath id="view"><path d="${k.ellipse(150, 150, 93)}"/></clipPath>`, inside(
        k.p('M50 146Q110 132 250 126V250H50Z', BLUE),
        k.p('M204 134Q226 128 246 131V168Q234 172 226 160Q214 160 206 148Q196 142 204 134ZM56 150Q74 144 92 146Q80 156 82 170Q76 184 66 176Z', PALE),
        k.p('M124 172L127 170L131 182L180 170L176 152L179 151L185 172L132 191Z', WHITE),
        k.l('M104 192L112 206L117 224M168 194L174 193M186 212L191 211M150 206H156', PALE, 2),
        k.l('M100 160Q120 154 140 156M150 148Q170 142 192 146M190 186Q206 182 222 188M96 178H110M140 214Q160 208 176 214', '#3f92de', 2.400))),
      k.layer('Trees', inside(k.p(fir(128, 77, 32, 8) + fir(140, 91, 16, 5) + fir(180, 62, 30, 11) + fir(196, 70, 22, 9) + fir(64, 112, 22, 6) + fir(74, 108, 24, 5), BLUE))),
      k.layer('Fort', inside(
        k.p('M80 114L93 103L94 97L96 97L97 103L116 108L114 113V136H86V114Z', BLUE),
        k.p('M112 108L246 74V126Q180 128 112 138Z', BLUE),
        k.p('M52 118H88V143L52 148Z', BLUE),
        k.l(posts(56, 86, 4.300, () => 120, (x) => 143 - (x - 56) * 0.1), WHITE, 1.100),
        k.l(posts(140, 240, 7.500, (x) => eave(x) + 5, (x) => eave(x) + 17), PALE, 3),
        k.l('M122 122L244 98', WHITE, 2.200),
        k.l(posts(130, 240, 11, (x) => eave(x) + 23, (x) => 131 - (x - 118) * 0.04), PALE, 1.800),
        k.p('M97 118H106V134H97Z', PALE), k.l('M80 114L93 104L115 109', WHITE, 1.200))),
      k.layer('Rings', k.c(150, 150, 94, 'none', BLUE, 3.600), k.c(150, 150, 138.500, 'none', BLUE, 2.800), k.p(k.ellipse(33, 172, 7.200) + k.ellipse(267, 172, 7.200), BLUE)),
      k.layer('Lettering',
        k.arcText('LANGLEY DAYS', { cx: 150, cy: 150, r: 104, h: 24, span: 146, font: 'arvo-700', fill: BLUE }),
        k.arcText('1977', { cx: 150, cy: 150, r: 128, inside: true, h: 24, span: 38, font: 'arvo-700', fill: BLUE }))
    ]
  }
}
