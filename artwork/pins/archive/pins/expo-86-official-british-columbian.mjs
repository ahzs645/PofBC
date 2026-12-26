const WHITE = '#f5f1e8'
const NAVY = '#1d2670'
const RED = '#d63a30'
const YELLOW = '#f0c419'
const ID = 'expo-86-official-british-columbian'

export default {
  id: ID,
  title: 'Official British Columbian', place: 'Vancouver', topic: 'expo-pne',
  listings: ['820388925519'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: WHITE, when: '1986',
  blurb: 'The B.C. Pavilion at Expo 86 stamps its visitors official.',
  about: [
    'British Columbia hosted the fair, and its own pavilion gave out this button. “Official” sits in a dashed box like a passport stamp, over “British Columbian” in heavy slab letters.',
    'The provincial flag waves across the whole face. Its Union Jack and setting sun fill the top edge, and its blue waves roll along the bottom.'
  ],
  details: [
    { part: 'Official', label: 'The stamp', words: 'Stencil letters in a broken outline, tilted as a rubber stamp would land.' },
    { part: 'Flag', label: 'The flag overhead', words: 'Red, white and blue bars and the sun’s flaming rays run off the top of the button.' },
    { part: 'Waves', label: 'The waves', words: 'The flag’s blue and white stripes return at the bottom as one rolling ribbon with a thin white line through it.' },
    { part: 'Name', label: 'British Columbian', words: 'The two words stack tightly, so their thick serifs almost touch.' }
  ],
  links: [
    { label: 'Expo 86', to: { view: 'events', event: 'expo-86' } },
    { label: 'Expo 86 Corporation identity', to: { view: 'gallery', logos: 'collected-expo-86-corporation' } }
  ],
  backSeen: true,
  draw(k) {
    const t = (name, fill = NAVY) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), WHITE)),
      k.layer('Flag', t('red', RED), t('blue'), t('yellow', YELLOW)),
      k.layer('Waves', t('wave')),
      k.layer('Official', t('official')),
      k.layer('Name', t('name')),
      k.layer('Pavilion', k.text('B.C. PAVILION, EXPO 86', { x: 143.500, y: 196.500, h: 13.8, w: 220, turn: 0.4, font: 'tinos-400', fill: NAVY, stroke: NAVY, strokeWidth: 0.6 }))
    ]
  }
}
