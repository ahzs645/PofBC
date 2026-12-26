const CREAM = '#e9e6d4'
const GREEN = '#1a6a2c'
const BLACK = '#15160f'

export default {
  id: 'chilliwack-ask-me',
  title: 'Chilliwack, Ask Me',
  place: 'Chilliwack',
  topic: 'towns',
  listings: ['296872249460'],
  kind: 'round',
  size: [300, 300], mm: 41, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'An “Ask Me” button for anyone ready to talk up The Green Heart of B.C.',
  about: ['“Ask Me” buttons were for people happy to be stopped with a question. This one invites you to ask about Chilliwack, The Green Heart of B.C.', 'Fat hand-cut letters fill the middle, and the city and its slogan go round in green.'],
  details: [
    { part: 'Ask Me', label: 'Ask Me', words: 'Two short words in soft black letters that lean and swell like cut paper.' },
    { part: 'Chilliwack', label: 'Chilliwack', words: 'The city’s name arches over the top in green serif capitals.' },
    { part: 'Slogan', label: 'The Green Heart of B.C.', words: 'The slogan runs along the bottom.' },
    { part: 'Hearts', label: 'Green hearts', words: 'A small green heart on each side keeps the name and the slogan apart.' }
  ],
  links: [{ label: 'Chilliwack identity', to: { view: 'gallery', logos: 'collected-municipality-chilliwack' } }],
  backSeen: true,
  draw(k) {
    const heart = 'M0 11.500C-4 6 -14.500 2 -14.500 -5C-14.500 -10 -11 -12 -7.500 -12C-4 -12 -1 -10 0 -7C1 -10 4 -12 7.500 -12C11 -12 14.500 -10 14.500 -5C14.500 2 4 6 0 11.500Z'
    const ring = (r, w) => k.c(150, 150, r, 'none', GREEN, w)
    const round = { cx: 150, cy: 150, font: 'libre-baskerville-400', fill: GREEN, stroke: GREEN, strokeWidth: 0.4 }
    return [
      k.layer('Ground', k.c(150, 150, 170, CREAM)),
      k.layer('Rings', ring(130.5, 6), ring(121.5, 1.2), ring(83.5, 4), ring(78.5, 1.2)),
      k.layer('Chilliwack', k.arcText('CHILLIWACK', { ...round, r: 92, h: 20, at: 0, span: 122 })),
      k.layer('Slogan', k.arcText('The Green Heart of B.C.', { ...round, r: 107.5, h: 15.5, inside: true, span: 148 })),
      k.layer('Hearts', k.p(k.shift(heart, { x: 46, y: 148 }), GREEN), k.p(k.shift(heart, { x: 254, y: 148 }), GREEN)),
      k.layer('Ask Me', k.p(k.traced('chilliwack-ask-me', 'ask'), BLACK))
    ]
  }
}
