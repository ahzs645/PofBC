const PIN = 'bc-parks-100-years'
const WHITE = '#fafaf8'
const INK = '#1d1b1a'

export default {
  id: PIN,
  title: 'BC Parks, 100 years',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['124059614423'],
  kind: 'round', size: [300, 300], mm: 44, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Jerry the Moose in a party hat brings a cake with 100 for candles.',
  about: ['BC Parks turned 100 in 2011, and its mascot, Jerry the Moose, came with the cake. The candles are the number itself, each figure with its own flame.', 'Jerry’s shirt has the province’s sun mark of those years printed on it, very small.'],
  details: [
    { part: 'Moose', label: 'Jerry the Moose', words: 'Big cream antlers, a paper hat and an even bigger nose.' },
    { part: 'Cake', label: 'The cake', words: 'Two layers with yellow icing, on a plate held out in both hooves.' },
    { part: 'Shirt', label: 'The shirt', words: 'The province’s rising sun and mountains, with its name below.' },
    { part: 'Lettering', label: 'The words', words: 'Friendly round letters run over the top, and the web address closes the circle.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: {}, backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(PIN, name), fill)
    const flame = (x, y) => k.p(k.shift('M-1 0C-5 -5 2 -9 0 -15C5 -10 4 -5 1 0Z', { x, y }), '#f0b52c', '#e58a1f', 1.2)
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Moose', t('brown', '#5e3a1c'), t('cream', '#ece6b6')),
      k.layer('Cake', t('taupe', '#94796a'), t('yellow', '#dcd52f'), t('blue', '#4a8ad0'), flame(161.5, 171.5), flame(173.5, 169.5), flame(187, 167.5)),
      k.layer('Outlines', t('black', INK)),
      k.layer('Shirt', k.p('M123.5 204A5.5 5.5 0 0 1 134.5 204Z', '#fdb813'), k.p('M123.4 203.7L125 203L126.5 203.8L129 202.8L131 203.9L133.5 202.9L134.6 203.5V206Q132 207.6 129 206.6Q126 205.6 123.4 206.2Z', '#004b8d'),
        k.text('BRITISH', { x: 129, y: 209.4, h: 2, w: 10, font: 'tinos-700', fill: '#004b8d' }),
        k.text('COLUMBIA', { x: 129, y: 211.8, h: 2, w: 13, font: 'tinos-700', fill: '#004b8d' }),
        k.text('The Best Place on Earth', { x: 129, y: 214.4, h: 1.5, w: 17, font: 'tinos-700', fill: '#004b8d' })),
      k.layer('Lettering',
        k.arcText('100 Years of BC Parks', { cx: 150, cy: 150, r: 119.5, h: 14.5, at: -9, span: 111, font: 'varela-round-400', fill: INK, stroke: INK, strokeWidth: 1.3 }),
        k.arcText('www.bcparks.ca', { cx: 150, cy: 150, r: 132, h: 14.5, at: 169, span: 90, inside: true, font: 'varela-round-400', fill: INK, stroke: INK, strokeWidth: 1.3 }))
    ]
  }
}
