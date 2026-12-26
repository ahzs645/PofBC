const CREAM = '#f3ecdb'
const NAVY = '#1c2c70'
const RED = '#cf2e2e'
const ID = 'expo-86-thank-you-bill-bennett'

export default {
  id: ID,
  title: 'Thank you Bill Bennett for a Super Expo', place: 'Vancouver', topic: 'expo-pne',
  listings: ['397964763485'],
  kind: 'round', size: [300, 300], mm: 76, sizeFrom: 'usual', ground: CREAM, when: '1986',
  blurb: 'A big hand-lettered thank you to the premier behind Expo 86.',
  about: [
    'Bill Bennett was Premier of British Columbia from 1975 to 1986, and Expo 86 was the great project of his last years in office. This button thanks him for it in letters that fill the whole face.',
    'The words are brushed in navy, with his name in tall red capitals across the middle.'
  ],
  details: [
    { part: 'Name', label: 'Bill Bennett', words: 'The premier’s name stands in red block capitals, the only colour besides the navy.' },
    { part: 'Thanks', label: 'The message', words: 'The rest is brush lettering that climbs from left to right, crossed with long quick strokes.' },
    { part: 'Plate', label: 'Spoon and fork', words: 'A small navy square after the last word holds a plate with a spoon and fork on it, and a head peeking over the rim.' }
  ],
  links: [
    { label: 'Expo 86', to: { view: 'events', event: 'expo-86' } },
    { label: 'Expo 86 Corporation identity', to: { view: 'gallery', logos: 'collected-expo-86-corporation' } }
  ],
  backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), CREAM)),
      k.layer('Thanks', t('words', NAVY)),
      k.layer('Name', t('name', RED)),
      k.layer('Plate', t('symbol', NAVY))
    ]
  }
}
