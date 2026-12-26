const BLUE = '#1c38b4'
const WHITE = '#eef0f3'
const ID = 'kamloops-crown-of-curling-1976'

export default {
  id: ID,
  title: 'Labatt’s Crown of Curling, Kamloops ’76',
  place: 'Kamloops',
  topic: 'games',
  listings: ['225775919636'],
  kind: 'round',
  size: [300, 300], mm: 44, sizeFrom: 'usual', ground: BLUE, when: '1976',
  blurb: 'A royal crown, a beer mug and a curling town.',
  about: [
    'Labatt’s Crown of Curling came to Kamloops in 1976, and the button puts the two halves of the name one above the other: a crown for the title, a mug for the brewery.',
    'It is printed in a single bright blue, with every shape left white.'
  ],
  details: [
    { part: 'Crown', label: 'The crown', words: 'A royal crown with a cross on top and two arches strung with pearls.' },
    { part: 'Mug', label: 'The mug', words: 'A tapered mug stands in a tall ring. The curve under it finishes the base.' },
    { part: 'Lettering', label: 'Crown of Curling', words: 'The event is in a sturdy serif over the top, and Kamloops ’76 in plain bold letters below.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backColor: '#c3c8cc', backSeen: true,
  draw(k) {
    return [
      k.layer('Ground', k.p(k.rect(300, 300), BLUE)),
      k.layer('Crown', k.p(k.traced(ID, 'crown'), WHITE)),
      k.layer('Mug',
        k.p('M145 121C176 121 196 142 196 184C196 226 176 248 145 248C114 248 95 226 95 184C95 142 114 121 145 121Z', 'none', WHITE, 9),
        k.p('M121.500 147.500Q141 150.500 161 147.500C161 170 162 186 165 203Q160 206 158 211Q140 215 119 210Q117 208 118.500 200Q121 172 121.500 147.500Z', WHITE), k.p('M161 160C162 152 178 150 179 164L181 190C181 200 176 201 163 203', 'none', WHITE, 6.500), k.l('M118 216Q142 225 163 217', WHITE, 7)),
      k.layer('Lettering',
        k.arcText('Labatt’s Crown of Curling', { cx: 150, cy: 150, r: 117, h: 19.500, span: 178, at: 1, font: 'besley-700', fill: WHITE }),
        k.arcText('Kamloops ’76', { cx: 150, cy: 150, r: 130, h: 21, inside: true, span: 89, at: 182, font: 'arimo-700', fill: WHITE }))
    ]
  }
}
