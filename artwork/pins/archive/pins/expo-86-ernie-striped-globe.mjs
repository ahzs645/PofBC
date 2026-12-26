const BLUE = '#2f52c4'
const WHITE = '#f2f2f5'
const RED = '#b81f2b'
const BLACK = '#15151a'
const ID = 'expo-86-ernie-striped-globe'

export default {
  id: ID,
  title: 'Expo Ernie and the striped globe', place: 'Vancouver', topic: 'expo-pne',
  listings: ['285062336622'],
  kind: 'enamel', enamel: 'hard', metal: 'gold', size: [300, 217], mm: 25, sizeFrom: 'usual', ground: BLUE, when: '1986',
  cut: 'M107.400 40A108.500 108.500 0 1 1 119.300 189.500L114 193L98 202L76 211Q58 219 45 215Q30 210 17 196Q4 182 0 163Q10 153 30 142Q24 126 28 108Q36 95 51 87Q44 80 44 70Q45 60 55 57Q58 46 70 37Q85 30 99 36Z',
  blurb: 'The robot mascot leans on a blue globe striped with gold.',
  about: [
    'Expo Ernie reaches across a blue disc whose gold stripes swell and thin until they spell 86. The number is easier to see from across a room than close up.',
    'The disc says Expo above the stripes and Vancouver below them.'
  ],
  details: [
    { part: 'Stripes', label: 'An 86 made of stripes', words: 'The rings of the fair’s symbol appear where the gold lines grow thick.' },
    { part: 'Expo Ernie', label: 'Expo Ernie', words: 'He wears a red and yellow vest with the fair’s mark on it, and one gloved hand rests on the globe.' },
    { part: 'Expo Vancouver', label: 'Expo, Vancouver', words: 'Thin gold capitals name the fair and the city.' }
  ],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }, { label: 'Expo 86 Corporation identity', to: { view: 'gallery', logos: 'collected-expo-86-corporation' } }],
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Stripes', t('stripes', BLUE)),
      k.layer('Globe', k.p('M109 46.300A104.300 104.300 0 0 1 275 46.300Z', BLUE), k.p('M118 176.500H270A104.300 104.300 0 0 1 121 186Z', BLUE)),
      k.layer('Expo Vancouver', k.text('EXPO', { x: 191, y: 43.500, h: 26.500, w: 101, font: 'jost-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.4 }),
        k.text('VANCOUVER', { x: 195, y: 193.500, h: 14, w: 113, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.3 })),
      k.layer('Expo Ernie', k.p(k.traced(ID, 'white'), WHITE, k.struck, 0.5), t('red', RED), t('yellow', '#e6cf2c'), t('blue', '#3f78c8'),
        k.e(87, 64, 21.500, 21.800, BLACK), k.p('M52 63L57 62L56 79L50 74Z', BLACK),
        k.l('M74 53L71.500 57M72.500 62L72 67', k.metal, 2.4), k.l('M80 77.500L82 78M87 78.500H96', k.metal, 3), k.p(k.star(98, 50, 6, 2, 4), k.metal)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
