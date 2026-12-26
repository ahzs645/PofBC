const WHITE = '#f1ece2'
const RED = '#c5342d'
const ID = 'rutland-may-days-1993'

export default {
  id: ID,
  title: 'Rutland May Days 1993',
  place: 'Rutland', topic: 'festivals',
  listings: ['296872239725'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: WHITE, when: '1993',
  blurb: 'A curling red sun, and a number of its own.',
  about: [
    'Rutland, on the east side of Kelowna, held its May Days in 1993 with this red and white button.',
    'Each one was numbered like a ticket. This is number 665.'
  ],
  details: [
    { part: 'Sun', label: 'The sun', words: 'Sixteen rays whirl out from a small round centre. Some end in a point, some curl over like ribbon.' },
    { part: 'Number', label: 'No 665', words: 'The figures are stamped in the spaced numerals of a numbering machine.' },
    { part: 'Rutland May Days', label: 'Rutland May Days', words: 'The name is so large that its letters run right to the rim.' }
  ],
  links: [], backing: {}, backSeen: true,
  draw(k) {
    const type = { font: 'tinos-700', fill: RED, stroke: RED }
    const arc = (words, at, span) => k.arcText(words, { ...type, cx: 150, cy: 150, r: 121.5, h: 25, at, span, strokeWidth: 1.4 })
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), WHITE)),
      k.layer('Sun', k.p(k.traced(ID, 'sun'), RED)),
      k.layer('Rutland May Days', arc('RUTLAND', -47.5, 86), arc('MAY', 22, 40), arc('DAYS', 71, 41)),
      k.layer('Number', k.text('N', { ...type, font: 'tinos-400', x: 85, y: 235.500, h: 18.500, w: 18, strokeWidth: 0.9 }), k.text('o', { ...type, font: 'tinos-400', x: 100, y: 228.500, h: 13, strokeWidth: 0.6 }), k.l('M96.500 232.500H103.500', RED, 1.200),
        k.text('665', { ...type, font: 'tinos-400', x: 200.5, y: 235, h: 19.5, w: 48, track: 0.24, strokeWidth: 1 })),
      k.layer('Year', k.text('’93', { ...type, x: 155, y: 291, h: 31, w: 80, strokeWidth: 1.4 }))
    ]
  }
}
