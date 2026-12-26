const CREAM = '#f3eee0'
const BLUE = '#1c3b86'
const ID = 'bc-place-stadium-booster'

export default {
  id: ID,
  title: 'B.C. Place Stadium Booster', place: 'Vancouver', topic: 'expo-pne',
  listings: ['237066273643'],
  kind: 'round', size: [300, 300], mm: 58, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'A supporter’s button for the domed stadium, drawn in one blue on cream.',
  about: [
    'Wearing this one made you a Stadium Booster. The drawing shows B.C. Place under its first roof, the quilted white dome held up by air.',
    'Round lower-case letters arch over the dome, and a brush-lettered shout runs uphill beneath it.'
  ],
  details: [
    { part: 'Stadium', label: 'The stadium', words: 'Fine lines trace the crossing cables of the dome, the ring beam and the glass along the concourse.' },
    { part: 'BC Place', label: 'b.c. place', words: 'The name curves over the roof in fat rounded lower-case letters.' },
    { part: 'Stadium Booster', label: 'Stadium Booster', words: 'The slogan leans and climbs in heavy brush capitals.' }
  ],
  links: [
    { label: 'BC Place identity', to: { view: 'gallery', logos: 'collected-sub-bc-place' } },
    { label: 'British Columbia Place Ltd. identity', to: { view: 'gallery', logos: 'collected-bc-place-ltd' } }
  ],
  backSeen: true,
  draw(k) {
    const t = (name) => k.p(k.traced(ID, name), BLUE)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), CREAM)),
      k.layer('Stadium', t('stadium')),
      k.layer('BC Place', t('place')),
      k.layer('Stadium Booster', t('booster'))
    ]
  }
}
