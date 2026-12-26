const LIME = '#e2ea62'
const INK = '#17160f'
const STAMP = '#8d9a78'
const ID = 'kamloops-moose-cruise-1990'

export default {
  id: ID,
  title: 'Moose Cruise ’90, Kamloops',
  place: 'Kamloops', topic: 'festivals',
  listings: ['800852446363'],
  kind: 'round', size: [300, 300], mm: 54, sizeFrom: 'ruler', ground: LIME, when: 'July 28, 1990',
  blurb: 'A paddlewheeler puffs along on a bright lime button for a summer cruise.',
  about: [
    'The Moose Cruise went out from Kamloops on July 28, 1990, and the button carries everything a passenger needed: the boat, the date and a number.',
    'The sternwheeler is a loose pen sketch, all railings, windows and paddles. It keeps alive the look of the steamers that once worked the Thompson.'
  ],
  details: [
    { part: 'Paddlewheeler', label: 'The paddlewheeler', words: 'The big wheel churns at the stern while the tall funnel trails a line of smoke across the sky.' },
    { part: 'Number', label: 'The stamped number', words: 'A number was stamped by hand in the box, so each button came out a little different.' },
    { part: 'Lettering', label: 'The lettering', words: 'Sturdy book type bends round the rim, with #1552 tucked in after Kamloops.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backColor: '#4a4038', backSeen: true,
  draw(k) {
    const face = { cx: 150, cy: 150, h: 22, font: 'libre-baskerville-700', fill: INK, stroke: INK, strokeWidth: 0.7 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), LIME)),
      k.layer('Paddlewheeler', k.p(k.traced(ID, 'boat'), INK)),
      k.layer('Number', k.text('0000085', { x: 160, y: 201.500, h: 13.5, w: 117, turn: 3, font: 'rokkitt-500', fill: STAMP, stroke: STAMP, strokeWidth: 0.7 }), k.p('M65 177L228 190L226 214L63 203Z', 'none', INK, 2)),
      k.layer('Lettering',
        [['MOOSE', -48, 62], ['CRUISE', 24.5, 69], ['’90', 78.500, 22]].map(([words, at, span]) => k.arcText(words, { ...face, r: 120.500, at, span })).join(''),
        k.arcText('KAMLOOPS', { ...face, r: 139, inside: true, at: 210.500, span: 95 }), k.arcText('#', { ...face, r: 136, h: 14, inside: true, at: 149, span: 6 }), k.arcText('1552', { ...face, r: 138, inside: true, at: 125, span: 33 }),
        k.text('July 28', { x: 143.500, y: 240, h: 21, w: 112, font: 'libre-baskerville-700', fill: INK, stroke: INK, strokeWidth: 0.6 }))
    ]
  }
}
