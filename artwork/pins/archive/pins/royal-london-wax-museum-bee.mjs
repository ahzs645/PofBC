const CREAM = '#e3c777'
const WINE = '#6f2032'

export default {
  id: 'royal-london-wax-museum-bee',
  title: 'Royal London Wax Museum, Bee Our Guest', place: 'Victoria',
  topic: 'towns',
  listings: ['205942908893'],
  kind: 'round', size: [300, 300], mm: 38, sizeFrom: 'ruler', ground: CREAM, maker: 'PJ Novelty, Victoria',
  blurb: 'A grinning bumblebee invites you in to meet the waxworks.',
  about: ['The Royal London Wax Museum was a stop on many a trip to Victoria, and this button is its invitation: “Bee our guest”.', 'The bee is all smiles, with big eyes, a striped tail and little round shoes. Where there is wax, there must be a bee.'],
  details: [
    { part: 'Bee', label: 'Bee our guest', words: 'The bee takes the place of the word be, right in the middle of the button.' },
    { part: 'Museum', label: 'Royal London Wax Museum', words: 'The museum’s name marches round the top in flared letters.' },
    { part: 'Maker', label: 'PJ Novelty, Victoria, B.C.', words: 'The maker was a local firm, and signed along the bottom edge.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backSeen: true, backStory: 'The back is a shallow tin shell with a wire sprung across it.',
  draw(k) {
    const t = (name) => k.p(k.traced('royal-london-wax-museum-bee', name), WINE)
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), CREAM)),
      k.layer('Museum', t('arc')),
      k.layer('Bee', t('name')),
      k.layer('Maker', k.arcText('PJ Novelty, Victoria, B.C.', { cx: 150, cy: 150, r: 143, h: 7.2, at: 176, inside: true, span: 58, font: 'arimo-700', fill: WINE }))
    ]
  }
}
