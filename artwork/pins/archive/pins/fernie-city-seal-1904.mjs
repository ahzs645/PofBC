const BLACK = '#131214'
const BLUE = '#4a78ad'
const GREEN = '#24602a'
const BROWN = '#6b4218'
const WHITE = '#ece5dc'
const ID = 'fernie-city-seal-1904'

export default {
  id: ID,
  title: 'City of Fernie seal, 1904', place: 'Fernie',
  topic: 'towns',
  listings: ['296872243365'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 18, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'A lumberman, a miner, a stag and the Rockies, all inside the seal of a city founded in 1904.',
  about: ['The seal of the City of Fernie packs its whole story into a circle: forest and river on one side, dark rock on the other, and a shield between them with the year of founding.', 'The pin is only 18 millimetres wide, yet the two men still have hat brims, open coats and boots.'],
  details: [
    { part: 'Men', label: 'Two workers', words: 'One man stands among logs beside the river, the other in front of the rock face.' },
    { part: 'Stag', label: 'The stag', words: 'A stag’s head looks out over the shield, its antlers crossing the snow behind.' },
    { part: 'Shield', label: '1904', words: 'The year Fernie became a city, in plain black figures.' },
    { part: 'Name', label: 'The Corporation of the City of Fernie', words: 'The full legal name runs nearly all the way round the black border.' }
  ],
  links: [
    { label: 'Fernie identity', to: { view: 'gallery', logos: 'collected-municipality-fernie' } },
    { label: 'Fernie, gold flag with elk badge', to: { view: 'flags', flag: 'cha-345-flag-3' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M0 150A150 150 0 1 1 300 150A150 150 0 1 1 0 150Z',
  draw(k) {
    const M = k.metal
    const t = (name) => k.traced(ID, name)
    const letters = { font: 'archivo-narrow-700', fill: M }
    return [
      k.layer('Ground', k.c(150, 150, 150, BLACK)),
      k.layer('Scene', k.c(150, 148, 114, M, M, 4)),
      k.layer('Mountains and river', k.p(t('blue'), BLUE)),
      k.layer('Hills', k.p(t('green'), GREEN), k.p(t('logs') + t('log') + t('bank'), BROWN), k.l('M133 220Q129 226 133 235', M, 2.4)),
      k.layer('Shield', k.p(t('white'), WHITE), k.text('1904', { x: 149.500, y: 196.500, h: 18.500, w: 48, font: 'archivo-narrow-400', fill: BLACK, stroke: BLACK, strokeWidth: 0.9 })),
      k.layer('Stag', k.p(t('stag'), BROWN)),
      k.layer('Men', k.p(t('black') + t('black-right'), BLACK)),
      k.layer('Name', k.arcText('THE  CORPORATION  OF  THE  CITY  OF  FERNIE', { cx: 150, cy: 150, r: 122, h: 17.500, at: -2, span: 214, ...letters })),
      k.layer('Star', k.p(k.star(158, 277, 12.500, 5, 5), BLACK, M, 2.8), k.c(108, 269, 4, M), k.c(207, 266, 4, M)),
      k.layer('Rim', k.c(150, 150, 148, 'none', M, 7))
    ]
  }
}
