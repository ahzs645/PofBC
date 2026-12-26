const CREAM = '#f3e9d8'
const RED = '#cf222b'
const NAVY = '#2b2058'
const ID = 'kamloops-bc-festival-of-the-arts-1982'

export default {
  id: ID,
  title: 'B.C. Festival of the Arts, Kamloops 1982',
  place: 'Kamloops', topic: 'festivals',
  listings: ['114623874782'],
  kind: 'round', size: [300, 300], mm: 51, sizeFrom: 'ruler', ground: CREAM, when: 'June 1982',
  blurb: 'Four red petals spin round a tiny star for a festival of young artists.',
  about: [
    'The B.C. Festival of the Arts came to Kamloops in June 1982, and this was its button.',
    'Four heart shaped petals, a nod to the provincial dogwood, turn like a pinwheel. A smaller open petal tucks in behind each one, and the gaps between them leave a little star in the middle.'
  ],
  details: [
    { part: 'Flower', label: 'The flower', words: 'Red petals and clear ones take turns round the centre, all drawn with one steady navy line.' },
    { part: 'Festival', label: 'The festival’s name', words: 'Heavy, flared capitals sweep over the top.' },
    { part: 'Place and date', label: 'Kamloops, June 1982', words: 'The place and month run along the bottom in light, plain letters.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backSeen: true,
  draw(k) {
    const low = { cx: 150, cy: 150, h: 16.5, font: 'arimo-400', fill: NAVY, stroke: NAVY, strokeWidth: 0.4, inside: true }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), CREAM)),
      k.layer('Flower', k.p(k.traced(ID, 'logo'), NAVY), k.p(k.traced(ID, 'red'), RED)),
      k.layer('Festival', k.p(k.traced(ID, 'letters'), NAVY)),
      k.layer('Place and date', k.arcText('Kamloops,', { ...low, r: 134.5, at: 227, span: 60 }), k.arcText('June 1982', { ...low, r: 136, at: 155, span: 63 }))
    ]
  }
}
