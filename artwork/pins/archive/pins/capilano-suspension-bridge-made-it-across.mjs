const ID = 'capilano-suspension-bridge-made-it-across'
const [YELLOW, INK, RED, BLUE, GREEN, WHITE] = ['#edc93f', '#2f2f38', '#e5473f', '#23aeea', '#2ba37f', '#f4f2f6']
// The totem pole's own outline, wings and all: the left wing reaches out over the border.
const POLE = 'M75 65L78 64L81 65L82 67L85 67L86 64.5L89 64.5L90.7 67L90.3 70L91 73L91.6 90L91.6 99L96 98L108 96.8L122 97L130 96L129 101L126 106L120 108.7L100 109L92 108.5L92 112L93 122L92 129L94 132L94.4 150L95.5 155L96 175L97.5 180L97.5 203L98 215L95 218L88 219.5L80 218.5L77 216L76.6 204L77.6 178L77 155L76.5 130L76 110L75 108.7L62 110.5L48 112L41 111L37 107L35 102L36 100.7L46 100.5L48 98.5L60 98L75 99L75.5 73L74.5 68Z'

// Where each letter of the two rings stands: the letter, its angle clockwise from the top, its baseline.
const NAME = [['C', 293.4, 138.8], ['A', 283.2, 139.3], ['P', 274.5, 139.4], ['I', 267.9, 139.9], ['L', 261.1, 140.5], ['A', 252.3, 141], ['N', 242.3, 141.3], ['O', 229.9, 142],
  ['S', 214.4, 143], ['U', 203.1, 143.3], ['S', 192, 143.4], ['P', 180.8, 143.2], ['E', 171.4, 143.6], ['N', 160.9, 143.8], ['S', 149.5, 144], ['I', 142.2, 144], ['O', 134, 144], ['N', 123, 143.8],
  ['B', 108.8, 142.5], ['R', 99, 141.6], ['I', 91.9, 141], ['D', 84, 140.2], ['G', 73.5, 139], ['E', 63.8, 137.6]]
const BOAST = [['I', -47.5, 121], ['m', -37.8, 119.6], ['a', -28.2, 119.600], ['d', -20.2, 119.4], ['e', -12.4, 119], ['i', -3.7, 119.2], ['t', 0.6, 119.2], ['a', 8.8, 119.2], ['c', 16.5, 119.3], ['r', 23.6, 119.4], ['o', 30.2, 119.2], ['s', 37.3, 119.3], ['s', 44.6, 119.5]]

export default {
  id: ID,
  title: 'Capilano Suspension Bridge, I made it across',
  place: 'North Vancouver',
  topic: 'towns',
  listings: ['178536288978'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: YELLOW,
  blurb: 'A brave little badge for everyone who walked the swaying bridge.',
  about: [
    'I made it across, says the red lettering, and the picture shows what the fuss is about. High over the canyon runs the Capilano Suspension Bridge, a thin line in the sky with three tiny people on it.',
    'Dark forest falls away on both sides to pale rocks and the bright blue river. A tall totem pole stands on the near bank with its red wings spread.'
  ],
  details: [
    { part: 'Bridge', label: 'The bridge', words: 'Three tiny walkers are halfway over, with nothing but sky behind them.' },
    { part: 'Totem pole', label: 'The totem pole', words: 'One wing reaches right out of the picture and over the yellow border.' },
    { part: 'Boast', label: 'I made it across', words: 'The boast runs over the top in red, and the name of the bridge curves around the rest of the rim.' }
  ],
  links: [
    { label: 'North Vancouver District identity', to: { view: 'gallery', logos: 'collected-municipality-north-vancouver-district' } },
    { label: 'Hell’s Gate, made it and back', to: { view: 'pins', pin: 'hells-gate-made-it-and-back' } }
  ],
  backing: { pattern: 'recessed-tin', fitting: 'spring-wire' }, backSeen: true,
  edgeText: { text: 'Capilano Trading   604 985-4191', at: 160, cap: 1.5 },
  draw(k) {
    const t = (name, colour) => k.p(k.traced(ID, name), colour)
    const small = { x: 161.500, h: 6.300, font: 'arimo-400', fill: INK, stroke: INK, strokeWidth: 0.350 }
    return [
      k.layer('Ground', k.p('M-5 -5H305V305H-5Z', YELLOW)),
      k.layer('Canyon', k.c(153.300, 142, 115.400, INK), t('blue', BLUE), k.p('M132 231H194.500V248.500Q164 259 132 254Z', BLUE), t('green', GREEN), t('white', WHITE), t('yellow', YELLOW)),
      k.layer('Bridge', k.l('M103 69.500Q135 70.500 166 69.300M103 71.800Q135 72.800 166 71.300M131.700 72V68.500M135.300 72V68M138.700 72V68.500', INK, 0.700), k.p('M134 89L137 95H135.500L138 99.500H135.500L139 104L135.500 104.500L138 110L135 110.500V122H133V110.500L130 110L132.500 104.500L129.500 104L132.500 99.500H130.500L132.500 95H131.500Z', INK)),
      k.layer('Totem pole', k.p(POLE, INK), t('white-totem', WHITE), t('yellow-totem', YELLOW), t('red-totem', RED),
        [[77.500, 67.600, 2.500], [88, 67.300, 2.400]].map(([x, y, r]) => k.c(x, y, r, WHITE) + k.c(x, y, 1.500, YELLOW) + k.c(x, y - 0.200, 0.700, INK)).join(''),
        [[78, 79], [88.500, 78.900]].map(([x, y]) => k.c(x, y, 2.100, WHITE) + k.c(x, y, 1.700, INK) + k.c(x, y, 1.300, YELLOW) + k.c(x, y, 0.500, INK)).join(''),
        [[80.800, 106.800], [86.800, 106.300]].map(([x, y]) => k.c(x, y, 1.700, INK) + k.c(x, y, 1.300, RED)).join(''),
        k.l('M80.600 143.200L80.300 147M82.700 142.800L83.200 147M85.100 142.600V147M87.400 142.600L87.100 147M89.400 143L89.700 146.700M78 146.500Q85 149 92.500 146.700', INK, 0.450),
        k.l('M46.500 102.500Q49 104 48.800 109M50.500 103H52.700V108.700M54.500 103H56.700V108.600M58.500 102.800H60.700V108.400M62.500 102.600H64.700V108.200M66.500 102.400H68.700V107.800M70 102.200H72V107M38 103.500Q43 103 44.500 105.500M39.500 107Q43 107.500 44.500 105.500L42 109.500', INK, 0.700),
        k.l('M94.800 107L95.500 102.500H97M98.800 107.200L99.300 102.300H101M102.800 107.500L103.300 102.100H105M106.800 107.600L107.300 101.800H109M110.800 107.600L111.300 101.500H113M114.800 107.400L115.300 101.300H117M119 106.800Q118.500 102 121 101M122 101.500L127.500 99M122.500 103.500L126.500 101.800', INK, 0.700)),
      k.layer('Place', k.text('VANCOUVER', { ...small, y: 241.800, w: 51 }), k.text('CANADA', { ...small, x: 162.600, y: 251, w: 34.500 })),
      k.layer('Boast', BOAST.map(([letter, at, r]) => k.arcText(letter, { cx: 153.300, cy: 142, r, h: 15.200, at, font: 'archivo-black-400', fill: RED })).join('')),
      k.layer('Name', NAME.map(([letter, at, r]) => k.arcText(letter, { cx: 153.300, cy: 142, r, h: 20.800, at, inside: true, font: 'arimo-700', fill: INK, stroke: INK, strokeWidth: 0.500 })).join(''))
    ]
  }
}
