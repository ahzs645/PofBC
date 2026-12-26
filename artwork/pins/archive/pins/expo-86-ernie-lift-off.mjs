const SAGE = '#bfcac2'
const BLUE = '#0d6096'
const BLACK = '#211e1c'
const WHITE = '#f7f0dd'
const YELLOW = '#f7cb1c'
const ORANGE = '#ef6a1f'
const ID = 'expo-86-ernie-lift-off'
const WORDMARK = 'public/identity-collected/expo-86-corporation/expo86-1986-wordmark-rebuilt.svg'

export default {
  id: ID,
  title: 'Expo Ernie lifts off', place: 'Vancouver', topic: 'expo-pne',
  listings: ['354991165987'],
  kind: 'round', size: [300, 300], mm: 76, sizeFrom: 'ruler', ground: SAGE, when: '1986', maker: 'H.A.S. Buttons, Vancouver',
  blurb: 'The fair’s robot mascot waves from a jet pack in front of the sun.',
  about: [
    'Expo Ernie, the astronaut robot who was the mascot of Expo 86, rises off the ground on two jets with one glove in the air.',
    'Rolling clouds of exhaust spread out below him and spill over the top of the fair’s name.'
  ],
  details: [
    { part: 'Expo Ernie', label: 'Expo Ernie', words: 'Rows of small lights make his face inside the black visor, and the Expo 86 symbol is printed on his chest.' },
    { part: 'Sun', label: 'The sun', words: 'A spray of dots softens the edges where the orange sun fades to yellow.' },
    { part: 'Expo 86', label: 'Expo 86', words: 'The wordmark sits half behind the clouds, with Vancouver Canada underneath.' }
  ],
  uses: [WORDMARK],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }], backSeen: true,
  draw(k) {
    // A spray of dots round each circle's edge, always the same one.
    let seed = 7
    const next = () => (seed = seed * 16807 % 2147483647) / 2147483647
    const spray = (r, reach, n) => k.repeat(n, () => {
      const a = (next() - 0.5) * 198 * Math.PI / 180
      const far = r + next() ** 1.6 * reach
      const [x, y] = [148.500 + far * Math.sin(a), 144 - far * Math.cos(a)]
      return y > 160 ? '' : `M${x.toFixed(1)} ${y.toFixed(1)}l.7-.7 .7.7-.7.7Z`
    })
    const half = (r) => `M${148.500 - r} 144A${r} ${r} 0 0 1 ${148.500 + r} 144L${148.500 + r - 3} 162H${151.500 - r}Z`
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), SAGE)),
      k.layer('Sun', k.p(half(88.500) + spray(88, 5, 260), YELLOW), k.p(half(72) + spray(71.500, 11, 320), ORANGE)),
      k.layer('Expo 86', k.reuse(WORDMARK, { x: 45.500, y: 169, w: 200, h: 42.500, all: BLUE }), k.text('TM', { x: 251, y: 210.500, h: 5, font: 'arimo-700', fill: BLUE }),
        k.text('VANCOUVER CANADA', { x: 144, y: 231.500, h: 16.500, w: 202, font: 'arimo-700', fill: BLUE })),
      k.layer('Expo Ernie', t('white', WHITE), k.c(147, 30, 21.300, WHITE, BLACK, 0.9), k.c(141, 36, 12, '#f1dc4a'), t('blue', BLUE), t('lines', BLACK))
    ]
  }
}
