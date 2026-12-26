import { ribbons } from './victoria-1994-games-mark.mjs'

const WHITE = '#e9ebf3'
const BROWN = '#7a321c'
const GREEN = '#14582c'
const BLUE = '#1b2168'
const ID = 'saanich-commonwealth-games-1994'

export default {
  id: ID,
  title: 'Saanich at the Commonwealth Games, Victoria 94',
  place: 'Saanich',
  topic: 'games',
  listings: ['385629622148'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [299.500, 224], mm: 28, sizeFrom: 'ruler', ground: WHITE, when: '1994', maker: 'Spectrum',
  blurb: 'Saanich’s coat of arms meets the ribbon V of the Games.',
  about: [
    'Saanich lies right beside Victoria, and it joined in the XV Commonwealth Games of 1994 with a pin of its own. The municipality’s arms take the left half, with a white swan for a crest.',
    'The Games ribbon takes the right half. Neither one stays inside the frame: the swan looks over the top edge and the ribbon flies out past the corner.'
  ],
  details: [
    { part: 'Arms', label: 'The arms of Saanich', words: 'Two brown supporters stand on a scroll and hold up a shield of blue and green.' },
    { part: 'Swan', label: 'The swan', words: 'The white swan on top breaks through the gold frame.' },
    { part: 'Ribbon', label: 'The Games ribbon', words: 'Two striped ribbons cross in a V for Victoria.' },
    { part: 'Lettering', label: 'Victoria 94', words: 'The Games are named in gold on white below the ribbon.' }
  ],
  links: [{ label: 'Saanich identity', to: { view: 'gallery', logos: 'collected-municipality-saanich' } }],
  backing: { pattern: 'smooth', text: [{ lines: ['TM VCGS', 'SPECTRUM', '(604)682-6151'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M14 48H70Q74 48 72 42L68 34Q67 26 78 25Q86 27 90 20Q100 15 112 20Q120 24 117 34L112 42Q109 48 114 48H222Q230 48 234 42L266 3Q270 -2 275 2L297 27Q302 31 297 35L282 52Q277 57 277 64V210Q277 224 263 224H14Q0 224 0 210V62Q0 48 14 48Z',
  draw(k) {
    const g = k.metal
    const flat = (d, fill, line = 1.6) => k.p(d, fill, g, line) + k.p(d, fill)
    const to = (d) => k.shift(d, { x: 148, y: -6, sx: 0.655, sy: 0.68 })
    const [short, long, loop] = ribbons(k, { rise: -16, to, navy: '#23286a', red: '#7c2028', line: 1.8 })
    const word = { font: 'arimo-700', fill: g }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rim', k.p('M14 50H264Q274 50 274 62V210Q274 221 262 221H14Q3 221 3 210V62Q3 50 14 50Z', 'none', g, 8), k.p(this.cut, 'none', g, 6)),
      k.layer('Arms', k.p(k.traced(ID, 'arms'), g, g, 0.6), k.p(k.traced(ID, 'brown'), BROWN), k.p(k.traced(ID, 'green'), GREEN),
        k.p('M76 70Q86 62 97 66Q92 76 98 90L88 98L78 90Q82 78 76 70Z', '#c3c6d0', g, 2),
        k.p('M62 98L78 94Q88 104 98 94L114 98Q112 116 118 128Q126 146 112 156L88 168L64 156Q50 146 58 128Q64 116 62 98Z', BLUE, g, 3),
        k.p('M61 114H115V126H59Z', GREEN, g, 2), k.p('M55 140Q60 145 65 140T76 140T87 140T98 140T109 140T121 140Q122 150 112 156L88 168L64 156Q54 150 55 140Z', GREEN, g, 2),
        k.p('M68 104H80V108H86V114H82V118H78V113H66ZM94 104H106V108H112V114H108V118H104V113H92Z M88 130Q93 126 95 132L96 146L100 158L90 160L84 156L88 146Z M66 152L76 148L80 151L72 155Z', g), k.p('M27 108L48 96L50 103L30 112ZM132 104L146 111L149 106L134 97Z', '#4a86d0', g, 1)),
      k.layer('Swan', k.p('M70 26Q78 22 86 29Q90 22 102 19Q118 20 116 34Q108 46 114 60L96 64L76 62Q74 48 70 40Z', g), k.p(k.traced(ID, 'swan'), WHITE)),
      k.layer('Ribbon', short, loop, long),
      k.layer('Lettering', k.text('SAANICH', { x: 85, y: 211, h: 15, w: 78, ...word }), k.text('Victoria 94', { x: 218, y: 182, h: 15, w: 90, ...word }), k.text('XV Commonwealth', { x: 217, y: 197, h: 7.500, w: 88, ...word }), k.text('Games', { x: 217, y: 211, h: 7.500, w: 32, ...word }))
    ]
  }
}
