const SKY = '#1282b4'
const CREAM = '#f6ead2'
const BLACK = '#171513'
const RED = '#cf2536'
const ID = 'grouse-mountain-get-groused'

export default {
  id: ID,
  title: 'Get groused!', place: 'North Vancouver', topic: 'expo-pne',
  listings: ['236429214387'],
  kind: 'round', size: [300, 300], mm: 82, sizeFrom: 'ruler', ground: SKY,
  blurb: 'The Superskyride swings past the peaks of Grouse Mountain.',
  about: [
    '“Get groused!” turns the mountain’s name into something to do. The words tumble across a bright sky in fat, curly letters.',
    'Below them hangs the Superskyride, the big red cable car that carries visitors up Grouse Mountain from North Vancouver.'
  ],
  details: [
    { part: 'Superskyride', label: 'The Superskyride', words: 'The cabin hangs from two curved arms, with snow along its windows and its name on the red side.' },
    { part: 'Slogan', label: 'Get groused!', words: 'The G curls round on itself, and the whole line climbs the way the cable car does.' },
    { part: 'Mountains', label: 'The mountains', words: 'Snow caps the ridge above slopes painted in three greens.' },
    { part: 'Rim', label: 'Grouse Mountain, Vancouver, BC', words: 'The place name follows the lower edge in thin black capitals.' }
  ],
  links: [
    { label: 'North Vancouver (District) identity', to: { view: 'gallery', logos: 'collected-municipality-north-vancouver-district' } }
  ],
  backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const rim = (words, at, span) => k.arcText(words, { cx: 150, cy: 150, r: 136, h: 11.500, at, inside: true, span, font: 'libre-franklin-500', fill: BLACK })
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), SKY)),
      k.layer('Mountains', t('land', '#a9b03f'), t('mid', '#6d8a37'), t('dark', '#195a3d'), t('snow', CREAM)),
      k.layer('Rim', rim('GROUSE MOUNTAIN', 203, 66), rim('VANCOUVER, BC', 104.500, 55)),
      k.layer('Slogan', t('words', CREAM)),
      k.layer('Superskyride', t('cabin', BLACK), t('red', RED), t('cream', CREAM),
        k.text('SUPERSKYRIDE', { x: 150, y: 258.500, h: 9.800, w: 84, turn: 15, slant: 4, font: 'oswald-600', fill: CREAM }))
    ]
  }
}
