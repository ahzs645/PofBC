const DEEP = '#174f74'
const SEA = '#2f7088'
const MIST = '#8db8a6'
const SAND = '#e3d9b6'
const TAN = '#b79c70'
const BROWN = '#6c2c1b'
const SUN = '#c4811f'

export default {
  id: 'white-rock-sandcastle-days',
  title: 'Sandcastle Days, White Rock',
  place: 'White Rock',
  topic: 'festivals',
  listings: ['257427184694'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [204, 300], mm: 20, sizeFrom: 'usual', ground: DEEP,
  blurb: 'A fairy-tale sandcastle stands on the big white rock that named the city.',
  about: [
    'White Rock takes its name from a huge pale boulder on the beach. For Sandcastle Days somebody put the two together and built the castle on top of the rock.',
    'A white bird swoops across the low sun, and the sea is nothing more than gold lines that turn jagged near the shore.'
  ],
  details: [
    { part: 'Castle', label: 'The castle', words: 'Towers, gables and pennants with dark red roofs, all in a space smaller than a fingernail.' },
    { part: 'Rock', label: 'The rock', words: 'Broad cream facets fan out from one corner, a little like a scallop shell.' },
    { part: 'Sun and bird', label: 'Sun and bird', words: 'Its wings curl over the sun like a breaking wave.' },
    { part: 'Lettering', label: 'Sandcastle Days', words: 'The name and the place are in bold gold capitals at the foot.' }
  ],
  links: [{ label: 'White Rock identity', to: { view: 'gallery', logos: 'collected-municipality-white-rock' } }],
  backing: { fitting: 'bar-pin' }, backSeen: true,
  cut: 'M14 0H190Q204 0 204 14V286Q204 300 190 300H14Q0 300 0 286V14Q0 0 14 0Z',
  draw(k) {
    const m = k.metal
    const cell = (d, fill, width = 2.600) => k.p(d, fill, m, width)
    const word = { font: 'young-serif-400', fill: m, stroke: m, strokeWidth: 0.900, h: 13 }
    const tower = (x, y, w, foot, peak) => {
      const mid = x + w / 2
      return k.l(`M${mid} ${peak + 2}V${peak - 8}`, m, 1.400) + k.p(`M${mid} ${peak - 9}L${mid + 6} ${peak - 6}L${mid} ${peak - 4}Z`, m) + cell(`M${x} ${y}H${x + w}V${foot}H${x}Z`, TAN, 1.800) + cell(`M${x - 2} ${y}L${mid} ${peak}L${x + w + 2} ${y}Z`, BROWN, 1.800)
    }
    const gable = (x, y, w, h) => cell(`M${x - w / 2} ${y}L${x} ${y - h}L${x + w / 2} ${y}Z`, BROWN, 1.500)
    return [
      k.layer('Ground', k.p(this.cut, DEEP)),
      k.layer('Sea',
        k.p('M0 79H204V108H0Z', SEA), k.p('M0 107H204V143H0Z', MIST), k.p('M0 142H204V200H0Z', SEA), k.p('M0 200H204V300H0Z', SEA),
        k.l('M0 79H60M140 76H204M0 108.500H46M148 104H204M0 128H46M150 125H204M0 142H46M160 139.500H204M0 153H42M165 150H204', m, 3),
        k.l('M0 169L20 163L22 167L40 160M0 188L30 179L18 174L42 175M204 165L182 160L184 157L165 154M204 188L178 175L192 177L165 168', m, 2.600)),
      k.layer('Base', cell('M4 202L42 187L162 184L200 204L114 242L87 227L53 243Z', TAN, 3.200), cell('M25 202L45 193H160L182 202L114 228L87 215L57 226Z', BROWN, 3.200)),
      k.layer('Castle',
        tower(57, 60, 12, 80, 46), tower(82, 60, 12, 80, 50), tower(96, 70, 10, 90, 57),
        cell('M53 80L59 70H81L80 80Z', BROWN, 1.800), cell('M53 80H112V98H53Z', TAN, 1.800),
        k.l('M66 81V97M80 81V97M95 81V97', m, 1.400), gable(80, 90, 15, 8), gable(71, 97, 9, 6), gable(88, 97, 9, 6), gable(103, 80, 11, 7), gable(88, 74, 9, 6), gable(57, 80, 9, 7),
        k.p(k.rect(3, 4, 0, 57.500, 87) + k.rect(3, 4, 0, 71, 84) + k.rect(3, 4, 0, 103, 86), m),
        cell('M43 96H48V99H53V96H58V99H64V96H70V99H76V96H82V99H88V96H94V99H100V96H106V99H112V96H119V108L100 103L80 110L60 116L43 124Z', TAN, 1.800), k.l('M66 104V112M74 101V110', m, 1.600)),
      k.layer('Sun and bird', cell(k.ellipse(130, 90, 20), SUN, 3), cell('M130 92Q131 76 142 66Q156 54 183 55.500Q177 60 175.500 65L173 75Q165 66 157 72Q139 75 130 92Z', '#b9d2c4', 2.200)),
      k.layer('Rock',
        cell('M43 126L60 115L80 108L100 102L118 103L127 110L138 113L149 115L158 131L168 144L173 155L172 165L166 180L152 202L118 212L100 209L64 210L45 196L40 185L38 166L36 152L43 140Z', SAND, 3.200),
        [['M43 143L100 135.500L119 107L125 110.500L103 139.500L42 151Z'], ['M41 172L102 141L108 137L88 155L44 182Z'], ['M146 115L125 160L66 209H92L128 162L149 117Z']].map(([d]) => cell(d, TAN, 1.700)).join(''), k.l('M151 120L118 210', m, 2)),
      k.layer('Lettering', k.text('SANDCASTLE DAYS', { x: 105.500, y: 264, w: 178, ...word }), k.text('WHITE ROCK, B.C.', { x: 106.500, y: 283, w: 167, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', m, 11))
    ]
  }
}
