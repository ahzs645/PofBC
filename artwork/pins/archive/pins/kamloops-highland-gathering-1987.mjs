const GREY = '#dcdbd5'
const RED = '#cf2a28'
const INK = '#2b2826'
const ID = 'kamloops-highland-gathering-1987'

export default {
  id: ID,
  title: 'Highland Gathering, Kamloops 1987',
  place: 'Kamloops', topic: 'festivals',
  listings: ['336651807834'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: GREY, when: '17 May 1987',
  blurb: 'A red lion rears up for a century of Scots in Kamloops.',
  about: [
    'The St. Andrews Caledonian Society of Kamloops counted a hundred years in 1987, and marked the date with a Highland gathering on 17 May.',
    'The rampant lion is Scotland’s own, the beast of the old royal banner. Here it stands alone in red with its claws out, and everything else keeps to small black capitals.'
  ],
  details: [
    { part: 'Lion', label: 'The rampant lion', words: 'It stands on one hind leg with shaggy paws, a curled tongue and a tail that ends in a tuft.' },
    { part: 'Society', label: 'The society', words: 'The name runs wide round the top, with Kamloops and the hundred years, 1887 to 1987, beneath it.' },
    { part: 'Gathering', label: 'The gathering', words: 'Highland Gathering and its date curve round the bottom in two lines.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { text: [{ lines: ['BADGE-A-MINIT', 'LASALLE', 'ILL 61301'], x: 0, y: -0.32, style: 'sunk' }] }, backSeen: true,
  draw(k) {
    const face = { cx: 150, cy: 150, font: 'libre-franklin-500', fill: INK, stroke: INK, strokeWidth: 0.55 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), GREY)),
      k.layer('Lion', k.p(k.traced(ID, 'lion'), RED)),
      k.layer('Society', [['ST.', -85.5, 11], ['ANDREWS', -50, 46], ['CALEDONIAN', 11.5, 61], ['SOCIETY', 66.5, 37]].map(([words, at, span]) => k.arcText(words, { ...face, r: 122, at, h: 13.4, span })).join(''),
        k.text('KAMLOOPS', { ...face, x: 143, y: 62, h: 12.5, w: 94, track: 0.12 }), k.text('1887 – 1987', { ...face, x: 144, y: 81.500, h: 12, w: 106, track: 0.06 })),
      k.layer('Gathering', [['HIGHLAND', 215, 51], ['GATHERING', 146, 62]].map(([words, at, span]) => k.arcText(words, { ...face, cy: 139, r: 122.500, inside: true, at, h: 13.4, span })).join(''),
        [['17', 205, 8], ['MAY', 183.500, 19], ['1987', 156.500, 16]].map(([words, at, span]) => k.arcText(words, { ...face, r: 139, inside: true, at, h: 13.4, span })).join(''))
    ]
  }
}
