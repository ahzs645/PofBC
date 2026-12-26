const ID = 'vancouver-municipal-flag'
const FLAG = 'public/flags/imported/flag-of-vancouver.svg'
const NAVY = '#231b7a'
const GREEN = '#1c8a22'
const WHITE = '#f4f4f1'

export default {
  id: ID,
  title: 'Vancouver’s flag', place: 'Vancouver', topic: 'towns',
  listings: ['237126799383'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 201], mm: 22, sizeFrom: 'usual', ground: NAVY,
  blurb: 'The city’s flag of waves and forest, under its name in tall blue letters.',
  about: [
    'Vancouver’s flag tells the city’s setting in three shapes: blue and white waves for the sea, a green wedge for the forest and a badge with an axe and a paddle for the people who worked in both.',
    'The pin hangs the flag below the name. The V drops down past the other letters like a flagpole.'
  ],
  details: [
    { part: 'Waves', label: 'The waves', words: 'Five navy waves cross a white field, each edged with a fine gold line.' },
    { part: 'Badge', label: 'The green wedge and badge', words: 'An axe and a paddle cross on the shield. The flag has a gold shield, and the pin makes it white.' },
    { part: 'Name', label: 'Vancouver B.C.', words: 'Tall squared capitals in blue enamel, with an outsized V.' }
  ],
  uses: [FLAG], links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M5 0H280Q285 0 285 5V45H296Q300 45 300 49V197Q300 201 296 201H37Q33 201 33 197V87H22Q17.500 87 16.800 82L0 6Q-0.500 0 5 0Z',
  draw(k) {
    const wave = (y) => { const top = []; const n = 5; for (let i = 0; i < n; i++) { const x = 60 + i * 48; top.push(`Q${x + 12} ${y - 3.5} ${x + 24} ${y}T${x + 48} ${y}`) } const back = []; for (let i = n; i > 0; i--) { const x = 60 + i * 48; back.push(`Q${x - 12} ${y + 13.5} ${x - 24} ${y + 10}T${x - 48} ${y + 10}`) } return `M60 ${y}${top.join('')}V${y + 10}${back.join('')}Z` }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Field', k.p('M40 70H294V195H40Z', WHITE)),
      k.layer('Waves', [83, 104, 125, 146, 167].map((y) => k.p(wave(y), NAVY, k.metal, 3))),
      k.layer('Wedge', k.p('M39 70H87L137 131.500L91 194H39Z', GREEN, k.metal, 3.500)),
      k.layer('Badge', k.p('M54.500 100H105V136Q104 146 80 160Q56 147 54.500 136Z', WHITE, k.metal, 3), k.reuse(FLAG, { crop: [84, 162, 154, 146], x: 60.500, y: 103, w: 39, h: 44, colours: { '#ffcc00': WHITE, '#000000': k.metal }, drop: ['#00703c', '#ffffff', '#00529b'], outline: [k.metal, 1] })),
      k.layer('Name', k.p('M6.500 13Q6.500 10 9.500 10H15Q17 10 17.500 12L24.500 45L27.500 12Q28 10 30 10H35Q38 10 37.500 13L29 78Q28.500 81 25.500 81H22.500Q20 81 19.500 78Z', NAVY),
        k.text('ANCOUVER', { x: 122.500, y: 62, h: 51.500, w: 172, font: 'anton-400', fill: NAVY }), k.text('B.C', { x: 252, y: 62, h: 51.500, w: 60, font: 'anton-400', fill: NAVY }), k.c(289, 57, 3, k.metal, k.struck, 1.500)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
