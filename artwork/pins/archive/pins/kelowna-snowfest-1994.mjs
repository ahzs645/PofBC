const WHITE = '#eeebe2'
const NAVY = '#2a3a8c'
const TINT = '#6071b2'
const INK = '#1b1b20'
const RED = '#cf3f42'
const ID = 'kelowna-snowfest-1994'

export default {
  id: ID,
  title: 'Kelowna Snowfest ’94 sleigh ride',
  place: 'Kelowna', topic: 'festivals',
  listings: ['296872243445'],
  kind: 'round', size: [300, 300], mm: 54, sizeFrom: 'ruler', ground: WHITE, when: 'January 20 to 23, 1994',
  blurb: 'A round snowman in braces waves a jug from the back of a horse drawn sleigh.',
  about: [
    'Kelowna’s Snowfest ran for four days in January 1994, and its button doubled as a lottery ticket. The licence number is round the top and each button had a red number of its own.',
    'The festival’s snowman rides in style. He is a cheerful fellow in lederhosen, tucked into an old fashioned cutter behind a trotting horse, with bare winter trees behind.'
  ],
  details: [
    { part: 'Snowman', label: 'The snowman', words: 'He wears braces, a tuft of hair and an enormous smile, and he is holding up a jug.' },
    { part: 'Horse and sleigh', label: 'The horse and sleigh', words: 'They are printed in a lighter blue, so the snowman stands out in front.' },
    { part: 'Number', label: 'The draw number', words: 'A red number from the lottery draw, 1013 on this one.' },
    { part: 'Lettering', label: 'Snowfest ’94', words: 'Kelowna is in a pen script, with Snowfest curving boldly below the dates.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backSeen: true,
  draw(k) {
    const face = { cx: 150, cy: 150, font: 'arimo-700', fill: INK, inside: true, r: 130.500, h: 21.5 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Horse and sleigh', k.p(k.traced(ID, 'tint'), TINT)),
      k.layer('Snowman', k.p(k.traced(ID, 'snowman'), NAVY)),
      k.layer('Number', k.text('1013', { x: 157, y: 65, h: 22, w: 61, track: 0.22, font: 'archivo-narrow-400', fill: RED, stroke: RED, strokeWidth: 0.6 })),
      k.layer('Lettering', k.arcText('LOTTERY LICENCE #786645', { cx: 150, cy: 150, r: 130.500, at: 2, h: 8.4, span: 73, font: 'arimo-400', fill: INK, stroke: INK, strokeWidth: 0.3 }),
        k.p(k.traced(ID, 'kelowna'), INK),
        k.text('January 20 - 23', { x: 153, y: 242, h: 6.2, w: 79, font: 'arimo-700', fill: INK }),
        k.arcText('SNOWFEST', { ...face, at: 193, span: 80 }), k.arcText('’94', { ...face, at: 134.500, span: 21 }))
    ]
  }
}
