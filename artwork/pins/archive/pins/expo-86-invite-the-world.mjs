const WHITE = '#f7f6f1'
const INKS = {
  yellow: '#f6c544', red: '#8c3440', magenta: '#a0348a', purple: '#46346f', navy: '#255f97',
  peri: '#5d8be0', olive: '#66684a', green: '#2f6a52', teal: '#1f92bd', dark: '#2b2a3c'
}
const ID = 'expo-86-invite-the-world'

export default {
  id: ID,
  title: 'Invite the World!', place: 'Vancouver', topic: 'expo-pne',
  listings: ['375652792393'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: WHITE, when: '1986',
  blurb: 'Expo 86’s big invitation over overlapping clouds of printer’s dots.',
  about: [
    '“Invite the World!” was a cheerful order to the people of the host province, printed as large as the button allows.',
    'Behind the white letters, sprays of yellow, magenta and blue run into each other and make purple, green and rust where they overlap. The edges break up into halftone dots.'
  ],
  details: [
    { part: 'Colours', label: 'The colours', words: 'A few inks do all the work. New colours appear wherever two of the dotted clouds meet.' },
    { part: 'Slogan', label: 'Invite the World!', words: 'Tall condensed capitals fill the middle, with a small “the” set into a thin white line.' },
    { part: 'Expo 86', label: 'Expo 86', words: 'The fair’s rounded wordmark signs off below.' }
  ],
  links: [
    { label: 'Expo 86', to: { view: 'events', event: 'expo-86' } },
    { label: 'Expo 86 Corporation identity', to: { view: 'gallery', logos: 'collected-expo-86-corporation' } }
  ],
  backSeen: true,
  draw(k) {
    const t = (name, fill = WHITE) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), WHITE)),
      k.layer('Colours', Object.entries(INKS).map(([name, ink]) => t(name, ink))),
      k.layer('Slogan', t('invite'), t('the'), t('world'), k.l('M12 129.800L121 127.800M170 128L290 129.500', WHITE, 2)),
      k.layer('Expo 86', t('logo'), k.text('TM', { x: 216, y: 254, h: 6, font: 'arimo-400', fill: WHITE }))
    ]
  }
}
