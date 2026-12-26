const WHITE = '#f1efea'
const INK = '#1f1c1d'
const RED = '#cf3550'
const YELLOW = '#ecd23c'
const BLUE = '#2a5cb8'
const SKIN = '#efc49e'
const ID = 'new-westminster-come-fun-with-hyack'

export default {
  id: ID,
  title: 'Come Fun with Hyack, New Westminster',
  place: 'New Westminster', topic: 'festivals',
  listings: ['227439432977'],
  kind: 'oval', size: [205, 300], mm: 45, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Three grinning friends, one red balloon and a sky full of confetti.',
  about: [
    'New Westminster’s spring festival takes its name from the Hyacks, the city’s volunteer firefighters of old. Hyack is a Chinook Jargon word that means hurry up.',
    'The button makes it look like the best day of the year. Three children tumble together under a balloon that says Come Fun with Hyack, and streamers fly in from both sides.'
  ],
  details: [
    { part: 'Balloon', label: 'The balloon', words: 'Come Fun with is in curly letters, and Hyack is in big blocky ones.' },
    { part: 'Children', label: 'The children', words: 'A spotted shirt, a blue ball cap and a mop of yellow hair, all drawn with a quick brush line.' },
    { part: 'Number', label: 'The number', words: 'Each button had its own number, stamped in the space under the picture.' },
    { part: 'New Westminster', label: 'New Westminster', words: 'The city’s name follows the curve of the oval at the bottom.' }
  ],
  links: [{ label: 'New Westminster identity', to: { view: 'gallery', logos: 'collected-municipality-new-westminster' } }],
  backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(k.rect(205, 300), WHITE)),
      k.layer('Balloon', k.p(k.shift(k.ellipse(0, 0, 36, 42), { x: 83, y: 74.500, turn: -6 }), RED, INK, 1.4), t('white', WHITE)),
      k.layer('Children', k.p('M130 88L163 88Q168 100 158 110Q148 117 140 114Q132 108 129 98Z', SKIN), t('yellow', YELLOW), t('blue', BLUE), t('red', RED), t('ink', INK)),
      k.layer('Number', k.text('1362', { x: 105, y: 238, h: 17.5, w: 60, track: 0.4, font: 'besley-700', fill: INK })),
      k.layer('New Westminster', k.pathText('NEW WESTMINSTER', { along: 'M23.500 218Q42 283 104 288Q160 284 184 220', h: 14.5, fit: true, font: 'arimo-700', fill: INK, stroke: INK, strokeWidth: 0.5 }))
    ]
  }
}
