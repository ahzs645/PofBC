const CREAM = '#fdf3df'
const WHITE = '#fffdf6'
const BAND = '#fad58a'
const RED = '#e04f3c'
const INK = '#1e1a1d'
const PEACH = '#efa94c'
const LIGHT = '#f9dfa4'
const DARK = '#dd8238'
const HAT = '#b1503d'
const LEAF = '#2a8574'
const EYE = '#e9e858'
const SHIRT = '#3d7a50'
const FIDDLE = '#a55a3c'
const SKIN = '#e0a27c'
const DENIM = '#2f86c8'
const ID = 'penticton-peach-city-festival-1978'

export default {
  id: ID,
  title: 'Peach City Festival 1978, with Pete', place: 'Penticton', topic: 'festivals',
  listings: ['820241765697'],
  kind: 'plaque', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: CREAM, when: '1978',
  blurb: 'Pete the peach tips back his hat and fiddles the festival in.',
  about: [
    'Pete is a peach with a very big smile and very small boots. In 1978 he led Penticton’s 31st Peach City Festival, which ran from August 3 to 6.',
    'He is dressed for a square dance, in a checked shirt, a red neckerchief and blue jeans, with a fiddle under his chin. The coloured squares tumbling round him seem to be dancing too.'
  ],
  details: [
    { part: 'Pete', label: 'Pete', words: 'His head is all peach, with two leaves for hair and a big rust red hat.' },
    { part: 'Fiddler', label: 'The fiddle', words: 'He holds the bow behind his hip, ready for the next tune.' },
    { part: 'Squares', label: 'Squares', words: 'Seven outlined squares in seven spots of bright colour, just right for square dancing.' },
    { part: 'Lettering', label: '31st Peach City Festival', words: 'The name, dates and place run all the way round the peach coloured band.' }
  ],
  links: [
    { label: 'Penticton identity', to: { view: 'gallery', logos: 'collected-municipality-penticton' } },
    { label: 'Flag of the City of Penticton', to: { view: 'flags', flag: 'cha-158-flag-2' } }
  ],
  maker: 'The Gold Leaf Imprinters, Vernon, B.C.',
  backing: { text: [{ lines: ['THE GOLD LEAF IMPRINTERS', '2603-41ST STREET  PHONE 542-7831', 'VERNON, B.C.', 'POSTAL CODE V1T 6K3'], x: 0, y: -0.3, style: 'printed' }] }, backSeen: true,
  cut: 'M150 0C232.800 0 300 67.200 300 150S232.800 300 150 300S0 232.800 0 150S67.200 0 150 0Z',
  draw(k) {
    const t = (name, fill, line) => k.p(k.traced(ID, name), fill, line && INK, line)
    const arc = (words, how) => k.arcText(words, { cx: 150, cy: 150, fill: RED, ...how })
    const top = (words, at, span) => arc(words, { r: 109, h: 21, at, span, font: 'archivo-narrow-700' })
    const foot = (words, how) => arc(words, { inside: true, font: 'michroma-400', stroke: RED, strokeWidth: 0.9, ...how })
    const square = (d, ink) => k.p(d, 'none', ink, 2.300)
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Band', k.c(150, 150, 139, BAND, RED, 3), k.c(149, 146, 101, WHITE)),
      k.layer('Lettering', top('31ST', -87, 22), top('PEACH', -44, 34), top('CITY', 0.5, 26), top('FESTIVAL', 53, 64),
        foot('AUGUST 3-6, 1978', { r: 112.500, h: 11, at: 174, span: 113 }), foot('PENTICTON, B. C.', { r: 130.500, h: 13, at: 172, span: 108 })),
      k.layer('Squares',
        square('M59.3 162.3L78.3 160.7L80.2 181.2L61.9 182.8Z', '#3a9a55'), square('M72.3 170.1L90.6 166.4L93.2 184.9L74.7 187.9Z', '#e2603a'),
        square('M218.8 128.5L236.7 123.3L242.7 143.8L226.7 148.4Z', '#f0cf4e'), square('M224.7 116.2L237.7 112.7L242.7 126.4L229.7 131.1Z', '#d9574a'), square('M212.2 147.5L230.7 139.7L240.1 160.3L222.7 168.9Z', '#d6476e'), square('M210.2 160.3L230.7 162.3L229.7 183.8L209.4 181.8Z', '#3a9a55'), square('M214.8 185.9L230.7 176.3L240.1 194.1L223.7 203.3Z', '#2f86c8'),
        k.text("'pete'", { x: 98, y: 200, h: 13, w: 45, turn: -3, font: 'righteous-400', fill: '#e8573c' })),
      k.layer('Fiddler', t('boots', INK), t('jeans', DENIM, 0.900), t('shirt', SHIRT, 0.900), k.l('M140 222L191.500 189', INK, 1.900), k.l('M140 222L191.500 189', '#c9b79a', 0.800), t('scarf', RED, 0.900), t('fiddle', FIDDLE, 0.900), k.l('M172 201L218 216.500', INK, 1.500), t('hands', SKIN, 0.900)),
      k.layer('Pete', t('hat', HAT, 1.200), t('peach-skin', PEACH, 1.200), t('peach-light', LIGHT), t('peach-dark', DARK),
        k.rot(-14, 138.500, 125.500, k.e(138.500, 125.500, 12.500, 18, WHITE) + k.e(139.500, 126.500, 10.500, 15.500, EYE)), k.rot(-14, 173, 109, k.e(173, 109, 11.500, 16, WHITE) + k.e(174.500, 110, 9.500, 13.500, EYE)),
        t('leaves', LEAF, 1.100),
        k.rot(-14, 137, 121.500, k.e(137, 121.500, 8, 12, INK)), k.rot(-12, 172, 106, k.e(172, 106, 7.500, 11.500, INK)), t('ink', INK), t('teeth', WHITE), t('tongue', RED), k.c(138, 118, 1.400, WHITE), k.c(173.500, 103, 1.400, WHITE))
    ]
  }
}
