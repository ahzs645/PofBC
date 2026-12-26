const BLUE = '#2f86bd'
const TAUPE = '#8d7a6b'
const SHADE = '#4d4248'
const WHITE = '#f6efe6'
const ID = 'victoria-first-night-1992'

export default {
  id: ID,
  title: 'First Night, Victoria Welcomes 1992',
  place: 'Victoria',
  topic: 'festivals',
  listings: ['358598609610'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: TAUPE, when: '1992',
  blurb: 'Fireworks over the domes of the Legislature to bring in 1992.',
  about: [
    'Victoria saw in the new year with First Night, and the button shows it: rockets and bursts of white sparks over the harbour skyline.',
    'The big dome and the small corner turrets are the Parliament Buildings, reduced to a flat silhouette. “First Night” is painted across the sky in fat brush letters that run right off the edge.'
  ],
  details: [
    { part: 'First Night', label: 'First Night', words: 'Tilted brush capitals with a dark shadow. The long arms of the two Ts run out past the rim.' },
    { part: 'Fireworks', label: 'Fireworks', words: 'Each burst is a splash of white with trails of dots falling away from it.' },
    { part: 'Skyline', label: 'The Parliament Buildings', words: 'The central dome and its lantern stand between the low corner turrets.' },
    { part: 'Lettering', label: 'Victoria Welcomes 1992', words: 'The greeting sits below the skyline in plain bold capitals.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  draw(k) {
    const name = k.traced(ID, 'name')
    return [
      k.layer('Ground', k.p(k.rect(300, 300), BLUE)),
      k.layer('Skyline', k.p('M0 204L39 203V197L41 191L44 189L45.500 185L47 189L50 191L51 196L55 193Q60 188 65 193L69 195L70 189L72.500 185L75 189L78 192V202H107V192L112 194L116 192H125L127 187V177L130 172L132 170L133 173L137 173L138.500 168Q141 158 147 156.500V151L149 150V146L150.300 139L151.700 146V150L153.500 151V156.500Q160 158 163 168L164.500 173L167 173L169 167L170.500 172L173 176V193H187L191 189L193 200H225.500V191L228 188L230.500 183L233 188L236 192L240 192Q244.500 187 249 192L254 192L255.500 188L258.500 182L261 188L264.500 191V200H300V300H0Z', TAUPE)),
      k.layer('Fireworks', k.p(k.traced(ID, 'sparks'), WHITE)),
      k.layer('First Night', k.p(k.shift(name, { x: 2.600, y: 3 }), SHADE, SHADE, 1.200), k.p(name, WHITE, WHITE, 0.500)),
      k.layer('Lettering',
        k.text('VICTORIA WELCOMES', { x: 148, y: 224, h: 14.300, w: 188, font: 'arimo-700', fill: WHITE }),
        k.text('1992', { x: 146, y: 260, h: 26, w: 73, font: 'arimo-700', fill: WHITE }))
    ]
  }
}
